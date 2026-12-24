import {beamBending} from './beam-bending-core.mjs';
const get=id=>document.getElementById(id),stage=get('stage');
const nf=new Intl.NumberFormat('ar-IQ',{maximumFractionDigits:3});
let angle=.52,pinned=null,pinnedInputs=null,paint=null,current;
const data=()=>({force:+get('force').value,thickness:+get('height').value,material:get('material').value});
const initial=data();
const show=(id,value,unit)=>{get(id).textContent=nf.format(value)+' '+unit};
function update(){
 const d=data();current=beamBending(d);
 show('forceDisplay',d.force,'نيوتن');show('heightDisplay',d.thickness,'مم');
 show('deflection',current.maxDeflection,'مم');show('reaction',current.reaction,'نيوتن');show('stress',current.stress,'ميغاباسكال');
 if(pinned)get('comparison').textContent='الحالة المثبتة: '+nf.format(pinned.maxDeflection)+' مم · الحالي: '+nf.format(current.maxDeflection)+' مم. هذه مقارنة مؤقتة لا تُحفظ.';
 paint?.(current);
}
for(const id of ['force','height','material'])get(id).addEventListener('input',update);
get('resetInputs').onclick=()=>{
 get('force').value=String(initial.force);get('height').value=String(initial.thickness);get('material').value=initial.material;
 update();get('downloadState').textContent=pinned?'رجعت الإعدادات الأولى وبقيت الحالة المثبّتة للمقارنة.':'رجعت الإعدادات الأولى.';
};
get('pin').onclick=()=>{pinned=current;pinnedInputs=data();get('clear').hidden=false;update()};
get('clear').onclick=()=>{pinned=null;pinnedInputs=null;get('clear').hidden=true;get('comparison').textContent='المقارنة مؤقتة في هذه الصفحة فقط؛ لا تُحفظ ولا تُرسل.';get('pin').focus()};
function resultSnapshot(inputs) {
 const m=beamBending(inputs);
 return {inputs:{forceN:inputs.force,thicknessMm:inputs.thickness,material:inputs.material},
  results:{spanMm:m.length,widthMm:m.width,youngsModulusMPa:m.E,secondMomentMm4:m.I,midspanDeflectionMm:m.maxDeflection,supportReactionPerSideN:m.reaction,maxBendingStressMPa:m.stress}};
}
get('downloadResult').onclick=()=>{
 const notice=get('downloadState');
 let url;
 try{
  const file={schema:'biomedapp.beam-bending-result.v1',usage:'synthetic educational model; not engineering design or clinical guidance',
   model:'simply supported rectangular beam with central point load; linear elastic assumptions',
   current:resultSnapshot(data()),comparison:pinnedInputs?resultSnapshot(pinnedInputs):null};
  url=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)+'\n'],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;link.download='biomedapp-beam-bending-results.json';
  document.body.append(link);
  try{link.click()}finally{link.remove()}
  notice.textContent='أُرسل طلب تنزيل ملف النتائج إلى المتصفح. لم تُرسل بيانات إلى الخادم.';
 }catch{notice.textContent='تعذّر تجهيز ملف النتائج. تبقى القراءات ظاهرة في المختبر.'}
 finally{if(url)setTimeout(()=>URL.revokeObjectURL(url),30000)}
};
for(const [id,step] of [['orbitRight',.25],['orbitLeft',-.25],['orbitReset',0]])get(id).onclick=()=>{angle=step?angle+step:.52;update()};
let dragging=null;
stage.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dragging={id:e.pointerId,x:e.clientX};stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{if(e.pointerId!==dragging?.id)return;angle+=(e.clientX-dragging.x)*.01;dragging.x=e.clientX;update()});
for(const event of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(event,()=>{dragging=null});
function fallback(){
 stage.innerHTML='<svg viewBox="0 0 600 280" aria-hidden="true"><path d="M65 140h470" stroke="#eff9ff" stroke-dasharray="7 6" opacity=".65"/><path d="M75 145l-21 42h42zM525 145l-21 42h42z" fill="#8cadc4"/><path id="arrow2d" d="M300 63v55m-13-13 13 13 13-13" fill="none" stroke="#ffcf77" stroke-width="6"/><path id="bend2d" fill="none" stroke="#5adbc6" stroke-width="10" stroke-linecap="round"/></svg>';
 paint=model=>{let d='';for(let i=0;i<=40;i++){const x=model.length*i/40;d+=(i?'L':'M')+(75+450*i/40)+' '+(140+model.deflection(x)*9)+' ';}get('bend2d').setAttribute('d',d);get('arrow2d').setAttribute('opacity',model.reaction>0?1:0)};
 get('sceneMode').textContent='عرض ثنائي الأبعاد: العرض الثلاثي غير متاح على هذا الجهاز؛ القياسات تعمل.';
 for(const id of ['orbitRight','orbitLeft','orbitReset'])get(id).disabled=true;
 update();
}
update();
try{
 const T=await import('../vendor/three/three.module.min.js');
 const r=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
 r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setClearColor(0x0b2440);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,100);
 scene.add(new T.HemisphereLight(0xd9efff,0x10223a,2.1));
 const key=new T.DirectionalLight(0xffffff,2.2);key.position.set(2,6,4);scene.add(key);
 const mesh=(geometry,color,x,y,z)=>{const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.55}));m.position.set(x,y,z);scene.add(m);return m};
 mesh(new T.BoxGeometry(8,.09,5),0x264a62,0,-1.02,0);
 for(const x of [-3,3]){
  const support=mesh(new T.ConeGeometry(.41,.67,4),0x93b0c6,x,-.54,0);support.rotation.y=Math.PI/4;
  mesh(new T.BoxGeometry(.9,.10,.84),0x7091ab,x,-.91,0);
 }
 const guide=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(-3,0,-.24),new T.Vector3(3,0,-.24)]),new T.LineDashedMaterial({color:0xe6f7ff,dashSize:.19,gapSize:.11}));
 guide.computeLineDistances();scene.add(guide);
 const n=48,verts=new Float32Array((n+1)*12),indices=[];
 for(let k=0;k<n;k++)for(let j=0;j<4;j++){const a=k*4+j,b=k*4+(j+1)%4,c=b+4,d=a+4;indices.push(a,b,c,a,c,d)}
 indices.push(0,2,1,0,3,2,n*4,n*4+1,n*4+2,n*4,n*4+2,n*4+3);
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(verts,3));geo.setIndex(indices);
 const bar=mesh(geo,0x32c6ac,0,0,0);bar.material.side=T.DoubleSide;bar.frustumCulled=false;
 const marker=new T.ArrowHelper(new T.Vector3(0,-1,0),new T.Vector3(0,1,0),.85,0xffd179,.21,.17);scene.add(marker);
 stage.append(r.domElement);
 function refresh(){
  const size=stage.getBoundingClientRect();if(!size.width||!size.height)return;
  r.setSize(size.width,size.height,false);camera.aspect=size.width/size.height;camera.updateProjectionMatrix();
  camera.position.set(Math.sin(angle)*10,5.4,Math.cos(angle)*10);camera.lookAt(0,.05,0);r.render(scene,camera);
 }
 paint=model=>{
  const tall=model.thickness/100;
  for(let i=0;i<=n;i++){
   const x=6*i/n-3,y=-model.deflection(model.length*i/n)*.12;
   const corners=[[y+tall/2,-.15],[y-tall/2,-.15],[y-tall/2,.15],[y+tall/2,.15]];
   corners.forEach(([yy,zz],j)=>verts.set([x,yy,zz],(i*4+j)*3));
  }
  geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();
  marker.position.y=1-current.maxDeflection*.12;marker.visible=current.reaction>0;refresh();
 };
 const observer=new ResizeObserver(refresh);observer.observe(stage);
 r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();observer.disconnect();fallback()},{once:true});
 get('sceneMode').textContent='عرض ثلاثي الأبعاد جاهز. الخط المنقّط مرجع دون حمل.';update();
}catch{fallback()}
