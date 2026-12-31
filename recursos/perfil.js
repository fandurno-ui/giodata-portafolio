(()=>{"use strict";
const controls=[...document.querySelectorAll("[data-branch]")],panels=[...document.querySelectorAll("[data-panel]")],summary=document.getElementById("branch-summary"),content=document.getElementById("branch-content");
const valid=new Set(controls.map(a=>a.dataset.branch));
let active=null;
function select(id,write=false){active=valid.has(id)?id:null;for(const a of controls)a.setAttribute("aria-expanded",String(a.dataset.branch===active));for(const p of panels)p.hidden=p.dataset.panel!==active;summary.hidden=!!active;content.classList.toggle("no-selection",!active);if(write){const u=new URL(location.href);if(active)u.searchParams.set("rama",active);else u.searchParams.delete("rama");if(u.hash.startsWith("#rama-"))u.hash="";if(u.href!==location.href)history.pushState(null,"",u.href)}}
function fromLocation(){const u=new URL(location.href),hash=u.hash.startsWith("#rama-")?u.hash.slice(6):null;select(u.searchParams.get("rama")||hash)}
for(const a of controls){a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0)return;e.preventDefault();select(active===a.dataset.branch?null:a.dataset.branch,true)});a.addEventListener("keydown",e=>{if(e.key===" "){e.preventDefault();select(active===a.dataset.branch?null:a.dataset.branch,true)}})}
window.addEventListener("popstate",fromLocation);window.addEventListener("hashchange",fromLocation);fromLocation();
})();