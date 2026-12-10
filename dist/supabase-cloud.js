import {SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY} from './supabase-config.js?v=1';
const SAVE_KEYS=['orbit-progress-v1','orbit-hospital-v1','orbit-learning-v1','orbit-fun-v1','orbit-badges'];
let client=null,user=null,channel=null,saveTimer=0,initPromise=null;
const $=id=>document.getElementById(id);
function localData(){const data={};for(const key of SAVE_KEYS){try{const value=localStorage.getItem(key);if(value!==null)data[key]=JSON.parse(value);}catch{}}return data;}
export function playerName(){let name='';try{name=localStorage.getItem('spark-finder-name')||'';}catch{}if(!name){name='Explorer-'+Math.floor(1000+Math.random()*9000);try{localStorage.setItem('spark-finder-name',name);}catch{}}return name;}
export function setPlayerName(value){const cleaned=String(value||'').replace(/[<>\r\n]/g,'').trim().slice(0,20);if(cleaned.length<2)throw new Error('Choose a nickname with at least 2 characters.');localStorage.setItem('spark-finder-name',cleaned);return cleaned;}
async function initialize(){
 if(!SUPABASE_URL||!SUPABASE_PUBLISHABLE_KEY)return false;
 const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');
 client=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 let {data:{session}}=await client.auth.getSession();
 if(!session){const result=await client.auth.signInAnonymously();if(result.error)throw result.error;session=result.data.session;}
 user=session.user;
 const {data,error}=await client.from('player_progress').select('progress').eq('user_id',user.id).maybeSingle();
 if(error)throw error;
 if(data?.progress){for(const key of SAVE_KEYS){if(Object.prototype.hasOwnProperty.call(data.progress,key))try{localStorage.setItem(key,JSON.stringify(data.progress[key]));}catch{}}}
 else await persistProgress();
 window.addEventListener('spark-finder-save',scheduleSave);
 return true;
}
function scheduleSave(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>persistProgress().catch(()=>{}),700);}
async function persistProgress(){if(!client||!user)return;const {error}=await client.from('player_progress').upsert({user_id:user.id,progress:localData(),updated_at:new Date().toISOString()},{onConflict:'user_id'});if(error)throw error;}
export function initializeCloud(){if(!initPromise)initPromise=initialize().catch(error=>{console.warn('Spark Finder cloud features are unavailable:',error.message);return false;});return initPromise;}
export function cloudEnabled(){return !!client&&!!user;}
export function cloudConfigured(){return Boolean(SUPABASE_URL&&SUPABASE_PUBLISHABLE_KEY);}
export async function submitScore({gameId,score,elapsed,won}){if(!await initializeCloud())return {ok:false,message:'Cloud leaderboard is not connected yet.'};const {data,error}=await client.functions.invoke('submit-score',{body:{game_id:gameId,score,elapsed_seconds:elapsed,won,player_name:playerName()}});if(error)throw error;return {ok:true,...data};}
export async function topScores(gameId='all') {if(!await initializeCloud())return [];let query=client.from('leaderboard_scores').select('player_name,game_id,score,elapsed_seconds,created_at');if(gameId!=='all')query=query.eq('game_id',gameId);const {data,error}=await query.order('score',{ascending:false}).order('elapsed_seconds',{ascending:true}).limit(10);if(error)throw error;return data||[];}
export async function generateChallenge(industry='medicine'){if(!await initializeCloud())throw new Error('Connect Supabase to generate a shared challenge.');const {data,error}=await client.functions.invoke('spark-challenge',{body:{industry}});if(error)throw error;return data;}
export async function joinLiveRoom(handlers={}){
 if(!await initializeCloud())throw new Error('Connect Supabase to join the live room.');
 if(channel)await leaveLiveRoom();
 channel=client.channel('spark-finder-demo-room',{config:{presence:{key:user.id},broadcast:{self:true}}});
 channel.on('presence',{event:'sync'},()=>{const state=channel.presenceState();handlers.players?.(Object.values(state).flat().map(p=>p.player_name).filter(Boolean));});
 channel.on('broadcast',{event:'challenge'},({payload})=>handlers.challenge?.(payload));
 channel.on('broadcast',{event:'answer'},({payload})=>handlers.answer?.(payload));
 await new Promise((resolve,reject)=>channel.subscribe(async status=>{if(status==='SUBSCRIBED'){await channel.track({player_name:playerName(),joined_at:new Date().toISOString()});resolve();}if(status==='CHANNEL_ERROR'||status==='TIMED_OUT')reject(new Error('Could not connect to the live room.'));}));
 return true;
}
export async function broadcastChallenge(payload){if(!channel)throw new Error('Join the live room first.');const {error}=await channel.send({type:'broadcast',event:'challenge',payload});if(error)throw error;}
export async function broadcastAnswer(answer){if(!channel)throw new Error('Join the live room first.');const {error}=await channel.send({type:'broadcast',event:'answer',payload:{player_name:playerName(),answer:String(answer).slice(0,180)}});if(error)throw error;}
export async function leaveLiveRoom(){if(channel){const current=channel;channel=null;await current.unsubscribe();}}
