export const arcadeGames = [
 {id:'sprint',name:'Star Sprint',icon:'⭐',color:'#ffd260',host:'zara',x:8,z:5,tag:'RUN & EXPLORE',description:'Race across the planet through five glowing star gates.',how:'Follow the numbered gates in order. Use WASD, arrow keys, or tap the ground. Hold Shift to run. Reach all five in 45 seconds.'},
 {id:'stack',name:'Sky Stack',icon:'🏗️',color:'#ae9bff',host:'milo',x:-10,z:-6,tag:'TIMING & BALANCE',description:'Drop moving blocks and build a tower into the clouds.',how:'Tap Drop block or press Space when the moving block lines up. Overhanging pieces fall away. Stack five floors to win!'},
 {id:'melody',name:'Echo Beats',icon:'🎵',color:'#ff98c2',host:'lumi',x:37,z:-6,tag:'LISTEN & REMEMBER',description:'Watch the glowing music pads, then copy their rhythm.',how:'Watch the colored pads light up, then tap them in the same order. Complete four rounds. You have three chances. Sound is optional.'},
 {id:'catch',name:'Fruit Catch',icon:'🍊',color:'#8ddfaa',host:'coco',x:-43,z:4,tag:'MOVE & CATCH',description:'Catch a rainbow of fruit and dodge the falling rocks.',how:'Move with ← → or A D, or drag your basket. Catch 10 fruit in 35 seconds. Rocks cost a heart. You have three hearts.'}
];
export const arcadeById=id=>arcadeGames.find(g=>g.id===id);
export function createArcadeRound(id,random=Math.random){
 if(!['stack','melody','catch'].includes(id))throw new Error('Unknown arcade game.');
 const s={id,status:'running',elapsed:0,score:0,hearts:3,feedback:'',flash:-1};
 if(id==='stack')Object.assign(s,{blocks:[{x:190,w:220}],x:0,w:220,direction:1,speed:155,perfect:false});
 if(id==='catch')Object.assign(s,{basket:300,items:[],spawn:.25,caught:0});
 if(id==='melody'){Object.assign(s,{sequence:[],round:1,phase:'watch',phaseTime:0,inputIndex:0});for(let i=0;i<5;i++){let n=Math.floor(random()*4);if(i&&n===s.sequence[i-1])n=(n+1)%4;s.sequence.push(n);}}
 function update(dt,input={}){
  if(!Number.isFinite(dt)||dt<0)throw new Error('Invalid time step.');dt=Math.min(dt,.1);if(s.status!=='running')return s;s.elapsed+=dt;
  if(id==='stack'){s.x+=s.direction*s.speed*dt;if(s.x<0){s.x=0;s.direction=1;}if(s.x+s.w>600){s.x=600-s.w;s.direction=-1;}}
  if(id==='catch'){
   if(Number.isFinite(input.x))s.basket=Math.max(34,Math.min(566,input.x));s.basket=Math.max(34,Math.min(566,s.basket+(input.direction||0)*340*dt));
   s.spawn-=dt;if(s.spawn<=0){const rock=random()<.23;s.items.push({x:35+random()*530,y:-25,rock,speed:95+random()*50,kind:Math.floor(random()*4)});s.spawn=.52+random()*.25;}
   for(let i=s.items.length-1;i>=0;i--){const item=s.items[i];item.y+=dt*item.speed;if(item.y>=371&&item.y<418&&Math.abs(item.x-s.basket)<48){s.items.splice(i,1);if(item.rock){s.hearts--;s.feedback='Oops, a rock! You can do it.';}else{s.caught++;s.score=s.caught;s.feedback='Nice catch!';}}else if(item.y>465)s.items.splice(i,1);}
   if(s.caught>=10){s.status='won';s.feedback='A basket full of color!';}else if(s.hearts<=0||s.elapsed>=35){s.status='lost';s.feedback=s.hearts<=0?'The rocks got this round. Try again!':'Time’s up. Your next basket is waiting!';}
  }
  if(id==='melody'&&s.phase==='watch'){s.phaseTime+=dt;const length=s.round+1,beat=Math.floor(Math.max(0,s.phaseTime-.55)/.8);s.flash=s.phaseTime>=.55&&beat<length&&(s.phaseTime-.55)%.8<.52?s.sequence[beat]:-1;if(s.phaseTime>.55+length*.8+.25){s.phase='repeat';s.flash=-1;s.feedback='Your turn — copy the pattern!';}}
  return s;
 }
 function action(value){
  if(s.status!=='running')return s;
  if(id==='stack'){const prev=s.blocks.at(-1),left=Math.max(prev.x,s.x),right=Math.min(prev.x+prev.w,s.x+s.w),width=right-left;s.perfect=width>=s.w*.93;if(width<18){s.status='lost';s.feedback='So close! Line up your next tower.';}else {s.blocks.push({x:left,w:width});s.score++;s.feedback=s.perfect?'Perfect landing!':'Nice! Keep your tower balanced.';if(s.score===5){s.status='won';s.feedback='Your tower reached the clouds!';}else{s.w=width;s.x=s.score%2?600-width:0;s.direction=s.score%2?-1:1;s.speed+=23;}}}
  if(id==='melody'&&s.phase==='repeat'){
   if(!Number.isInteger(value)||value<0||value>3)throw new Error('Choose one of the four pads.');
   if(value!==s.sequence[s.inputIndex]){s.hearts--;s.inputIndex=0;if(!s.hearts){s.status='lost';s.feedback='Good effort! Listen to a fresh pattern and try again.';}else{s.phase='watch';s.phaseTime=0;s.feedback='Let’s hear that pattern again.';}}
   else{s.inputIndex++;s.feedback='Keep going!';if(s.inputIndex===s.round+1){s.score=s.round;if(s.round===4){s.status='won';s.feedback='You remembered every beat!';}else{s.round++;s.inputIndex=0;s.phase='watch';s.phaseTime=0;s.feedback='Great! The next pattern is a little longer.';}}}
  }
  return s;
 }
 return {state:s,update,action};
}

