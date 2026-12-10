import * as THREE from './vendor/three.module.js';
import {hospitalRoles} from './hospital-data.js?v=18';
export function buildHospital(parent,h){
 const {box,cyl,ball,group,lineBetween,textSign,bench,tree}=h,blockers=[],stations=[],patients=[];
 box(parent,0xb3c8c9,0,-.45,0,38,.8,30);box(parent,0xe8eeee,0,-.02,0,37,.08,29);
 for(let x=-18;x<=18;x+=2)box(parent,0xd4e1e1,x,.026,0,.025,.01,29);
 for(let z=-14;z<=14;z+=2)box(parent,0xd4e1e1,0,.027,z,37,.01,.025);
 box(parent,0x76aaa8,0,.034,0,37,.018,4.3);for(let x=-16;x<18;x+=3)textSign(parent,'›',x,.054,0,.8,.5,'#e0faf2','#76aaa8').rotation.x=-Math.PI/2;
 // Low partitions keep the dollhouse legible from any camera direction.
 for(const z of [-14.5,14.5])box(parent,0xc7dbdc,0,.7,z,37,1.4,.22);
 for(const x of [-18.5,18.5])box(parent,0xc7dbdc,x,.7,0,.22,1.4,29);
 for(const x of [-6,6])for(const z of [-9,9]){box(parent,0xc7dbdc,x,.6,z,.2,1.2,11);blockers.push({x,z,w:.65,d:11});}
 function patient(p,x,z,shirt=0x72aebe){const g=group(p,x,0,z);box(g,0x9baeb4,0,.44,0,2.2,.24,3.55);for(const a of [-.8,.8])for(const b of [-1.3,1.3])cyl(g,0x657c86,a,.2,b,.12,.12,.4,12);box(g,0xfcfcf5,0,.69,0,2.04,.32,3.35);box(g,0xd9e5e7,0,.92,-1.16,1.4,.25,.6);box(g,shirt,0,1,.25,1.6,.3,2.45);ball(g,0xdca781,0,1.1,-1.14,.33,3);for(const a of [-1.1,1.1]){lineBetween(g,[a,.6,-1.4],[a,1.13,-1.4],.06,0xa6b4bb);lineBetween(g,[a,1.13,-1.4],[a,1.13,1.4],.06,0xa6b4bb);}patients.push(g);return g;}
 function screen(p,x,z,text,color='#9fe6d3'){box(p,0x57747e,x,1.8,z,1.7,1.16,.2);textSign(p,text,x,1.82,z+.12,1.53,.72,color,'#18323c');box(p,0x6b8289,x,1.03,z,.1,.6,.1);box(p,0x839da5,x,.7,z,.8,.12,.65);}
 for(const [i,r] of hospitalRoles.entries()){
 const g=group(parent,r.x,0,r.z);box(g,r.color,0,.043,0,10.8,.025,9.1);box(g,0xf1f5ef,0,.065,0,10.35,.025,8.65);
 const signZ=r.z<0?-4.5:4.5;box(g,r.color,0,1.23,signZ,10.8,.65,.15);textSign(g,`${i+1}  ${r.room.toUpperCase()}`,0,1.26,signZ+.12,8.5,.48,'#ffffff',r.color);
 // Clear doorway and station ring face the central corridor.
 const dz=r.z<0?5:-5;for(const x of [-3.75,3.75])box(g,r.color,x,.5,dz,3.3,1,.18);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.8,1,40),new THREE.MeshBasicMaterial({color:0xffd378,side:THREE.DoubleSide}));ring.position.set(r.x,.1,r.standZ);ring.rotation.x=-Math.PI/2;parent.add(ring);
 textSign(parent,String(i+1),r.x,.105,r.standZ,.65,.5,'#345a61','#fff0ac').rotation.x=-Math.PI/2;
 // Friendly member of staff at every station.
 const staff=group(g,-3.9,0,r.z<0?2:-2);cyl(staff,i===2?0x799ebb:0xeaf1ef,0,.85,0,.29,.36,1.08,16);ball(staff,0xc89270,0,1.62,0,.28,3);for(const x of [-.15,.15])box(staff,0x536f7d,x,.25,0,.17,.5,.18);box(staff,r.color,0,1.12,.29,.3,.13,.04);textSign(staff,r.person,0,2.25,0,2.9,.42,'#30545b','#f7faf2');
 let model=group(g);
 if(r.id==='nurse'){patient(model,-1.3,0);screen(model,1.3,-1.2,'♥  —  / min');box(model,0xf7fcf5,3,1.1,0,1.4,.12,1.5);cyl(model,0xa8bdc4,3,.53,0,.08,.08,1.06);box(model,0x5d91aa,3,1.35,.3,.55,.35,.48);}
 if(r.id==='doctor'){patient(model,2,0,0x91b5cb);box(model,0xd9c6a7,-2,1,-1.5,3.4,.16,1.5);screen(model,-2,-1.7,'PATIENT A17');for(let k=0;k<3;k++)box(model,0xffffff,-3+k*.75,1.12,-1,.5,.04,.6);}
 if(r.id==='surgeon'){patient(model,0,0,0x6db2b0);for(const x of [-2,2]){cyl(model,0x859da5,x,1.85,-1.5,.075,.075,3.7);lineBetween(model,[x,3.7,-1.5],[x*.35,3.7,-.5],.06,0x859da5);cyl(model,0xf4f2cc,x*.35,3.62,-.5,.55,.55,.12,24);}screen(model,3,-1.6,'TEAM READY');box(model,0xa8bdc0,-3,1,1,1.5,.15,1);}
 if(r.id==='lab'){box(model,0xf2f7f3,0,1.05,-1,7,.2,2.1);for(const x of [-3,3])box(model,0x94b7b3,x,.5,-1,.3,1,1.8);box(model,0x456578,-1,1.22,-1,.9,.15,.8);lineBetween(model,[-1.25,1.25,-1],[-1.25,2.1,-1.1],.13,0xa3bec6);lineBetween(model,[-1.25,2.1,-1.1],[-.75,2.45,-.8],.16,0x426578);box(model,0x78909b,-1,1.65,-1,.75,.07,.6);for(let j=0;j<6;j++){cyl(model,[0x9d80c4,0xdcac5d,0x6daf9b][j%3],1+j*.34,1.6,-.75,.09,.09,.8,12);}screen(model,2,-1.5,'SAMPLE N24');}
 if(r.id==='therapist'){for(const x of [-1.8,1.8]){for(const z of [-2,2])cyl(model,0x8b9ca1,x,.7,z,.07,.07,1.4);lineBetween(model,[x,1.4,-2],[x,1.4,2],.08,0xbdcacf);}box(model,0x92b8aa,0,.11,0,2.6,.12,5);const person=group(model,0,0,0);cyl(person,0xe5b65d,0,.94,0,.28,.34,.9);ball(person,0xd4a281,0,1.68,0,.29,3);for(const x of [-.17,.17])box(person,0x526d87,x,.35,0,.2,.7,.25);patients.push(person);ball(model,0x8da6c8,3,.65,2,.64,3);bench(model,-3,-2,Math.PI/2);}
 if(r.id==='pharmacy'){box(model,0xc0ced6,0,1.5,2,8,3,.5);for(let y=.5;y<3;y+=.75){box(model,0xf5f7f1,0,y,1.6,8,.1,1);for(let x=-3.5;x<4;x+=.8)box(model,[0xe4b45e,0x879dc3,0xb59cc6][Math.round((x+3.5)/.8)%3],x,y+.28,1.55,.48,.44,.4);}box(model,0xf3f3e6,0,1.1,-1.1,6,.18,1.5);screen(model,2,-1.2,'CHECK LABELS');}
 stations.push({...r,group:g,model,ring});
 }
 textSign(parent,'RAFFLES HOSPITAL · LEARNING WING',0,2.75,-14.48,17,1,'#426970','#edf5f0');
 for(const x of [-17,17]){cyl(parent,0xddd4be,x,.3,0,.48,.35,.6,16);tree(parent,x,0,.5);}
 textSign(parent,'EXIT → PLANET',17.5,.09,0,2.5,.6,'#ffffff','#4f807a').rotation.x=-Math.PI/2;
 return {stations,patients,blocked(x,z){return Math.abs(x)>17.9||Math.abs(z)>13.8||blockers.some(b=>Math.abs(x-b.x)<b.w&&Math.abs(z-b.z)<b.d/2);},effect(id,success=false){const s=stations.find(s=>s.id===id);if(s)s.ring.material.color.set(success?0x76d6a3:0xffd378);},frame(t){for(let i=0;i<patients.length;i++){patients[i].scale.y=1+Math.sin(t*2+i)*.005;}}};
}
