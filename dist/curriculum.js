import {coreRoles} from './core-curriculum.js?v=18';
import {pathwayRoles} from './pathway-curriculum.js?v=18';
import {medicineRoles} from './medicine-curriculum.js?v=18';
export const roles = [...coreRoles,...medicineRoles,...pathwayRoles];
export const rolesFor = industry => roles.filter(r=>r.industry===industry);
export const roleById = id => roles.find(r=>r.id===id);
export const jobKey = (role,index) => `${typeof role==='string'?role:role.id}:${index}`;

export function evaluateTask(task,values){
 const fields=task.fields||[];
 for(const f of fields)if(!Number.isInteger(values[f.id])||values[f.id]<f.min||values[f.id]>f.max||(values[f.id]-f.min)%(f.step||1)!==0)return {success:false,message:'Set every control within its marked range.',score:0};
 let success=false,readout='';
 if(task.type==='design'){const mass=4+values.wall*2,seal=values.rings*2;success=mass<=8&&seal>=6;readout=`Plastic: ${mass} g · Seal strength: ${seal} / 6 points`;}
 else if(task.type==='robot'){const error=3+values.offset,position=values.move+error;success=error===0&&values.move===7;readout=`Sensor error: ${error} · Arm position: ${position} · Target: 7`;}
 else if(task.type==='cooling'){const temperature=84-values.fins*2-values.fan*3;success=temperature<60&&values.fan<=3;readout=`Model temperature: ${temperature}°C · Fan: ${values.fan} / 3 allowed`;}
 else if(task.type==='factory'){const total=values.cut+values.assemble+values.check,rates=[values.cut*4,values.assemble*2,values.check*3];success=total===9&&rates.every(r=>r>=8);readout=`Workers: ${total} / 9 · Cut ${rates[0]} · Assemble ${rates[1]} · Check ${rates[2]} kits/hour`;}
 else if(task.type==='rocket'){const altitude=Math.round(values.power*1.4+values.fuel*.5-25),stability=Math.max(0,Math.round(100-Math.abs(values.power-values.fuel)*1.5));success=altitude>=100&&altitude<=120&&stability>=80;readout=`Altitude: ${altitude} · Stability: ${stability}%`;}
 else if(task.type==='evidence')success=values.choice===task.solution;
 else if(task.type==='sequence')success=Array.isArray(values.sequence)&&values.sequence.join('|')===task.solution.join('|');
 else if(task.type==='match')success=task.rows.every(r=>values[r.id]===task.solution[r.id]);
 else if(['allocation','calibrate'].includes(task.type)){
   const total=fields.reduce((n,f)=>n+values[f.id],0);success=fields.every(f=>values[f.id]===task.solution[f.id]);
   if(task.type==='allocation'&&task.minimums)success=total===task.total&&fields.every(f=>values[f.id]>=(task.minimums[f.id]||0));
   readout=task.total!==undefined?`Allocated: ${total} / ${task.total}`:fields.map(f=>`${f.label}: ${values[f.id]}${f.unit||''}`).join(' · ');
 }
 return {success,score:success?100:0,readout,message:success?task.success:task.hint};
}
