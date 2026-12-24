(()=>{'use strict';
if(window.top!==window.self)return;
const cfg=window.biomedReleaseConfig,host=cfg?.apiOrigin||'',key=cfg?.publishableKey||'';
const uuid=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
function permit(name,args){
 if(!args||typeof args!=='object')return false;
 if(name==='biomedapp_verify_university_award')return Object.keys(args).join()==='p_serial'&&uuid(args.p_serial);
 if(name!=='biomedapp_university_results'||Object.keys(args).join()!=='cmd')return false;
 const c=args.cmd;if(!c)return false;
 return c.op==='challenge'?Object.keys(c).sort().join()==='challenge_id,op'&&uuid(c.challenge_id):c.op==='archive'&&Object.keys(c).every(k=>['op','before','before_id','university_id'].includes(k));
}
function safeFetch(input,options){let u;try{u=new URL(typeof input==='string'?input:input.href)}catch{return Promise.reject(Error())}const method=options?.method||'GET';if(u.origin!==host||u.hash||u.username||u.password)return Promise.reject(Error());let allowed=method==='GET'&&u.pathname==='/auth/v1/user'&&!u.search||method==='POST'&&u.pathname==='/auth/v1/token'&&u.search==='?grant_type=refresh_token';
 if(!allowed&&method==='POST'&&!u.search&&u.pathname.startsWith('/rest/v1/rpc/')){try{allowed=permit(u.pathname.slice(13),JSON.parse(options.body))}catch{}}
 if(!allowed)return Promise.reject(Error('Read-only'));
 return fetch(u.href,{...options,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
}
let client;
async function actor(){const x=await client.auth.getUser();const u=x.data?.user;if(x.error||!uuid(u?.id)||u.role!=='authenticated'||u.is_anonymous===true||typeof u.email_confirmed_at!=='string'||!u.email_confirmed_at)throw Error('Sign in');return u.id;}
async function request(name,args){if(!permit(name,args)||!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(host)||!/^sb_publishable_[A-Za-z0-9_-]{8,200}$/.test(key)||typeof window.supabase?.createClient!=='function')throw Error();
 client??=window.supabase.createClient(host,key,{auth:{storageKey:"biomedapp-student-trial-v12-auth",persistSession:true,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:safeFetch}});
 const a=await actor(),r=await client.rpc(name,args);if(r.error||await actor()!==a)throw Error('Unconfirmed');return r.data;
}
window.BiomedUniversityReadAuth=Object.freeze({request});
})();
