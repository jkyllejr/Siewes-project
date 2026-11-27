const form=document.querySelector("#task-form"), input=document.querySelector("#task-input");
const list=document.querySelector("#tasks"), count=document.querySelector("#count");
let tasks=JSON.parse(localStorage.getItem("tasks")||"[]");
function save(){localStorage.setItem("tasks",JSON.stringify(tasks));render();}
function render(){
 list.innerHTML="";
 tasks.forEach(t=>{
  const li=document.createElement("li"), check=document.createElement("input"); check.type="checkbox";check.checked=t.done;
  check.addEventListener("change",()=>{t.done=check.checked;save();});
  const label=document.createElement("span");label.textContent=" "+t.text;label.style.textDecoration=t.done?"line-through":"none";
  const edit=document.createElement("button");edit.textContent="Edit";edit.className="secondary";
  edit.addEventListener("click",()=>{const value=prompt("Edit task",t.text);if(value&&value.trim()){t.text=value.trim();save();}});
  const del=document.createElement("button");del.textContent="Delete";del.style.marginLeft="6px";
  del.addEventListener("click",()=>{tasks=tasks.filter(x=>x.id!==t.id);save();});
  li.append(check,label,edit,del);list.append(li);
 });
 count.textContent=`${tasks.filter(t=>!t.done).length} task(s) remaining`;
}
form.addEventListener("submit",e=>{e.preventDefault();tasks.push({id:crypto.randomUUID(),text:input.value.trim(),done:false});input.value="";save();});
document.querySelector("#clear").addEventListener("click",()=>{tasks=tasks.filter(t=>!t.done);save();});
render();
