(()=>{
 'use strict';
 window.createBiomedAmbassador=({getSession,isCurrent,verify})=>{
  const e=id=>document.getElementById('amb-'+id);
  const panel=e('panel');if(!panel)return null;
  const shortcut=()=>document.querySelector('#role-dashboard a[data-role-target="amb-panel"]');
  const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
  let hasHistory=false;
  function labels(){e('title-label').textContent=hasHistory?tr('ترشيحي وتكليفي الجامعي','My university nomination and appointment'):tr('طلب رتبة جامعية','Request a university rank');e('rank-kind').textContent=tr('ترشيح سفير الجامعة','University ambassador nomination');e('rank-note').textContent=tr('الترشيح ليس تكليفاً فعالاً. تعيين قائد الفريق والنائب يتم عبر سفير الجامعة بعد اعتماد العضوية، وليس بطلب تعيين ذاتي.','A nomination is not an active appointment. Team leader and deputy are appointed by the ambassador after membership approval, not by self-appointment.');}
  function showShortcut(affiliated,history){hasHistory=history;labels();panel.hidden=!(affiliated||history);const link=shortcut();if(link){link.dataset.shortcutAr=history?'ترشيحي وتكليفي الجامعي':'طلب رتبة جامعية';link.dataset.shortcutEn=history?'My university nomination and appointment':'Request a university rank';link.textContent=tr(link.dataset.shortcutAr,link.dataset.shortcutEn);}}
  let generation=0,busy=false,canApply=false,readOnly=false,openRequested=false,recheckRequested=false;
  const say=text=>{e('status').textContent=text};
  const guard=(session,token)=>generation===token&&isCurrent(session);
  const badge=Object.freeze({pending:'قيد المراجعة',appointed:'تم التكليف',approved:'مقبول',rejected:'غير مقبول',withdrawn:'مسحوب',active:'نشط',revoked:'مُلغى',expired:'منتهي'});
  const label=state=>Object.hasOwn(badge,state)?badge[state]:'مسجّل على الخادم';
  function clear(){generation++;busy=false;canApply=false;readOnly=false;openRequested=false;recheckRequested=false;showShortcut(false,false);e('form').hidden=true;e('consent').checked=false;e('apply').disabled=true;e('reload').disabled=false;e('state').textContent='';say('سجّل الدخول حتى تعرض ترشيحك.');}
  async function rpc(s,g,cmd){
   await verify(s);if(!guard(s,g))throw Error();
   const r=await s.client.rpc('biomedapp_university_network',{cmd});
   if(!guard(s,g)||r.error)throw Error();
   return r.data;
  }
  function paint(value){
   if(!value||!Object.hasOwn(value,'affiliation')||!Object.hasOwn(value,'application')||!Object.hasOwn(value,'appointment'))throw Error();
   const {affiliation,application,appointment}=value;
   if(affiliation!==null&&(typeof affiliation?.university!=='string'||!affiliation.university.trim()||[...affiliation.university].length>160))throw Error();
   for(const record of [application,appointment])if(record!==null&&(!record||typeof record.state!=='string'||typeof record.id!=='string'))throw Error();
   const target=e('state');target.replaceChildren();
   const put=(text,dynamic=false)=>{const node=document.createElement('span');node.textContent=text;if(dynamic)node.setAttribute('data-account-runtime','');target.append(node);};
   const add=(heading,value,dynamic=false)=>{if(target.children.length)put(' · ');put(heading,true);put(' ');put(value,dynamic);};
   if(affiliation)add('الجامعة المثبتة:',affiliation.university);
   if(application)add('حالة الترشيح:',label(application.state),true);
   if(appointment){
    add('حالة التكليف:',label(appointment.state),true);
    if(typeof appointment.ends_at==='string'&&Number.isFinite(Date.parse(appointment.ends_at)))add('انتهاء التكليف:',new Date(appointment.ends_at).toLocaleDateString('ar-IQ'));
   }
   showShortcut(Boolean(affiliation),Boolean(application||appointment));
   canApply=Boolean(affiliation&&!application&&!appointment&&!readOnly);
   e('form').hidden=!canApply;e('apply').disabled=!canApply||!e('consent').checked;
   return Boolean(application);
  }
  async function run(submit=false){
   const s=getSession(),g=generation;
   if(busy||!s||!guard(s,g)||submit&&(!canApply||!e('consent').checked))return;
   busy=true;e('apply').disabled=true;e('reload').disabled=true;
   say(submit?'جاري إرسال الترشيح والتحقق من سجله…':'جاري التحقق من خادم الحساب…');
   if(submit){readOnly=true;e('form').hidden=true;}
   try{
    if(submit)try{await rpc(s,g,{op:'apply',consent:true})}catch{}
    const mine=await rpc(s,g,{op:'mine'});if(!guard(s,g)||recheckRequested)return;
    const persisted=paint(mine);if(openRequested){openRequested=false;if(mine.affiliation){const link=shortcut();if(link)link.click();else{location.hash='amb-panel';panel.scrollIntoView?.({block:'start'});}}else{const notice=document.getElementById('asa-status');if(notice)notice.textContent=tr('لم يؤكد الخادم انتسابك الآن. حدّث حالة الانتساب.','The server did not confirm your affiliation. Refresh your affiliation status.');}}
    if(persisted)say(submit?'ظهر الترشيح في سجلك الخاص. الموافقة ليست فورية.':'هذا ترشيحك من سجل الحساب الخاص.');
    else if(submit||readOnly)say('لم يظهر تأكيد للترشيح. زر التحديث يقرأ سجلك فقط ولا يكرر الإرسال.');
    else say(mine.affiliation?'تقدر ترسل ترشيحك الخاص بعد الموافقة.':'ماكو انتساب جامعي مثبّت على حسابك. راجع إدارة الموسوعة لتوثيقه.');
   }catch{if(guard(s,g)){canApply=false;showShortcut(false,false);e('form').hidden=true;e('state').textContent='';say('تعذّر تأكيد حالة الترشيح من الخادم. لا يوجد حفظ محلي.');if(openRequested){openRequested=false;const notice=document.getElementById('asa-status');if(notice)notice.textContent=tr('تعذّر فتح طلب الرتبة الجامعية. حدّث الانتساب وحاول مجدداً.','Could not open the university rank request. Refresh affiliation and try again.');}}}
   finally{if(guard(s,g)){busy=false;e('reload').disabled=false;if(recheckRequested){recheckRequested=false;void run();}}}
  }
  panel.addEventListener('biomed:affiliation-updated',()=>{const s=getSession();if(!s||!isCurrent(s))return;showShortcut(false,false);canApply=false;e('form').hidden=true;e('apply').disabled=true;if(busy)recheckRequested=true;else void run();});
  panel.addEventListener('biomed:open-university-rank',()=>{const s=getSession();if(!s||!isCurrent(s))return;openRequested=true;if(!busy)void run();});
  e('reload').addEventListener('click',()=>void run());
  e('consent').addEventListener('change',()=>{e('apply').disabled=busy||!canApply||!e('consent').checked;});
  e('form').addEventListener('submit',ev=>{ev.preventDefault();void run(true);});
  if(typeof MutationObserver==='function')new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});clear();return {clear,load:()=>run()};
 };
})();
