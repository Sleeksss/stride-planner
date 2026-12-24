export const STATUSES = ['todo','doing','done'];
export const PRIORITIES = ['low','medium','high'];
export const COLORS = ['sage','lavender','peach','blue'];
const validDate = value => { if(value==='')return true;if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(`${value}T00:00:00Z`);return !Number.isNaN(d.valueOf())&&d.toISOString().slice(0,10)===value; };
const str = (s,max,required=false) => typeof s === 'string' && s.length<=max && (!required || s.trim().length>0);
export function validateData(data) {
  if(!data || data.version!==1 || !Array.isArray(data.projects) || !Array.isArray(data.tasks) || data.projects.length>500 || data.tasks.length>10000) return false;
  const ids=new Set();
  for(const p of data.projects) { if(!p || !str(p.id,100,true)||ids.has(p.id)||!str(p.name,60,true)||!str(p.description,200)||!COLORS.includes(p.color))return false;ids.add(p.id); }
  const taskIds=new Set();
  for(const t of data.tasks){if(!t||!str(t.id,100,true)||taskIds.has(t.id)||!ids.has(t.projectId)||!str(t.title,100,true)||!str(t.description,1000)||!STATUSES.includes(t.status)||!PRIORITIES.includes(t.priority)||!validDate(t.due))return false;if(t.tags!==undefined && (!Array.isArray(t.tags)||t.tags.length>10||t.tags.some(tag=>!str(tag,30,true))))return false;if(t.checklist!==undefined && (!Array.isArray(t.checklist)||t.checklist.length>30||t.checklist.some(item=>!item||!str(item.id,100,true)||!str(item.text,100,true)||typeof item.done!=='boolean')||new Set(t.checklist.map(item=>item.id)).size!==t.checklist.length))return false;taskIds.add(t.id);}
  return true;
}
export function isOverdue(task, today) { return task.status!=='done' && task.due!=='' && task.due<today; }
export function summarize(tasks,today) {return {total:tasks.length,doing:tasks.filter(t=>t.status==='doing').length,done:tasks.filter(t=>t.status==='done').length,overdue:tasks.filter(t=>isOverdue(t,today)).length};}
export function visibleTasks(tasks,{project='all',query='',priority='all'}={}) { const q=query.trim().toLocaleLowerCase();return tasks.filter(t=>(project==='all'||t.projectId===project)&&(priority==='all'||t.priority===priority)&&(!q||`${t.title} ${t.description} ${(t.tags||[]).join(" ")} ${(t.checklist||[]).map(item=>item.text).join(" ")}`.toLocaleLowerCase().includes(q))); }

export function sortTasks(tasks, sort='default') {
  const order={high:0,medium:1,low:2};
  return [...tasks].sort((a,b)=>{
    if(sort==='due') return (a.due||'9999-99-99').localeCompare(b.due||'9999-99-99');
    if(sort==='priority') return order[a.priority]-order[b.priority];
    if(sort==='title') return a.title.localeCompare(b.title,undefined,{sensitivity:'base'});
    return 0;
  });
}
