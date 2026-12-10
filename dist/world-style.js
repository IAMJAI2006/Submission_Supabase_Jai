import * as THREE from './vendor/three.module.js';

// Subtle surface detail keeps the globe readable as a miniature city.
function grainTexture(base,seed=1,paving=false){
 const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');let value=seed;
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){value=(Math.imul(value,1664525)+1013904223)>>>0;const n=(value/4294967296-.5)*16;ctx.fillStyle=`rgb(${base[0]+n},${base[1]+n},${base[2]+n})`;ctx.fillRect(x,y,1,1);}
 if(paving){ctx.fillStyle='#5f66653b';for(let i=0;i<128;i+=32){ctx.fillRect(0,i,128,1);ctx.fillRect(i,0,1,128);}}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(paving?1:36,paving?1:18);return t;
}
export function refineWorldMaterials(world){
 const grass=grainTexture([196,209,170],21),water=grainTexture([183,208,218],89),paving=grainTexture([218,216,207],44,true);
 const greens=new Set([0x3bae50,0x8ddd48,0x51c348,0x138c71,0x32b87a,0x65c73f,0xa1dd52,0x72cc45,0x8bd747,0x80d348,0x77cd48,0x9ed965,0xc6e18f,0x9bd965,0x99d85d,0x9ce273]);
 const terrain=new Set([0x72cc45,0x8bd747,0x80d348,0x77cd48,0x9ed965,0xc6e18f,0x9bd965,0x99d85d]);
 const sand=new Set([0xf9d37b,0xf7ce73,0xffd87d,0xffdc8b,0xffd795]);
 const glass=new Set([0x309eae,0x6b9696,0x4e898f,0x71979b,0x698f8c,0xa8dbed,0x7bcbe6,0x4b849d,0x355d69,0x5f9fbb,0x607f8d,0x78939b]);
 const palette=new Map([[0xffcfda,0xf0efe8],[0xffe6e8,0xf2f2ec],[0xff7388,0x987d80],[0xff92a0,0xc3bbb3],[0x80b6e6,0xd4d8d6],[0x77acec,0xadbcc2],[0xa3cafa,0xc8d1d2],[0x5abb96,0x758774],[0x25856a,0x4e635a],[0xd8c4f5,0xe5dfd0],[0xa974dc,0x657d82],[0xc392ef,0xa4b4b2],[0xff8133,0xc86937],[0xff7133,0xb65d32],[0xffa229,0xd0d5d2],[0xfaf2d7,0xe9e7db],[0xffa6ca,0x6d8f5d],[0xdec0ff,0x809866],[0xffeed0,0xc9c8b9],[0xffe4a0,0xc6c3b7],[0xffe8b5,0xc9cbc3]]);
 const seen=new Set();
 world.traverse(o=>{if(!o.isMesh||!o.material?.color||o.material.isMeshBasicMaterial)return;const m=o.material;if(seen.has(m))return;seen.add(m);const c=m.color.getHex();
  if(terrain.has(c)){m.color.setHex(0x819966);m.map=grass;m.roughness=1;}
  else if(greens.has(c)){m.color.setHex([0x456d48,0x638153,0x55764b][c%3]);m.roughness=.96;}
  else if(sand.has(c)){m.color.setHex(0xa9987b);m.roughness=1;}
  else if(glass.has(c)){m.color.setHex(0x607f8d);m.metalness=.4;m.roughness=.22;}
  else if(c===0x17b8da){m.color.setHex(0x397386);m.map=water;m.roughness=.27;m.metalness=.25;}
  else if(palette.has(c))m.color.setHex(palette.get(c));
  if(c===0xffe8b5||c===0xffe4a0){m.map=paving;m.roughness=.93;}
  m.needsUpdate=true;
 });
 // Curved terrain needs stable surface coordinates for the grass grain.
 world.traverse(o=>{if(!o.isMesh||!o.geometry?.attributes?.position||o.geometry.attributes.uv||o.material.map!==grass)return;const pos=o.geometry.attributes.position,uv=[];for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i)+28,z=pos.getZ(i),r=Math.hypot(x,y,z);uv.push((Math.atan2(x,y)+Math.PI)/(Math.PI*2),(Math.asin(Math.max(-1,Math.min(1,z/r)))+Math.PI/2)/Math.PI);}o.geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));});
}
