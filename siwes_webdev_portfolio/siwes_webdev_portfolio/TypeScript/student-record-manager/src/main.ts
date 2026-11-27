interface Student { id:number; name:string; course:string; }
const students:Student[]=[];
const form=document.querySelector<HTMLFormElement>("#form")!;
const nameInput=document.querySelector<HTMLInputElement>("#name")!;
const courseInput=document.querySelector<HTMLInputElement>("#course")!;
const list=document.querySelector<HTMLUListElement>("#list")!;
function render():void{
 list.innerHTML="";
 students.forEach((student,index)=>{
  const li=document.createElement("li");
  const text=document.createElement("span");text.textContent=`${student.name} — ${student.course} `;
  const edit=document.createElement("button");edit.textContent="Edit";edit.className="secondary";
  edit.onclick=()=>{const n=prompt("Student name",student.name);if(n?.trim())student.name=n.trim();render();};
  const remove=document.createElement("button");remove.textContent="Delete";remove.onclick=()=>{students.splice(index,1);render();};
  li.append(text,edit,remove);list.append(li);
 });
}
form.addEventListener("submit",event=>{event.preventDefault();students.push({id:Date.now(),name:nameInput.value.trim(),course:courseInput.value.trim()});form.reset();render();});
