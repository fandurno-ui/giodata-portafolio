(function install(win){
 const names=["Óptimo","Normal","En riesgo","Crítico"],colors=["#17834b","#69a97a","#eab308","#d33d43"],keys=["perfect","normal","chaos1","chaos2"];
 const state=i=>({level:i,label:names[i],color:colors[i],key:keys[i]});
 const high=(n,a,b,c)=>!Number.isFinite(n)?null:state(n>=a?0:n>=b?1:n>=c?2:3);
 const low=(n,a,b,c)=>!Number.isFinite(n)?null:state(n<=a?0:n<=b?1:n<=c?2:3);
 const thresholds=c=>{const goal=c.availability,crit=Math.max(0,Math.min(goal-.2,c.critical));return [goal,Math.max(crit+.1,goal-2),crit]};
 const availability=(n,c)=>high(n,...thresholds(c)),fulfillment=n=>high(n,99,97,96),consumption=n=>low(Math.abs(n),2,4,7),receipt=(n,c)=>high(n,c.receipt,Math.max(0,c.receipt-1),Math.max(0,c.receipt-2.5)),autonomy=n=>!Number.isFinite(n)?null:state(n>5?0:n>=3?1:n>=1?2:3);
 const worst=arr=>arr.filter(Boolean).reduce((a,b)=>!a||b.level>a.level?b:a,null);
 const markup=s=>s?'<span class="agg-state '+s.key+'" title="Estado de control"><i></i>'+s.label+'</span>':'';
 function preview(row,site,c,mode){
  const i=keys.indexOf(mode);if(i<0)return row;
  const [a,d,e,f,t,r]=row,[goal,normal,crit]=thresholds(c),av=[Math.min(100,goal+.8),(goal+normal)/2,(normal+crit)/2,Math.max(0,crit-2)][i],
  fulfillment=[99.7,98,95.5,91][i],delta=[1,3,5.5,9][i],rc=[Math.min(100,c.receipt+.3),Math.max(0,c.receipt-.5),Math.max(0,c.receipt-1.8),Math.max(0,c.receipt-3.5)][i],
  aa=Math.round(site.mw*av),ee=Math.min(d,Math.floor(aa/100*24),Math.round(d*fulfillment/100)),ff=Math.round(ee*c.fuel*(1+delta/100)),tt=Math.round(t*(f?ff/f:1)),rr=Math.round(tt*rc/100);
  return [aa,d,ee,ff,tt,rr];
 }
 win.AggStates={state,high,low,availability,fulfillment,consumption,receipt,autonomy,worst,markup,preview,thresholds};
})(window);
