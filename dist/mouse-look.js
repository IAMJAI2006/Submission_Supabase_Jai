const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const wrapYaw=v=>((v+Math.PI)%TAU+TAU)%TAU-Math.PI;
export function createLookMotion(yaw=.55,pitch=.53){
 let current={yaw:wrapYaw(yaw),pitch:clamp(pitch,.18,1.36)},target={...current};
 return {
  get pose(){return {...current};},get target(){return {...target};},
  sync(y,p){current={yaw:wrapYaw(y),pitch:clamp(p,.18,1.36)};target={...current};},
  move(dx,dy){if(!Number.isFinite(dx)||!Number.isFinite(dy))return;target.yaw=wrapYaw(target.yaw-dx*.0045);target.pitch=clamp(target.pitch+dy*.0038,.18,1.36);},
  step(dt,immediate=false){const alpha=immediate?1:1-Math.exp(-18*Math.max(0,Math.min(dt,.1)));current.yaw=wrapYaw(current.yaw+wrapYaw(target.yaw-current.yaw)*alpha);current.pitch+=(target.pitch-current.pitch)*alpha;return {...current};}
 };
}

export function createMouseLook(canvas,button,h){
 const pose=h.read(),motion=createLookMotion(pose.yaw,pose.pitch);
 let drag=null,locked=false,pending=false,wantsLock=false,unlockUntil=0,escapeHeld=false,requestSerial=0;
 const now=()=>performance.now();
 function sync(){const p=h.read();motion.sync(p.yaw,p.pitch);}
 function ui(){button.disabled=pending;button.setAttribute('aria-pressed',String(locked));button.textContent=pending?'Starting…':locked?'360° look ON':'360° look';button.setAttribute('aria-label',locked?'Release mouse look':'Enable 360 degree mouse look');h.state(locked,pending);}
 function dropDrag(){if(drag&&canvas.hasPointerCapture?.(drag.id))canvas.releasePointerCapture(drag.id);drag=null;}
 function release(){const had=locked||document.pointerLockElement===canvas;if(had)unlockUntil=now()+500;requestSerial++;wantsLock=false;pending=false;locked=false;dropDrag();sync();if(document.pointerLockElement===canvas)document.exitPointerLock?.();ui();}
 function fail(){if(!pending&&!wantsLock)return;pending=false;wantsLock=false;locked=false;ui();h.message('Drag the world to look around. Free mouse-look is unavailable in this browser.');}
 function toggle(){if(locked||pending){release();return;}if(!h.enabled())return;if(!canvas.requestPointerLock){h.message('Drag the world in any direction to look around.');return;}sync();dropDrag();h.stop();wantsLock=true;pending=true;const serial=++requestSerial;ui();try{const result=canvas.requestPointerLock();if(result?.catch)result.catch(()=>{if(serial===requestSerial)fail();});}catch{if(serial===requestSerial)fail();}}
 button.addEventListener('click',toggle);
 document.addEventListener('pointerlockchange',()=>{
  if(document.pointerLockElement===canvas){if(!wantsLock||!h.enabled()){release();return;}pending=false;locked=true;sync();dropDrag();h.stop();canvas.focus({preventScroll:true});ui();}
  else{if(locked)unlockUntil=now()+500;locked=false;pending=false;wantsLock=false;dropDrag();sync();h.stop();ui();}
 });
 document.addEventListener('pointerlockerror',fail);
 document.addEventListener('mousemove',e=>{if(locked&&wantsLock&&document.pointerLockElement===canvas&&h.enabled())motion.move(e.movementX,e.movementY);});
 canvas.addEventListener('pointerdown',e=>{
  if(!h.enabled())return;if(locked||document.pointerLockElement===canvas){e.preventDefault();return;}
  if(drag||e.isPrimary===false||![0,2].includes(e.button))return;
  sync();drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false,button:e.button};canvas.setPointerCapture(e.pointerId);
 });
 canvas.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId||locked)return;if(!h.enabled()){dropDrag();return;}
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5){drag.moved=true;h.stop(false);}
  if(drag.moved)motion.move(e.clientX-drag.lastX,e.clientY-drag.lastY);
  drag.lastX=e.clientX;drag.lastY=e.clientY;
 });
 canvas.addEventListener('pointerup',e=>{
  if(locked||document.pointerLockElement===canvas)return;if(!drag||drag.id!==e.pointerId)return;
  const click=!drag.moved&&drag.button===0;dropDrag();if(h.enabled()){canvas.focus({preventScroll:true});if(click)h.click(e);}
 });
 canvas.addEventListener('pointercancel',()=>{dropDrag();sync();});canvas.addEventListener('lostpointercapture',()=>{drag=null;});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 window.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(locked||pending||document.pointerLockElement===canvas||now()<unlockUntil||(e.repeat&&escapeHeld)){escapeHeld=true;e.preventDefault();e.stopImmediatePropagation();release();h.stop();}
 },true);
 window.addEventListener('keyup',e=>{if(e.key==='Escape')escapeHeld=false;},true);
 window.addEventListener('blur',()=>{escapeHeld=false;release();h.stop();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){escapeHeld=false;release();h.stop();}});
 // Modal opening cancels even an in-flight pointer-lock request.
 const observer=new MutationObserver(()=>{if(!h.enabled()&&(locked||pending||drag))release();});
 observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 ui();
 return {toggle,release,sync,get locked(){return locked;},get pending(){return pending;},get motion(){return motion;},frame(dt){
  if(!h.enabled()){if(locked||pending||drag)release();sync();return;}
  const before=motion.pose,p=motion.step(dt,h.reduced());if(Math.abs(wrapYaw(p.yaw-before.yaw))>1e-7||Math.abs(p.pitch-before.pitch)>1e-7)h.write(p);
 }};
}
