type Kind="income"|"expense";
interface Transaction {description:string;amount:number;kind:Kind;}
const transactions:Transaction[]=[];
const form=document.querySelector<HTMLFormElement>("#form")!;
const desc=document.querySelector<HTMLInputElement>("#description")!;
const amount=document.querySelector<HTMLInputElement>("#amount")!;
const kind=document.querySelector<HTMLSelectElement>("#kind")!;
const list=document.querySelector<HTMLUListElement>("#list")!;
const balance=document.querySelector<HTMLHeadingElement>("#balance")!;
function render():void{
 list.innerHTML="";
 transactions.forEach((t,i)=>{const li=document.createElement("li");li.textContent=`${t.description}: ${t.kind==="income"?"+":"-"}₦${t.amount.toFixed(2)} `;
 const del=document.createElement("button");del.textContent="Delete";del.onclick=()=>{transactions.splice(i,1);render();};li.append(del);list.append(li);});
 const total=transactions.reduce((sum,t)=>sum+(t.kind==="income"?t.amount:-t.amount),0);
 balance.textContent=`Balance: ₦${total.toFixed(2)}`;
}
form.addEventListener("submit",e=>{e.preventDefault();const value=Number(amount.value);if(value<=0)return;transactions.push({description:desc.value.trim(),amount:value,kind:kind.value as Kind});form.reset();render();});
