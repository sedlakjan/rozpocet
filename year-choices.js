(function(root){
 'use strict';
 const E=typeof module!=='undefined'?require('./engine'):root.BudgetEngine;
 const Y=typeof module!=='undefined'?require('./year-engine'):root.YearEngine;
 const offers=[
  {id:'summer-boat',name:'Výlet loďou na ostrov',title:'Na jeden deň na ostrov?',text:'Dovolenku máš zaplatenú z peňazí, ktoré si si odložil už vlani. V prístave ťa zaujme celodenný výlet loďou na ostrov s kúpaním v zátokách. Oproti tvojmu plánu by stál o 200 € viac.',amount:200,icon:'sun',yes:'Dovolenku mám raz do roka. Idem na ostrov (+200 €).',no:'Zostanem na pláži podľa plánu (0 € navyše).'},
  {id:'black-friday',name:'Slúchadlá na Black Friday',title:'Black Friday',text:'Akcia na slúchadlá platí len dnes. Tvoje ešte stále hrajú. Čo ti pri tej cene napadne?',regularPrice:299,amount:199,icon:'gift',yes:'O stovku lacnejšie? Beriem ich.',no:'Moje ešte hrajú. Tých 199 € si nechám.'},
  {id:'christmas',name:'Gramofón pod stromček',title:'Ešte jeden darček pod stromček?',text:'Darčeky už máš zabalené. Pár dní pred Vianocami zbadáš vo výklade gramofón za 150 €. Hneď vieš, komu by rozžiaril oči. Bol by to však darček navyše oproti tomu, čo si si na Vianoce vyčlenil.',amount:150,icon:'gift',yes:'Vianoce sú raz do roka. Pribalím aj gramofón.',no:'Darčeky už mám. Zostanem pri svojom rozpočte.'},
  {id:'evening',name:'Kino a večer vonku',title:'Kamoš volá do kina',text:'V cene je lístok aj jedlo.',amount:50,icon:'cup'},
  {id:'concert',name:'Lístok na koncert',title:'Obľúbená kapela hrá v meste',text:'V predaji ostalo pár lístkov.',amount:50,icon:'star'},
  {id:'shoes',name:'Tenisky v zľave',title:'Tenisky v zľave',text:'Tenisky lákajú už dlhšie. Starý pár ešte vydrží.',amount:50,icon:'shirt'},
  {id:'trip',name:'Jednodňový výlet',title:'Výlet na jeden deň',text:'V cene je cesta, vstupné aj jedlo.',amount:50,icon:'bus'},
  {id:'friends-holiday',name:'Dovolenka s kamoškou',title:'Kamoška navrhla dovolenku',text:'V cene je pobyt aj cesta.',amount:450,icon:'star'},
  {id:'festival',name:'Festivalový víkend',title:'Festivalový víkend',text:'Partia už plánuje odchod. Suma zahŕňa lístok, cestu aj ubytovanie.',amount:450,icon:'play'},
  {id:'robot',name:'Robotický vysávač',title:'Ponuka na robotický vysávač',text:'Vysávač by sa postaral o podlahu.',amount:450,icon:'appliance'},
  {id:'course',name:'Kurz fotografovania',title:'Otvára sa kurz fotografovania',text:'Na kurze sú ešte voľné miesta.',amount:450,icon:'book'},
  {id:'phone',name:'Nový mobil',title:'Vyšiel nový mobil',text:'Súčasný mobil stále funguje.',amount:600,icon:'phone'},
  {id:'weekend',name:'Predĺžený víkend',title:'Predĺžený víkend',text:'V ponuke je trojdňový pobyt s cestou.',amount:600,icon:'home'},
  {id:'bike',name:'Nový bicykel',title:'Nový bicykel',text:'Starý bicykel ešte poslúži.',amount:600,icon:'star'},
  {id:'console',name:'Herná konzola',title:'Herná konzola',text:'Konzola a prvé hry sú v jednom balíku.',amount:600,icon:'play'},
  {id:'tv',name:'Nový televízor',title:'Väčšia telka',text:'Ponuka na televízor s väčšou obrazovkou.',amount:1200,icon:'appliance'},
  {id:'laptop',name:'Nový notebook',title:'Rýchlejší notebook',text:'Súčasný notebook ešte funguje.',amount:1200,icon:'other'},
  {id:'holiday',name:'Dovolenka pri mori',title:'Dovolenka pri mori',text:'Suma je za pobyt aj cestu.',amount:1200,icon:'star'},
  {id:'sofa',name:'Nová sedačka',title:'Nová sedačka',text:'Sedačka rozmermi sedí do obývačky.',amount:1200,icon:'home'}
 ];
 function prepare(run,{withTaxRefund=false}={}){
  if(run.interactive)return run;
  const candidates=run.events.filter(e=>e.type==='deviation'&&e.date.slice(5,7)!=='01');
  const count=Math.round(candidates.length/3),chosen=new Set();let seed=(run.seed||1)>>>0;
  const seasonal=new Map();
  if(count>=2){
   const november=candidates.find(e=>e.date.slice(5,7)==='11'),december=candidates.find(e=>e.date.slice(5,7)==='12');
   if(november&&december){
    const firstWeekday=new Date(Date.UTC(run.year,10,1)).getUTCDay();
    const blackFriday=23+(4-firstWeekday+7)%7;
    seasonal.set(november.id,{scenarioId:'black-friday',date:`${run.year}-11-${blackFriday}`});
    seasonal.set(december.id,{scenarioId:'christmas',date:`${run.year}-12-16`});
   }
  }
  const ordinary=candidates.filter(e=>!seasonal.has(e.id)),slots=count-seasonal.size;
  for(let i=0;i<slots;i++){
   const group=ordinary.slice(Math.floor(i*ordinary.length/slots),Math.floor((i+1)*ordinary.length/slots));
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;chosen.add(group[seed%group.length].id);
  }
  const july=candidates.find(event=>event.date.slice(5,7)==='07');
  if(july&&slots>=2){
   const replaced=chosen.has(july.id)?july.id:[...chosen].at(-1);
   chosen.delete(replaced);
   seasonal.set(july.id,{scenarioId:'summer-boat',date:`${run.year}-07-18`});
  }
  return {...run,interactive:true,rescue:null,...(withTaxRefund?{taxRefund:{date:`${run.year}-04-12`,amount:5000,decision:'pending'}}:{}),events:run.events.map(e=>(chosen.has(e.id)||seasonal.has(e.id))?{...e,...seasonal.get(e.id),choiceBase:{...e},type:'choice',amount:0,included:false,decision:'pending',name:'Rozhodnutie o nákupe',text:'Počas mesiaca sa môžeš rozhodnúť, či kúpiť.'}:({...e}))};
 }
 function reset(run){const {interactive,rescue,crisis,turbo,reservePlan,reserveReview,joyReview,spendingPlan,taxRefund,decisionOrder,...base}=run;return {...base,events:run.events.map(e=>({...(e.choiceBase||e)}))};}
 function recordDecision(run,field,decision){
  const decisionOrder=(run.decisionOrder||0)+1,entry={...decision,decisionOrder};
  return {...run,decisionOrder,...(field==='events'?{events:run.events.map(event=>event.id===entry.id?entry:event)}:{[field]:entry})};
 }
 function chooseTaxRefund(run,snapshot,decision){
  const refund=run.taxRefund;
  if(refund?.decision!=='pending'||snapshot.date!==refund.date||!['spend','save','keep'].includes(decision))return run;
  if(decision!=='keep'&&snapshot.checking<refund.amount)return run;
  return recordDecision(run,'taxRefund',{...refund,decision});
 }
 function offer(snapshot,run=null,eventId=''){
  // Price variety uses account money plus a quarter of the emergency buffer.
  // Actual affordability still uses account + reserve, with drawdown disclosed.
  const capacity=Math.max(0,snapshot.checking+Math.floor(Math.max(0,snapshot.reserve)*.25));
  const tiers=capacity>=120000?[1200,600,450]:capacity>=60000?[600,450]:capacity>=45000?[450,50]:[50];
  const seen=(run?.events||[]).filter(e=>e.id!==eventId&&e.offerId),usage=price=>seen.filter(e=>offers.find(item=>item.id===e.offerId)?.amount===price).length;
  const tier=tiers.reduce((best,price)=>usage(price)<usage(best)?price:best,tiers[0]);
  const pool=offers.filter(item=>item.amount===tier),used=new Set(seen.map(e=>e.offerId));
  const fresh=pool.filter(item=>!used.has(item.id)),candidates=fresh.length?fresh:pool;
  let seed=(run?.seed||0)>>>0;for(const char of eventId)seed=(Math.imul(seed,31)+char.charCodeAt(0))>>>0;
  const scenarioId=run?.events.find(event=>event.id===eventId)?.scenarioId;
  const item=offers.find(entry=>entry.id===scenarioId)||candidates[seed%candidates.length],cost=E.cents(item.amount),available=snapshot.checking+snapshot.reserve;
  const reserveDraw=Math.min(Math.max(0,snapshot.reserve),Math.max(0,cost-snapshot.checking));
  return {...item,canBuy:available>=cost,afterChecking:snapshot.checking-cost+reserveDraw,afterReserve:snapshot.reserve-reserveDraw,reserveDraw};
 }
 function moreForJoy(budget,run,date){
  if(run.spendingPlan||run.crisis||run.rescue?.kind==='cut'||run.joyReview?.accepted||run.reservePlan?.cutJoy||date.slice(5,7)==='12')return null;
  const saving=Y.totals(budget).saving,joy=Y.monthlyJoy(budget),room=saving+joy;
  const current=room?Math.round(saving*100/room):0;
  if(!joy||current<40)return null;
  const share=current>=70?60:30,nextSaving=Math.round(room*share/100);
  if(nextSaving>=saving)return null;
  return {date,share,saving:nextSaving,extraJoy:saving-nextSaving};
 }
 function purchase(run,id,buy,snapshot,planBudget=null){
  const target=run.events.find(e=>e.id===id&&e.decision==='pending');if(!target||typeof buy!=='boolean'||snapshot.date!==target.date)return run;
  const item=offer(snapshot,run,id);if(buy&&!item.canBuy)return run;
  const spendingPlan=buy&&planBudget?moreForJoy(planBudget,run,target.date):null;
  if(planBudget&&!spendingPlan)return run;
  return recordDecision(spendingPlan?{...run,spendingPlan:{...spendingPlan,eventId:id}}:run,'events',{
   ...target,type:buy?'temptation':'covered',decision:buy?'bought':'declined',offerId:item.id,
   amount:buy?item.amount:0,...(buy?{reserveDraw:item.reserveDraw}:{couldBuy:item.canBuy}),included:!buy,
   name:buy?item.name:`Teraz nie: ${item.name}`,icon:item.icon,text:buy?'Nákup z ponuky.':'Nič sa neplatilo.'
  });
 }
 function loan(snapshot){
  const available=snapshot.available??snapshot.checking+snapshot.reserve;
  const principal=Math.max(300,Math.ceil((-available+20000)/10000)*100),total=E.cents(principal)*11/10;
  return {principal,total:Math.round(total),term:12,payment:Math.round(total/12),cost:Math.round(total)-E.cents(principal)};
 }
 function rescue(run,kind,snapshot){
  if(run.rescue||!['loan','cut','none'].includes(kind)||(snapshot.available??snapshot.checking+snapshot.reserve)>=0)return run;
  return recordDecision(run,'rescue',{kind,date:snapshot.date,...(kind==='loan'?loan(snapshot):{})});
 }
 function crisisMonth(projection,run){
  if(run.crisis)return -1;
  let streak=0;
  for(let month=0;month<12;month++){
   const end=projection.days.filter(day=>day.month===month).at(-1);if(!end)continue;
   streak=end.available<0?streak+1:0;if(streak===2)return month;
  }
  return -1;
 }
 function crisisPlan(budget,run){
  const joys=Y.monthlyBudget(budget,run,`${run.year}-12-31`).consumption.filter(row=>['outside','clothes','leisure'].includes(row.id));
  const before=joys.reduce((sum,row)=>sum+Math.round(E.cents(row.amount)*(run.rescue?.kind==='cut'?.9:1)),0);
  const after=joys.reduce((sum,row)=>sum+Math.round(E.cents(row.amount)*.3),0);
  return {before,after};
 }
 function activateCrisis(run,snapshot){
  if(run.crisis||(snapshot.available??snapshot.checking+snapshot.reserve)>=0)return run;
  return {...run,crisis:{date:snapshot.date,joyFactor:.3}};
 }
 function turboMonth(projection,run){
  if(!run.crisis||run.turbo)return -1;
  const first=Number(run.crisis.date.slice(5,7))-1+3;
  for(let month=first;month<12;month++)if(projection.days.filter(day=>day.month===month).at(-1)?.available<0)return month;
  return -1;
 }
 function turboPlan(budget,run={}){
  return {before:crisisPlan(budget,run).after,after:0};
 }
 function activateTurbo(run,snapshot,enabled=true){
  if(!run.crisis||run.turbo||typeof enabled!=='boolean'||(snapshot.available??snapshot.checking+snapshot.reserve)>=0)return run;
  const elapsed=Number(snapshot.date.slice(5,7))-Number(run.crisis.date.slice(5,7));if(elapsed<3)return run;
  return recordDecision(run,'turbo',{date:snapshot.date,enabled});
 }
 function reserveMonth(projection,run){
  if(run.reservePlan||!(projection.monthlyExpenses>0))return -1;
  for(let month=1;month<11;month++){
   const end=projection.days.filter(day=>day.month===month).at(-1);
   const contributing=projection.monthlyReserveSaving>0||projection.ledger.some(e=>e.surplus&&e.target==='reserve'&&e.amount>0&&e.date<=end?.date);
   if(end&&contributing&&end.checking>=0&&!end.debtRemaining&&end.reserve>=projection.monthlyExpenses*3)return month;
  }
  return -1;
 }
 function reviewReserve(run,snapshot,accepted,projection){
  if(run.reserveReview||typeof accepted!=='boolean'||snapshot.date!==projection.futureFocusDate)return run;
  return {...run,reserveReview:{date:snapshot.date,accepted}};
 }
 function reserveJoyCut(budget,run){
  return run.spendingPlan||run.crisis||run.rescue?.kind==='cut'||run.joyReview?.accepted?0:Y.monthlyJoyCut(budget);
 }
 function joyReviewEligible(snapshot,expenseBase){
  return Number(snapshot.date.slice(5,7))>=3&&Number(snapshot.date.slice(5,7))<=11
   &&snapshot.checking>=0&&!snapshot.debtRemaining&&snapshot.reserve>0&&snapshot.reserve<expenseBase*3;
 }
 function reviewJoy(run,snapshot,accepted,budget){
  if(run.joyReview||run.reservePlan||typeof accepted!=='boolean'||!reserveJoyCut(budget,run)||!joyReviewEligible(snapshot,Y.totals(budget).expenses))return run;
  return recordDecision(run,'joyReview',{date:snapshot.date,accepted});
 }
 function directReserve(run,snapshot,share,expenseBase,cutBudget=null){
  if(run.reservePlan||!Number.isFinite(share)||share<0||share>100||!(expenseBase>0)||snapshot.reserve<expenseBase*3||snapshot.checking<0||snapshot.debtRemaining>0)return run;
  if(cutBudget&&(share!==0||!reserveJoyCut(cutBudget,run)))return run;
  return recordDecision(run,'reservePlan',{date:snapshot.date,share:Math.round(share),expenseBase,...(cutBudget?{cutJoy:true}:{})});
 }
 function finish(run,projection=null){
  let completed={...run,rescue:run.rescue||{kind:'none'},events:run.events.map(e=>e.decision==='pending'?{...e,type:'covered',decision:'declined',amount:0,included:true,name:'Nákup vynechaný',text:'Tento nákup sa pri preskočení roka vynechal.'}:e)};
  if(run.taxRefund?.decision==='pending')completed.taxRefund={...run.taxRefund,decision:'keep'};
  if(projection){const month=crisisMonth(projection,completed);if(month>=0)completed=activateCrisis(completed,projection.days.filter(day=>day.month===month).at(-1));}
  return completed;
 }
 function timeline(projection,run,month,from=null,offerJoyReview=false){
  const days=projection.days.filter(d=>d.month===month),first=days[0];if(!first)return [];
  const previous=projection.days[first.index-1]||{...projection.opening,date:first.date};
  const points=[from?{...from,checkpoint:undefined}:previous];let shortage=false;
  const pending=new Set(run.events.filter(e=>e.decision==='pending').map(e=>e.id));
  for(const day of days){
   if(from&&day.date<from.date)continue;
   for(const entry of day.events){
    if(entry.type==='choice'&&pending.has(entry.eventId))points.push({...entry,checkpoint:{kind:'purchase',eventId:entry.eventId}});
    if(entry.taxRefund&&run.taxRefund.decision==='pending')points.push({...entry,checkpoint:{kind:'tax-refund'}});
    if(!run.rescue&&!shortage&&entry.available<0&&entry.reserve===0&&month>0){points.push({...entry,checkpoint:{kind:'rescue'}});shortage=true;}
   }
   points.push(day);
  }
  if(crisisMonth(projection,run)===month)points[points.length-1]={...points.at(-1),checkpoint:{kind:'crisis'}};
  else if(turboMonth(projection,run)===month)points[points.length-1]={...points.at(-1),checkpoint:{kind:'turbo'}};
  else if(reserveMonth(projection,run)===month)points[points.length-1]={...points.at(-1),checkpoint:{kind:'reserve'}};
  else if(!run.reserveReview&&projection.futureFocusDate===points.at(-1).date)points[points.length-1]={...points.at(-1),checkpoint:{kind:'reserve-review'}};
  else if(offerJoyReview&&!run.joyReview&&!run.reservePlan&&joyReviewEligible(points.at(-1),projection.monthlyExpenses))points[points.length-1]={...points.at(-1),checkpoint:{kind:'joy-review'}};
  return points.map(({date,checking,reserve,future,debtRemaining=0,checkpoint})=>({date,checking,reserve,future,debtRemaining,...(checkpoint?{checkpoint}:{})}));
 }
 const api={offers,prepare,reset,offer,moreForJoy,purchase,chooseTaxRefund,loan,rescue,crisisMonth,crisisPlan,activateCrisis,turboMonth,turboPlan,activateTurbo,reserveMonth,reviewReserve,reserveJoyCut,reviewJoy,directReserve,finish,timeline};if(typeof module!=='undefined')module.exports=api;root.YearChoices=api;
})(typeof window==='undefined'?globalThis:window);
