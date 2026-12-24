/* Direct, separate Atlas sign-in; no Account session/token bridge. */
(()=>{'use strict';const panel=document.getElementById('atlas-role-session'),out=document.getElementById('atlas-role-body'),status=document.getElementById('atlas-role-status');if(!panel||!out||!status)return;
 const tr=(ar,en)=>document.documentElement.lang?.startsWith('en')?en:ar;let turn=0,busy=false;
 const n=(p,t,text)=>{const el=document.createElement(t);if(text!==undefined)el.textContent=text;p.append(el);return el;};
 const btn=(ar,en,fn)=>{const b=n(out,'button',tr(ar,en));b.type='button';b.addEventListener('click',fn);return b;};
 const say=(ar,en)=>status.textContent=tr(ar,en),active=g=>g===turn&&location.hash==='#account-role';
 async function refresh({openLogin=false}={}){const g=++turn;out.replaceChildren();busy=false;if(location.hash!=='#account-role'){panel.hidden=true;status.textContent='';return;}
  panel.hidden=false;say('جارٍ التحقق من جلستك…','Verifying your session…');if(!sbClient?.auth){say('خدمة الحساب غير متاحة.','Account service unavailable.');return;}
  try{const first=await sbClient.auth.getUser();if(!active(g))return;const user=first.data?.user;
   if(first.error||!user?.id){say('سجّل الدخول لعرض صلاحيات الموسوعة على هذا الجهاز.','Sign in to view encyclopedia permissions on this device.');btn('تسجيل الدخول','Sign in',()=>window.openAccountModal('login'));if(openLogin)window.openAccountModal('login');return;}
   const current=async()=>{const r=await sbClient.auth.getUser();return active(g)&&!r.error&&r.data?.user?.id===user.id;};
   const own=await sbClient.rpc('biomedapp_is_current_user_owner');if(own.error||!await current())throw Error();
   if(own.data===true){const aal=await sbClient.auth.mfa.getAuthenticatorAssuranceLevel();if(aal.error||!await current())throw Error();
    if(aal.data?.currentLevel!=='aal2'){say('هذا حساب المالك الأصلي. أكمل التحقق الثنائي لفتح الإدارة.','Canonical owner verified. Complete two-factor authentication.');
     const all=await sbClient.auth.mfa.listFactors();if(all.error||!await current())throw Error();const factors=(all.data?.totp||[]).filter(x=>x.status==='verified'&&/^[0-9a-f-]{36}$/i.test(x.id));
     if(!factors.length){n(out,'p',tr('فعّل التحقق الثنائي في صفحة حساب المالك أولاً.','Set up two-factor authentication in the owner account first.'));return;}
     const factor=n(n(out,'label',tr('عامل التحقق','Authenticator')),'select');factors.forEach((f,i)=>{const o=n(factor,'option',tr('تطبيق التحقق ','Authenticator ')+(i+1));o.value=f.id;});
     const code=n(n(out,'label',tr('رمز المصادقة (٦ أرقام)','Six-digit authenticator code')),'input');code.type='password';code.inputMode='numeric';code.autocomplete='one-time-code';code.maxLength=6;
     btn('تحقق ثم افتح الصلاحيات','Verify and open permissions',async()=>{if(busy||!active(g)||!factors.some(f=>f.id===factor.value)||!/^\d{6}$/.test(code.value))return;busy=true;const v=code.value;code.value='';try{if(!await current())throw Error();const r=await sbClient.auth.mfa.challengeAndVerify({factorId:factor.value,code:v});if(r.error||!await current())throw Error();const verified=await sbClient.auth.mfa.getAuthenticatorAssuranceLevel();if(verified.error||verified.data?.currentLevel!=='aal2'||!await current())throw Error();await refresh();}catch{if(active(g))say('لم يتأكد التحقق. أدخل الرمز الحالي فقط.','Verification not confirmed. Enter the current code.');}finally{if(active(g))busy=false;}});return;
    }
   }
   const role=await sbClient.rpc('bio_rank');if(role.error||!await current())throw Error();const names={student:'طالب',contributor:'مساهم',reviewer:'مراجع علمي',editor:'محرر',content_manager:'مدير المحتوى',super_admin:'مدير رئيسي',owner:'المالك الأصلي'};
   if(!Object.hasOwn(names,role.data)||role.data==='owner'&&own.data!==true)throw Error();
   const rights=await sbClient.rpc('bio_rights',{sections:['0','1','2','3','4','5','6','7','8','9','10','11','12','13','14']});if(rights.error||!rights.data||!await current())throw Error();
   say('تأكدت رتبتك من الخادم: '+names[role.data], 'Server-confirmed rank: '+role.data);
   if(['owner','reviewer','editor','content_manager','super_admin'].includes(role.data)&&rights.data['10']?.view===true&&(rights.data['10']?.review===true||rights.data['10']?.manage===true))btn('فتح مركز الإدارة والمراجعة','Open administration and review',()=>{if(active(g))location.hash='#section=10';});
   btn('العودة إلى أقسام الموسوعة','Return to sections',()=>{if(active(g))location.hash='#section=0';});
  }catch{if(active(g)){out.replaceChildren();say('لم تتأكد صلاحيات الخادم. لا توجد إدارة متاحة حالياً.','Server permissions could not be confirmed. Administration unavailable.');}}
 }
 const route=()=>{void refresh({openLogin:true});if(location.hash==='#account-role')panel.scrollIntoView({block:'start'});};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',route,{once:true});else route();
 window.addEventListener('hashchange',route);
 if(sbClient?.auth?.onAuthStateChange)sbClient.auth.onAuthStateChange(()=>{if(location.hash==='#account-role')setTimeout(()=>void refresh(),0);});
})();
