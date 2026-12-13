"use strict";
const roasts=[["Muy oscuro",90,2,1.5,"20–30","Ahumado y tostado"],["Oscuro",91,3,1.7,"20–30","Intenso, baja acidez"],["Medio-oscuro",92,4,1.8,"25–30","Cacao y cuerpo"],["Medio",93,5,2,"25–35","Chocolate, caramelo"],["Medio-claro",94,7,2.3,"28–38","Dulce y afrutado"],["Claro",95,8,2.5,"30–40","Frutal y floral"]];
const coffees=[["Cuba · café de especialidad","Cuba",3,2,"Según lote y tueste"],["Turquino","Cuba",3,2,"Según lote y tueste"],["Extra Turquino","Cuba",3,2,"Según lote y tueste"],["Brasil","Origen",3,2,"Chocolate, avellana"],["Colombia","Origen",3,2,"Caramelo, fruta"],["Guatemala","Origen",3,2,"Cacao, especias"],["Honduras","Origen",3,2,"Frutos secos"],["Costa Rica","Origen",4,2.2,"Miel, fruta"],["Perú","Origen",3,2,"Dulzor, chocolate"],["México","Origen",2,2,"Cacao, nueces"],["Jamaica Blue Mountain","Origen",3,2,"Suave, equilibrado"],["Etiopía","Origen",5,2.5,"Floral, cítrico"],["Kenia","Origen",5,2.5,"Frutos rojos"],["Indonesia Sumatra","Origen",2,1.8,"Terroso, especiado"],["Vietnam robusta","Origen",1,1.8,"Intenso, cuerpo"],["Arábica 100 %","Composición",3,2,"Equilibrado"],["80 % arábica / 20 % robusta","Composición",2,2,"Cuerpo y equilibrio"],["70 % arábica / 30 % robusta","Composición",2,1.9,"Cuerpo"],["50 % arábica / 50 % robusta","Composición",1,1.8,"Intenso"],["Robusta 100 %","Composición",1,1.8,"Cuerpo y amargor"],["Mezcla italiana","Composición",1,1.8,"Chocolate negro"],["Descafeinado","Composición",3,2,"Según tueste"],["Torrefacto / mezcla","Composición",0,1.7,"Tostado, amargo"],["Otro café","Composición",3,2,"Según etiqueta"]];
function round(v){return Math.round(v*10)/10}
function recipe(coffees,roasts,coffeeIndex,roastIndex,filter,dose,style,customRatio){
  if(!Number.isInteger(coffeeIndex)||!coffees[coffeeIndex]||!Number.isInteger(roastIndex)||!roasts[roastIndex]||!["p","np"].includes(filter)||!Number.isFinite(dose)||dose<8||dose>20||!["short","normal","long","custom"].includes(style))return null;
  const c=coffees[coffeeIndex],r=roasts[roastIndex],base=roastIndex===c[2]?c[3]:r[3];
  const ratio=style==="custom"?customRatio:round(style==="short"?Math.max(1.3,base-.3):style==="long"?Math.min(3.2,base+.5):base);
  if(!Number.isFinite(ratio)||ratio<1||ratio>3.5)return null;
  const temp=c[0]==="Descafeinado"?Math.max(90,r[1]-1):r[1];
  return {coffee:c[0],roast:r[0],filter,dose,ratio,temp,pre:filter==="p"?Math.min(5,r[2]):r[2],target:round(dose*ratio),time:filter==="p"?"No estricto":r[4]+" s",grind:filter==="p"?"Media-fina":"Fina de espresso"};
}
function diagnose(rec,weight,seconds,taste){
  if(!rec||!Number.isFinite(weight)||weight<0||!Number.isFinite(seconds)||seconds<=0||(weight===0&&taste!=="slow"))return null;
  const ratio=round(weight/rec.dose);let advice;
  switch(taste){
    case "balanced":advice="Si el sabor te convence, conserva los parámetros aunque el tiempo difiera de la referencia.";break;
    case "sour":advice=rec.filter==="np"&&seconds<22?"Muele ligeramente más fino y conserva el peso objetivo.":`Aumenta la extracción a unos ${round(weight+rec.dose*.2)} g; conserva los demás parámetros.`;break;
    case "bitter":advice=`Reduce la extracción a unos ${Math.max(rec.dose,round(weight-rec.dose*.2))} g.`;break;
    case "burnt":advice=rec.temp>90?`Baja la temperatura a ${rec.temp-1} °C, manteniendo el ratio.`:"Prueba un ratio menor o un café menos tostado.";break;
    case "weak":advice=`Acorta la extracción a unos ${Math.max(rec.dose,round(weight*.85))} g.`;break;
    case "strong":advice=`Prueba unos ${round(weight*1.15)} g en taza.`;break;
    case "mixed":advice="Revisa distribución, nivelación y compactación; evita modificar varios parámetros.";break;
    case "slow":advice="Detén la extracción si no hay caudal. Revisa obstrucciones, exceso de dosis y molienda demasiado fina.";break;
    case "fast":advice="Si también sabe débil o ácido, muele algo más fino y revisa la dosis; con cesta presurizada comprueba el filtro.";break;
    default:return null;
  }return {ratio,advice};
}

