const materials=Object.freeze({aluminium:69000,steel:200000});
export function beamBending({force,thickness,material}){
 const length=600,width=30,E=materials[material];
 if(!Object.hasOwn(materials,material)||!Number.isFinite(force)||force<0||force>200||!Number.isFinite(thickness)||thickness<10||thickness>35)throw RangeError('outside educational model');
 const I=width*thickness**3/12;
 const deflection=x=>{
  if(!Number.isFinite(x)||x<0||x>length)throw RangeError('outside beam');
  const a=Math.min(x,length-x);
  return force*a*(3*length**2-4*a**2)/(48*E*I);
 };
 return Object.freeze({length,width,thickness,E,I,maxDeflection:deflection(length/2),reaction:force/2,stress:force*length*thickness/(8*I),deflection});
}
