// Source-only. This is not mounted and a reviewed runtime compatibility proof is required.
const BUCKET = 'bio-private-research-ordinary-v1';
const PART = 524288;
const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const VERSION = /^[A-Za-z0-9_-]{1,128}$/;
const obj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const uid = (v) => typeof v === 'string' && UUID.test(v);
const hex = async (b) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', b)), x => x.toString(16).padStart(2, '0')).join('');
const exact = (o, keys) => obj(o) && Object.keys(o).length === keys.length && keys.every(k => Object.hasOwn(o, k));
export function makeNeutralUpload({ client, server, now = Date.now, progress = () => { } }) {
    let busy = false;
    async function owns(actor) {
        const user = await client.auth.getUser();
        return user.error === null && user.data.user?.id === actor;
    }
    return async function send(file, membership, request) {
        if (busy)
            return { state: 'closed' };
        busy = true;
        let knownJob;
        let confirmed = 0;
        try {
            if (!uid(membership) || !uid(request) || !(file instanceof Blob) || file.size < 5 || file.size > 50000000)
                return { state: 'closed' };
            const gate = await server.compatibility();
            if (!obj(gate) || !exact(gate, ['mode', 'bucket', 'verified']) || gate.mode !== 'storage-binary-insert-v1' || gate.bucket !== BUCKET || gate.verified !== true)
                return { state: 'closed' };
            const bytes = await file.arrayBuffer();
            if (bytes.byteLength !== file.size)
                return { state: 'closed' };
            if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')return {state:'closed'};
            const whole = await hex(bytes), parts = [];
            for (let offset = 0; offset < bytes.byteLength; offset += PART) {
                const slice = bytes.slice(offset, offset + PART);
                parts.push([slice.byteLength, await hex(slice)]);
            }
            const reservation = await server.reserve({ request, membership, bytes: bytes.byteLength, whole, parts });
            if (!obj(reservation) || !exact(reservation, ['job', 'actor', 'request', 'bytes', 'whole', 'expiresAt']) ||
                !uid(reservation.job) || !uid(reservation.actor) || reservation.request !== request || reservation.whole !== whole ||
                reservation.bytes !== bytes.byteLength || typeof reservation.expiresAt !== 'number' ||
                !Number.isSafeInteger(reservation.expiresAt) || reservation.expiresAt <= now() || reservation.expiresAt > now() + 20 * 60000)
                return { state: 'closed' };
            const r = reservation;
            knownJob = r.job;
            progress(0, bytes.byteLength);
            const pending = () => ({ state: 'pending', job: r.job });
            const active = async () => now() < r.expiresAt && await owns(r.actor) && now() < r.expiresAt;
            for (let i = 0; i < parts.length; i++) {
                if (!await active())
                    return pending();
                const [n, sha] = parts[i];
                const check = (s) => {
                    if (!obj(s) || s.job !== r.job || s.index !== i || s.bytes !== n || s.sha !== sha)
                        return null;
                    if (s.state === 'pinned' && uid(s.id) && typeof s.version === 'string' && VERSION.test(s.version) && exact(s, ['job', 'index', 'bytes', 'sha', 'state', 'id', 'version']))
                        return { state: 'pinned', id: s.id, version: s.version };
                    if ((s.state === 'absent' || s.state === 'pending') && exact(s, ['job', 'index', 'bytes', 'sha', 'state']))
                        return { state: s.state };
                    return null;
                };
                const before = check(await server.inspect(r.job, i, null));
                if (before?.state === 'pinned') {
                    confirmed += n;
                    progress(confirmed, bytes.byteLength);
                    continue;
                }
                if (before?.state !== 'absent' || !await active())
                    return pending();
                const key = r.actor + '/' + r.job + '/' + i + '.bin';
                let observedId = null;
                try {
                    const u = await client.storage.from(BUCKET).upload(key, bytes.slice(i * PART, i * PART + n), { upsert: false, contentType: 'application/octet-stream', cacheControl: '0' });
                    if (obj(u) && u.error === null && obj(u.data) && u.data.path === key && u.data.fullPath === BUCKET + '/' + key && uid(u.data.id))
                        observedId = u.data.id;
                }
                catch { /* Ambiguous network outcome: reconcile once; never auto-resend. */ }
                if (!await active())
                    return pending();
                const after = check(await server.inspect(r.job, i, observedId));
                if (after?.state !== 'pinned' || (observedId !== null && after.id !== observedId))
                    return pending();
                confirmed += n;
                progress(confirmed, bytes.byteLength);
            }
            if (!await active())
                return pending();
            const held = await server.finalize(r.job);
            if (!await active() || !obj(held) || !exact(held, ['state', 'job', 'sha', 'bytes', 'release']) || !['awaiting_assembly','queued_held'].includes(held.state) ||
                held.release !== 'blocked' || held.job !== r.job || held.sha !== whole || held.bytes !== bytes.byteLength)
                return pending();
            return { state: held.state === 'awaiting_assembly' ? 'pending_scan' : 'held', job: r.job };
        }
        catch {
            return knownJob ? { state: 'pending', job: knownJob } : { state: 'closed' };
        }
        finally {
            busy = false;
        }
    };
}
