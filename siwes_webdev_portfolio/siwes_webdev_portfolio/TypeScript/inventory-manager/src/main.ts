interface Product {id:number;name:string;quantity:number;}
const products:Product[]=[];
const form=document.querySelector<HTMLFormElement>("#form")!;
const nameInput=document.querySelector<HTMLInputElement>("#product")!;
const quantityInput=document.querySelector<HTMLInputElement>("#quantity")!;
const list=document.querySelector<HTMLUListElement>("#list")!;
function render():void{
 list.innerHTML="";
 products.forEach((p,i)=>{const li=document.createElement("li");li.textContent=`${p.name} — ${p.quantity} in stock `;
 const update=document.createElement("button");update.textContent="Update stock";update.className="secondary";
 update.onclick=()=>{const value=prompt("New quantity",String(p.quantity));if(value!==null&&Number.isInteger(Number(value))&&Number(value)>=0)p.quantity=Number(value);render();};
 const del=document.createElement("button");del.textContent="Delete";del.onclick=()=>{products.splice(i,1);render();};li.append(update,del);list.append(li);});
}
form.addEventListener("submit",e=>{e.preventDefault();products.push({id:Date.now(),name:nameInput.value.trim(),quantity:Number(quantityInput.value)});form.reset();render();});
