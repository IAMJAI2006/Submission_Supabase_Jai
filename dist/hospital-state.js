import {hospitalTasks,hospitalRoles,hospitalSkillNames,tasksFor} from './hospital-data.js?v=18';
let raw;try{raw=JSON.parse(localStorage.getItem('orbit-hospital-v1')||'{}');}catch{}
export const hospitalSave={done:[...new Set((Array.isArray(raw?.done)?raw.done:[]).filter(id=>hospitalTasks.some(t=>t.id===id)))],activeRole:hospitalRoles.some(r=>r.id===raw?.activeRole)?raw.activeRole:null};
function persist(){try{localStorage.setItem('orbit-hospital-v1',JSON.stringify(hospitalSave));}catch{}window.dispatchEvent(new Event('spark-finder-save'));window.dispatchEvent(new CustomEvent('orbit-hospital-progress'));}
export function focusHospitalRole(id){if(!hospitalRoles.some(r=>r.id===id))throw new Error('Choose a hospital role.');hospitalSave.activeRole=id;persist();}
export function finishHospitalTask(id){if(!hospitalTasks.some(t=>t.id===id))throw new Error('Unknown hospital task.');if(hospitalSave.done.includes(id))return false;hospitalSave.done.push(id);persist();return true;}
export const hospitalProgress=()=>Math.round(hospitalSave.done.length/hospitalTasks.length*100);
export const hospitalRoleProgress=id=>Math.round(tasksFor(id).filter(t=>hospitalSave.done.includes(t.id)).length/tasksFor(id).length*100);
export const hospitalSkills=()=>Object.fromEntries(Object.keys(hospitalSkillNames).map(key=>{const tasks=hospitalTasks.filter(t=>t.skills.includes(key));return [key,Math.round(tasks.filter(t=>hospitalSave.done.includes(t.id)).length/tasks.length*100)];}));
