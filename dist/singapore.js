import * as THREE from './vendor/three.module.js';
export const singaporePlaces=[
 {id:'merlion',name:'Merlion Park',icon:'🦁',color:'#9ee9f2',x:1,z:12,modelX:1,modelZ:16,tag:'MEET OUR WATER-SPOUTING ICON',fact:'A lion’s head and a fish’s body: the Merlion brings together the Lion City and Singapore’s fishing-village roots.',look:'Can you spot the fish scales and the water splashing from its mouth?',source:'https://www.visitsingapore.com/see-do-singapore/recreation-leisure/viewpoints/merlion-park/'},
 {id:'flyer',name:'Singapore Flyer',icon:'🎡',color:'#ffc987',x:-16,z:-7,modelX:-16,modelZ:-12,tag:'A NEW VIEW OF THE CITY',fact:'The Singapore Flyer is a giant observation wheel. People ride in enclosed capsules to see the city from above.',look:'Watch the wheel turn. The passenger capsules stay upright!',source:'https://www.singaporeflyer.com/en'},
 {id:'mbs',name:'Marina Bay Sands',icon:'🏙️',color:'#9acfff',x:-36,z:-8,modelX:-36,modelZ:-14,tag:'THREE TOWERS, ONE SKYLINE',fact:'Marina Bay Sands has three hotel towers joined by the Sands SkyPark high above the ground.',look:'Find all three towers and the long, boat-shaped roof that joins them.',source:'https://www.marinabaysands.com/guides/exceptional-experiences/marina-bay-sands-architecture.html'},
 {id:'dragon',name:'Dragon Playground',icon:'🐉',color:'#ffbf81',x:-12,z:12,modelX:-12,modelZ:17,tag:'PLAYTIME IN TOA PAYOH',fact:'The dragon playground in Toa Payoh has a colourful mosaic head and a long body that children can climb through.',look:'Find the orange dragon, its curly eyes, and the rainbow climbing hoops.',source:'https://www.roots.gov.sg/places/places-landing/Places/landmarks/Toa-Payoh-Heritage-Trail/Toa-Payoh-Dragon-Playground'},
 {id:'hdb',name:'HDB Neighbourhood',icon:'🏘️',color:'#d3b8ff',x:61,z:10,modelX:61,modelZ:16,tag:'HOME, SWEET HEARTLAND',fact:'Many HDB blocks have sheltered spaces called void decks where neighbours can meet.',look:'Look for the block numbers, open ground floors, and neighbours’ windows.',source:'https://www.hdb.gov.sg/hdb-pulse/news/2022/community-week-2022'},
 {id:'hawker',name:'Hawker Centre',icon:'🍜',color:'#ffbba7',x:-44,z:8,modelX:-44,modelZ:12,tag:'A TABLE FOR EVERYONE',fact:'A hawker centre is a shared eating place with many food stalls. Singapore’s hawker culture celebrates food and community.',look:'Spot chicken rice, roti prata, and nasi lemak stalls. What would you choose?',source:'https://www.roots.gov.sg/ich-landing/ich/hawker-culture'},
 {id:'shophouses',name:'Heritage Shophouses',icon:'🌺',color:'#ffaed6',x:-72,z:-8,modelX:-72,modelZ:-13,tag:'COLOURFUL KATONG & JOO CHIAT',fact:'Katong and Joo Chiat are known for colourful shophouses and Peranakan heritage, including decorative tiles and beautiful facades.',look:'Find the shuttered windows, flower tiles, and sheltered walkway.',source:'https://www.visitsingapore.com/neighbourhood/featured-neighbourhood/katong-joo-chiat/shophouses-koon-seng-road/'},
 {id:'supertrees',name:'Supertree Grove',icon:'🌳',color:'#c8aaff',x:28,z:-21,modelX:28,modelZ:-27,tag:'A GARDEN REACHING FOR THE SKY',fact:'The Supertrees at Gardens by the Bay are tall garden structures covered with living plants.',look:'Follow the sky walkway and watch the purple canopies sparkle.',source:'https://www.gardensbythebay.com.sg/en/learn-with-us/explore-resources/articles/supertree-grove-and-supertree-observatory.html'}
];
export function buildSingapore(world,h){
 const {box,cyl,ball,group,mesh,lineBetween,textSign,landPatch,bendObject,surface}=h,animated=[];
 const anchor=(x,z)=>{const g=group(world,x,0,z);bendObject(g);return g;};
 const tube=(g,points,r,color)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),32,r,8,false),color,g);
 const places=singaporePlaces.map(p=>{landPatch(world,0xffd795,8.2,.075,p.modelX,p.modelZ);landPatch(world,0x99d85d,7.6,.105,p.modelX,p.modelZ);const g=anchor(p.modelX,p.modelZ);g.name='Singapore: '+p.name;
  const stop=anchor(p.x,p.z);cyl(stop,0xfff2c9,0,.17,0,.85,.9,.18,24);const ring=mesh(new THREE.TorusGeometry(.85,.055,6,24),0xf76d77,stop,0,.3,0);ring.rotation.x=Math.PI/2;textSign(stop,p.name,0,1.15,-.6,3,.55,'#295366',p.color);
  if(p.id==='merlion'){
   cyl(g,0xb9c2c1,0,.23,0,3,3.2,.46,64);cyl(g,0x569cac,0,.48,0,2.77,2.77,.055,64);
   const lion=group(g,0,.52,-.45,.24),stone=0xf1f0e8;
   const profile=[[.78,0],[.95,.25],[.86,.75],[.7,1.35],[.52,1.95],[.43,2.5],[.45,2.8]].map(p=>new THREE.Vector2(...p));const body=mesh(new THREE.LatheGeometry(profile,40),stone,lion);body.scale.z=.85;
   const tail=tube(lion,[[0,.3,-.3],[0,.32,-1],[0,.55,-1.6],[0,.95,-1.9]],.26,stone);const fin=mesh(new THREE.ConeGeometry(.46,.7,3),stone,lion,0,1.11,-1.93);fin.rotation.x=-.6;fin.scale.z=.2;
   for(let row=0;row<5;row++)for(let i=0;i<9;i++){const a=i/9*Math.PI*2+row*.32,r=.89-row*.09;const scale=mesh(new THREE.TorusGeometry(.18,.025,5,12,Math.PI),0xd8d9d3,lion,Math.sin(a)*r,.4+row*.37,Math.cos(a)*r*.85);scale.rotation.y=a;scale.rotation.z=Math.PI;}
   const mane=mesh(new THREE.SphereGeometry(.84,24,18),0xe3e5df,lion,0,3.08,-.06);mane.scale.set(.9,1.15,.62);
   for(let i=0;i<12;i++){const a=i/12*Math.PI*2;tube(lion,[[Math.cos(a)*.43,3.18+Math.sin(a)*.46,.33],[Math.cos(a)*.66,3.12+Math.sin(a)*.71,.23],[Math.cos(a)*.58,2.98+Math.sin(a)*.84,-.02]],.065,stone);}
   const head=mesh(new THREE.SphereGeometry(.57,24,20),stone,lion,0,3.3,.25);head.scale.set(1,1.1,1);
   for(const x of [-.44,.44]){const ear=mesh(new THREE.ConeGeometry(.18,.35,5),stone,lion,x,3.86,.15);ear.rotation.z=x<0?.3:-.3;}
   for(const x of [-.23,.23]){const brow=box(lion,0xdbded8,x,3.48,.79,.3,.08,.06);brow.rotation.z=x<0?-.15:.15;const eye=ball(lion,0x63716e,x,3.42,.81,.05,2);eye.scale.y=.55;}
   const snout=mesh(new THREE.SphereGeometry(.36,24,16),stone,lion,0,3.08,.76);snout.scale.set(1,.64,1.4);box(lion,0xaeb6b1,0,3.21,1.09,.23,.09,.11);box(lion,0x667978,0,2.97,1.11,.26,.09,.045);
   tube(lion,[[0,2.96,1.15],[0,3.04,1.75],[0,2.66,2.45],[0,1.55,3.03],[0,.1,3.4]],.075,0xa6d5df);
   for(let i=0;i<9;i++){const drop=ball(lion,0xd9eff2,0,0,0,.075,2);animated.push({type:'water',obj:drop,seed:i/9});}
   textSign(g,'MERLION PARK',0,.6,3.03,3.1,.36,'#34545c','#e1e7e1');
  }
  if(p.id==='mbs'){
   box(g,0xc6ccc6,0,.23,0,11.3,.45,4.7);
   for(const x of [-3.45,0,3.45]){const tower=group(g,x,.45,0);const geometry=new THREE.BoxGeometry(2.12,8.6,2.5,1,20,1),positions=geometry.attributes.position;
    for(let i=0;i<positions.count;i++){const t=(positions.getY(i)+4.3)/8.6;positions.setZ(i,positions.getZ(i)+.65*(1-t)*(1-t));}geometry.computeVertexNormals();mesh(geometry,0x607f8d,tower,0,4.3,0);
    for(let floor=0;floor<20;floor++){const y=.2+floor*.435,t=y/8.6,z=.65*(1-t)*(1-t);box(tower,0xbccaca,0,y,z+1.265,2.16,.058,.06);box(tower,0xbccaca,0,y,z-1.265,2.16,.058,.06);}
    for(const side of [-1,1]){box(tower,0xe2e6e1,side*1.09,4.4,.26,.13,8.8,2.65);for(let col=0;col<5;col++)lineBetween(tower,[-.82+col*.41,.2,1.88],[-.82+col*.41,8.6,1.27],.02,0xa2b5bb);}
   }
   const roof=new THREE.Shape();roof.moveTo(-6.5,0);roof.bezierCurveTo(-5.7,-1.8,4.3,-1.9,6.3,-.45);roof.quadraticCurveTo(7.3,0,6.3,.45);roof.bezierCurveTo(4.3,1.9,-5.7,1.8,-6.5,0);
   const deck=mesh(new THREE.ExtrudeGeometry(roof,{depth:.35,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.08,bevelThickness:.08}),0xd4d3c6,g,0,9.1,0);deck.rotation.x=-Math.PI/2;
   box(g,0x899a7b,0,9.49,-.1,10.8,.09,2.1);box(g,0x5c9eab,0,9.57,.47,8.4,.04,.73);for(const side of [-1,1])lineBetween(g,[-5.4,9.77,side*1.19],[5.4,9.77,side*1.19],.025,0xb7c5c3);
   for(let x=-4.4;x<=4.4;x+=1.1){cyl(g,0x84715b,x,9.98,-.65,.04,.06,.9,8);const crown=ball(g,0x53714c,x,10.42,-.65,.31,2);crown.scale.set(1.2,.5,1.1);}
   textSign(g,'MARINA BAY SANDS',0,.77,2.38,7.3,.5,'#334d58','#e9ebe5');g.scale.setScalar(1.08);
  }
  if(p.id==='flyer'){
   box(g,0xdbeaf2,0,.3,0,6.3,.6,3);for(const z of [-.7,.7])for(const x of [-2.1,2.1])lineBetween(g,[x,.4,z],[0,4.8,z*.4],.17,0xf4f4eb);
   const wheel=group(g,0,4.8,0),cars=[];for(const z of [-.24,.24])mesh(new THREE.TorusGeometry(3.8,.09,6,64),0xf3f3eb,wheel,0,0,z);
   for(let i=0;i<28;i++){const a=i/28*Math.PI*2,x=Math.cos(a)*3.8,y=Math.sin(a)*3.8;lineBetween(wheel,[0,0,0],[x,y,0],.034,0xecf0ea);const car=group(wheel,x,y,0);box(car,0x7bcbe6,0,-.14,0,.72,.43,.64);box(car,0xffffff,0,.11,0,.84,.1,.7);box(car,0xe3eeee,0,-.4,0,.84,.1,.7);for(const x of [-.3,.3])box(car,0xe8f5f4,x,-.13,.34,.035,.42,.03);cars.push(car);}ball(wheel,0xf18088,0,0,.25,.32,1);animated.push({type:'wheel',obj:wheel,cars});
  }
  if(p.id==='hdb'){
   for(let i=0;i<3;i++){const t=group(g,(i-1)*3.8,0,i===1?-1:.5),accent=[0xa79682,0x9aa9aa,0x7d9b92][i];
    for(const x of [-1.3,0,1.3])box(t,0xfff5df,x,.75,0,.28,1.5,2.1);box(t,0xe6e8e1,0,4,0,3.35,5.1,2.1);box(t,accent,-1.25,4.1,0,.55,5.3,2.23);box(t,accent,0,6.65,0,3.55,.28,2.3);
    for(let row=0;row<5;row++){const y=2+row*.92;box(t,accent,0,y-.37,1.09,3.1,.1,.08);for(let col=0;col<3;col++){const x=-.7+col*.88;box(t,0x4b849d,x,y,1.09,.56,.55,.06);box(t,0xe7fbff,x,y+.26,1.14,.6,.045,.035);}}
    t.scale.y=1.3;for(let floor=0;floor<5;floor++){const y=1.62+floor*.92;box(t,0xb5beb7,0,y,-1.15,3.2,.1,.45);lineBetween(t,[-1.5,y+.36,-1.34],[1.5,y+.36,-1.34],.035,0x7f928c);}textSign(t,String(101+i),-1.23,5.8,1.14,.51,.46,'#375c79','#fff5df');textSign(t,'VOID DECK',0,.9,1.1,2,.3);box(t,accent,.5,.35,.6,1,.18,.3);
   }
  }
  if(p.id==='dragon'){
   cyl(g,0xf1d4a7,0,.18,0,5.2,5.2,.28,40);
   const head=group(g,-2.3,0,0);box(head,0xf7a149,0,2.3,0,1.6,3.4,1.05);box(head,0xf39837,.68,3.5,0,2.4,1.35,1.22);box(head,0xf4aa53,1.6,2.99,0,1.1,.4,1.24);box(head,0xa9542f,1.55,3.26,0,1.25,.18,1.29);
   for(const z of [-.66,.66]){const eye=mesh(new THREE.TorusGeometry(.29,.1,7,20),0xfcf4d0,head,.3,3.76,z);ball(head,0x344a50,.34,3.76,z*1.05,.13,1);}
   for(let row=0;row<7;row++)for(let col=0;col<3;col++)box(head,(row+col)%2?0xffc570:0xea8539,-.57+col*.54,.8+row*.39,.536,.46,.31,.02);
   for(let i=0;i<8;i++){const hoop=mesh(new THREE.TorusGeometry(.82,.095,7,20,Math.PI),[0xeb604d,0xffca55,0x53bbae,0x599ce5][i%4],g,-.9+i*.59,1.16,.05);hoop.rotation.y=Math.PI/2;box(g,0xf5ddb0,-.9+i*.59,1.13,.05,.65,.12,1.6);}
   const slide=box(g,0x80bbc8,3.3,.7,0,2,.12,1.2);slide.rotation.z=-.5;for(const z of [-.62,.62])lineBetween(g,[2.4,1.4,z],[4.2,.4,z],.08,0xf29341);
  }
  if(p.id==='hawker'){
   box(g,0xfce9c6,0,.12,0,9,.24,5);const names=['CHICKEN RICE','ROTI PRATA','NASI LEMAK'];for(let i=0;i<3;i++){const x=(i-1)*2.85,color=[0xc9a075,0x789b8b,0xb58480][i];box(g,color,x,1,-1.2,2.5,2,1.45);box(g,0x355d69,x,1.24,-.45,2.16,1.02,.04);box(g,0xffefcc,x,.73,-.22,2.6,.17,.45);textSign(g,names[i],x,2.13,-.42,2.55,.4,'#244c60','#fff5d7');box(g,color,x,2.65,-.7,2.85,.16,3.1);for(let j=0;j<3;j++)cyl(g,0xffffff,x-.55+j*.55,.92,-.2,.2,.2,.06,12);}
   for(const x of [-4.4,4.4])for(const z of [-2,2.2])box(g,0x667b77,x,1.7,z,.13,3.4,.13);for(const side of [-1,1]){const roof=box(g,0x978676,0,3.6,side*1.35,9.5,.14,2.95);roof.rotation.x=side*.22;}textSign(g,'HAWKER CENTRE',0,3.35,2.8,5.5,.48,'#f4f1e5','#4d6d64');box(g,0x71827d,4.1,.65,2.8,.9,1.3,.7);textSign(g,'TRAY RETURN',4.1,1.4,3.16,1.3,.23);
   for(const x of [-2.9,0,2.9]){cyl(g,0xb5a58b,x,.88,1.5,.66,.66,.1,20);cyl(g,0x628b8d,x,.45,1.5,.07,.12,.85,8);for(const dx of [-.95,.95])cyl(g,0x75cbbb,x+dx,.4,1.5,.3,.3,.14,16);}
  }
  if(p.id==='shophouses'){
   for(let i=0;i<4;i++){const t=group(g,(i-1.5)*2.3,0,0),color=[0xc99f9c,0x8aada2,0xa5a0b6,0xcfb685][i];box(t,color,0,2.3,0,2.2,4.6,2.6);box(t,0xfff6d9,0,4.66,0,2.4,.22,2.85);for(const side of [-1,1]){const roof=box(t,0x9a614a,0,5.04,side*.7,2.36,.1,1.5);roof.rotation.x=side*.3;for(let row=0;row<6;row++)box(t,0xab7257,0,5.25-row*.068,side*(.12+row*.23),2.3,.034,.065);}box(t,0xddddc9,0,4.88,1.46,2.28,.36,.16);box(t,0xfff4d8,0,2.13,1.45,2.35,.17,.62);
    for(const x of [-.58,.58]){box(t,0xfff5dc,x,3.3,1.36,.82,1.55,.09);box(t,0x41868f,x,3.3,1.42,.65,1.34,.05);for(let row=0;row<6;row++)box(t,0x8bd0bc,x,2.78+row*.2,1.47,.64,.06,.025);}
    for(const x of [-1,1])box(t,0xfff2d8,x,.94,1.56,.2,1.88,.22);box(t,0x6e9797,0,.84,1.34,1.2,1.55,.04);for(let n=0;n<5;n++){const tile=box(t,0xffffff,-.84+n*.42,2.43,1.35,.22,.22,.045);tile.rotation.z=Math.PI/4;}
   }
   const line=group(g,0,0,2.3);lineBetween(line,[-4.4,2.6,0],[4.4,2.6,0],.023,0x806d7b);for(let i=0;i<7;i++){cyl(line,0xf87674,-3.6+i*1.2,2.34,0,.16,.16,.34,12);cyl(line,0xffd779,-3.6+i*1.2,2.13,0,.025,.025,.1,6);}
  }
  if(p.id==='supertrees'){
   for(const [i,[x,z,height]] of [[-3,0,5.3],[0,-1.5,7],[3,.4,4.4]].entries()){
    const t=group(g,x,0,z);cyl(t,0x875690,0,height/2,0,.27,.56,height,10);for(let j=0;j<7;j++){const a=j/7*Math.PI*2;lineBetween(t,[Math.cos(a)*.45,0,Math.sin(a)*.45],[Math.cos(a)*.28,height*.65,Math.sin(a)*.28],.06,0x58a967);lineBetween(t,[0,height*.5,0],[Math.cos(a)*2,height,Math.sin(a)*2],.055,0xaa65b6);}
    const rim=mesh(new THREE.TorusGeometry(2,.1,6,32),0xbf78d4,t,0,height,0);rim.rotation.x=Math.PI/2;const inner=mesh(new THREE.TorusGeometry(1.3,.07,6,28),0xffa5d7,t,0,height-.6,0);inner.rotation.x=Math.PI/2;
    for(let n=0;n<8;n++){const a=n/8*Math.PI*2;const lamp=ball(t,0xffe3ff,Math.cos(a)*1.94,height,Math.sin(a)*1.94,.095,1);animated.push({type:'glow',obj:lamp,seed:n+i});}
   }
   tube(g,[[-3,3.6,0],[-1.5,3.65,1],[0,4.4,-1.5]],.13,0xf2c45f);tube(g,[[-3,4.15,0],[-1.5,4.2,1],[0,4.95,-1.5]],.035,0xffe4a0);
  }
  return {...p,group:g,stop};
 });
 // Tropical palms, red postboxes, and bus stops connect the heartlands.
 for(const [x,z] of [[-4,10],[8,16],[-40,-6],[57,10],[-69,-7],[22,-20]]){const g=anchor(x,z);cyl(g,0xab8755,0,1.5,0,.13,.2,3,7);for(let i=0;i<6;i++){const a=i*Math.PI/3;const leaf=ball(g,0x23946b,Math.cos(a)*.6,3.15,Math.sin(a)*.6,.6,1);leaf.scale.set(1.6,.15,.45);leaf.rotation.y=-a;}}
 for(const [x,z] of [[50,3],[-55,-2]]){const g=anchor(x,z);for(const dx of [-1.2,1.2])box(g,0xdadfe5,dx,1.25,0,.09,2.5,.09);box(g,0xed6568,0,2.6,0,3.4,.17,1.5);box(g,0xf0f6dc,0,.7,0,2.3,.15,.5);textSign(g,'BUS STOP',0,2.3,.1,2.3,.4);box(g,0xe85463,2,.65,0,.65,1.3,.6);box(g,0x426578,2,.96,.31,.4,.1,.04);}
 function update(time){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(const a of animated){if(a.type==='wheel'){a.obj.rotation.z=time*.09;for(const c of a.cars)c.rotation.z=-a.obj.rotation.z;}if(a.type==='water'){const t=(time*.5+a.seed)%1;a.obj.position.set(Math.sin(t*8)*.025,2.87-2.7*t*t,1.2+t*2.15);a.obj.scale.setScalar(1-t*.45);}if(a.type==='glow')a.obj.scale.setScalar(.8+Math.sin(time*2+a.seed)*.3);}}
 return {places,update};
}
