(function(root){
 'use strict';

 const Y=typeof module!=='undefined'?require('./year-engine'):root.YearEngine;
 const states={
  today:{id:'today',symbol:'Okrídlené euro'},
  split:{id:'split',symbol:'Delený odznak'},
  later:{id:'later',symbol:'Trezor'}
 };

 function initial(share){
  return share<40?states.today:share<70?states.split:states.later;
 }

 function planChanges(budget,run,date){
  if(!date)return [];
  const joy=Y.monthlyJoy(budget),saving=Y.totals(budget).saving,room=joy+saving;
  const cut=Y.monthlyJoyCut(budget),reservePlan=run.reservePlan;
  const changes=[
   cut&&run.rescue?.kind==='cut'&&(!run.crisis||run.rescue.date<=run.crisis.date)&&{kind:'rescue-cut',date:run.rescue.date,joy:joy-cut},
   cut&&run.joyReview?.accepted&&{kind:'joy-cut',date:run.joyReview.date,joy:joy-cut},
   cut&&reservePlan?.cutJoy&&{kind:'joy-cut',date:reservePlan.date,joy:joy-cut},
   run.reserveReview?.accepted&&{kind:'reserve-first',date:run.reserveReview.date},
   reservePlan?.share>0&&{kind:'redirect',date:reservePlan.date,share:reservePlan.share},
   joy&&run.turbo?.enabled&&{kind:'turbo',date:run.turbo.date,joy:0}
  ].filter(change=>change&&change.date<=date).sort((a,b)=>a.date.localeCompare(b.date));
  return changes.map(change=>({...change,cut,...(change.joy!==undefined&&room
   ?{state:initial(100*(room-change.joy)/room)}:{})}));
 }

 function atDate(preference,budget,run,date){
  return planChanges(budget,run,date).findLast(change=>change.state)?.state||initial(preference);
 }

 function yearMoment(budget,run,projection,preference){
  const changes=planChanges(budget,run,projection.final.date);
  let state=initial(preference),transition;
  for(const change of changes){
   if(change.state&&change.state!==state){
    transition=change;
    state=change.state;
   }
  }
  if(transition||changes.length)return transition||changes.at(-1);
  const purchases=run.events.filter(event=>event.decision==='bought');
  const reservePurchase=purchases.find(event=>event.reserveDraw>0);
  if(reservePurchase)return {kind:'purchase',event:reservePurchase};
  const refund=run.taxRefund;
  if(['save','spend'].includes(refund?.decision))return {kind:'refund',refund};
  if(purchases.length)return {kind:'purchase',event:purchases[0]};
  if(projection.loanBorrowed)return {kind:'loan',amount:projection.loanBorrowed};
  const decline=run.events.find(event=>event.decision==='declined'&&event.offerId);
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

 const api={initial,atDate,yearMoment,mark};
 if(typeof module!=='undefined')module.exports=api;
 root.MoneyAmulet=api;
})(typeof window==='undefined'?globalThis:window);
