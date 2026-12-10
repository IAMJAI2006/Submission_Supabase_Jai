import * as THREE from './vendor/three.module.js';
import {createExplorer} from './explorer.js?v=18';
import {arcadeGames} from './arcade.js?v=18';
import {buildAdvertisementAreas} from './advertising.js?v=18';
import {buildSingapore} from './singapore.js?v=18';
import {friends} from './friends.js?v=18';
export const huntItems=[
 {id:'lost_backpack',name:'Ravi’s blue backpack',icon:'🎒',owner:'pip',x:15,z:3,clue:'Beside the flower beds on the trail east of Welcome Plaza.'},
 {id:'golden_watering_can',name:'Mei’s golden watering can',icon:'🌼',owner:'bea',x:64,z:-4,clue:'In the little garden just east of the Wellness Pavilion.'},
 {id:'missing_sheet_music',name:'Arif’s sheet music',icon:'🎼',owner:'finn',x:-65,z:8,clue:'Near the picnic blanket on the path to First Future Bank.'}
];
export const raceGates=[{x:16,z:3},{x:29,z:0},{x:38,z:6},{x:30,z:17},{x:20,z:21}];
export function buildPlanetPark(world,scene,h){
 const {box,cyl,ball,group,mesh,lineBetween,textSign,landPatch,bendObject,surface,surfaceNormal,tree}=h;
 const palettes=[0xff8fad,0xffd05b,0x9ce273,0x79d6e3,0xb89af7],animated=[],residents=[],items=[],gates=[],attractions=[];
 function anchor(x,z,y=0){const g=group(world,x,y,z);bendObject(g);return g;}
 function flowers(x,z,seed){const g=anchor(x,z);for(let j=0;j<3;j++){const px=Math.sin(seed+j*2.4)*.55,pz=Math.cos(seed+j*2.4)*.55,head=.3+(j%3)*.08;cyl(g,0x438641,px,head/2,pz,.025,.03,head,5);for(let p=0;p<4;p++)ball(g,palettes[seed%5],px+Math.sin(p*1.5708)*.1,head,pz+Math.cos(p*1.5708)*.1,.08,0);ball(g,0xfff1a7,px,head+.04,pz,.065,0);}}
 for(let i=0;i<40;i++){const x=-83+i*4.2,z=(i%2?1:-1)*(2.7+Math.sin(i*.6)*.45);flowers(x,z,i);}
 for(const a of arcadeGames){landPatch(world,0xffd87d,7.3,.07,a.x,a.z);landPatch(world,a.id==='melody'?0xc6e18f:0x9ed965,6.8,.1,a.x,a.z);const g=anchor(a.x,a.z);attractions.push({...a,group:g});
  const pad=cyl(g,0xffeed0,0,.14,0,2.5,2.6,.18,32);pad.castShadow=false;
  for(const x of [-2.5,2.5]){cyl(g,0xfaf3db,x,1.6,-1.5,.09,.09,3.2,8);box(g,a.color,x,3,-1.5,.9,.6,.1);}
  textSign(g,a.name.toUpperCase(),0,3.05,-1.5,3.7,.65,'#284b63',a.color);
  if(a.id==='sprint'){for(const x of [-1.5,1.5])box(g,0xffc84f,x,1.25,0,.3,2.5,.3);for(let i=0;i<8;i++)box(g,i%2?0x3b5b79:0xffffff,-1.4+i*.4,2.55,0,.4,.35,.25);const star=mesh(new THREE.OctahedronGeometry(.5,0),0xffd457,g,0,3.2,0);animated.push({type:'star',obj:star});}
  if(a.id==='stack'){for(let i=0;i<5;i++)box(g,palettes[i],Math.sin(i*2)*.3,.4+i*.55,0,1.65-i*.17,.52,1.15);}
  if(a.id==='melody'){for(let i=0;i<4;i++){const p=cyl(g,palettes[i],(i%2-.5)*1.6,.3,(Math.floor(i/2)-.5)*1.6,.56,.62,.32,16);animated.push({type:'pad',obj:p,seed:i});}for(const x of [-2,2]){box(g,0x485884,x,.8,1, .65,1.5,.65);const s=cyl(g,0xb4a7ed,x,.8,1.34,.22,.22,.06,16);s.rotation.x=Math.PI/2;}}
  if(a.id==='catch'){box(g,0xffd17a,0,.6,0,2.3,1.1,1.3);for(let i=0;i<4;i++)box(g,i%2?0xfffbdf:0xf49b7b,-.9+i*.6,2.25,0,.6,.15,1.7);for(const x of [-1.15,1.15])cyl(g,0xf7edce,x,1.3,-.5,.06,.06,2.6,8);for(let i=0;i<9;i++)ball(g,[0xffa444,0xf87583,0xd5e676][i%3],-.8+(i%3)*.75,1.28,-.35+Math.floor(i/3)*.35,.22,1);}
  for(let i=0;i<6;i++)flowers(a.x+Math.cos(i)*5.3,a.z+Math.sin(i)*5.3,i+4);
 }
 const singapore=buildSingapore(world,h);
 const advertisementBoards=buildAdvertisementAreas(world,h);
 // Keep carnival colour at the playground; the main streets stay clear.
 const arch=anchor(-12,20);arch.scale.setScalar(.52);for(let i=0;i<5;i++)mesh(new THREE.TorusGeometry(3.6-i*.21,.115,8,48,Math.PI),[0xc97871,0xd3a769,0xc5bf78,0x76a68b,0x689aaa][i],arch);
 const cloudMat=new THREE.MeshStandardMaterial({color:0xf1fbff,transparent:true,opacity:.77,depthWrite:false,roughness:1});
 for(let i=0;i<5;i++){const x=-80+i*34,z=(i%2?1:-1)*(29+(i%3)*3),g=anchor(x,z,2.7);for(let j=0;j<4;j++){const p=ball(g,0xffffff,(j-1.5)*1.1,.3+Math.sin(j)*.3,0,1.1+(j%2)*.3,1);p.scale.set(1.5,.55,1);p.material=cloudMat;p.castShadow=false;}animated.push({type:'cloud',obj:g,x,z,seed:i});}
 for(let i=0;i<5;i++){const x=-78+i*32,z=(i%2?1:-1)*10.5,g=anchor(x,z);cyl(g,0x855c55,0,1.1,0,.13,.2,2.2,6);for(let j=0;j<4;j++)ball(g,i%2?0xffa6ca:0xdec0ff,Math.sin(j*2)*.55,2.4+j%2*.5,Math.cos(j*2)*.55,.95,1);}
 // Picnic stops, sailing boats, and gently turning windmills reward looking around.
 for(const [x,z] of [[-65,8],[27,8],[65,-3]]){const g=anchor(x,z);box(g,0xffa9ad,0,.12,0,2.5,.06,1.9);for(let i=0;i<4;i++)box(g,0xfff0d9,-.9+i*.6,.16,0,.06,.02,1.9);cyl(g,0xe5b878,.6,.35,.2,.3,.28,.4,12);}
 for(let i=0;i<5;i++){const x=-74+i*34,z=(i%2?1:-1)*35,g=anchor(x,z,-.02);const hull=box(g,palettes[i],0,.3,0,2,.35,.9);hull.rotation.z=.06;cyl(g,0xf2dfbb,0,1.2,0,.04,.04,2,7);const sail=mesh(new THREE.ConeGeometry(.9,1.5,3),0xfff4da,g,.15,1.45,0);sail.scale.z=.08;animated.push({type:'boat',obj:g,x,z,seed:i});}
 for(const x of [70,-74]){const g=anchor(x,-4);cyl(g,0xfff5dc,0,1.7,0,.15,.3,3.4,10);const blades=group(g,0,3.5,.1);for(let i=0;i<3;i++){const blade=group(blades,0,0,0);blade.rotation.z=i*Math.PI*2/3;box(blade,0xc2edf0,0,.95,0,.27,1.85,.1);}ball(g,0xf5c66e,0,3.5,.2,.22,1);animated.push({type:'wind',obj:blades});}
 for(let i=0;i<friends.length;i++){const f=friends[i],root=anchor(f.x,f.z,.1),person=createExplorer({skin:i%6,shirt:i%6,hairColor:i%6,backpack:i%5,hair:['curls','bob','ponytail','short'][i%4],accessory:i%3===0?'cap':i%3===1?'glasses':'none'});root.add(person);textSign(root,f.name+'  •••',0,2.6,0,1.8,.52,'#284765',f.color);residents.push({...f,root,person,homeX:f.x,homeZ:f.z});}
 for(const item of huntItems){const g=anchor(item.x,item.z),spin=group(g,0,1,0);if(item.owner==='pip'){box(spin,0x4b88e8,0,.3,0,.7,.85,.4);box(spin,0x8bbefa,0,.16,.22,.5,.3,.15);const handle=mesh(new THREE.TorusGeometry(.16,.04,6,14,Math.PI),0x3263b2,spin,0,.83,0);}else if(item.owner==='bea'){cyl(spin,0xffcc4b,0,.3,0,.3,.3,.55,12);lineBetween(spin,[.2,.3,0],[.7,.7,0],.1,0xffdf72);mesh(new THREE.TorusGeometry(.3,.045,6,18),0xefac35,spin,-.15,.5,0);}else{box(spin,0xfff2da,0,.4,0,.7,.85,.08);textSign(spin,'♫',0,.4,.05,.5,.6,'#7059ac','#fff2da');}const halo=mesh(new THREE.TorusGeometry(.65,.055,6,32),0xffe374,g,0,.2,0);halo.rotation.x=Math.PI/2;g.visible=false;items.push({...item,group:g,spin});}
 for(const point of raceGates){landPatch(world,0xffdc8b,7.1,.065,point.x,point.z);landPatch(world,0x9bd965,6.5,.1,point.x,point.z);}
 for(let i=0;i<raceGates.length;i++){const p=raceGates[i],g=anchor(p.x,p.z),ring=mesh(new THREE.TorusGeometry(1.35,.14,8,40),0xffd25c,g,0,1.6,0);ring.material=new THREE.MeshStandardMaterial({color:0xffd25c,emissive:0xffc148,emissiveIntensity:.4});textSign(g,String(i+1),0,3.45,0,1,.7,'#4f431d','#ffe59a');const star=mesh(new THREE.OctahedronGeometry(.38,0),0xffffb3,g,0,1.6,0);g.visible=false;gates.push({...p,group:g,ring,star});}
 function update(time,dt,player,paused=false){singapore.update(time);const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduced){for(const a of animated){if(a.type==='wheel'){a.obj.rotation.z=time*.13;for(const car of a.cars)car.rotation.z=-a.obj.rotation.z;}if(a.type==='wind')a.obj.rotation.z=time*.7;if(a.type==='star')a.obj.rotation.y=time*.7;if(a.type==='balloon')a.obj.position.copy(surface(a.x,a.z,a.height+Math.sin(time*.6+a.seed)*.5));if(a.type==='cloud')a.obj.position.copy(surface(a.x+Math.sin(time*.04+a.seed)*1.7,a.z,2.7));if(a.type==='boat')a.obj.position.copy(surface(a.x,a.z,.05+Math.sin(time*1.3+a.seed)*.08));if(a.type==='pad')a.obj.scale.y=1+Math.max(0,Math.sin(time*2.3+a.seed))* .15;}}
  for(let i=0;i<residents.length;i++){const r=residents[i],distance=Math.hypot(player.x-r.x,player.z-r.z),near=distance<4.5;if(!paused&&!near&&!reduced){r.x=r.homeX+Math.sin(time*.24+i)*.8;r.z=r.homeZ+Math.cos(time*.24+i)*.55;r.person.rotation.y=Math.atan2(Math.cos(time*.24+i),-Math.sin(time*.24+i));}else if(near)r.person.rotation.y=Math.atan2(player.x-r.x,player.z-r.z);r.root.position.copy(surface(r.x,r.z,.13));r.root.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),surfaceNormal(r.x,r.z));const limbs=r.person.userData.limbs;limbs.legL.rotation.x=limbs.armR.rotation.x=near||paused||reduced?0:Math.sin(time*5+i)*.24;limbs.legR.rotation.x=limbs.armL.rotation.x=-limbs.legL.rotation.x;limbs.armR.rotation.z=near&&!reduced?-.8+Math.sin(time*4+i)*.24:0;}
  for(const item of items)if(item.group.visible&&!reduced){item.spin.rotation.y=time;item.spin.position.y=1+Math.sin(time*2)*.16;}
  for(const gate of gates)if(gate.group.visible&&!reduced)gate.star.rotation.y=time*1.5;
 }
 return {residents,items,gates,attractions,places:singapore.places,advertisementBoards,update};
}
