(function(root){
 'use strict';

 const states={
  today:{id:'today',side:'today',label:'Míňač',symbol:'okrídlené euro'},
  strongToday:{id:'strong-today',side:'today',label:'Míňač',symbol:'okrídlené euro, výrazný okraj',strong:true},
  split:{id:'split',side:'split',label:'Napoly',symbol:'okrídlené euro a trezor'},
  future:{id:'future',side:'later',label:'Sporič na budúcnosť',symbol:'hviezda'},
  later:{id:'later',side:'later',label:'Sporič',symbol:'trezor'},
  strongLater:{id:'strong-later',side:'later',label:'Sporič',symbol:'trezor, výrazný okraj',strong:true}
 };

 function initial(preference){
  if(preference<=10)return states.strongToday;
  if(preference<50)return states.today;
  if(preference===50)return states.split;
  if(preference<90)return states.later;
  return states.strongLater;
 }

 function latestDecisionShift(run,date){
  const points=[];
  const refund=run?.taxRefund,rescue=run?.rescue;
  if(refund && ['spend','save'].includes(refund.decision))points.push({date:refund.date,direction:refund.decision});
  points.push(...(run?.events||[]).filter(event=>event.direction));
  if(rescue && ['loan','cut'].includes(rescue.kind))points.push({date:rescue.date,direction:rescue.kind==='loan'?'spend':'save'});
  points.sort((a,b)=>a.date.localeCompare(b.date));
  let previous=null,streak=0,shift=null;
  for(const point of points){
   if(point.date>date)break;
   streak=point.direction===previous?streak+1:1;
   previous=point.direction;
   if(streak===3)shift={date:point.date,direction:point.direction};
  }
  return shift;
 }

 function changeAtDate(run,date,spendingShifts=[],futureFocusDate=null){
  if(!date)return null;
  if(run?.turbo?.enabled&&date>=run.turbo.date)return 'turbo';
  const cutDate=run?.joyReview?.accepted?run.joyReview.date:run?.reservePlan?.cutJoy?run.reservePlan.date:null;
  const cut=cutDate&&cutDate<=date?cutDate:null;
  const review=run?.reserveReview?.accepted&&run.reserveReview.date<=date?run.reserveReview.date:null;
  const focus=futureFocusDate&&futureFocusDate<=date?futureFocusDate:null;
  const spending=spendingShifts.findLast(day=>day<=date);
  const decision=latestDecisionShift(run,date);
  const latest=[cut,review,focus,spending,decision?.date].filter(Boolean).sort().at(-1);
  if(!latest)return null;
  if(cut===latest)return 'reserve';
  if(review===latest)return 'reserve-first';
  if(focus===latest)return 'future';
  return spending===latest?'spending':`choices-${decision.direction}`;
 }

 function atDate(preference,run,date,spendingShifts,futureFocusDate){
  const start=initial(preference),change=changeAtDate(run,date,spendingShifts,futureFocusDate);
  if(change==='turbo')return states.strongLater;
  if(change==='reserve')return initial(preference+10)===states.strongLater?states.strongLater:states.later;
  if(change==='reserve-first')return start===states.strongLater?start:states.later;
  if(change==='future')return states.future;
  if(change==='spending')return states.strongToday;
  if(change==='choices-spend')return start===states.strongToday?start:states.today;
  if(change==='choices-save')return start===states.strongLater?start:states.later;
  return start;
 }

 const shape='M17 4h14q2 0 4 2l7 7q2 2 2 4v14q0 2-2 4l-7 7q-2 2-4 2H17q-2 0-4-2l-7-7q-2-2-2-4V17q0-2 2-4l7-7q2-2 4-2Z';
 const half='M24 4h-7q-2 0-4 2l-7 7q-2 2-2 4v14q0 2 2 4l7 7q2 2 4 2h7Z';

 const wing='<path class="amulet-wing" d="M7.1 11.3 1.6 7.6C1.7 12.6 3.6 16.1 8 15m-5.3-2.9 2.1 1"/>';
 const wingedEuro=`<g class="amulet-winged-euro">${wing}<g transform="translate(24 0) scale(-1 1)">${wing}</g><circle class="amulet-icon-surface" cx="12" cy="12" r="5.3"/><path class="amulet-euro-mark" d="M14 9.5a2.8 2.8 0 1 0 0 5M9.4 11.3h3.7m-3.7 1.5h3.7"/></g>`;
 const vault='<g class="amulet-vault"><rect class="amulet-icon-surface" x="3.5" y="4.5" width="17" height="14.7" rx="2.3"/><path d="M6.5 19.5v1m11-1v1m.3-11v4.5"/><g class="amulet-vault-wheel"><circle cx="11.2" cy="11.9" r="2.8"/><path d="M11.2 9.1V7.8m-2.4 5.5-1.2.7m6-.7 1.2.7"/></g></g>';

 const star='<path class="amulet-icon-surface" d="m12 3 2.7 5.6 6.2.9-4.5 4.4 1.1 6.2-5.5-2.9-5.5 2.9 1-6.2-4.5-4.4 6.2-.9Z"/>';
 function glyph(side,transform){
  return `<g transform="${transform}">${side==='today'?wingedEuro:side==='future'?star:vault}</g>`;
 }

 function mark(state,{decorative=false,highlight=false}={}){
  const split=state.side==='split';
  const face=split?`<path class="amulet-today-face" d="${half}"/><path class="amulet-seam" d="M24 4v40"/>`:'';
  const symbols=split?glyph('today','translate(6 16) scale(.66)')+glyph('later','translate(25.5 16) scale(.66)'):glyph(state.id==='future'?'future':state.side,'translate(9.6 9.6) scale(1.2)');
  return `<svg class="money-amulet" data-money-amulet="${state.id}" data-amulet-side="${state.side}"${highlight?' data-amulet-highlight="true"':''} viewBox="0 0 48 48" width="48" height="48" ${decorative?'aria-hidden="true"':`role="img" aria-label="Amulet postavy, ${state.symbol}"`}><path class="amulet-face" d="${shape}"/>${face}<path class="amulet-outline" d="${shape}"/>${state.strong?`<path class="amulet-inner-rim" d="${shape}" transform="translate(4.8 4.8) scale(.8)"/>`:''}<g class="amulet-glyph">${symbols}</g></svg>`;
 }

 const api={initial,changeAtDate,atDate,mark};
 if(typeof module!=='undefined')module.exports=api;
 root.MoneyAmulet=api;
})(typeof window==='undefined'?globalThis:window);
