const fail = message => { throw new Error(message); };
const text = (value, {max,min=0}) => {
  if(typeof value!=='string')fail('أكمل حقول البيان.');
  const result=value.trim();
  if([...result].length<min||[...result].length>max||/[\p{Cc}\p{Cf}]/u.test(result.replace(/\n/g,'')))fail('راجع طول حقول البيان واحذف المحارف غير الصالحة.');
  return result;
};
export function buildRightsDraft(x){
  if(!['library','project','innovation'].includes(x.section))fail('اختَر القسم.');
  if(!['original','joint','permission'].includes(x.basis))fail('حدّد مصدر الحق.');
  if(!['review_only','request_public'].includes(x.scope)||x.consent!==true)fail('حدّد النطاق وأكّد الإقرار.');
  const title=text(x.title,{max:160,min:2}),credit=text(x.credit,{max:120,min:2});
  const contributors=text(x.contributors,{max:500}),permission_ref=text(x.proof,{max:300});
  if(x.basis==='joint'&&!contributors)fail('دوّن أسماء المساهمين وأدوارهم.');
  if((x.basis!=='original'||contributors)&&!permission_ref)fail('أضف مرجع اتفاق المساهمين أو إذن النشر.');
  return {version:'biomed-publication-rights-draft-v1',status:'unsubmitted',section:x.section,title,credit,
    contributors,basis:x.basis,permission_ref,scope:x.scope,consent_asserted:true,published:false};
}
