/* Fixed QR Model 2, version 6-L, byte mode, mask 0; no network or third-party service. */
(function(global){
 'use strict';
 const size=41, dataLen=136, blockLen=68, eccLen=18;
 const gf=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);if((y>>>i)&1)z^=x;}return z;};
 function divisor(){const r=Array(eccLen).fill(0);r[eccLen-1]=1;let root=1;for(let i=0;i<eccLen;i++){for(let j=0;j<eccLen;j++){r[j]=gf(r[j],root);if(j+1<eccLen)r[j]^=r[j+1];}root=gf(root,2);}return r;}
 function remainder(data){let r=Array(eccLen).fill(0),d=divisor();for(const b of data){const factor=b^r.shift();r.push(0);for(let j=0;j<eccLen;j++)r[j]^=gf(d[j],factor);}return r;}
 function matrix(value){
  if(typeof value!=='string')throw Error('QR text required');
  const bytes=[...new TextEncoder().encode(value)];if(bytes.length>134)throw Error('QR verification URL too long');
  let bits=[];const push=(n,count)=>{for(let i=count-1;i>=0;i--)bits.push((n>>>i)&1);};push(4,4);push(bytes.length,8);bytes.forEach(b=>push(b,8));push(0,Math.min(4,dataLen*8-bits.length));while(bits.length%8)bits.push(0);
  const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));while(data.length<dataLen)data.push(data.length===0?0xec:((data.length-bits.length/8)%2===0?0xec:0x11));
  const d=[data.slice(0,blockLen),data.slice(blockLen)],e=d.map(remainder),all=[];for(let j=0;j<blockLen;j++)for(const b of d)all.push(b[j]);for(let j=0;j<eccLen;j++)for(const b of e)all.push(b[j]);
  const m=Array.from({length:size},()=>Array(size).fill(false)),fixed=Array.from({length:size},()=>Array(size).fill(false));
  function set(x,y,v){if(x>=0&&x<size&&y>=0&&y<size){m[y][x]=!!v;fixed[y][x]=true;}}
  for(let i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
  for(const [cx,cy] of [[3,3],[size-4,3],[3,size-4]])for(let dx=-4;dx<=4;dx++)for(let dy=-4;dy<=4;dy++){const n=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,n!==2&&n!==4);}
  for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++)set(34+dx,34+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  // Format BCH error correction (L=01, mask=000), fixed dark module.
  let bch=8;for(let i=0;i<10;i++)bch=(bch<<1)^((bch>>>9)*0x537);const format=((8<<10)|bch)^0x5412;
  const fb=i=>((format>>>i)&1)!==0;
  for(let i=0;i<=5;i++)set(8,i,fb(i));set(8,7,fb(6));set(8,8,fb(7));set(7,8,fb(8));for(let i=9;i<15;i++)set(14-i,8,fb(i));
  for(let i=0;i<8;i++)set(size-1-i,8,fb(i));for(let i=8;i<15;i++)set(8,size-15+i,fb(i));set(8,size-8,true);
  let ix=0;for(let right=size-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<size;v++){const y=((right+1)&2)===0?size-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(fixed[y][x])continue;const bit=ix<all.length*8?((all[ix>>>3]>>>(7-(ix&7)))&1)!==0:false;m[y][x]=bit!==((x+y)%2===0);ix++;}}}
  if(ix!==all.length*8+7)throw Error('QR module layout mismatch');return m;
 }
 function svg(value){const mat=matrix(value),path=[];for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(mat[y][x])path.push('M'+(x+4)+','+(y+4)+'h1v1h-1z');return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" width="196" height="196" shape-rendering="crispEdges" aria-label="QR"><rect width="49" height="49" fill="#fff"/><path fill="#000" d="'+path.join('')+'"/></svg>';}
 global.BiomedUniversityAwardQR=Object.freeze({matrix,svg});
})(typeof window==='undefined'?globalThis:window);
