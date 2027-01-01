(()=>{"use strict";
const projects={
 aggreko:{title:"Generación eléctrica",category:"01 / Energía",accent:"#c94609",tint:"#fff0e6",href:"proyectos/aggreko/index.html?v=0.32",purpose:"Controlar la operación energética y anticipar necesidades de recursos.",benefits:["Control operativo por central y equipo.","Cumplimiento de la demanda de generación.","Anticipación de combustible y mantenimiento."]},
 auto:{title:"Repuestos y accesorios de autos",category:"02 / Comercio",accent:"#368562",tint:"#e8f5ed",href:"proyectos/autopartes/index.html?v=0.32",purpose:"Analizar ventas, compras e inventarios para aprovechar mejor el capital de trabajo.",benefits:["Rentabilidad y oportunidades comerciales.","Compras y abastecimiento según demanda.","Inventarios: faltantes y capital inmovilizado."]},
 gyf:{title:"Tecnología y telefonía",category:"03 / Comercio y servicios",accent:"#368562",tint:"#e8f5ed",href:"proyectos/gyf/index.html?v=0.32",purpose:"Integrar la gestión de ventas, administración y servicio técnico.",benefits:["Ventas, costos y márgenes.","Administración, inventarios y caja.","Reparaciones, tiempos y garantías."]}
};
const $=id=>document.getElementById(id),dialog=$("project-intro"),cards=[...document.querySelectorAll("[data-intro]")];let active=null;
const check='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="m7 12 3.3 3.3 6.7-7" stroke="white" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function open(card){try{sessionStorage.removeItem("portfolio-nav-v21")}catch(e){}const p=projects[card.dataset.intro];if(!p)return;if(dialog.open)reset(false);active=card;dialog.style.setProperty("--intro-accent",p.accent);dialog.style.setProperty("--intro-tint",p.tint);card.style.setProperty("--intro-accent",p.accent);card.classList.add("intro-selected");$("intro-category").textContent=p.category;$("intro-title").textContent=p.title;$("intro-purpose").textContent=p.purpose;$("intro-enter").setAttribute("href",p.href);const list=$("intro-list");list.replaceChildren();for(const benefit of p.benefits){const li=document.createElement("li"),span=document.createElement("span");li.innerHTML=check;span.textContent=benefit;li.append(span);list.append(li)}document.body.classList.add("intro-open");dialog.showModal();$("intro-close").focus({preventScroll:true});}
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