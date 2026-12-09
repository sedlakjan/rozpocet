(function(root){
 'use strict';

 const Y=typeof module!=='undefined'?require('./year-engine'):root.YearEngine;
 const C=typeof module!=='undefined'?require('./year-choices'):root.YearChoices;
 const states={
  today:{id:'today',label:'Míňač',symbol:'Okrídlené euro'},
  split:{id:'split',label:'Napoly',symbol:'Delený odznak'},
  later:{id:'later',label:'Sporič',symbol:'Trezor'}
 };
 const levels=[states.today,states.split,states.later];

 function initial(share){
  return share<40?states.today:share<70?states.split:states.later;
 }

 function progress(preference,run,date){
  const start=initial(preference);
  if(!run||!date)return {state:start,change:null};
  const choices=[];
  function add(direction,kind,decision,details){
   if(decision.date<=date)choices.push({direction,kind,date:decision.date,order:decision.decisionOrder||0,...details});
  }
  const refund=run.taxRefund,rescue=run.rescue;
  if(refund?.decision==='save'||(refund?.decision==='spend'&&refund.amount>10000))add(refund.decision,'refund',refund,{refund});
  const planPurchase=run.spendingPlan&&(run.spendingPlan.eventId||run.events.find(event=>event.date===run.spendingPlan.date&&event.decision==='bought')?.id);
  for(const event of run.events){
   if(planPurchase&&event.id===planPurchase)add('spend','spending-plan',event);
   else if(event.decision==='bought'&&event.amount>100)add('spend','purchase',event,{event});
   if(event.decision==='declined'&&event.offerId&&event.offerId!=='summer-boat'&&event.couldBuy!==false&&C.offers.find(item=>item.id===event.offerId)?.amount>100)add('save','decline',event,{event});
  }
  if(rescue?.kind==='loan')add('spend','loan',rescue);
  if(rescue?.kind==='cut')add('save','rescue-cut',rescue);
  if(run.joyReview?.accepted)add('save','joy-cut',run.joyReview);
  if(run.reservePlan?.cutJoy)add('save','joy-cut',run.reservePlan);
  if(run.turbo?.enabled)add('save','turbo',run.turbo);
  choices.sort((a,b)=>a.date.localeCompare(b.date)||a.order-b.order);
  let level=levels.indexOf(start),streak=0,direction=null,change=null;
  for(const choice of choices){
   streak=choice.direction===direction?streak+1:1;
   direction=choice.direction;
   if(direction==='save'&&streak!==3)continue;
   streak=0;
   const next=Math.max(0,Math.min(levels.length-1,level+(direction==='spend'?-1:1)));
   if(next!==level){
    change={from:levels[level],choice};
    level=next;
   }
  }
  return {state:levels[level],change};
 }

 function atDate(preference,run,date){
  return progress(preference,run,date).state;
 }

 function planChanges(budget,run,date){
  const cut=Y.monthlyJoyCut(budget),reservePlan=run.reservePlan;
  const spending=run.spendingPlan;
  const rescueBudget=run.rescue?.date?Y.monthlyBudget(budget,run,run.rescue.date):budget;
  const rescueCut=Y.monthlyJoyCut(rescueBudget);
  return [
   spending&&{...spending,kind:'spending-plan'},
   rescueCut&&run.rescue?.kind==='cut'&&{kind:'rescue-cut',date:run.rescue.date,cut:rescueCut},
   cut&&run.joyReview?.accepted&&{kind:'joy-cut',date:run.joyReview.date,cut},
   cut&&reservePlan?.cutJoy&&{kind:'joy-cut',date:reservePlan.date,cut},
   run.reserveReview?.accepted&&{kind:'reserve-first',date:run.reserveReview.date},
   reservePlan?.share>0&&{kind:'redirect',date:reservePlan.date,share:reservePlan.share},
   run.turbo?.enabled&&{kind:'turbo',date:run.turbo.date}
  ].filter(change=>change&&change.date<=date).sort((a,b)=>a.date.localeCompare(b.date));
 }

 function yearMoment(budget,run,projection,change){
  const plans=planChanges(budget,run,projection.final.date),choice=change?.choice;
  const purchases=run.events.filter(event=>event.decision==='bought');
  const reservePurchase=purchases.find(event=>event.reserveDraw>0),loan=projection.loanBorrowed;
  const purchase=purchases.length&&{kind:'purchase',event:reservePurchase||purchases[0],purchaseCount:purchases.length,loan};
  const borrowed=loan&&{kind:'loan',amount:loan};
  if(choice?.kind==='purchase')return {...purchase,event:choice.event};
  if(choice?.kind==='loan'&&borrowed)return borrowed;
  if(choice?.kind==='decline'||choice?.kind==='refund')return choice;
  const chosenPlan=choice&&plans.find(plan=>plan.kind===choice.kind&&plan.date===choice.date);
  if(chosenPlan||plans.length)return chosenPlan||plans.at(-1);
  if(reservePurchase||loan)return purchase||borrowed;
  const refund=run.taxRefund;
  if(['save','spend'].includes(refund?.decision))return {kind:'refund',refund};
  if(purchase)return purchase;
  const decline=run.events.find(event=>event.decision==='declined'&&event.offerId&&event.couldBuy!==false);
  if(decline)return {kind:'decline',event:decline};
  return {kind:'example'};
 }

 const shape='M17 4h14q2 0 4 2l7 7q2 2 2 4v14q0 2-2 4l-7 7q-2 2-4 2H17q-2 0-4-2l-7-7q-2-2-2-4V17q0-2 2-4l7-7q2-2 4-2Z';
 const half='M24 4h-7q-2 0-4 2l-7 7q-2 2-2 4v14q0 2 2 4l7 7q2 2 4 2h7Z';

 const wing='<path class="amulet-wing" d="M7.1 11.3 1.6 7.6C1.7 12.6 3.6 16.1 8 15m-5.3-2.9 2.1 1"/>';
 const wingedEuro=`<g class="amulet-winged-euro">${wing}<g transform="translate(24 0) scale(-1 1)">${wing}</g><circle class="amulet-icon-surface" cx="12" cy="12" r="5.3"/><path class="amulet-euro-mark" d="M14 9.5a2.8 2.8 0 1 0 0 5M9.4 11.3h3.7m-3.7 1.5h3.7"/></g>`;
 const vault='<g class="amulet-vault"><rect class="amulet-icon-surface" x="3.5" y="4.5" width="17" height="14.7" rx="2.3"/><path d="M6.5 19.5v1m11-1v1m.3-11v4.5"/><g class="amulet-vault-wheel"><circle cx="11.2" cy="11.9" r="2.8"/><path d="M11.2 9.1V7.8m-2.4 5.5-1.2.7m6-.7 1.2.7"/></g></g>';

 function glyph(side,transform){
  return `<g transform="${transform}">${side==='today'?wingedEuro:vault}</g>`;
 }

 function mark(state,{decorative=false,label='Odznak postavy'}={}){
  const split=state.id==='split';
  const face=split?`<path class="amulet-today-face" d="${half}"/><path class="amulet-seam" d="M24 4v40"/>`:'';
  const symbols=split?glyph('today','translate(6 16) scale(.66)')+glyph('later','translate(25.5 16) scale(.66)'):glyph(state.id,'translate(9.6 9.6) scale(1.2)');
  return `<svg class="money-amulet" data-money-amulet="${state.id}" data-amulet-side="${state.id}" viewBox="0 0 48 48" width="48" height="48" ${decorative?'aria-hidden="true"':`role="img" aria-label="${label}"`}><path class="amulet-face" d="${shape}"/>${face}<path class="amulet-outline" d="${shape}"/><g class="amulet-glyph">${symbols}</g></svg>`;
 }

 const api={initial,atDate,progress,yearMoment,mark};
 if(typeof module!=='undefined')module.exports=api;
 root.MoneyAmulet=api;
})(typeof window==='undefined'?globalThis:window);
