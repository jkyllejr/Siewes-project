const display = document.querySelector("#display");
const message = document.querySelector("#message");
let expression = "";
function render(){ display.value = expression || "0"; }
function calculate(){
  if(!/^[0-9+*/().\s-]+$/.test(expression)) { message.textContent="Only numbers and arithmetic operators are allowed."; return; }
  try {
    const result = Function('"use strict"; return (' + expression + ')')();
    if(!Number.isFinite(result)) throw new Error("Invalid result");
    expression = String(Number(result.toFixed(8))); message.textContent="";
  } catch { message.textContent="Check the expression and try again."; }
  render();
}
document.querySelector("#keys").addEventListener("click", e=>{
  const b=e.target.closest("button"); if(!b) return;
  if(b.dataset.action==="clear"){expression="";message.textContent="";render();return;}
  if(b.dataset.action==="back"){expression=expression.slice(0,-1);render();return;}
  if(b.dataset.action==="equals"){calculate();return;}
  expression+=b.dataset.value; render();
});
document.addEventListener("keydown", e=>{
  if(/[0-9.+*/()-]/.test(e.key)){expression+=e.key;render();}
  else if(e.key==="Enter"){calculate();}
  else if(e.key==="Backspace"){expression=expression.slice(0,-1);render();}
  else if(e.key==="Escape"){expression="";render();}
});
render();
