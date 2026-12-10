const initial={met:[],quests:{},games:{},places:[]};
let loaded;try{loaded=JSON.parse(localStorage.getItem('orbit-fun-v1')||'null');}catch{}
export const funSave={...initial,...(loaded&&typeof loaded==='object'?loaded:{})};
if(!Array.isArray(funSave.met))funSave.met=[];
if(!Array.isArray(funSave.places))funSave.places=[];
for(const key of ['quests','games'])if(!funSave[key]||typeof funSave[key]!=='object'||Array.isArray(funSave[key]))funSave[key]={};
export function saveFun(){try{localStorage.setItem('orbit-fun-v1',JSON.stringify(funSave));}catch{}window.dispatchEvent(new Event('spark-finder-save'));}
export function meetFriend(id){if(funSave.met.includes(id))return 0;funSave.met.push(id);saveFun();return 10;}
export function acceptQuest(id){if(!funSave.quests[id]){funSave.quests[id]='accepted';saveFun();}return funSave.quests[id];}
export function findQuestItem(id){if(funSave.quests[id]!=='accepted')return false;funSave.quests[id]='found';saveFun();return true;}
export function deliverQuest(id){if(funSave.quests[id]!=='found')return 0;funSave.quests[id]='done';saveFun();return 60;}
export function recordArcade(id,won,score,time){const p=funSave.games[id]||{wins:0,bestScore:0,bestTime:null,plays:0};p.plays++;p.bestScore=Math.max(p.bestScore,Math.round(score));let reward=0;if(won){reward=p.wins?10:80;p.wins++;if(p.bestTime===null||time<p.bestTime)p.bestTime=Math.round(time*10)/10;}funSave.games[id]=p;saveFun();return reward;}

export function discoverPlace(id){if(funSave.places.includes(id))return 0;funSave.places.push(id);saveFun();return 20;}
