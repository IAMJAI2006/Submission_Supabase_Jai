import {roles,rolesFor,jobKey} from './curriculum.js?v=18';
let saved;try{saved=JSON.parse(localStorage.getItem('orbit-learning-v1')||'{}');}catch{}
export const learningSave={jobs:{},activeRole:null};
if(saved&&typeof saved.jobs==='object'&&saved.jobs)for(const r of roles)r.jobs.forEach((j,i)=>{const s=saved.jobs[jobKey(r,i)];if(s&&typeof s==='object')learningSave.jobs[jobKey(r,i)]={cards:Math.max(0,Math.min(3,Number(s.cards)||0)),quiz:s.quiz===true,done:s.done===true};});
if(roles.some(r=>r.id===saved?.activeRole))learningSave.activeRole=saved.activeRole;
function persist(){try{localStorage.setItem('orbit-learning-v1',JSON.stringify(learningSave));}catch{}window.dispatchEvent(new Event('spark-finder-save'));window.dispatchEvent(new CustomEvent('orbit-learning-progress'));}
export const jobState=(r,i)=>learningSave.jobs[jobKey(r,i)]||{cards:0,quiz:false,done:false};
function mutable(r,i){if(!roles.some(v=>v.id===r.id)||!r.jobs[i])throw new Error('Unknown learning job.');return learningSave.jobs[jobKey(r,i)]??={cards:0,quiz:false,done:false};}
export const rankUnlocked=(r,i)=>i===0||!!jobState(r,i-1).done;
export function focusRole(r){learningSave.activeRole=r.id;persist();}
export function readCard(r,i,card){if(!rankUnlocked(r,i))throw new Error('Finish the previous game rank first.');const s=mutable(r,i);if(card>s.cards)throw new Error('Read the earlier card first.');s.cards=Math.max(s.cards,Math.min(3,card+1));persist();}
export function passQuiz(r,i){const s=mutable(r,i);if(!rankUnlocked(r,i)||s.cards<3)throw new Error('Read all three cards first.');if(s.quiz)return false;s.quiz=true;persist();return true;}
export function finishJob(r,i){const s=mutable(r,i);if(!rankUnlocked(r,i)||!s.quiz)throw new Error('Complete the learning cards and quiz first.');if(s.done)return false;s.done=true;persist();return true;}
export const jobProgress=(r,i)=>{const s=jobState(r,i);return s.done?100:Math.round(s.cards/3*20)+(s.quiz?20:0);};
export const roleProgress=r=>Math.round(r.jobs.reduce((sum,_,i)=>sum+jobProgress(r,i),0)/r.jobs.length);
export const industryProgress=id=>{const rs=rolesFor(id),total=rs.reduce((sum,r)=>sum+r.jobs.length,0);return total?Math.round(rs.reduce((sum,r)=>sum+r.jobs.reduce((n,_,i)=>n+jobProgress(r,i),0),0)/total):0;};
export const completedJobs=()=>roles.reduce((n,r)=>n+r.jobs.filter((_,i)=>jobState(r,i).done).length,0);
