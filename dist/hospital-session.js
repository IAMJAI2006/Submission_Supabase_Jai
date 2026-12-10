import {hospitalTasks} from './hospital-data.js?v=18';
export function createHospitalSession(id){
 const task=hospitalTasks.find(t=>t.id===id);if(!task)throw new Error('Unknown hospital activity.');
 let index=0,ready=false,values={},feedback='',running=false;
 const reset=()=>{ready=false;values={order:[],matched:[],selected:null,focus:0,reps:0,elapsed:0};feedback='';running=false;};reset();
 return {task,get step(){return task.steps[index];},get index(){return index;},get complete(){return index>=task.steps.length;},get ready(){return ready;},get values(){return values;},get feedback(){return feedback;},get running(){return running;},
 act(kind,value){if(this.complete||ready)return;const s=this.step;
 if(kind==='choice'&&s.type==='choice'){ready=value===s.answer;feedback=ready?'✓ '+s.feedback:'Try again. '+s.feedback;}
 else if(kind==='body'&&s.type==='body'){ready=value===s.target;feedback=ready?'✓ Set up correctly.':`Look for the highlighted ${s.target}.`;}
 else if(kind==='start'&&s.type==='measure'){running=true;}
 else if(kind==='record'&&s.type==='record'){ready=Array.isArray(value)&&value.length===s.fields.length&&s.fields.every((f,i)=>String(value[i]).trim()!==''&&Number(value[i])===f.value);feedback=ready?'✓ The chart matches the monitor.':'Compare every number with the monitor, then try again.';}
 else if(kind==='sequence'&&s.type==='sequence'){if(value===s.order[values.order.length]){values.order.push(value);ready=values.order.length===s.order.length;feedback=ready?'✓ Checklist complete.':'✓ Next step.';}else feedback='Follow the next step on the checklist.';}
 else if(kind==='left'&&['pairs','repair'].includes(s.type)){const n=s.type==='repair'?4:s.pairs.length;if(Number.isInteger(value)&&value>=0&&value<n&&!values.matched.includes(value))values.selected=value;}
 else if(kind==='right'&&['pairs','repair'].includes(s.type)){if(values.selected===null)feedback='Choose a left marker first.';else if(value===values.selected){values.matched.push(value);values.selected=null;ready=values.matched.length===(s.type==='repair'?4:s.pairs.length);feedback=ready?'✓ All matched.':'✓ Good match.';}else feedback='These do not match. Look at the whole label or number.';}
 else if(kind==='focus'&&s.type==='focus'&&Number.isFinite(value)){values.focus=Math.max(0,Math.min(100,value));}
 else if(kind==='count'&&s.type==='focus'){ready=Math.abs(values.focus-50)<=8&&value===6;feedback=ready?'✓ Six violet cells, clearly observed.':Math.abs(values.focus-50)>8?'Adjust the dial until the cell edges look sharp.':'Count the violet cells only, then try again.';}
 else if(kind==='pose'&&s.type==='coach'){const poses=['raise','reach','rest'];if(value===poses[values.reps]){values.reps++;ready=values.reps===3;feedback=ready?'✓ Session complete. Thank you for encouraging Sam!':'✓ Well done, Sam. Try the next card.';}else feedback='Look at the current card and choose the matching pose.';}
 return ready;},
 tick(dt){if(this.step?.type==='measure'&&running&&!ready){values.elapsed=Math.min(3,values.elapsed+Math.max(0,Math.min(.1,dt)));if(values.elapsed>=3){ready=true;running=false;feedback='✓ Reading ready. Take your time checking the numbers.';}}},
 next(){if(!ready)throw new Error('Complete this step first.');index++;reset();return this.complete;}
 };
}
