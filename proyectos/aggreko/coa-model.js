(function model(win){
 const C={internal:1288,external:50000,truck:33000,lead:8,rate:250,service:300,capacity:182200,minFulfillment:96},D0=Date.UTC(2025,0,1),DAY=86400000;
 const date=d=>new Date(D0+d*DAY).toISOString().slice(0,10),index=d=>Math.round((Date.parse(d+"T00:00:00Z")-D0)/DAY),sum=(a,fn=x=>x)=>a.reduce((n,x)=>n+fn(x),0),rnd=(a,b=0)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)},pct=(n,d)=>d?100*n/d:null,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const sitesCoords=[[-58.45,-34.65],[-64.19,-31.42],[-60.71,-31.63],[-68.85,-32.89],[-65.22,-26.82],[-65.42,-24.79],[-65.30,-24.19],[-59.02,-27.45],[-58.83,-27.47],[-55.90,-27.37],[-64.26,-27.78],[-65.78,-28.47]];
 const zones=[["Zona Oeste",16,-58.71,-34.55],["Zona Norte",12,-58.55,-34.45],["Zona Sur",10,-58.39,-34.80],["CABA",6,-58.44,-34.61],["La Plata",8,-57.95,-34.93],["Pilar–Escobar",9,-58.90,-34.42],["Luján",5,-59.12,-34.57],["Junín",6,-60.95,-34.59],["Olavarría",6,-60.32,-36.89],["Tandil",6,-59.13,-37.32],["Mar del Plata",8,-57.60,-38.00],["Bahía Blanca",8,-62.27,-38.72]];
 function distribute(total,items,capacity,weight){let result=items.map(()=>0),remaining=Math.round(total);while(remaining>0){const active=items.map((x,i)=>({i,room:capacity(x,i)-result[i],w:Math.max(.0001,weight(x,i))})).filter(x=>x.room>0);if(!active.length)throw Error("Capacidad insuficiente "+remaining);const w=sum(active,x=>x.w);let moved=0;for(const x of active){const q=Math.min(x.room,Math.floor(remaining*x.w/w));result[x.i]+=q;moved+=q}remaining-=moved;if(!moved){for(const x of active){if(!remaining)break;result[x.i]++;remaining--}}}return result}
 const state=(n,a,b,c)=>n==null?null:n>=a?0:n>=b?1:n>=c?2:3,low=(n,a,b,c)=>n==null?null:n<=a?0:n<=b?1:n<=c?2:3,worst=a=>Math.max(0,...a.filter(Number.isFinite));
 const fuelState=(h,eta)=>h<8||(eta!=null&&eta>h)?3:h<16?2:h<24?1:0;
 function fuelPlan(raw){const bySite={},shipments=[];for(const [si,s] of raw.sites.entries()){if(s.business!=="fixed")continue;let stock=120000+si*2500;const rows=raw.records[s.id].flat(),days=[];for(let d=0;d<rows.length;d++){const fuel=rows[d][3],opening=stock,target=95000+Math.round(62000*rnd(Math.floor(d/3)+7,si));let n=Math.max(0,Math.round((target+fuel-opening)/C.truck));while(opening+n*C.truck-fuel<0)n++;while(opening+n*C.truck-fuel>C.capacity)n--;const received=n*C.truck;stock=opening+received-fuel;const trips=[];for(let j=0;j<n;j++){const hour=4+j*16/Math.max(1,n-1),arrival=d*24+hour,delay=rnd(d+si,j+500)<(s.name.toLowerCase().includes("misiones")?.28:.055)?1+Math.floor(rnd(d+si,j+510)*5):0,planned=arrival-delay,dispatch=planned-C.lead;const trip={id:"CAM-"+s.id+"-"+String(d+1).padStart(3,"0")+"-"+(j+1),site:s.id,business:"fixed",request:Math.floor(dispatch/24),dispatch:Math.floor(dispatch/24),planned:Math.floor(planned/24),arrival:d,dispatchHour:dispatch,plannedHour:planned,arrivalHour:arrival,sent:C.truck,received:C.truck};trips.push(trip);shipments.push(trip)}days.push({d,opening,stock,received,sent:received,consumed:fuel,trips})}const last=days.length,mean=sum(rows.slice(-7),r=>r[3])/7,needed=Math.max(0,Math.round((130000+mean-stock)/C.truck));for(let j=0;j<needed;j++){const arrival=last*24+4+j*16/Math.max(1,needed-1),dispatch=arrival-C.lead;shipments.push({id:"PLAN-"+s.id+"-"+(j+1),site:s.id,business:"fixed",request:Math.floor(dispatch/24),dispatch:Math.floor(dispatch/24),planned:last,arrival:last,dispatchHour:dispatch,plannedHour:arrival,arrivalHour:arrival,sent:C.truck,received:0,plannedOnly:true})}bySite[s.id]=days;}return {bySite,shipments}}
 function prepare(raw){const fuel=fuelPlan(raw),sites=raw.sites.map((s,i)=>({...s,coord:sitesCoords[i],units:Array.from({length:s.mw},(_,j)=>({id:s.id==="FM01"?"FM-"+String(j+1).padStart(3,"0"):s.id+"-EQ"+String(j+1).padStart(2,"0"),j,site:s.id,initial:Math.round(4000+11000*rnd(i+1,j+1)),since:Math.round(300*rnd(j+2,i+3))}))}));let z=0;for(const [name,n,lon,lat] of zones)for(let k=0;k<n;k++){const u=sites[12].units[z++],r=.012+.075*rnd(z,13),a=2*Math.PI*rnd(z,17);Object.assign(u,{zone:name,coord:[lon+Math.cos(a)*r,lat+Math.sin(a)*r]})}return {raw,fuel,sites,days:raw.records[sites[0].id].flat().length,flat:Object.fromEntries(sites.map(s=>[s.id,raw.records[s.id].flat()]))}}
 function snapshot(db,d,observe){d=clamp(d,0,db.days-1);const out=[];for(const [si,s] of db.sites.entries()){const units=s.units.map(u=>({...u,hours:u.initial,since:u.since,services:0}));let row;for(let t=0;t<=d;t++){const [a,demand,energy,fuel]=db.flat[s.id][t];const order=units.slice().sort((x,y)=>(Number(y.remaining>0)-Number(x.remaining>0))||(y.since-x.since)||rnd(t+si,x.j)-rnd(t+si,y.j));let missing=s.mw*100-a;for(const u of units){u.avail=100;u.service=null;u.energy=0;u.demand=0}for(const u of order){if(missing<=0)break;const duration=u.services%16===15?24:u.services%4===3?8:4;if(!u.remaining&&u.since>=C.service-36)u.remaining=Math.ceil(duration/24*100);if(!u.remaining)continue;const q=Math.min(missing,u.remaining,100);u.avail-=q;missing-=q;u.remaining-=q;u.service=q*.24;if(u.remaining===0){u.since=0;u.services++}}for(const u of order){if(missing<=0)break;const q=Math.min(u.avail,missing);u.avail-=q;missing-=q}
 const run=units.slice().sort((x,y)=>rnd(t+31,y.j+si*101)-rnd(t+31,x.j+si*101));let e=energy;
 for(const u of run){const cap=u.avail*.24,q=Math.min(cap,e);u.energy=q;e-=q;if(e<1e-8)e=0;u.demand=q}
 let extra=demand-energy;for(const u of run){const q=Math.min(24-u.demand,extra);u.demand+=q;extra-=q;if(extra<1e-8)extra=0}
 if(Math.abs(e)>1e-6||Math.abs(extra)>1e-6)throw Error("Energía sin asignar "+s.id+" "+t);
 for(const u of units){u.run=u.energy;u.hours+=u.run;u.since+=u.run}if(observe)observe(s,t,units);
 if(t===d){const allocated=distribute(fuel,units,(u)=>u.energy>0?fuel:0,u=>u.energy*(.94+.12*rnd(t+si,u.j+30)));for(const [i,u] of units.entries()){u.fuel=allocated[i];u.specific=u.energy?u.fuel/u.energy:null;u.delta=u.specific==null?null:100*(u.specific/C.rate-1);u.generationState=u.demand?state(pct(u.energy,u.demand),99,97,C.minFulfillment):0;u.maintenanceState=u.since>=C.service?3:u.remaining>0||u.since>C.service-50?2:u.since>=C.service-100?1:0;u.efficiencyState=low(u.delta==null?null:Math.abs(u.delta),2,4,7);u.status=u.energy>0?"Generó":u.service?"Mantenimiento":u.demand>0?"No cumplió":u.avail===0?"Indisponible":"Disponible";u.next=Math.max(0,C.service-u.since)}row={...s,units,avail:a/100,demand,energy,fuel,specific:energy?fuel/energy:null};}
 }const balance=db.fuel.bySite[s.id]?.[d];if(balance){const internalTotal=Math.max(balance.stock-3*C.external,Math.min(balance.stock,Math.round(sum(units,u=>C.internal*(.48+.42*rnd(d+si,u.j+22))))));const levels=distribute(internalTotal,units,()=>C.internal,u=>.48+.42*rnd(d+si,u.j+22));units.forEach((u,i)=>u.stock=levels[i]);const ext=distribute(balance.stock-internalTotal,[0,1,2],()=>C.external,(_,j)=>.8+.4*rnd(d+si,j+43));row.external=ext;row.stock=balance.stock;row.opening=balance.opening;row.received=balance.received;row.internal=internalTotal;row.transit=db.fuel.shipments.filter(x=>x.site===s.id&&x.dispatchHour<(d+1)*24&&x.arrivalHour>=(d+1)*24).map(x=>({...x,eta:x.arrivalHour-(d+1)*24}));row.autonomy=row.stock/(s.mw*C.rate);row.fuelState=fuelState(row.autonomy,row.transit.length?Math.min(...row.transit.map(x=>x.eta)):null);row.delayed=row.transit.filter(t=>t.arrivalHour>t.plannedHour).length;row.logisticsState=row.autonomy<8||row.transit.length&&Math.min(...row.transit.map(t=>t.eta))>row.autonomy?3:row.delayed||!row.transit.length&&row.autonomy<16?2:row.autonomy<24?1:0}
 row.generationState=state(pct(row.energy,row.demand),99,97,C.minFulfillment);row.availabilityState=state(pct(row.avail,s.mw),98,96,93);row.overdue=units.filter(u=>u.since>=C.service).length;row.maintenanceState=row.overdue>=Math.ceil(units.length*.12)||units.some(u=>u.since>=C.service+100)?3:row.overdue>0?2:units.some(u=>u.next<50||u.remaining>0)?1:0;row.efficiencyState=low(row.specific==null?null:Math.abs(100*(row.specific/C.rate-1)),2,4,7);row.overall=worst([row.generationState,row.availabilityState,row.maintenanceState,row.fuelState,row.logisticsState,s.business==="fixed"?row.efficiencyState:null]);out.push(row)}
 return out}
 function plan(db,rows,d){
  const mode=rows[0]?.scenarioMode||"historical",stock=Object.fromEntries(rows.filter(s=>s.business==="fixed").map(s=>[s.id,s.stock]));
  const reserve={historical:2.8,perfect:3.2,normal:2.2,chaos1:1.6,chaos2:1.1}[mode],disruptions={historical:[.2,.4,.7,.1,.5,.4,.3],perfect:[0,0,0,0,0,0,0],normal:[.2,.4,.8,.3,1.2,.5,.3],chaos1:[.1,1.5,2.8,.4,2.5,.7,1.6],chaos2:[1.7,2.6,3.1,1.1,3.5,2.0,2.7]}[mode];
  return Array.from({length:7},(_,j)=>{const day=d+j+1,month=new Date(D0+day*DAY).getUTCMonth(),h=month>=3&&month<=6?6:month>=7&&month<=9?12:21;
   return {d:day,date:date(day),estimated:day>=db.days,sites:rows.map((s,si)=>{
    const known=db.flat[s.id][day],demand=known?known[1]:Math.round(s.mw*h*(s.business==="fixed"?.94:.8)*(.90+.18*rnd(day,si+40))),hours=Math.min(24,demand/s.mw+reserve),due=s.units.filter(u=>u.next<=Math.max(0,j*24+24)&&(j===0||u.next>j*24)).length;
    const hist=db.flat[s.id].slice(Math.max(0,d-6),d+1),baseMW=mode==="historical"?sum(hist,r=>r[0]/100)/hist.length:s.avail,variation=mode==="perfect"?0:(rnd(day,si+67)-.5)*.65,disruption=Math.max(0,disruptions[j]+variation),maintenance=due*4,technical=Math.max(0,Math.min(s.mw*24,baseMW*Math.max(0,hours-disruption)-maintenance));
    let fuelCap=Infinity,receipts=0,reason=technical<demand?(maintenance>0?"Disponibilidad y preventivos previstos":"Disponibilidad y ventana de despacho"):"Margen operativo suficiente";
    if(s.business==="fixed"){const rate=s.specific||C.rate,opening=stock[s.id]||0,transit=j===0?sum(s.transit||[],t=>t.eta<=hours?t.sent:0):0,required=Math.max(0,Math.ceil((demand*rate+Math.min(C.capacity*.55,60000)-opening-transit)/C.truck)),miss=mode==="chaos2"?(j===2||j===4?2:1):mode==="chaos1"&&(j===2||j===4)?1:0;
     const delayedOpening=j===0&&s.transit?.length&&s.transit.every(t=>t.eta>opening/(s.mw*rate))&&mode==="chaos2";
     receipts=transit+Math.max(0,required-miss)*C.truck;fuelCap=delayedOpening?opening/rate:(opening+receipts)/rate;
     if(fuelCap<technical&&fuelCap<demand)reason=delayedOpening?"Autonomía insuficiente antes de la llegada":"Reposición estimada de combustible insuficiente";
     const used=Math.min(demand,technical,fuelCap)*rate;stock[s.id]=clamp(opening+receipts-used,0,C.capacity)
    }
    const capacity=Math.max(0,Math.floor(Math.min(technical,fuelCap))),margin=capacity-demand;return {id:s.id,demand,capacity,due,margin,hours,reason,receipts,technical:Math.floor(technical),fuelLimit:Number.isFinite(fuelCap)?Math.floor(fuelCap):null,state:margin<0?3:margin<demand*.05?2:margin<demand*.12?1:0}
   })}
  })
 }
 const profiles={perfect:[0],normal:[0,1,1,0,1],chaos1:[0,1,2,1,2],chaos2:[3,2,1,3,2,3]};
 const monthlyPressure=[-.8,.45,-.25,.85,-.6,.15,1,-.35,.6,-1,.3,0];
 function dispatchTarget(d,i,mode,mw,demand){const profile=profiles[mode];if(!profile)return null;const tier=profile[(i+Math.floor(d/7))%profile.length],av=[100,97.8,94.7,87.5][tier],variation=rnd(d+11,i+31),month=new Date(D0+d*DAY).getUTCMonth(),pressure=monthlyPressure[month],ratio=mode==="perfect"?1:mode==="normal"?.990+.008*variation+.006*pressure:mode==="chaos1"?([.995,.973,.937,.90][tier]+.005*(variation-.5)+.017*pressure):([.99,.969,.915,.858][tier]+.012*(variation-.5)+.029*pressure),requested=Math.round(demand*100),missing=Math.round(mw*(100-av)*100)/100,physical=Math.floor((mw*100-missing)*24+1e-6);return {tier,av,requested,target:Math.min(requested,physical,Math.round(requested*clamp(ratio,0,1)))}}
 function scenario(rows,d,mode,db){
  if(mode==="historical")return rows;
  const profile=profiles[mode];if(!profile)return rows;
  const ledger=db?dailyLedger(db,mode):null;
  return rows.map((base,i)=>{
   const dispatch=dispatchTarget(d,i,mode,base.mw,base.demand),{tier,av}=dispatch,normalRisk=mode==="normal"&&base.business==="fixed"?((i-Math.floor(d/7)%12+12)%12):-1,rate=normalRisk===1?264:[250,257,264,276][tier],units=base.units.map(u=>({...u}));
   const demandParts=units.map(u=>Math.round(u.demand*100));let correction=Math.round(base.demand*100)-sum(demandParts);for(let j=0;correction!==0&&j<units.length;j++){const change=correction>0?Math.min(correction,2400-demandParts[j]):-Math.min(-correction,demandParts[j]);demandParts[j]+=change;correction-=change;}
   for(let j=0;j<units.length;j++){const u=units[j];u.avail=100;u.demand=demandParts[j]/100;u.service=null;u.remaining=0;u.fault=false;u.restriction=false}
   let missing=Math.round(units.length*(100-av)*100)/100;
   const outageOrder=units.slice().sort((a,b)=>(tier===1?a.demand-b.demand:b.demand-a.demand)||rnd(d+i,a.j)-rnd(d+i,b.j));
   for(const u of outageOrder){if(missing<=1e-8)break;const spare=100,lost=Math.min(spare,missing);if(lost<=1e-8)continue;u.avail=100-lost;missing-=lost;if(tier===1){u.service=lost*.24}else if(lost>=100){u.fault=true}else{u.restriction=true}}
   const requested=dispatch.requested,caps=units.map(u=>Math.floor((u.avail*.24+1e-8)*100)),target=Math.min(dispatch.target,sum(caps));
   const preferred=units.map((u,k)=>Math.min(demandParts[k],caps[k])),preferredTotal=sum(preferred);let delivered=preferredTotal>target?distribute(target,units,(_,k)=>preferred[k],(_,k)=>preferred[k]):preferred.slice();
   if(sum(delivered)<target){const extra=distribute(target-sum(delivered),units,(_,k)=>caps[k]-delivered[k],(_,k)=>Math.max(1,demandParts[k]-delivered[k]));delivered=delivered.map((v,k)=>v+extra[k])}
   let remaining=requested-target;const unmet=units.map((u,k)=>Math.max(0,demandParts[k]-delivered[k])),first=Math.min(remaining,sum(unmet)),requestedExtra=distribute(first,units,(_,k)=>unmet[k],(_,k)=>unmet[k]);remaining-=first;
   if(remaining>0){const extra=distribute(remaining,units,(_,k)=>2400-delivered[k]-requestedExtra[k],(_,k)=>100-units[k].avail+1);for(let k=0;k<units.length;k++)requestedExtra[k]+=extra[k]}
   for(let j=0;j<units.length;j++){const u=units[j];u.demand=(delivered[j]+requestedExtra[j])/100;u.energy=delivered[j]/100;u.dispatchLimited=u.energy+1e-8<u.demand&&u.energy+1e-8<u.avail*.24;u.run=u.energy;u.hours=Math.max(0,u.hours-base.units[j].run+u.run);
    u.since=tier===0?Math.round(45+135*rnd(d+i,j+9)):tier===1?(j===0?270:Math.round(70+120*rnd(d+i,j+9))):tier===2?(j===0?315:Math.round(100+160*rnd(d+i,j+9))):(j<Math.ceil(units.length*.24)?Math.round(410+30*rnd(d+i,j)):Math.round(130+140*rnd(d+i,j+9)));
    if(normalRisk===0&&j===0)u.since=C.service+15;u.next=Math.max(0,C.service-u.since);u.maintenanceState=state(C.service-u.since,100,50,.00001);u.generationState=u.demand?state(pct(u.energy,u.demand),99,97,C.minFulfillment):0;
    u.fuel=Math.round(u.energy*rate*(.997+.006*rnd(d+i,j+52)));u.specific=u.energy?u.fuel/u.energy:null;u.delta=u.specific==null?null:100*(u.specific/C.rate-1);u.efficiencyState=low(u.delta==null?null:Math.abs(u.delta),2,4,7);u.status=u.fault?"Fuera de servicio por avería":u.energy>0?"Generó":u.service?"Mantenimiento":u.avail===0?"Indisponible":u.demand>0?"No cumplió":"Disponible";
   }
   const daily=ledger?.bySite[base.id]?.[d];if(daily){const fu=distribute(daily.fuel,units,u=>u.energy?daily.fuel:0,u=>u.energy*(.997+.006*rnd(d+i,u.j+52)));units.forEach((u,k)=>{u.fuel=fu[k];u.specific=u.energy?u.fuel/u.energy:null;u.delta=u.specific==null?null:100*(u.specific/C.rate-1);u.efficiencyState=low(u.delta==null?null:Math.abs(u.delta),2,4,7)})}
   const row={...base,units,scenarioMode:mode,scenarioTier:tier,avail:sum(units,u=>u.avail)/100,demand:sum(units,u=>u.demand),energy:sum(units,u=>u.energy),fuel:sum(units,u=>u.fuel)};row.specific=row.energy?row.fuel/row.energy:null;
   row.generationState=state(pct(row.energy,row.demand),99,97,C.minFulfillment);row.availabilityState=state(pct(row.avail,row.mw),98,96,93);row.overdue=units.filter(u=>u.since>=C.service).length;row.maintenanceState=row.overdue>=Math.ceil(units.length*.12)||units.some(u=>u.since>=C.service+100)?3:row.overdue?2:units.some(u=>u.next<50)?1:0;row.efficiencyState=low(row.specific==null?null:Math.abs(100*(row.specific/C.rate-1)),2,4,7);
   if(base.business==="fixed"){
    const fuelRisk=normalRisk===2&&d%2===0;row.stock=daily?.stock??Math.round(row.mw*C.rate*(fuelRisk?12:[25,20,12,5][tier]));row.internal=Math.max(row.stock-3*C.external,Math.min(row.stock,Math.round(units.length*C.internal*[.85,.72,.54,.28][tier])));const levels=distribute(row.internal,units,()=>C.internal,u=>.8+.4*rnd(d+i,u.j+6));units.forEach((u,j)=>u.stock=levels[j]);row.external=distribute(row.stock-row.internal,[0,1,2],()=>C.external,(_,j)=>.9+.2*rnd(d+i,j+21));
    const min=Math.max(0,Math.ceil((row.stock+row.fuel-C.capacity)/C.truck)),max=Math.floor((row.stock+row.fuel)/C.truck),n=clamp(Math.round(row.fuel/C.truck),min,max);row.received=daily?.received??n*C.truck;row.opening=daily?.opening??row.stock+row.fuel-row.received;
    const eta=fuelRisk?3:[0,3,5,10][tier],delay=tier>=2?3:0,cut=(d+1)*24;row.transit=tier===0&&!fuelRisk?[]:[{id:"SIM-"+row.id+"-01",site:row.id,eta,sent:C.truck,received:0,dispatchHour:cut+eta-delay-C.lead,plannedHour:cut+eta-delay,arrivalHour:cut+eta}];if(ledger){row.transit=ledger.shipments.filter(x=>x.site===row.id&&x.dispatchHour<cut&&x.arrivalHour>=cut).map(x=>({...x,eta:x.arrivalHour-cut}));}row.delayed=row.transit.filter(t=>t.arrivalHour>t.plannedHour).length;row.autonomy=row.stock/(row.mw*C.rate);const nextEta=row.transit.length?Math.min(...row.transit.map(t=>t.eta)):null;row.fuelState=fuelState(row.autonomy,nextEta);row.logisticsState=row.autonomy<8||nextEta!=null&&nextEta>row.autonomy?3:row.delayed||!row.transit.length&&row.autonomy<16?2:row.autonomy<24?1:0;
   }
   row.overall=worst([row.generationState,row.availabilityState,row.maintenanceState,row.fuelState,row.logisticsState,row.business==="fixed"?row.efficiencyState:null]);return row;
  });
 }
 function operation(u){
  if(u.fault&&u.energy===0)return {code:"fault",level:3,label:"Avería",reason:"Avería simulada: equipo fuera de servicio todo el día; no pudo entrar en generación."};
  if(u.energy>0){
   if(u.restriction&&u.energy+0.01<u.demand)return {code:"restricted",level:2,label:"Con restricción",reason:"Generó, pero una restricción de disponibilidad simulada limitó el despacho."};
   if(u.service&&u.energy+0.01<u.demand)return {code:"service_partial",level:2,label:"Generó / mant.",reason:"Generó durante el día y tuvo una intervención de mantenimiento que limitó el despacho."};
   return {code:"running",level:1,label:"Generó normal",reason:"Registró generación durante el día; no tiene una avería total registrada."+(u.energy+0.01<u.demand?"  Hay una diferencia de despacho que se controla por separado.":"")};
  }
  if(u.service)return {code:"service",level:2,label:"Mantenimiento",reason:"Equipo sin generación durante el día, con intervención de mantenimiento registrada."};
  if(u.avail<100)return {code:"unknown",level:2,label:"Indisponibilidad",reason:"Sin generación y con disponibilidad reducida; el histórico no identifica la causa técnica."};
  if(u.demand>0)return {code:"notrun",level:2,label:"No despachado",reason:"Tenía demanda asignada pero no generó; sin avería registrada."};
  return {code:"standby",level:null,label:"En reserva",reason:"Disponible, sin demanda asignada durante el día."};
 }

 function monthlyGeneration(db,rows,d,ids){const year=Number(date(d).slice(0,4)),out=[];for(let k=0;k<12;k++){const start=index(year+"-"+String(k+1).padStart(2,"0")+"-01"),end=index(new Date(Date.UTC(year,k+1,1)).toISOString().slice(0,10))-1,last=Math.min(end,d,db.days-1);let energy=0,demand=0;if(start<=last){for(const s of rows.filter(x=>ids.has(x.id))){const raw=db.flat[s.id];for(let t=Math.max(0,start);t<=last;t++){if(t===d){energy+=s.energy;demand+=s.demand}else if(raw[t]){const mode=s.scenarioMode||"historical",i=db.sites.findIndex(x=>x.id===s.id);const daily=dailyLedger(db,mode).bySite[s.id][t];energy+=daily.energy;demand+=daily.demand}}}}out.push({month:k,year,start,end,days:Math.max(0,last-start+1),partial:start<=last&&last<end,energy,demand})}return out}

 const ledgerCache=new WeakMap();
 function dailyLedger(db,mode="historical"){
  let cache=ledgerCache.get(db);if(!cache){cache=new Map();ledgerCache.set(db,cache)}if(cache.has(mode))return cache.get(mode);
  const historical=!profiles[mode],bySite={},shipments=historical?db.fuel.shipments.slice():[];
  for(const [i,s] of db.sites.entries()){
   let stock=s.business==="fixed"?db.fuel.bySite[s.id][0].opening:null;
   bySite[s.id]=db.flat[s.id].map(([a,demand,energy,fuel],d)=>{
    const x=historical?null:dispatchTarget(d,i,mode,s.mw,demand),tier=x?.tier??null,missing=x?Math.round(s.mw*(100-x.av)*100)/100:0,avail=x?(s.mw*100-missing)/100:a/100;
    if(x){energy=x.target/100;const normalRisk=mode==="normal"&&s.business==="fixed"?((i-Math.floor(d/7)%12+12)%12):-1,rate=normalRisk===1?264:[250,257,264,276][tier];fuel=Math.round(energy*rate)}
    const row={d,id:s.id,name:s.name,business:s.business,mw:s.mw,demand,energy,fuel,avail,lost:(s.mw-avail)*24,tier,opening:null,stock:null,received:0,sent:0};
    if(s.business==="fixed"){
     if(historical){Object.assign(row,db.fuel.bySite[s.id][d]);return row}
     const normalRisk=mode==="normal"?((i-Math.floor(d/7)%12+12)%12):-1,goal=s.mw*C.rate*(normalRisk===2&&d%2===0?12:[25,20,12,5][tier]),opening=stock;
     const min=Math.max(0,Math.ceil((fuel-opening)/C.truck)),max=Math.max(min,Math.floor((C.capacity+fuel-opening)/C.truck)),n=mode==="perfect"?clamp(Math.ceil((s.mw*C.rate*24+fuel-opening)/C.truck),min,max):clamp(Math.round((goal+fuel-opening)/C.truck),min,max);
     const received=n*C.truck;stock=opening+received-fuel;Object.assign(row,{opening,received,sent:received,stock});
     for(let k=0;k<n;k++){
      const late=mode!=="perfect"&&(rnd(d+i,k+190)<(tier===3?.38:tier===2?.22:tier===1?.07:.025)),delay=late?1+Math.floor(rnd(d,k+i+201)*5):0,arrivalHour=d*24+4+k*16/Math.max(1,n-1),plannedHour=arrivalHour-delay,dispatchHour=plannedHour-C.lead;
      shipments.push({id:"ESC-"+s.id+"-"+d+"-"+k,site:s.id,business:"fixed",request:Math.floor(dispatchHour/24),dispatch:Math.floor(dispatchHour/24),planned:Math.floor(plannedHour/24),arrival:d,dispatchHour,plannedHour,arrivalHour,sent:C.truck,received:C.truck})
     }
    }return row
   });
   if(!historical&&s.business==="fixed"){
    const last=db.days,mean=sum(bySite[s.id].slice(-7),r=>r.fuel)/7,n=Math.max(0,Math.round((130000+mean-stock)/C.truck));
    for(let k=0;k<n;k++){const arrivalHour=last*24+4+k*16/Math.max(1,n-1),dispatchHour=arrivalHour-C.lead;shipments.push({id:"ESC-PLAN-"+s.id+"-"+k,site:s.id,business:"fixed",request:Math.floor(dispatchHour/24),dispatch:Math.floor(dispatchHour/24),planned:last,arrival:last,dispatchHour,plannedHour:arrivalHour,arrivalHour,sent:C.truck,received:0,plannedOnly:true})}
   }
  }
  const result={bySite,shipments,rows:Object.values(bySite).flat(),mode:historical?"historical":mode};cache.set(mode,result);return result
 }


 const maintenanceCache=new WeakMap();
 function maintenanceDays(db,mode){
  let cache=maintenanceCache.get(db);if(!cache){cache=new Map();maintenanceCache.set(db,cache)}if(cache.has(mode))return cache.get(mode);const out={};
  for(const s of db.sites)out[s.id]=Array(db.days).fill(0);
  if(!profiles[mode])snapshot(db,db.days-1,(s,d,us)=>{out[s.id][d]=us.filter(u=>u.since>=C.service).length});
  else for(const [i,s] of db.sites.entries())for(let d=0;d<db.days;d++){const {tier}=dispatchTarget(d,i,mode,s.mw,db.flat[s.id][d][1]),normalRisk=mode==="normal"&&s.business==="fixed"?((i-Math.floor(d/7)%12+12)%12):-1;out[s.id][d]=tier===3?Math.ceil(s.units.length*.24):tier===2||normalRisk===0?1:0}
  cache.set(mode,out);return out
 }
 win.COA={dailyLedger,maintenanceDays,C,date,index,sum,pct,state,low,worst,fuelState,fuelPlan,prepare,snapshot,scenario,operation,plan,monthlyGeneration,dispatchTarget,zones};
})(window);
