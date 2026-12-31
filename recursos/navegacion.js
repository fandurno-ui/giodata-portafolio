(()=>{"use strict";const V="0.27",KEY="portfolio-nav-v21",S="portfolio-energy-scenario-v21",valid=["historical","perfect","normal","chaos1","chaos2"],home="../../index.html?v="+V;
function read(k,def){try{return JSON.parse(sessionStorage.getItem(k)||"null")??def}catch(e){return def}}function write(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function context(){const q=new URLSearchParams(location.search),s=read(S,{mode:"historical",date:"2026-12-30"}),mode=q.get("operationScenario")||s.mode,date=q.get("date")||s.date;return {mode:valid.includes(mode)?mode:"historical",date:/^202[56]-\d\d-\d\d$/.test(date)?date:"2026-12-30"}}
function setContext(mode,date){const s={mode:valid.includes(mode)?mode:"historical",date};write(S,s);return s}
function urlFor(mid,values={}){if(["A05","A07"].includes(mid))mid="A01";const p=new URLSearchParams({...values,v:V,m:mid});return (mid==="A09"?"directivo.html":mid==="A10"?"resumen-historico.html":["A01","A02","A06"].includes(mid)?"index.html":"modulos.html")+"?"+p.toString()}
function replace(values){const u=new URL(location.href);u.searchParams.set("v",V);for(const [k,v] of Object.entries(values))if(v!=null)u.searchParams.set(k,String(v));history.replaceState(history.state,"",u.href)}
function go(href){const target=new URL(href,location.href);if(target.href===location.href)return;const stack=read(KEY,[]);if(stack[stack.length-1]!==location.href)stack.push(location.href);write(KEY,stack.slice(-50));location.assign(target.href)}
function previous(fallback){const stack=read(KEY,[]);let prev;while(stack.length){const x=stack.pop();try{const u=new URL(x);if(u.origin===location.origin&&u.pathname.includes("/giodata-portafolio/")&&u.href!==location.href){prev=u.href;break}}catch(e){}}write(KEY,stack);location.assign(prev||fallback||home)}
function reset(){write(KEY,[])}
function install(){document.querySelectorAll("[data-portfolio-home]").forEach(a=>a.addEventListener("click",reset));}
window.PortfolioNav={V,home,context,setContext,urlFor,replace,go,previous,reset,install};
})();