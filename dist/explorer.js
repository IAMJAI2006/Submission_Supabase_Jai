import * as THREE from './vendor/three.module.js';

export const appearanceOptions = {
  skin: [['Peach','#f1c6a7'],['Sand','#dba477'],['Honey','#bd825a'],['Chestnut','#946343'],['Cocoa','#694732'],['Deep brown','#442e28']],
  hairColor: [['Midnight','#252936'],['Chocolate','#55392c'],['Copper','#a6562e'],['Golden','#e2b45d'],['Silver','#c7d2db'],['Purple','#8663d0']],
  shirt: [['Sunshine','#f4be3c'],['Coral','#f37c75'],['Ocean','#52b9e2'],['Meadow','#83c955'],['Lilac','#ac8ade'],['Berry','#d45988']],
  backpack: [['Tangerine','#e78a48'],['Blueberry','#637bcf'],['Mint','#70bd9c'],['Rose','#dc8ca6'],['Lemon','#e9cf66']],
  hair: [['short','Short'],['curls','Curly'],['bob','Bob'],['ponytail','Ponytail'],['none','No hair']],
  accessory: [['none','No accessory'],['glasses','Round glasses'],['cap','Explorer cap']]
};
export const defaultAppearance={skin:0,hairColor:1,shirt:0,backpack:0,hair:'short',accessory:'none'};
export function cleanAppearance(input={}){const result={...defaultAppearance};for(const key of ['skin','hairColor','shirt','backpack'])if(Number.isInteger(input[key])&&input[key]>=0&&input[key]<appearanceOptions[key].length)result[key]=input[key];for(const key of ['hair','accessory'])if(appearanceOptions[key].some(v=>v[0]===input[key]))result[key]=input[key];return result;}
export function readAppearance(){try{return cleanAppearance(JSON.parse(localStorage.getItem('orbit-explorer-v1'))||{});}catch{return {...defaultAppearance};}}
export function saveAppearance(value){const config=cleanAppearance(value);try{localStorage.setItem('orbit-explorer-v1',JSON.stringify(config));}catch{}return config;}
const material=color=>new THREE.MeshStandardMaterial({color,roughness:.78});
function part(g,geo,color,x,y,z,name){const m=new THREE.Mesh(geo,material(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;m.name=name||'';g.add(m);return m;}
const block=(g,c,x,y,z,w,h,d,name)=>part(g,new THREE.BoxGeometry(w,h,d),c,x,y,z,name);
const sphere=(g,c,x,y,z,r,name)=>part(g,new THREE.IcosahedronGeometry(r,2),c,x,y,z,name);
function disposeChildren(g){for(const child of [...g.children]){child.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});g.remove(child);}}
export function createExplorer(config=defaultAppearance){
 const g=new THREE.Group();g.name='Explorer';
 const legL=block(g,'#35566a',-.17,.4,0,.25,.56,.27,'legL');
 const legR=block(g,'#35566a',.17,.4,0,.25,.56,.27,'legR');
 block(g,'#fff2db',-.17,.15,.045,.29,.14,.4,'shoe');block(g,'#fff2db',.17,.15,.045,.29,.14,.4,'shoe');
 block(g,'#f4be3c',0,.98,0,.65,.68,.4,'shirt');
 const armL=block(g,'#f4be3c',-.44,.96,0,.23,.52,.25,'armL');const armR=block(g,'#f4be3c',.44,.96,0,.23,.52,.25,'armR');
 sphere(armL,'#f1c6a7',0,-.28,0,.115,'skin');sphere(armR,'#f1c6a7',0,-.28,0,.115,'skin');
 sphere(g,'#f1c6a7',0,1.63,0,.34,'skin');sphere(g,'#f1c6a7',-.33,1.6,0,.08,'skin');sphere(g,'#f1c6a7',.33,1.6,0,.08,'skin');
 sphere(g,'#273b46',-.12,1.66,.306,.035,'eye');sphere(g,'#273b46',.12,1.66,.306,.035,'eye');
 const smile=part(g,new THREE.TorusGeometry(.09,.015,5,14,Math.PI),'#895847',0,1.54,.323,'smile');smile.rotation.z=Math.PI;
 const badge=part(g,new THREE.OctahedronGeometry(.085,0),'#fff2b6',.17,1.12,.22,'badge');badge.scale.z=.35;
 block(g,'#e78a48',0,.96,-.3,.47,.53,.22,'backpack');block(g,'#fff1c9',0,1.18,-.42,.3,.09,.03,'pack-stripe');
 const hair=new THREE.Group();hair.name='hair';g.add(hair);const gear=new THREE.Group();gear.name='gear';g.add(gear);
 for(const child of g.children){if(['hair','gear'].includes(child.name)){child.scale.setScalar(.82);child.position.y=1.63*.18;}else if(child.position.y>1.45){child.position.sub(new THREE.Vector3(0,1.63,0)).multiplyScalar(.82).add(new THREE.Vector3(0,1.63,0));child.scale.setScalar(.82);}}
 g.userData.limbs={legL,legR,armL,armR};updateExplorer(g,config);return g;
}
export function updateExplorer(g,input){const config=cleanAppearance(input),skin=appearanceOptions.skin[config.skin][1],hair=appearanceOptions.hairColor[config.hairColor][1],shirt=appearanceOptions.shirt[config.shirt][1],pack=appearanceOptions.backpack[config.backpack][1];
 g.traverse(m=>{if(!m.isMesh)return;if(m.name==='skin')m.material.color.set(skin);if(['shirt','armL','armR'].includes(m.name))m.material.color.set(shirt);if(m.name==='backpack')m.material.color.set(pack);});
 const hg=g.getObjectByName('hair');disposeChildren(hg);
 if(config.hair==='short'){block(hg,hair,0,1.89,-.025,.55,.2,.51);block(hg,hair,-.18,1.85,.21,.3,.18,.15);block(hg,hair,0,1.68,-.25,.55,.33,.15);}
 if(config.hair==='curls'){for(let i=0;i<11;i++){const a=i*2.399;const r=i<7?.27:.16;sphere(hg,hair,Math.cos(a)*r,1.9+(i%3)*.04,Math.sin(a)*r-.025,.14);}sphere(hg,hair,-.3,1.7,-.08,.13);sphere(hg,hair,.3,1.7,-.08,.13);}
 if(config.hair==='bob'){block(hg,hair,0,1.89,-.03,.58,.2,.51);block(hg,hair,-.29,1.6,-.06,.16,.5,.45);block(hg,hair,.29,1.6,-.06,.16,.5,.45);block(hg,hair,0,1.57,-.29,.58,.56,.16);}
 if(config.hair==='ponytail'){block(hg,hair,0,1.88,-.025,.54,.2,.5);sphere(hg,hair,0,1.75,-.4,.2);sphere(hg,hair,0,1.5,-.48,.17);sphere(hg,hair,0,1.31,-.48,.13);block(hg,shirt,0,1.65,-.43,.26,.1,.18);}
 const gear=g.getObjectByName('gear');disposeChildren(gear);
 if(config.accessory==='glasses'){for(const x of [-.13,.13])part(gear,new THREE.TorusGeometry(.105,.019,6,24),'#345372',x,1.66,.345);block(gear,'#345372',0,1.66,.35,.075,.025,.02);}
 if(config.accessory==='cap'){const cap=part(gear,new THREE.SphereGeometry(.37,16,8,0,Math.PI*2,0,Math.PI/2),shirt,0,1.83,0);block(gear,shirt,0,1.84,.24,.57,.05,.42);block(gear,'#fff0b9',0,2,.29,.14,.12,.015);}
 g.userData.appearance=config;return config;
}
