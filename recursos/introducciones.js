(()=>{"use strict";
const projects={
 aggreko:{title:"Aggreko",category:"01 / Energía",accent:"#c94609",tint:"#fff0e6",href:"proyectos/aggreko/index.html?v=0.20",purpose:"Supervisar la operación de centrales fijas y flota móvil, anticipando desvíos de generación, disponibilidad, combustible y mantenimiento para sostener el cumplimiento de la demanda.",benefits:["Identificar riesgos operativos por central y equipo.","Anticipar necesidades de combustible y mantenimiento.","Evaluar el cumplimiento y la capacidad de generación."]},
 auto:{title:"Accesorios de autos",category:"02 / Autopartes",accent:"#368562",tint:"#e8f5ed",href:"proyectos/autopartes/index.html?v=0.20",purpose:"Mejorar la rentabilidad de una distribuidora de autopartes mediante el análisis de ventas, demanda, compras e inventarios, para invertir mejor en mercadería y evitar faltantes.",benefits:["Optimizar las compras según demanda y stock.","Detectar exceso de inventario y capital inmovilizado.","Identificar oportunidades de venta y rentabilidad."]},
 gyf:{title:"GyF Technology",category:"03 / Tecnología",accent:"#368562",tint:"#e8f5ed",href:"proyectos/gyf/index.html?v=0.20",purpose:"Integrar la gestión comercial y el servicio técnico de celulares para conocer la rentabilidad del negocio, controlar los repuestos y mejorar el seguimiento de las reparaciones.",benefits:["Analizar ventas, márgenes y resultados del servicio técnico.","Controlar stock, compras y movimientos de caja.","Seguir reparaciones, tiempos y garantías."]}
};
const $=id=>document.getElementById(id),dialog=$("project-intro"),cards=[...document.querySelectorAll("[data-intro]")];let active=null;
const check='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="m7 12 3.3 3.3 6.7-7" stroke="white" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function open(card){const p=projects[card.dataset.intro];if(!p)return;if(dialog.open)reset(false);active=card;dialog.style.setProperty("--intro-accent",p.accent);dialog.style.setProperty("--intro-tint",p.tint);card.style.setProperty("--intro-accent",p.accent);card.classList.add("intro-selected");$("intro-category").textContent=p.category;$("intro-title").textContent=p.title;$("intro-purpose").textContent=p.purpose;$("intro-enter").setAttribute("href",p.href);const list=$("intro-list");list.replaceChildren();for(const benefit of p.benefits){const li=document.createElement("li"),span=document.createElement("span");li.innerHTML=check;span.textContent=benefit;li.append(span);list.append(li)}document.body.classList.add("intro-open");dialog.showModal();$("intro-close").focus({preventScroll:true});}
function restore(focus=true){document.body.classList.remove("intro-open");if(active){active.classList.remove("intro-selected");if(focus)active.focus({preventScroll:true});active=null}}
function reset(focus=false){if(dialog.open)dialog.close();restore(focus)}
function close(){reset(true)}
function fromUrl(){const url=new URL(window.location.href),key=url.searchParams.get("intro");if(!key)return;url.searchParams.delete("intro");window.history.replaceState(window.history.state,"",url.href);const card=cards.find(c=>c.dataset.intro===key);if(card)open(card)}
if(typeof dialog.showModal!=="function")return;
document.addEventListener("click",e=>{const card=e.target.closest?.("[data-intro]");if(!card||!projects[card.dataset.intro]||e.defaultPrevented||(e.button!=null&&e.button!==0)||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();open(card)});
$("intro-close").addEventListener("click",close);$("intro-back").addEventListener("click",close);
dialog.addEventListener("close",()=>{if(!dialog.open)restore(true)});
dialog.addEventListener("click",e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()});
$("intro-enter").addEventListener("click",e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&(e.button==null||e.button===0))reset(false)});
window.addEventListener("pagehide",()=>reset(false));
window.addEventListener("pageshow",()=>{reset(false);fromUrl()});
})();