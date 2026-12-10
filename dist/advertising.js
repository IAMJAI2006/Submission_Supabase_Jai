import * as THREE from './vendor/three.module.js';

// Replace these placeholder headlines and captions with approved campaign copy.
export const advertisementAreas = [
 {id:'welcome-plaza',name:'Welcome Plaza',x:-5,z:-2,color:'#ffd16a',headline:'YOUR AD HERE',caption:'Discover something new.'},
 {id:'hospital-walk',name:'Hospital Walk',x:23,z:-7,color:'#ff99b2',headline:'YOUR AD HERE',caption:'Our community grows together.'},
 {id:'hawker-promenade',name:'Hawker Promenade',x:-48,z:4.5,color:'#9fe4cf',headline:'YOUR AD HERE',caption:'Imagine. Create. Explore.'},
 {id:'heartland-square',name:'Heartland Square',x:67,z:8,color:'#bda7f2',headline:'YOUR AD HERE',caption:'Care for our green spaces.'}
];

export function buildAdvertisementAreas(world,{box,group,mesh,bendObject}){
 return advertisementAreas.map(ad=>{
  const g=group(world,ad.x,.12,ad.z);g.name='Advertisement area: '+ad.name;g.userData.advertisementId=ad.id;bendObject(g);g.scale.setScalar(.72);
  box(g,0xe5debf,0,.08,0,5.1,.16,1.25);
  for(const x of [-1.85,1.85]){box(g,0x386575,x,1.8,0,.16,3.6,.18);box(g,0x557e87,x,.22,0,.65,.23,.65);}
  box(g,0x2c5367,0,2.9,0,5.35,2.85,.24);box(g,ad.color,0,4.36,0,5.55,.12,.35);
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;const c=canvas.getContext('2d');
  c.fillStyle='#fffaf0';c.fillRect(0,0,1024,512);c.fillStyle=ad.color;c.fillRect(0,0,1024,96);c.fillRect(0,490,1024,22);
  c.textBaseline='middle';c.textAlign='left';c.fillStyle='#284f62';c.font='700 32px Arial';c.fillText('ADVERTISEMENT AREA',45,49);
  c.textAlign='right';c.font='700 26px Arial';c.fillText('0'+(advertisementAreas.indexOf(ad)+1),978,49);
  c.textAlign='center';c.font='800 82px Arial';c.fillText(ad.headline,512,233,920);c.font='400 35px Arial';c.fillStyle='#64808d';c.fillText(ad.caption,512,325,920);
  c.font='700 24px Arial';c.fillStyle='#92a4a9';c.fillText(ad.name.toUpperCase(),512,430,900);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
  const material=new THREE.MeshBasicMaterial({map:texture});
  for(const side of [-1,1]){const panel=new THREE.Mesh(new THREE.PlaneGeometry(5.08,2.55),material);panel.position.set(0,2.9,side*.132);panel.rotation.y=side<0?Math.PI:0;g.add(panel);}
  // Lamps and a bright trim make the reserved boards easy to spot from the path.
  for(const x of [-1.65,1.65]){box(g,0x386575,x,4.52,.17,.08,.35,.4);box(g,0xffedb1,x,4.43,.35,.55,.1,.24);}
  return g;
 });
}