function bind(){
 const $=id=>document.getElementById(id), num=id=>$(id).value.trim()===""?NaN:Number($(id).value), fmt=n=>String(n).replace(".",",");
 let current=null, toastTimer;
 function notify(message){clearTimeout(toastTimer);const toast=$("toast");toast.textContent=message;toast.classList.add("visible");toastTimer=setTimeout(()=>{toast.classList.remove("visible");toast.textContent="";},4000)}
 function hideDiagnosis(){$("diagnosis").hidden=true;$("diagnosis").replaceChildren()}
 function render(){
  $("custom-label").hidden=$("style").value!=="custom";
  current=recipe(coffees,roasts,num("coffee"),num("roast"),$("filter").value,num("dose"),$("style").value,num("custom"));
  $("result").replaceChildren();$("copy").disabled=!current;$("copy-fallback-panel").hidden=true;hideDiagnosis();
  if(!current){const alert=document.createElement("p");alert.className="result-error";alert.textContent="Dosis: 8–20 g. Ratio: 1–3,5."; $("result").append(alert);return}
  for(const [label,value] of [["Espresso en taza",fmt(current.target)+" g"],["Ratio","1:"+fmt(current.ratio)],["Temperatura",current.temp+" °C"],["Preinfusión",current.pre+" s"],["Tiempo",current.time],["Molienda",current.grind]]){
    const div=document.createElement("div");div.className="metric";const l=document.createElement("small"),v=document.createElement("strong");l.textContent=label;v.textContent=value;div.append(l,v);$("result").append(div);
  }
 }
 function renderDiagnosis(){const d=diagnose(current,num("actual"),num("seconds"),$("taste").value);hideDiagnosis();if(!d){notify("Introduce un peso y un tiempo válidos y comprueba la receta.");return}const h=document.createElement("strong"),p=document.createElement("p");h.textContent=d.ratio===0?"Sin caudal · siguiente ajuste":"Ratio real: 1:"+fmt(d.ratio)+" · siguiente ajuste";p.textContent=d.advice;$("diagnosis").append(h,p);$("diagnosis").hidden=false}
 $("coffee").addEventListener("change",()=>{$("roast").value=String(coffees[num("coffee")][2]);render()});
 for(const id of ["roast","filter","dose","style","custom"])$(id).addEventListener("input",render);
 for(const id of ["actual","seconds","taste"])$(id).addEventListener("input",hideDiagnosis);
 $("analyze").addEventListener("click",renderDiagnosis);
 document.querySelectorAll("[data-roast]").forEach(button=>button.addEventListener("click",()=>{$("roast").value=button.dataset.roast;render();$("calculadora").scrollIntoView();$("roast").focus({preventScroll:true});notify("Tueste seleccionado: "+roasts[num("roast")][0]);}));
 $("copy").addEventListener("click",async()=>{if(!current)return;const r=current;const value=[r.coffee,r.roast,"Filtro: "+(r.filter==="p"?"Presurizado":"No presurizado"),"Dosis: "+fmt(r.dose)+" g","Temperatura: "+r.temp+" °C","Preinfusión: "+r.pre+" s","Ratio: 1:"+fmt(r.ratio),"En taza: "+fmt(r.target)+" g","Tiempo: "+r.time,"Molienda: "+r.grind].join("\n");
  try{await navigator.clipboard.writeText(value);notify("Receta copiada al portapapeles.")}catch{$("copy-fallback-panel").hidden=false;$("copy-fallback").value=value;$("copy-fallback").focus();$("copy-fallback").select();notify("La copia automática no está disponible. Copia la receta seleccionada.")}
 });
 $("reset").addEventListener("click",()=>{document.querySelectorAll(".prep").forEach(el=>{el.checked=false});notify("Lista de preparación reiniciada.")});
 $("roast").value=String(coffees[num("coffee")][2]);render();
}
if(typeof module!=="undefined"&&module.exports){module.exports={roasts,coffees,recipe,diagnose};}else{bind();}