export function drawArcade(ctx,s){
 const w=600,h=440;ctx.clearRect(0,0,w,h);const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,s.id==='stack'?'#172e66':'#087b8c');bg.addColorStop(1,s.id==='stack'?'#667cdb':'#8ae3c7');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#ffffff16';for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(70+i*135,90+(i%3)*68,60,16,0,0,Math.PI*2);ctx.fill();}
 if(s.id==='stack'){
  ctx.fillStyle='#ffffffbb';ctx.font='15px Arial';ctx.textAlign='center';ctx.fillText('Line up the edges. Then drop!',300,42);
  const colors=['#7bd7da','#b79af6','#ffad7e','#fbd477','#99dfa8','#ee9ac5'];
  s.blocks.forEach((b,i)=>block(b.x,371-i*43,b.w,colors[i]));if(s.status==='running')block(s.x,371-s.blocks.length*43,s.w,colors[s.blocks.length]||'#fff');
  ctx.setLineDash([5,7]);ctx.strokeStyle='#ffffff45';ctx.beginPath();ctx.moveTo(s.blocks.at(-1).x,70);ctx.lineTo(s.blocks.at(-1).x,415);ctx.moveTo(s.blocks.at(-1).x+s.blocks.at(-1).w,70);ctx.lineTo(s.blocks.at(-1).x+s.blocks.at(-1).w,415);ctx.stroke();ctx.setLineDash([]);
 }else{
  ctx.fillStyle='#146c68';ctx.fillRect(0,413,600,27);ctx.font='33px Arial';ctx.textAlign='center';for(const item of s.items)ctx.fillText(item.rock?'🪨':['🍊','🍎','🍋','🍇'][item.kind],item.x,item.y);
  ctx.fillStyle='#ffdd79';ctx.beginPath();ctx.roundRect(s.basket-37,388,74,30,8);ctx.fill();ctx.fillStyle='#bb7932';ctx.fillRect(s.basket-41,385,82,7);ctx.strokeStyle='#c68839';ctx.lineWidth=3;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(s.basket+i*11,394);ctx.lineTo(s.basket+i*11,413);ctx.stroke();}
 }
 function block(x,y,width,color){ctx.fillStyle='#071b4029';ctx.fillRect(x+7,y+7,width,34);ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,width,33,5);ctx.fill();ctx.fillStyle='#ffffff42';ctx.fillRect(x+4,y+3,Math.max(0,width-8),5);}
}
