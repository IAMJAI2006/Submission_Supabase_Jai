const AGENT_ID='agent_1301m8gxtx59e3d9gxvsccw94e76';
const $=id=>document.getElementById(id);
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sdkPromise=import('https://esm.sh/@elevenlabs/client@1.38.0');

export function createCareerVoice(){
 const panel=document.createElement('aside');
 panel.id='career-voice-panel';panel.className='career-voice-panel hidden';
 panel.setAttribute('aria-label','Voice conversation with a career professional');
 $('game').append(panel);
 let conversation=null,opening=false,connected=false,muted=false,active=false;
 function draw({profession='Doctor',status='Ready to talk',error='',messages=[]}={}){
  panel.innerHTML=`<header class="career-voice-header"><div><div class="career-voice-kicker">FACE TO FACE · CAREER CHAT</div><h2>Dr. Ravi</h2><span class="career-voice-status" id="career-voice-status">${escapeHtml(status)}</span></div><button class="career-voice-close" aria-label="Close conversation">×</button></header><p class="career-voice-intro">Ask about a doctor’s job and try the patient visit together.</p><div class="career-voice-transcript" id="career-voice-transcript" aria-live="polite">${messages.length?messages.map(m=>`<p class="${m.source==='user'?'from-user':'from-agent'}"><b>${m.source==='user'?'You':'Dr. Ravi'}:</b> ${escapeHtml(m.text)}</p>`).join(''):'<p class="career-voice-welcome">When you hear Dr. Ravi, tell him what you think he should ask Ben.</p>'}</div>${error?`<p class="career-voice-error" role="alert">${escapeHtml(error)}</p>`:''}<div class="career-voice-controls"><button class="career-voice-mute" ${connected?'':'disabled'}>${muted?'Unmute mic':'Mute mic'}</button><button class="career-voice-end" ${conversation||opening?'':'disabled'}>End chat</button></div><p class="career-voice-mic-note">Your browser asks for microphone access so you can speak.</p>`;
  panel.querySelector('.career-voice-close').onclick=close;
  panel.querySelector('.career-voice-end').onclick=close;
  panel.querySelector('.career-voice-mute').onclick=()=>{if(!conversation)return;muted=!muted;conversation.setMicMuted(muted);draw({profession,status:$('career-voice-status')?.textContent||status,messages});};
 }
 function status(text){const el=$('career-voice-status');if(el)el.textContent=text;}
 function addMessage(message){
  const text=message?.message||message?.text;
  if(!text)return;
  const transcript=$('career-voice-transcript');if(!transcript)return;
  const source=message.source==='user'||message.role==='user'?'user':'agent';
  const p=document.createElement('p');p.className=source==='user'?'from-user':'from-agent';
  const b=document.createElement('b');b.textContent=source==='user'?'You: ':'Dr. Ravi: ';
  p.append(b,document.createTextNode(text));transcript.append(p);transcript.scrollTop=transcript.scrollHeight;
 }
 async function close(){
  active=false;connected=false;opening=false;muted=false;
  const current=conversation;conversation=null;
  panel.classList.add('hidden');panel.replaceChildren();
  if(current)try{await current.endSession();}catch{}
 }
 async function talk({profession='Doctor',workplace='Raffles Hospital',activity='',description='',firstMessage=''}={}){
  if(!profession)throw new Error('Choose a profession to talk about.');
  await close();active=true;opening=true;panel.classList.remove('hidden');
  draw({profession,status:'Starting your conversation…'});
  const prompt=`You are Dr. Ravi, a friendly doctor at Raffles Hospital in Spark Finder, a career exploration game for primary school children in Singapore. The child is exploring the doctor role. Explain in short, simple, warm sentences that doctors listen to patients, ask questions, examine carefully, and work with a healthcare team. Begin by greeting the child as Dr. Ravi and continue this pretend visit: Ben says his knee hurts after a playground fall. Ask the child what you should ask Ben first. Ask one question at a time, listen to their answer, explain the learning point, and invite them to play along with the fictional patient task. Keep it educational and age appropriate. Never ask for personal information. Do not diagnose, give medical advice, suggest treatment or medication, or present this pretend game as real care. If asked for real health help, tell them to speak to a parent/guardian and a qualified healthcare professional. Workplace: ${workplace}. Activity: ${activity||description||profession}.`;
  try{
   const {Conversation}=await sdkPromise;
   if(!active)return;
   conversation=await Conversation.startSession({agentId:AGENT_ID,dynamicVariables:{profession,workplace,activity:activity||description,age_group:'primary school children'},overrides:{agent:{prompt:{prompt}}},onConnect:()=>{connected=true;opening=false;status('Listening · you can speak now');},onDisconnect:()=>{connected=false;opening=false;status('Conversation ended');},onStatusChange:({status:value}={})=>{if(value==='connecting')status('Connecting…');if(value==='connected'){connected=true;opening=false;status('Listening · you can speak now');}if(value==='disconnected')status('Conversation ended');},onModeChange:({mode}={})=>{if(mode==='speaking')status('Dr. Ravi is speaking…');else if(mode==='listening')status('Listening · your turn');},onMessage:addMessage,onError:error=>{opening=false;connected=false;status(error?.message||'The voice connection had a problem.');}});
   if(active){connected=true;opening=false;status('Listening · you can speak now');}
  }catch(error){
   if(!active)return;
   opening=false;connected=false;
   const message=error?.name==='NotAllowedError'?'Microphone access was blocked. Allow it in your browser, then try again.':error?.message||'Could not connect. Check your internet and try again.';
   draw({profession,status:'Could not start',error:message});
  }
 }
 return {get blocked(){return active;},talk,close};
}
