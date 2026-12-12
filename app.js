(() => {
 'use strict';
 const E=BudgetEngine,Y=YearEngine,$=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const money=n=>new Intl.NumberFormat('sk-SK',{style:'currency',currency:'EUR',maximumFractionDigits:n%100?2:0}).format(n/100),date=s=>new Intl.DateTimeFormat('sk-SK',{day:'numeric',month:'long',timeZone:'UTC'}).format(E.parseDate(s));
 const months=['Január','Február','Marec','Apríl','Máj','Jún','Júl','August','September','Október','November','December'];
 const characterAnswers=['Takmer nikdy.','Zriedka.','Občas.','Často.','Takmer vždy.','Vždy.'];
 const answers=['Takmer vôbec.','Väčšinou sa ho nedržia.','Skôr sa ho nedržia.','Skôr sa ho držia.','Väčšinou sa ho držia.','Takmer vždy.'];
 const paths={coins:'M5 4h14v5H5V4Zm2 5v5h14V9M3 14h14v6H3v-6m4 3h6',shirt:'m8 3 4 2 4-2 6 6-4 3-2-3v12H8V9l-2 3-4-3 6-6Z',shield:'m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Zm-5 10 3 3 7-7',carShield:'M3 11h15v8H3v-8Zm2 0 2-7h8l2 7M6 19v3m9-3v3m3-18 5 2v4l-5 3-3-2',other:'M3 5h18v14H3V5Zm4 7h.1m4.9 0h.1m4.9 0h.1',euro:'M18 5a7 7 0 0 0-11 7 7 7 0 0 0 11 7M4 10h11M4 14h10',arrow:'M12 3v17m-6-6 6 6 6-6',basket:'M3 9h18l-2 11H5L3 9Zm4 0 5-7 5 7M9 12v5m6-5v5',cup:'M4 5h12v10a5 5 0 0 1-10 0V5m10 2h3a3 3 0 0 1 0 6h-3M3 22h17',star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z',bag:'M5 7h14l2 15H3L5 7Zm3 0V5a4 4 0 0 1 8 0v2',home:'m2 11 10-9 10 9M5 9v12h14V9m-10 12v-8h6v8',phone:'M6 2h12v20H6V2Zm4 17h4',play:'m7 3 14 9-14 9V3Z',appliance:'M4 2h16v20H4V2Zm0 7h16M8 4v1m0 6v4',health:'M8 2h8v6h6v8h-6v6H8v-6H2V8h6V2Z',car:'M3 10h18v9H3v-9Zm2 0 2-7h10l2 7M6 19v3m12-3v3M6 14h2m8 0h2',bus:'M4 2h16v17H4V2Zm0 10h16M8 4v8m8 0V4M6 19v3m12-3v3',book:'M12 4v18M2 3l10 2 10-2v16l-10 2-10-2V3Z',gift:'M2 8h20v5H2V8Zm2 5v9h16v-9M12 8v14M12 8C2 8 5-4 12 8Zm0 0c10 0 7-12 0 0Z'};
 paths.fingerprint='M4 13v-1a8 8 0 0 1 16 0v3M7 17v-5a5 5 0 0 1 10 0v6m-7 3v-9a2 2 0 0 1 4 0v9m-8-2 1 2m12-3-1 3';
 paths.compass='M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-6-4-2 6-6 2 2-6 6-2Z';
 paths.sun='M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1';
 paths.wallet='M4 5h15v14H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm15 5h3v5h-3a2.5 2.5 0 0 1 0-5Zm0 2.5h.01';
 paths.ticket='M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V6Zm11 2v1m0 2v2m0 2v1';
 paths.umbrella='M3 12a9 9 0 0 1 18 0H3Zm9-9v17a2 2 0 0 0 4 0M12 1v2';
 paths.switch='M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5';
 const icon=(name,size=23)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.star}"/></svg>`;
 const groups=[['fixed','Pravidelné výdavky','Platby, s ktorými počítaš'],['consumption','Bežná spotreba','Každodenné potreby aj radosti'],['insurance','Poistenia','Mesačné poistné a modelové krytie'],['saving','Rezerva','Odkladanie · peniaze bokom'],['goals','Na budúcnosť','Odkladanie · tvoje budúce ciele']];
 let lastHaptic=0,lastHapticValue=null;
 function haptic(value){if(reduced.matches||typeof navigator==='undefined'||typeof navigator.vibrate!=='function')return;const now=Date.now();if(value===lastHapticValue||now-lastHaptic<65)return;lastHaptic=now;lastHapticValue=value;try{navigator.vibrate(8);}catch{}}
 let revealBusy=false,revealTimer=null,flight=null,pendingEvent=null;
 const settledStickers=new Set(),stickerTimers=new Map();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const genders=Object.fromEntries(BudgetCharacters.profiles.map(p=>[p.id,p.defaultGender]));
 const identity=p=>p.variants[genders[p.id]];
 const genderSwitch=p=>`<div class="gender-switch" role="group" aria-label="Podoba postavy pri príjme ${p.income} eur">${[['male','♂','Muž'],['female','♀','Žena']].map(([value,glyph,label])=>`<button type="button" data-action="gender" data-character="${p.id}" data-gender="${value}" aria-label="${label} · ${p.income} €" aria-pressed="${genders[p.id]===value}" title="${label}"><span aria-hidden="true">${glyph}</span></button>`).join('')}</div>`;
 let character=null,traits={discipline:4,future:50,goalShare:50},characterIncome=1100,characterReserve=1000,characterSeed=null,characterInsured=false;
 let attempt=1;
 const sound=typeof SimulationSound==='undefined'?null:SimulationSound.create();
 let lastPaymentDay=null;
 let budget=Y.defaults(),answer=null,run=null,projection=null,plan=null,previous=null,step='welcome',revealed=0,cursor=-1,playing=false,timer=null,inspected=null,editing=false;
 const primary=(a,t,disabled=false)=>`<button class="button primary ${a==='reveal'?'month-discover':''} ${a==='play'&&playing?'is-simulating':''}" data-action="${a}" ${disabled?'disabled':''} ${a==='play'&&playing?'aria-busy="true"':''}>${a==='reveal'?'<span class="discover-plus" aria-hidden="true">+</span>':''}${t}${a==='play'&&playing?'<span class="simulation-spinner" aria-hidden="true"></span>':a==='reveal'?'':'<span aria-hidden="true">→</span>'}</button>`;
 const title=(k,h,p='')=>`<div class="flow-heading">${k?`<p class="eyebrow">${k}</p>`: ''}<h1 tabindex="-1">${h}</h1>${p?`<p>${p}</p>`:''}</div>`;
 const progress=n=>`<nav class="flow-progress" aria-label="Postup">${(character?['Postava','Správanie','Január','Celý rok']:['Rozpočet','Tvoj odhad','Január','Celý rok']).map((s,i)=>`<span class="${i===n?'current':i<n?'done':''}"><b>${i<n?'✓':String(i+1).padStart(2,'0')}</b>${s}</span>`).join('')}</nav>`;
 function stop(){clearTimeout(timer);playing=false;}
 const screenHistory=[];
 let screenIndex=-1,monthReview=false,yearSelected=null;
 let yearDecision=null,yearContinuation=null,yearIntroPreview=false;
 function closeYearDecision(){if($('#year-decision')?.open)$('#year-decision').close();yearDecision=null;yearContinuation=null;}
 function rememberScreen(){
  return JSON.parse(JSON.stringify({step,character,traits,characterIncome,characterReserve,characterSeed,characterInsured,
   attempt,budget,answer,run,projection,plan,previous,revealed,cursor,lastPaymentDay,inspected,editing,
   monthReview,yearSelected,genders,settled:[...settledStickers],monthRulesOpen,receiptTransfersOpen,eventCardsOpen,scroll:window.scrollY||0}));
 }
 function saveScreen(){if(screenIndex>=0)screenHistory[screenIndex]=rememberScreen();}
 function screenNavigation(){
  $('#screen-navigation').innerHTML=`${screenIndex>0&&!['character','january','year'].includes(step)?'<button class="button secondary" data-action="screen-back">← Späť</button>':''}${!monthReview&&screenIndex<screenHistory.length-1?'<button class="button secondary screen-forward" data-action="screen-forward">Ďalej →</button>':''}`;
 }
 function restoreScreen(index){
  stop();finishReveal(false);yearMotion?.reset();closeYearDecision();
  for(const timer of stickerTimers.values())clearTimeout(timer);
  stickerTimers.clear();
  const state=JSON.parse(JSON.stringify(screenHistory[index]));
  ({step,character,traits,characterIncome,characterReserve,characterSeed,characterInsured,attempt,budget,answer,
   run,projection,plan,previous,revealed,cursor,lastPaymentDay,inspected,editing,
   monthReview,yearSelected,monthRulesOpen,receiptTransfersOpen,eventCardsOpen}=state);
  Object.assign(genders,state.genders);
  settledStickers.clear();state.settled.forEach(id=>settledStickers.add(id));
  screenIndex=index;render();screenNavigation();
  window.scrollTo({top:state.scroll,behavior:'instant'});
 }
 function forgetForward(){screenHistory.splice(screenIndex+1);screenNavigation();}
 function nav(s){
  stop();finishReveal(false);yearMotion?.reset();closeYearDecision();step=s;inspected=null;render();
  if(s==='result')$('#journey .final-hero')?.classList.add('is-revealing');
  screenHistory.splice(screenIndex+1);screenHistory.push(rememberScreen());screenIndex=screenHistory.length-1;
  screenNavigation();window.scrollTo({top:0,behavior:'instant'});$('#journey h1')?.focus({preventScroll:true});
 }
 let topbarAmuletState=null;
 function updateTopbarAmulet(date=projection?.days[cursor]?.date){
  const slot=$('#topbar-amulet');
  const visible=character&&['january','year','result'].includes(step);
  const state=visible?MoneyAmulet.atDate(traits.future,run,date):null;
  if(topbarAmuletState===state)return;
  topbarAmuletState=state;
  slot.innerHTML=state?MoneyAmulet.mark(state):'';
  slot.hidden=!state;
 }
 function render(){
  if(['january','year','result'].includes(step)){scene();return;}
  updateTopbarAmulet();
  if(step==='welcome')welcome();else if(step==='character')characterForm();else if(step==='budget')form();else question();
 }
 // Optional sample cards are independent of the random scenario.
 const samples=[
  ['ticket','Lístok na koncert','Kúpiš ho za 50 €?'],
  ['sun','Dovolenka','Priplatíš si 200 €?'],
  ['coins','Preplatok na dani','Kam dáš 50 € navyše?'],
  ['gift','Black Friday','Slúchadlá za 199 €?'],
  ['euro','Aha, päťka!','Vo vrecku zimnej bundy.']
 ];
 let sampleIndex=0,asideTimer;
 function sampleCard(){
  const [glyph,label,question]=samples[sampleIndex];
  const secret=sampleIndex===4;
  return `<span class="sample-face sample-${glyph}"><span class="sample-symbol">${secret?'5':icon(glyph,42)}</span><span class="sample-copy"><small>${secret?'TAJNÁ KARTA · 05':'UKÁŽKA Z HRY'}</small><b>${label}</b>${question}</span><span class="sample-next">${icon('switch',20)}</span></span>`;
 }
 function roomAfterNeeds(p){
  const example=BudgetCharacters.budgetFor(p.id,p.income,0,100,false);
  return money(Y.totals(example).saving);
 }
 function welcome(){
  $('#journey').innerHTML=`<section class="character-welcome">
   <div class="welcome-bubble">
    <div class="flow-heading">
     <h1 tabindex="-1">Výplata príde.<br><span>Život má iné plány.</span></h1>
     <p>Vyber si postavu, rozdeľ jej výplatu a rozhoduj za ňu celý rok.</p>
    </div>
    <button class="sample-deck" data-action="deal-sample" type="button" aria-label="Ďalšia ukážka z hry" aria-describedby="sample-slot"><span id="sample-slot" aria-live="polite">${sampleCard()}</span></button>
    <svg class="welcome-bubble-tail" viewBox="0 0 86 36" aria-hidden="true"><path fill="currentColor" transform="translate(0 36) rotate(-90)" d="M32 86C32 72.5567 24.9356 60.1404 13.4584 53.4239L2.16336 46.8101C-.721121 45.1259-.721121 40.8947 2.16336 39.2104L13.4584 32.5966C24.9356 25.8596 32 13.4433 32 0V86ZM32 0V86H36V0Z"/></svg>
   </div>
   <h2 class="selection-heading">Za koho si zahráš?</h2>
   <div class="character-grid">${BudgetCharacters.profiles.map(p=>`<article class="character-option">${genderSwitch(p)}<button class="character-card ${p.id}" data-action="choose-character" data-character="${p.id}"><span class="avatar-stage"><img src="assets/avatars/${identity(p).avatar}.png" alt="" width="260" height="260"></span><span class="character-name">${identity(p).name}</span><strong>${money(E.cents(p.income))}<small> čistého / mesiac</small></strong><span class="room-left">Po základných platbách <b>${roomAfterNeeds(p)}</b></span><span class="card-cta">Vybrať postavu <span aria-hidden="true">→</span></span></button></article>`).join('')}</div>
   <div class="custom-entry"><div><h2>Radšej s vlastnými číslami?</h2><p>Vyskúšaj, ako by podobný rok vyzeral pri tvojom rozpočte.</p></div><button class="button secondary" data-action="begin">Vytvoriť vlastný rozpočet →</button></div>
  </section>`;

 }
 function openCharacterPicker(){
  const dialog=$('#character-picker');
  dialog.innerHTML=`<button class="dialog-close" data-action="close-character-picker" aria-label="Zavrieť výber postavy" autofocus>×</button><h2 id="character-picker-title">Vyber si postavu</h2><div class="character-picker-list">${BudgetCharacters.profiles.map(profile=>{
   const person=identity(profile),current=profile.id===character;
   return `<button class="character-picker-option" data-action="choose-character" data-character="${profile.id}" ${current?'disabled':''}><img src="assets/avatars/${person.avatar}.png" alt="" width="46" height="46"><span><strong>${person.name}</strong><small>${money(E.cents(profile.income))} / mesiac</small></span>${current?'<span class="character-picker-current">Aktuálna</span>':''}</button>`;
  }).join('')}</div>`;
  dialog.showModal();
 }
 // Eye centers and nearby skin colors in the original 1254 × 1254 portraits.
 const portraitEyes={
  jozko:[[566,368,'#fdbb92'],[713,334,'#fdbb93']],
  jozka:[[582,380,'#fdbb8e'],[719,344,'#fcbb8d']],
  ferko:[[564,355,'#fcb98c'],[732,382,'#fcb88d']],
  ferka:[[551,356,'#fdbc8f'],[718,385,'#fdbb8e']],
  janka:[[582,349,'#fab394'],[742,370,'#fab293']],
  janko:[[579,342,'#fcac8e'],[740,367,'#fdaf90']]
 };
 const portraitAmuletPositions={jozko:[36,69],jozka:[36,69],ferko:[39,66],ferka:[40,66],janka:[38,65],janko:[40,66]};
 const asides={
  jozko:'Do obchodu až po obede.',
  ferko:'Len sa pozriem. Asi.',
  janka:'Mám doma ešte kávu?'
 };
 function characterPortrait(person){
  const eyelids=portraitEyes[person.avatar].map(([x,y,skin])=>`<g transform="translate(${x} ${y})"><ellipse rx="22" ry="31" fill="${skin}"/><path d="M-15 0Q0 11 15 0" fill="none" stroke="#092b50" stroke-width="8" stroke-linecap="round"/></g>`).join('');
  return `<div class="profile-art"><button type="button" class="say-hi" data-action="say-hi" aria-label="Čo si myslí ${person.name}?"></button><img src="assets/avatars/${person.avatar}.png" alt="" width="260" height="260"><svg class="portrait-eyelids" viewBox="0 0 1254 1254" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${eyelids}</svg>${portraitBadge(person,'',true)}</div>`;
 }
 function portraitBadge(person,mark,setup=false){
  const [x,y]=portraitAmuletPositions[person.avatar];
  return `<span class="portrait-amulet-layer"><span class="portrait-amulet-anchor"><span class="portrait-amulet"${setup?' id="portrait-amulet"':''} style="--amulet-x:${x}%;--amulet-y:${y}%">${mark}</span></span></span>`;
 }

 function characterForm(){
  const p=BudgetCharacters.profiles.find(p=>p.id===character);budget=BudgetCharacters.budgetFor(character,characterIncome,characterReserve,traits.future,characterInsured,traits.goalShare??50);answer=traits.discipline;
  $('#journey').innerHTML=`<section class="character-settings">${title('','Nastav rozpočet postavy',editing?'Zmeň plán a pozri, ako postava zvládne tie isté udalosti.':'')}<div class="character-setup-grid"><aside class="profile-summary ${p.id}"><div class="profile-portrait"><button class="icon-button character-switch" data-action="open-character-picker" aria-label="Vybrať inú postavu" aria-haspopup="dialog">${icon('switch',22)}</button>${characterPortrait(identity(p))}<h2>${identity(p).name}</h2><span class="aside-note" role="status"></span></div><div class="profile-finances"><p class="profile-income"><span>Čistý mesačný príjem</span><strong>${money(E.cents(p.income))}</strong></p><div class="character-reserve"><label for="character-reserve">Počiatočná rezerva</label><div class="reserve-readout"><output id="character-reserve-value" for="character-reserve">${money(E.cents(characterReserve))}</output><span id="character-reserve-shield" class="reserve-shield" style="--reserve-level:${characterReserve/1000}" aria-hidden="true">${icon('shield',32)}</span></div><input id="character-reserve" data-character-field="reserve" type="range" min="0" max="1000" step="100" value="${characterReserve}" style="--fill:${characterReserve/10}%" aria-valuetext="${money(E.cents(characterReserve))}"><div class="reserve-limits" aria-hidden="true"><span>0 €</span><span>1 000 €</span></div><p>Toľko už má postava odložené na začiatku januára.</p></div></div></aside><div class="trait-panel"><section><span class="eyebrow">01 / DODRŽANIE ROZPOČTU</span><h2 id="character-discipline-title">Ako často sa bude držať svojho rozpočtu?</h2><label for="character-discipline" id="discipline-label">${characterAnswers[traits.discipline-1]}</label><input id="character-discipline" aria-labelledby="character-discipline-title" data-character-field="discipline" type="range" min="1" max="6" step="1" value="${traits.discipline}" style="--fill:${(traits.discipline-1)*20}%"><div class="trait-extremes"><span>Takmer nikdy</span><span>Vždy</span></div></section><section><span class="eyebrow">02 / DNES ALEBO ZAJTRA</span><h2>Koľko si odložíš?</h2><label for="character-future" id="future-label"></label><input id="character-future" data-character-field="future" type="range" min="0" max="100" step="10" value="${traits.future}" style="--fill:${traits.future}%"><div class="trait-extremes"><span>Viac radostí dnes</span><span>Viac na neskôr</span></div><p><span id="split-explanation"></span></p></section><section><span class="eyebrow">03 / REZERVA A BUDÚCNOSŤ</span><h2 id="character-goal-share-title">Kam pôjdu odložené peniaze?</h2><label for="character-goalShare" id="goal-share-label"></label><input id="character-goalShare" aria-labelledby="character-goal-share-title" data-character-field="goalShare" type="range" min="0" max="100" step="10" value="${traits.goalShare??50}" style="--fill:${traits.goalShare??50}%"><div class="trait-extremes"><span>Do rezervy</span><span>Na budúcnosť</span></div><p>Pri nečakanej platbe môže hra siahnuť na rezervu. Peniaze na budúcnosť nechá bokom.</p></section><label class="character-insurance" for="character-insurance"><span><span>Poistenie?<small class="cover-note">V hre kryje vytopenie a krupobitie.</small></span><strong>50 €<small>/ mes.</small></strong></span><input id="character-insurance" type="checkbox" data-character-field="insurance" ${characterInsured?'checked':''}></label><div id="character-budget-summary"></div><details class="basket-details"><summary>Rozpis výdavkov</summary><div id="character-basket"></div></details><div class="character-launch">${screenIndex>0?'<button type="button" class="button secondary" data-action="screen-back">← Späť</button>':''}${primary('character-start',editing?'Zopakovať mesiac s novým plánom':'Začať januárom')}</div></div></div></section>`;updateCharacterSummary();
 }
 function basketChart(items){
  const rows=items.filter(row=>row.amount>0),total=rows.reduce((sum,row)=>sum+E.cents(row.amount),0);
  const colors=['#4479ff','#8073d2','#c38c33','#329c94','#5982a7','#d77065','#b05c95','#7a9452'];
  let angle=-Math.PI/2;
  const slices=rows.map((row,index)=>{
   const amount=E.cents(row.amount),size=amount/total*Math.PI*2,end=angle+size;
   const x1=110+96*Math.cos(angle),y1=110+96*Math.sin(angle),x2=110+96*Math.cos(end),y2=110+96*Math.sin(end);
   const shape=rows.length===1?'<circle cx="110" cy="110" r="96"':`<path d="M110 110 L${x1.toFixed(3)} ${y1.toFixed(3)} A96 96 0 ${size>Math.PI?1:0} 1 ${x2.toFixed(3)} ${y2.toFixed(3)} Z"`;
   angle=end;
   return `${shape} fill="${colors[index%colors.length]}" stroke="white" stroke-width="2"><title>${esc(row.name)} · ${money(amount)}</title>${rows.length===1?'</circle>':'</path>'}`;
  }).join('');
  return `<figure class="basket-chart"><div class="basket-chart-visual"><svg viewBox="0 0 220 220" role="img" aria-label="Rozdelenie mesačnej spotreby, spolu ${money(total)}">${slices||'<circle cx="110" cy="110" r="96" fill="#e7eaf5"/>'}<circle cx="110" cy="110" r="61" fill="#fff" pointer-events="none"/></svg><figcaption>Plánovaná spotreba<strong>${money(total)}</strong></figcaption></div><ul class="basket-chart-legend">${rows.map((row,index)=>`<li><i style="background:${colors[index%colors.length]}" aria-hidden="true"></i><span>${esc(row.name)}</span><strong>${money(E.cents(row.amount))}</strong></li>`).join('')}</ul></figure>`;
 }
 function updateCharacterSummary(changedField='initial'){
  $('#character-discipline').setAttribute('aria-valuetext',characterAnswers[traits.discipline-1]);
  if(changedField==='initial'||changedField==='future'){
   const slot=$('#portrait-amulet');
   const state=MoneyAmulet.initial(traits.future);
   if(slot.firstElementChild?.dataset.moneyAmulet!==state.id)slot.innerHTML=MoneyAmulet.mark(state);
  }
  if(changedField==='discipline')return;
  if(changedField==='reserve'){
   budget.initial.reserve=characterReserve;
   return;
  }
  budget=BudgetCharacters.budgetFor(character,characterIncome,characterReserve,traits.future,characterInsured,traits.goalShare??50);
  const t=Y.totals(budget);
  const profile=BudgetCharacters.profiles.find(p=>p.id===character),essentials=E.cents(profile.housing+profile.phone+20+profile.food+profile.transport);
  const premium=budget.insurance.reduce((sum,row)=>sum+E.cents(row.amount),0);
  const joys=Math.max(0,t.expenses-essentials-premium);
  const reserveSaving=budget.saving.reduce((sum,row)=>sum+E.cents(row.amount),0),futureSaving=budget.goals.reduce((sum,row)=>sum+E.cents(row.amount),0);
  const parts=[['Základné potreby',essentials,'needs','home'],['Radosti',joys,'joy','bag'],['Do rezervy',reserveSaving,'save','shield'],['Na budúcnosť',futureSaving,'future','star']];
  if(premium)parts.push(['Poistenie',premium,'insurance','umbrella']);
  const scale=Math.max(1,t.income,t.expenses+t.saving);
  $('#split-explanation').textContent='Po základných platbách zostáva '+money(joys+t.saving)+'. Na radosti z toho pôjde '+money(joys)+'.';
  $('#future-label').textContent=money(t.saving)+' mesačne bokom';
  $('#character-future').setAttribute('aria-valuetext',money(t.saving)+' mesačne bokom');
  $('#goal-share-label').textContent=t.saving===0?'Najprv nastav odkladanie vyššie.':'Rezerva '+money(reserveSaving)+' · Budúcnosť '+money(futureSaving);
  $('#character-goalShare').disabled=t.saving===0;$('#character-goalShare').setAttribute('aria-valuetext',money(reserveSaving)+' do rezervy, '+money(futureSaving)+' na budúcnosť');
  if(changedField==='initial'||changedField==='insurance'){
   $('#character-budget-summary').innerHTML=`<div class="allocation-card"><div class="allocation-title"><span class="eyebrow">MESAČNÝ PLÁN POSTAVY</span></div><div class="allocation-bar" aria-hidden="true">${parts.map(([,amount,category])=>`<span class="${category}" data-allocation-segment="${category}" style="width:${amount/scale*100}%"></span>`).join('')}</div><div class="allocation-legend">${parts.map(([name,amount,category,glyph])=>`<span><span class="allocation-icon ${category}">${icon(glyph,18)}</span>${name}<strong data-allocation-value="${category}">${money(amount)}</strong></span>`).join('')}</div></div>`;
  }else{
   for(const [,amount,category] of parts){
    $(`[data-allocation-segment="${category}"]`).style.width=`${amount/scale*100}%`;
    $(`[data-allocation-value="${category}"]`).textContent=money(amount);
   }
  }
  $('#character-basket').innerHTML=basketChart([...budget.fixed,...budget.consumption,...budget.insurance]);
 }
 let monthRulesOpen=false,receiptTransfersOpen=false,eventCardsOpen=false;
 const receiptCurrency=new Intl.NumberFormat('sk-SK',{style:'currency',currency:'EUR',minimumFractionDigits:2});
 const receiptMoney=cents=>receiptCurrency.format(cents/100);
 const receiptCounter=typeof requestAnimationFrame==='function'?ReceiptCounter.create({
  requestFrame:requestAnimationFrame,cancelFrame:cancelAnimationFrame,now:()=>performance.now(),
  format:receiptMoney
 }):null;
 const yearMotion=typeof requestAnimationFrame==='function'?YearMotion.create({requestFrame:requestAnimationFrame,cancelFrame:cancelAnimationFrame,now:()=>performance.now()}):null;
 const yearMoney=new Intl.NumberFormat('sk-SK',{style:'currency',currency:'EUR',maximumFractionDigits:0});
 const receiptAmount=(key,value)=>`<strong data-receipt-amount="${esc(key)}" data-cents="${value}" aria-label="${receiptMoney(value)}">${receiptMoney(value)}</strong>`;
 function insuranceCoverage({damageAmount,deductible,insuredAmount},format=money){
  return `<div class="insurance-coverage">${icon('shield',20)}<span>Škoda <s>${format(damageAmount)}</s></span><strong>${format(deductible)}</strong><small>${insuredAmount?'Spoluúčasť · zvyšok pokrylo poistenie':'Spoluúčasť'}</small></div>`;
 }
 function receiptRow(row,done){
  if(row.claim)return `<div class="receipt-insurance"><b>${esc(row.name)}</b>${insuranceCoverage(row.claim,receiptMoney)}</div>`;
  const expandable=done&&row.items?.length;
  const label=`<span class="receipt-check" aria-hidden="true">${expandable?'▸':row.extra?'!':'·'}</span><span>${esc(row.name)}${row.extra?'<small>neplánované</small>':''}</span>${receiptAmount(row.key,row.amount)}`;
  if(!expandable)return `<div class="receipt-row ${row.extra?'receipt-extra':''}">${label}</div>`;
  return `<details class="receipt-purchases"><summary class="receipt-row">${label}</summary><ul>${row.items.map(item=>`<li><span><time datetime="${item.date}">${item.date.slice(8)}.01.</time> ${esc(item.name)}</span><strong>${receiptMoney(item.amount)}</strong></li>`).join('')}</ul></details>`;
 }
 function monthlyReceipt(){
  const summary=BudgetReceipt.summarize(projection.ledger,run.year+'-01',cursor<0?null:projection.days[cursor].date),done=cursor>=30;
  const {spent,income,coveredItems,transfers}=summary;
  return `<aside class="month-receipt" aria-labelledby="receipt-title">
   <header class="receipt-header">
    <span class="receipt-shop">ŽIVOT, s. r. o.</span>
    <h2 id="receipt-title">Účtenka za január</h2>
    ${done?`<p class="receipt-period">01. – 31. 01. ${run.year}</p><p>Všetky januárové platby</p>`:cursor<0?'':`<p>Do ${cursor+1}. januára</p>`}
   </header>
   <div class="receipt-list">
    ${transfers.reserve?`<div class="receipt-saving">${icon('shield',18)}<span>1. január · Do rezervy<small>Odložené z bežného účtu</small></span>${receiptAmount('saved-reserve',transfers.reserve)}</div>`:''}
    ${summary.rows.length?`<div class="receipt-columns"><span>Položka</span><span>Suma</span></div>${summary.rows.map(row=>receiptRow(row,done)).join('')}`:`<div class="receipt-empty">${icon('basket',36)}<strong>Ešte si nenakupoval.</strong><p>Spusti mesiac a účtenka sa začne plniť.</p></div>`}
   </div>
   ${summary.rows.length?`<div class="receipt-total"><span>SPOLU MINUTÉ</span>${receiptAmount('total',spent)}</div>`:''}
   ${income?`<p class="receipt-income">Príjmy navyše <strong>+ ${receiptMoney(income)}</strong></p>`:''}
   ${coveredItems.map(item=>item.damageAmount?`<div class="receipt-insurance"><b>${esc(item.name)}</b>${insuranceCoverage(item,receiptMoney)}</div>`:`<p class="receipt-covered"><span>${esc(item.name)}<small>${esc(item.reason)} · navyše ${receiptMoney(0)}</small></span></p>`).join('')}
   ${transfers.drawn||transfers.reserve||transfers.future?`<details class="receipt-transfers" data-month-disclosure="transfers" ${receiptTransfersOpen?'open':''}>
    <summary>Presuny bokom <span aria-hidden="true">▸</span></summary>
    <p>Vlastné peniaze, mimo súčtu minutého.</p>
    ${[['drawn','Z rezervy na účet'],['reserve','Z účtu do rezervy'],['future','Z účtu na budúcnosť']].filter(([key])=>transfers[key]>0).map(([key,label])=>`<div><span>${label}</span><strong>${receiptMoney(transfers[key])}</strong></div>`).join('')}
   </details>`:''}
   <div class="receipt-footer">
    ${done?'<span class="receipt-stamp">JANUÁR VYBAVENÝ ✓</span>':''}
    ${done?'<button type="button" class="scan-code" data-action="scan-code" aria-label="Naskenovať čiarový kód" aria-pressed="false"><span class="receipt-barcode"></span><span class="scan-message" aria-live="polite"></span></button>':'<div class="receipt-barcode" aria-hidden="true"></div>'}
    <small>Rozpočtová simulácia</small>
   </div>
  </aside>`;
 }
 function fundingOrder(){return '<p class="funding-order">Najprv sa platí z účtu. Ak účet nestačí, pomôže rezerva.<span>Peniaze na budúcnosť ostávajú bokom.</span></p>';}
 function moneyRing(){
  const d=snapshot(),base=projection.opening.checking,value=d.checking,ratio=Math.min(1,Math.abs(value)/Math.max(1,base)),circ=628.32,done=cursor>=30;
  return `<div class="money-view"><div class="ring-stage"><div class="month-track"><span>${done?'31 / 31 dní':cursor<0?'Dni v mesiaci':`Deň ${cursor+1} z 31`}</span><div aria-hidden="true">${Array.from({length:31},(_,i)=>`<i class="${i<=cursor?'passed':''}"></i>`).join('')}</div></div><div class="money-ring ${value<0?'in-debt':''}" data-balance="checking" data-value="${value}" role="img" aria-label="Zostatok bežného účtu ${money(value)}"><svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="100" fill="none" stroke="#e7eaf5" stroke-width="18"/><circle class="ring-fill" cx="120" cy="120" r="100" fill="none" stroke="${value<0?'#c6424c':'#4479ff'}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${ratio*circ} ${circ}" transform="rotate(-90 120 120)"/></svg><div><small>${value<0?'CHÝBA NA ÚČTE':done?'NA KONCI MESIACA':'Zostatok na účte'}</small><strong>${money(value)}</strong><span>${value>base?'Nad úvodnou mierkou kruhu':cursor<0?'':done?'Január je za tebou.':date(projection.days[cursor].date)}</span></div></div><div class="payment-stage payment-stream" aria-label="Práve prechádza účtom"></div><div class="month-pockets"><div class="pocket-reserve" data-balance="reserve" data-value="${d.reserve}">${icon('shield',19)}<span>V rezerve</span><strong>${money(d.reserve)}</strong></div><div class="pocket-future" data-balance="future" data-value="${d.future}">${icon('star',19)}<span>Na budúcnosť</span><strong>${money(d.future)}</strong></div></div>${fundingOrder()}${monthStickers('active')}</div>${monthlyReceipt()}</div><details hidden class="month-rules" data-month-disclosure="rules" ${monthRulesOpen?'open':''}><summary>Ako čítať kruh a presuny?</summary><p>Plný kruh je úvodný účet: ${money(base)} vrátane januárovej mzdy. Mierka sa nemení${value>base?'; zostatok práve prekročil jeden plný kruh':''}. Červená znamená chýbajúce peniaze. Ak účet nestačí, čerpá sa dostupná rezerva. Budúce ciele sa automaticky nepoužívajú. Presuny uvidíš spolu pod účtenkou; nezapočítavajú sa do minutého.</p></details>`;
 }
 function monthConclusion(){
  const r=JourneyInsights.month(projection),d=r.end;
  const heading=r.firstGap?'Niektoré platby ostali nekryté.':r.tone==='red'?'Z rezervy ubudlo.':r.tone==='yellow'?(r.reserveChange>0?'Rezerva pokryla výdavky a ešte narástla.':'Rezerva pokryla časť platieb.'):r.futureChange>0?(character?'Časť peňazí išla na budúcnosť.':'Odložil si aj na budúcnosť.'):'Všetky platby sa podarilo pokryť.';
  const story=r.firstGap?'Ani rezerva nepokryla všetky platby.':r.tone==='red'?(character?'Z rezervy sa minulo viac, než do nej tento mesiac pribudlo.':'Z rezervy sa použilo viac, než si do nej tento mesiac odložil.'):r.tone==='yellow'?(character?'Rezerva pokryla časť výdavkov.':'Časť odložených peňazí sa počas mesiaca použila. Rezerva ti pomohla zvládnuť výdavky.'):(character?'Tento mesiac sa z rezervy nečerpalo.':'Tento mesiac si z rezervy nemusel čerpať.');
  return `<section class="month-conclusion debrief compact-result result-${r.tone}"><span class="result-emblem" aria-hidden="true">${icon(r.tone==='green'?'shield':r.tone==='yellow'?'shield':'bag',28)}</span><h2 id="month-result-title" tabindex="-1">${heading}</h2><p class="result-story">${story}</p><div class="debrief-main"><span>${d.checking<0?'Na účte chýba':'Na účte zostalo'}</span><strong data-balance="checking" data-value="${d.checking}" class="${d.checking<0?'negative':''}">${money(Math.abs(d.checking))}</strong></div><div class="debrief-wallet"><div class="pocket-reserve" data-balance="reserve" data-value="${d.reserve}"><span>V rezerve</span><strong>${money(d.reserve)}</strong><small>${r.reserveChange>=0?'+ ':''}${money(r.reserveChange)} oproti začiatku mesiaca</small></div><div class="pocket-future" data-balance="future" data-value="${d.future}"><span>Na budúcnosť</span><strong>${money(d.future)}</strong><small>${r.futureChange>=0?'+ ':''}${money(r.futureChange)} oproti začiatku mesiaca</small></div></div>${fundingOrder()}<details class="result-details"><summary>Výsledok</summary><div class="result-breakdown"><dl><div><dt>Odložené do rezervy na začiatku mesiaca</dt><dd>${money(r.saved)}</dd></div><div><dt>Použité z rezervy</dt><dd>− ${money(r.drawn)}</dd></div><div><dt>Zmena rezervy za mesiac</dt><dd>${r.reserveChange>=0?'+ ':''}${money(r.reserveChange)}</dd></div><div><dt>Odložené na budúcnosť</dt><dd>${money(r.savedFuture)}</dd></div><div><dt>Nákupy nad plán</dt><dd>${money(r.overspending)}</dd></div><div><dt>Životné udalosti</dt><dd>${money(r.life)}</dd></div></dl></div></details></section>`;
 }
 function monthPayments(entries){
  const items=entries.filter(e=>!['daily','expense','reserveDraw','income'].includes(e.type));
  const fixed=entries.filter(e=>e.type==='expense'&&e.amount);
  if(fixed.length)items.push({name:fixed.map(e=>e.name).join(' · '),icon:fixed[0].icon,type:'expense',amount:fixed.reduce((n,e)=>n+e.amount,0)});
  items.push(...entries.filter(e=>e.type==='daily'));
  const drawn=entries.filter(e=>e.type==='reserveDraw').reduce((n,e)=>n+e.amount,0);
  if(drawn)items.push({name:'Pomohla rezerva',icon:'shield',amount:drawn,type:'reserveDraw'});
  items.push(...entries.filter(e=>e.type==='income'&&e.date.slice(8)!=='01'));
  return items.filter(e=>e.amount||['covered','insured'].includes(e.type));
 }
 const paymentTiming={duration:1150,interval:1250,stagger:100};
 function pushPayments(){
  if(cursor<0||cursor===lastPaymentDay)return;lastPaymentDay=cursor;
  const stage=$('.payment-stream');if(!stage?.append)return;
  const entries=projection.days[cursor].events;
  const visible=monthPayments(entries);
  stage.replaceChildren();
  const lanes=Array.from({length:2},()=>{const lane=document.createElement('div');lane.className='payment-lane';stage.append(lane);return lane;});
  visible.forEach((e,index)=>{
   const transfer=['transfer','reserveDraw'].includes(e.type),income=['income','extraIncome'].includes(e.type),expense=e.amount<0;
   const node=document.createElement('div');node.className='flying-payment '+(transfer?'is-transfer':expense?'is-expense':income?'is-income':'is-covered');
   node.style.animationDuration=paymentTiming.duration+'ms';
   node.style.animationDelay=paymentDelay(index)+'ms';node.title=e.name;node.innerHTML=`${icon(e.icon||'basket',23)}<span>${esc(e.name)}${e.damageAmount?`<small>Spoluúčasť · škoda <s>${money(e.damageAmount)}</s></small>`:e.purchase?'<small>Plánovaný nákup</small>':''}</span><strong>${transfer?(e.type==='reserveDraw'?'+ ':'- '):income?'+ ':expense?'- ':''}${money(Math.abs(e.amount))}</strong>`;
   if(reduced.matches){stage.replaceChildren(node);return;}
   node.addEventListener('animationend',()=>node.remove(),{once:true});lanes[index%2].append(node);
  });
  if(visible.length)sound?.play(visible.some(e=>e.amount<0)?'expense':visible.some(e=>e.type==='transfer'||e.type==='reserveDraw')?'transfer':'income');
 }
 function januaryScene(force=false){
  const preparing=cursor<0,done=cursor>=30&&!monthReview,scroll=$('.receipt-list')?.scrollTop||0;
  if(done&&screenHistory[screenIndex]?.step==='january'&&screenHistory[screenIndex].cursor<30){
   const summary=rememberScreen(),review={...summary,monthReview:true,scroll:0};
   screenHistory[screenIndex]=review;
   screenHistory.splice(screenIndex+1,0,summary);
   screenIndex++;screenNavigation();
  }
  const focused=document.activeElement?.dataset?.action;
  const stage=$('.january-journey.is-playing .month-scene');
  if(!force&&playing&&stage?.matches?.('.month-scene')&&$('#journey .scene-actions>.primary')?.getAttribute?.('aria-busy')==='true'){
   const fresh=document.createElement('div');fresh.innerHTML=moneyRing();
   for(const selector of ['.month-track','.money-ring','.month-pockets','.month-receipt']){const current=stage.querySelector(selector),next=fresh.querySelector(selector);if(current&&next)current.replaceWith(next);}
   refreshStickers();
   const list=$('.receipt-list');if(list)list.scrollTop=scroll;animateReceipt();return;
  }
  $('#journey').innerHTML=`<section class="january-journey ${done?'is-complete':'is-playing'}"><div class="live-heading"><div><h1 tabindex="-1">${done?(character?'Január postavy':'Január za tebou.'):'Január'}</h1></div><button hidden class="sound-toggle" data-action="sound" aria-pressed="${!sound?.muted}" aria-label="${sound?.muted?'Zapnúť zvuk':'Stíšiť zvuk'}">${icon('phone',18)}<span>Zvuk ${sound?.muted?'vypnutý':'zapnutý'}</span></button></div>${done?`<div class="month-finale">${monthConclusion()}${monthlyReceipt()}</div>`:`<section class="annual-scene month-scene">${moneyRing()}</section>${monthStickers()}`}<div class="flow-actions scene-actions"><button class="button secondary scene-back" type="button" data-action="screen-back">← Späť</button>${monthReview?primary('screen-forward','Ďalej'):done?primary('rest','A čo celý rok?'):preparing&&revealed<3?primary('reveal',previous?'Znova odhaliť udalosti':'Odkryť januárovú udalosť'):primary('play',playing?'Pozastaviť mesiac':preparing?'Spustiť mesiac':'Pokračovať')}<div class="scene-skip">${done||monthReview?'':`${preparing?'':'<button class="text-link" data-action="skip">Preskočiť</button>'}`}</div></div><p hidden class="quiet-note">Ilustračný scenár.</p></section>`;
  const list=$('.receipt-list');if(list)list.scrollTop=scroll;animateReceipt();
  if(focused)($(`[data-action="${focused}"]`)||$('#journey .scene-actions>.primary'))?.focus({preventScroll:true});
 }
 function animateReceipt(){receiptCounter?.render([...document.querySelectorAll('[data-receipt-amount]')].map(node=>({key:node.dataset.receiptAmount,value:Number(node.dataset.cents),set:text=>{node.textContent=text;}})),!reduced.matches);}
 function amountInput(value,key,id,field='amount'){
  const min=key==='income'&&id==='salary'?750:0,max=key==='income'&&id==='salary'?3000:Math.max(2000,Math.ceil(value/500)*500),label=key==='initial'?{checking:'Bežný účet',reserve:'Rezerva',future:'Na budúcnosť'}[field]:budget[key].find(r=>r.id===id)?.name;
  return `<div class="paired-input"><div class="euro-entry"><input type="number" min="${min}" max="${min===750?3000:1000000000}" step="0.01" value="${value}" data-key="${key}" data-id="${id}" data-field="${field}" aria-label="Suma: ${esc(label)}" inputmode="decimal" required><span>€</span></div><input type="range" min="${min}" max="${max}" step="10" value="${value}" data-key="${key}" data-id="${id}" data-field="${field}" aria-label="Posuvník sumy ${esc(label)}" style="--fill:${(value-min)/(max-min)*100}%"></div>`;
 }
 function row(r,key){return `<div class="budget-row" data-row="${r.id}"><input class="row-name" value="${esc(r.name)}" data-key="${key}" data-id="${r.id}" data-field="name" aria-label="Názov položky ${esc(r.name)}" maxlength="80" required>${amountInput(r.amount,key,r.id)}${['irregular','known'].includes(key)?`<select data-key="${key}" data-id="${r.id}" data-field="month" aria-label="Mesiac ${esc(r.name)}">${months.map((m,i)=>`<option value="${i}" ${r.month===i?'selected':''}>${m}</option>`).join('')}</select>`:''}<button type="button" class="remove-row" data-action="remove" data-key="${key}" data-id="${r.id}" aria-label="Odstrániť ${esc(r.name)}">×</button>${key==='known'?`<label class="included-check"><input type="checkbox" data-key="known" data-id="${r.id}" data-field="included" ${r.included?'checked':''}> Už zahrnuté v mesačnom rozpočte — navyše 0 €</label>`:''}</div>`;}
 function form(){
  const group=(key,label,hint,index)=>`<details class="budget-group" data-budget-kind="${key}" ${index===0?'open':''}><summary><span class="group-index">${key==='saving'?icon('shield',20):key==='goals'?icon('star',20):index<5?'0'+(index+1):'↗'}</span><span><strong>${label}</strong><small>${hint}</small></span><b data-total="${key}">${money(budget[key].reduce((n,r)=>n+E.cents(r.amount),0))}</b><span class="chevron">⌄</span></summary><div class="group-body">${['saving','goals'].includes(key)?'<p class="saving-explanation">Odložené peniaze uvidíš buď v rezerve, alebo v sume na budúcnosť.</p>':''}${key==='insurance'?'<p class="field-note">V tomto režime stačí zadať poistné vyššie ako 0 €. Poistenie domácnosti pokryje škodu po vytopení, poistenie auta škodu po krupobití. Hra ich uhradí celé. Poruchy spotrebičov, opotrebovanie, stratené kľúče a pokuty sa nekryjú.</p>':''}${key==='known'?'<p class="field-note">Označ platby, s ktorými už ráta mesačný plán. Hra ich započíta iba raz.</p>':''}${budget[key].map(r=>row(r,key)).join('')}<button type="button" class="add-button" data-action="add" data-key="${key}">+ ${key==='irregular'?'Pridať príjem':key==='known'?'Známy výdavok':'Vlastná položka'}</button></div></details>`;
  $('#journey').innerHTML=`${progress(0)}${title('01 / MESAČNÝ PLÁN','Zostav si mesačný rozpočet.','Začni predvyplnenými sumami alebo zadaj vlastné.')}<form id="annual-budget"><div class="budget-editor"><div class="budget-table"><div class="fiction-note">${editing?'Upravuješ svoj plán. Udalosti zostávajú rovnaké.':'Predvyplnené sumy sú príklad.'}<button type="button" data-action="clear">Vymazať sumy</button></div><section class="opening-balances"><h2>S čím začínam</h2><p>Mzda prichádza každý mesiac. Rezerva a peniaze na budúcnosť sú už odložené.</p><div class="budget-row salary-row"><span><strong>Mzda</strong><small>čistý mesačný príjem</small></span>${amountInput(budget.income[0].amount,'income','salary')}</div>${[['reserve','Koľko už máš v rezerve'],['future','Koľko už máš na budúcnosť']].map(([k,label])=>`<div class="budget-row"><span>${label}</span>${amountInput(budget.initial[k],'initial','initial',k)}</div>`).join('')}<details class="opening-cash" hidden><summary>Už mám niečo na účte</summary><p>Voliteľný zostatok pred januárovou mzdou. Mzdu sem druhýkrát nezadávaj.</p><div class="budget-row"><span>Peniaze na začiatku</span>${amountInput(budget.initial.checking,'initial','initial','checking')}</div></details></section>${group('irregular','Nepravidelné príjmy','Suma a mesiac prijatia',5)}${groups.map((g,i)=>group(...g,i)).join('')}</div><aside class="monthly-summary" id="monthly-summary"></aside></div><div class="flow-actions budget-actions"><span class="budget-mobile-left"><small>Po odložení zostáva</small><strong id="budget-mobile-left-value"></strong></span><button type="button" class="text-link" data-action="home">← Na úvod</button><button type="submit" class="button primary">${editing?'Zopakovať ten istý rok':'Pokračovať'} <span aria-hidden="true">→</span></button></div></form>`;updateTotals();
 }
 function updateTotals(){const t=Y.totals(budget);const mobileTotal=$('#budget-mobile-left-value');if(mobileTotal){mobileTotal.textContent=money(t.left);mobileTotal.classList.toggle('negative',t.left<0);}$('#monthly-summary').innerHTML=`<p class="eyebrow">TVOJ BEŽNÝ MESIAC</p><h2>Mesačný súčet</h2><dl><div><dt>Príjmy</dt><dd>${money(t.income)}</dd></div><div><dt>Výdavky</dt><dd>− ${money(t.expenses)}</dd></div><div><dt>Plánované odkladanie</dt><dd>− ${money(t.saving)}</dd></div></dl><div class="monthly-left"><span>Po odložení zostáva</span><strong class="${t.left<0?'negative':''}">${money(t.left)}</strong></div><p>${t.left<0?'Plán ráta s vyššou sumou, než mesačne zarobíš. V simulácii uvidíš, čo sa s rozpočtom stane.':'Jednorazové príjmy a platby sa pripočítajú v mesiacoch, ktoré si vybral.'}</p>`;for(const [key]of [...groups,['known'],['irregular']]){const n=$(`[data-total="${key}"]`);if(n)n.textContent=money(budget[key].reduce((n,r)=>n+E.cents(r.amount),0));}}
 function question(){
  $('#journey').innerHTML=`${progress(1)}<section class="question-screen">${title('02 / TVOJ ODHAD','Ako často sa podľa teba ľudia držia svojho rozpočtu?')}<div class="scale-card ${answer===null?'unanswered':''}"><div class="scale-caption"><span>TVOJ ODHAD</span><span>1 — 6</span></div><div class="scale-value" id="scale-value" aria-live="polite">${answer===null?'<span class="scale-prompt">Vyber odpoveď na stupnici.</span>':`<span class="scale-number">0${answer}</span><strong>${answers[answer-1]}</strong>`}</div><label class="sr-only" for="discipline-scale">Do akej miery sa ľudia držia rozpočtu? Od 1, takmer vôbec, po 6, takmer vždy.</label><input id="discipline-scale" type="range" min="1" max="6" step="1" value="${answer||3}" aria-valuetext="${answer===null?'Zatiaľ bez odpovede':answers[answer-1]}" style="--fill:${((answer||3)-1)/5*100}%"><div class="scale-ticks" aria-hidden="true">${answers.map((a,i)=>`<span data-scale-tick="${i+1}" class="${answer===i+1?'selected':''}"><i></i>${i+1}</span>`).join('')}</div><div class="scale-extremes"><span>Takmer<br><strong>vôbec.</strong></span><span>Takmer<br><strong>vždy.</strong></span></div></div><p class="quiet-note">Podľa tvojho odhadu hra nastaví, koľko výdavkov nad plán sa objaví.</p><div class="flow-actions"><button class="text-link" data-action="edit-before">← Späť k rozpočtu</button>${primary('start-year','Spustiť simuláciu',answer===null)}</div></section>`;
 }
 function selectAnswer(value){
  answer=Math.max(1,Math.min(6,Number(value)));
  const input=$('#discipline-scale');input.value=answer;input.style.setProperty('--fill',`${(answer-1)/5*100}%`);input.setAttribute('aria-valuetext',answers[answer-1]);
  $('.scale-card').classList.remove('unanswered');$('#scale-value').innerHTML=`<span class="scale-number">0${answer}</span><strong>${answers[answer-1]}</strong>`;
  document.querySelectorAll('[data-scale-tick]').forEach(n=>n.classList.toggle('selected',Number(n.dataset.scaleTick)===answer));$('#journey [data-action="start-year"]').disabled=false;
 }
 function launch(same=false){stop();yearSelected=null;monthReview=false;for(const timer of stickerTimers.values())clearTimeout(timer);stickerTimers.clear();settledStickers.clear();receiptCounter?.reset();monthRulesOpen=false;receiptTransfersOpen=false;eventCardsOpen=false;if(character){characterSeed??=crypto.getRandomValues(new Uint32Array(1))[0];run=BudgetCharacters.scenario(budget,traits.discipline,characterSeed);}else if(!same)run=Y.generate(budget,answer,crypto.getRandomValues(new Uint32Array(1))[0]);if(run.interactive)run=YearChoices.reset(run);projection=Y.simulate(budget,run);plan=Y.simulate(budget,run,{plan:true});revealed=0;cursor=-1;lastPaymentDay=null;editing=false;nav('january');}
 const snapshot=()=>cursor<0?projection.opening:projection.days[cursor];
 function graph(){
  const mobile=matchMedia('(max-width:700px)').matches,W=mobile?360:1000,H=mobile?360:400,L=mobile?48:74,R=26,T=step==='january'?112:70,B=H-45,jan=step==='january',end=jan?30:projection.days.length-1,days=projection.days.slice(0,end+1),comparison=previous||plan;
  const vals=[projection.opening.checking,...days.flatMap(d=>[d.checking,d.checkingLow]),...comparison.days.slice(0,end+1).flatMap(d=>[d.checking,d.checkingLow])];let min=Math.min(0,...vals),max=Math.max(10000,...vals);const gap=Math.max(10000,(max-min)*.12);min=min<0?min-gap:0;max+=gap;
  const x=i=>L+i/end*(W-L-R),y=v=>B-(v-min)/(max-min)*(B-T);
  const path=(data,until)=>{let s=`M${L},${y(data.opening.checking)}`;for(const d of data.days.slice(0,until+1))s+=` L${x(d.index)},${y(d.checkingLow)} L${x(d.index)},${y(d.checking)}`;return s;};const main=path(projection,Math.min(cursor,end));
  let markers=[];
  if(jan){const candidates=[{day:0,icon:'euro',name:'Mzda už na účte',events:projection.ledger.filter(e=>e.date===run.year+'-01-01'&&e.type==='income')}];for(const e of run.events.filter(e=>e.date.slice(5,7)==='01').slice(0,revealed))candidates.push({day:Number(e.date.slice(8))-1,icon:e.icon,name:e.name,events:[e]});const seenCategories=new Set();
   for(const entry of projection.ledger){
    if(!entry.categoryId||!entry.date.startsWith(run.year+'-01'))continue;
    const day=E.diffDays(run.year+'-01-01',entry.date);
    const representative={food:8,transport:11,outside:15,leisure:19,clothes:23}[entry.categoryId]??17;
    if(day>cursor||(entry.type==='daily'&&day<representative)||seenCategories.has(entry.categoryId))continue;
    seenCategories.add(entry.categoryId);candidates.push({day,icon:entry.icon,name:entry.categoryName,events:[entry]});
   }
   for(const c of candidates.filter(c=>c.events.length).sort((a,b)=>a.day-b.day)){const last=markers.at(-1);if(last&&x(c.day)-x(last.day)<38){last.events.push(...c.events);last.name+=' + '+c.name;}else markers.push(c);}}
  else for(let m=0;m<12;m++){const seen=new Set();const events=projection.ledger.filter(e=>{if(Number(e.date.slice(5,7))!==m+1||E.diffDays(run.year+'-01-01',e.date)>cursor)return false;if(e.type==='daily'){if(seen.has(e.categoryId))return false;seen.add(e.categoryId);return true;}return ['expense','known','life','temptation','insured','deviation','extraIncome'].includes(e.type);}),chosen=events.find(e=>e.type==='life')||events[0];if(chosen){const day=E.diffDays(`${run.year}-01-01`,chosen.date);if(day<=cursor){const last=markers.at(-1);if(last&&x(day)-x(last.day)<38)last.events.push(...events);else markers.push({day,icon:chosen.icon,name:chosen.name,events});}}}
  const captionBoxes=[];
  const lastMarker=markers.filter(m=>m.day<=cursor).at(-1);
  function caption(m,xx,yy){
   if(!jan&&m!==lastMarker&&m.day!==inspected)return '';
   const width=mobile?116:162,left=Math.max(L,Math.min(W-R-width,xx-width/2)),height=34;
   let top=Math.max(8,yy-62);
   for(let lane=0;lane<6;lane++){
    const candidate=Math.max(8,yy-62-lane*40);
    if(!captionBoxes.some(b=>left<b.right+5&&left+width>b.left-5&&candidate<b.bottom+5&&candidate+height>b.top-5)){top=candidate;break;}
   }
   captionBoxes.push({left,right:left+width,top,bottom:top+height});
   const words=m.name.split(' '),lines=[''];for(const word of words){if((lines.at(-1)+' '+word).trim().length>(mobile?19:25)&&lines.length<2)lines.push(word);else lines[lines.length-1]+=(lines.at(-1)?' ':'')+word;}
   const label=lines.slice(0,2).map(l=>l.length>26?l.slice(0,24)+'…':l);
   return `<g class="event-caption" aria-hidden="true"><path d="M${left+width/2},${top+height} L${xx},${yy-19}" stroke="#c4bff2" stroke-width="1"/><rect x="${left}" y="${top}" width="${width}" height="${height}" rx="7" fill="${m.day===cursor?'#092b50':'#eeecff'}"/><text x="${left+width/2}" y="${top+(label.length===1?21:14)}" text-anchor="middle" style="font-size:${mobile?12:11}px;fill:${m.day===cursor?'white':'#403e72'};font-weight:600">${label.map((l,i)=>`<tspan x="${left+width/2}" dy="${i?12:0}">${esc(l)}</tspan>`).join('')}</text></g>`;
  }
  function endBalance(){const value=projection.days[end].checking,xx=x(end),yy=y(value),width=mobile?154:190,left=Math.max(L,xx-width),above=yy-75>8,top=above?yy-75:yy+26;return `<g class="end-balance" data-checking="${value}" role="img" aria-label="Zostatok bežného účtu ${money(value)}"><circle cx="${xx}" cy="${yy}" r="8" fill="#092b50" stroke="white" stroke-width="3"/><path d="M${xx},${yy} L${xx-12},${above?top+58:top}" stroke="#092b50" stroke-width="1.5"/><rect x="${left}" y="${top}" width="${width}" height="58" rx="12" fill="#092b50"/><text x="${left+14}" y="${top+20}" style="fill:#dce5fb;font-size:${mobile?11:12}px">ZOSTATOK NA ÚČTE</text><text x="${left+14}" y="${top+44}" style="fill:white;font-size:${mobile?20:23}px;font-weight:600">${esc(money(value))}</text></g>`;}
  const ticks=jan?[0,7,14,21,30]:Array.from({length:12},(_,m)=>E.diffDays(`${run.year}-01-01`,`${run.year}-${String(m+1).padStart(2,'0')}-01`)).filter((_,i)=>!mobile||i%2===0||i===11);
  return `<svg class="budget-chart year-chart" viewBox="0 0 ${W} ${H}" role="group" aria-label="Zostatok bežného účtu. Rezerva sa zobrazuje osobitne. Denný priebeh zachováva aj prepady v rámci mesiaca."><defs><linearGradient id="year-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4479ff" stop-opacity=".13"/><stop offset="1" stop-color="#4479ff" stop-opacity="0"/></linearGradient></defs>${min<0?`<rect x="${L}" y="${y(0)}" width="${W-L-R}" height="${B-y(0)}" fill="#fff1f0"/>`:''}${[0,1,2,3,4].map(i=>{const v=min+(max-min)*i/4;return `<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#e1e7f0" stroke-dasharray="3 5"/><text x="${L-10}" y="${y(v)+4}" text-anchor="end">${new Intl.NumberFormat('sk-SK',{maximumFractionDigits:0}).format(v/100)}</text>`;}).join('')}<text x="${L-10}" y="15" text-anchor="end">EUR</text><path d="${path(comparison,end)}" fill="none" stroke="#b3bfd2" stroke-width="1.7" stroke-dasharray="5 5"/><path d="${main} L${x(Math.max(0,Math.min(cursor,end)))},${B} L${L},${B} Z" fill="url(#year-fill)"/><path d="${main}" stroke="#4479ff" stroke-width="3" fill="none" stroke-linejoin="round"/>${ticks.map(i=>`<text x="${x(i)}" y="${H-15}" text-anchor="${i===0?'start':i===end||i>330?'end':'middle'}">${jan?(i===0?'1. jan.':`${i+1}.`):months[projection.days[i].month].slice(0,3).toLowerCase()}</text>`).join('')}${markers.map(m=>{const future=m.day>cursor&&m.day!==0,yy=y(m.day===0&&cursor<0?projection.opening.checking:projection.days[m.day].checking),xx=x(m.day);const badges=[...new Set(m.events.map(e=>e.icon||m.icon))];return `<g tabindex="0" role="button" data-action="inspect" data-dates="${[...new Set(m.events.map(e=>e.date))].join(',')}" data-day="${m.day}" aria-label="${esc(m.name)}: ${date(projection.days[m.day].date)}${future?', náhľad':''}" style="color:#092b50"><title>${esc(m.name)}</title>${caption(m,xx,yy)}<circle cx="${xx}" cy="${yy}" r="${mobile?14:17}" fill="${future?'#efedff':'#ded38f'}" stroke="${future?'#9b95d9':'#4479ff'}" stroke-width="${m.day===cursor?4:2}"/>${badges.slice(0,4).map((key,i)=>`<g class="category-badge ${m.day===cursor?'entering':''}" transform="translate(${xx+(i-(Math.min(4,badges.length)-1)/2)*25},${yy})"><title>${esc(m.events.find(e=>e.icon===key)?.categoryName||m.name)}</title>${badges.length>1?'<circle r="13" fill="#f5f0cf" stroke="#4479ff" stroke-width="1.5"/>':''}<svg x="-9" y="-9" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]||paths.other}"/></svg></g>`).join('')}${m.events.length>1?`<text x="${xx+14}" y="${yy-15}" style="font-size:9px">${m.events.length}</text>`:''}</g>`;}).join('')}${cursor>=end?endBalance():''}</svg>`;
 }
 function categoryLegend(){
  const seen=new Set(),rows=[...budget.fixed,...budget.consumption,...(budget.insurance||[])];
  return `<div class="category-legend" aria-label="Kategórie výdavkov v grafe">${rows.filter(r=>r.amount>0).map(r=>{const key=Y.categoryIcon(r);if(seen.has(key))return '';seen.add(key);return `<span>${icon(key,18)}${esc(key==='other'?'Iné navyše':r.name)}</span>`;}).join('')}</div>`;
 }
 function balances(){const d=snapshot(),drawn=cursor<0?0:projection.ledger.filter(e=>e.type==='reserveDraw'&&e.date<=projection.days[cursor].date).reduce((total,e)=>total+e.amount,0);return `<div class="three-balances">${[['checking','Bežný účet'],['reserve','Rezerva'],['future','Na budúcnosť']].map(([k,n])=>`<div><span>${n}</span><strong class="${d[k]<0?'negative':''}">${money(d[k])}</strong>${k==='reserve'?`<small class="reserve-drawn">Doteraz čerpané: <b>${money(drawn)}</b></small>`:''}</div>`).join('')}</div>`;}
 function presentEvent(e){const claim=Y.insuranceClaim(e,budget);if(claim)return {...e,...claim,amount:claim.deductible/100,included:claim.deductible===0};if(e.type==='deviation'&&run.crisis&&e.date>run.crisis.date)return {...e,amount:0,included:true,name:'Nákup nad plán vynechaný'};if(e.type==='deviation'&&run.rescue?.kind==='cut'&&e.date>run.rescue.date)return {...e,amount:Math.round(E.cents(e.amount)*.9)/100};return e;}
 function eventCard(e){e=presentEvent(e);return `<article class="reveal-card ${pendingEvent===e.id?'landing-pending':''}" data-event-id="${esc(e.id)}"><span class="event-icon">${icon(e.icon)}</span><div><small>${date(e.date)} · ${e.mood?(e.mood==='pleasant'?'Príjemná situácia':'Nepríjemná situácia'):e.type==='life'?'Nečakaná udalosť':e.type==='deviation'?'nad vlastný plán':'v rozpočte'}</small><h3>${esc(e.name)}</h3>${e.damageAmount?insuranceCoverage(e):`<strong>${e.included||e.type==='covered'?'Zahrnuté v pláne alebo kryté · navyše 0 €':`− ${money(E.cents(e.amount))}`}</strong>`}<p>${esc(e.text)}</p></div></article>`;}
 function summarizeEvents(entries){
  const result=[],draws=new Map();
  for(const entry of entries){
   if(entry.type==='daily'&&!entry.purchase)continue;
   if(entry.type!=='reserveDraw'){result.push(entry);continue;}
   const existing=draws.get(entry.date);
   if(existing)existing.amount+=entry.amount;
   else{const summary={...entry};draws.set(entry.date,summary);result.push(summary);}
  }
  return result;
 }
 function moment(){const day=inspected!==null?projection.days[inspected]:cursor>=0?projection.days[cursor]:null;if(!day)return 'Januárová mzda je už na účte. Odkry prvú udalosť.';const events=summarizeEvents(day.events);return `<strong>${date(day.date)}</strong> ${events.length?events.map(e=>`${esc(e.name)}: ${e.type==='covered'?'navyše 0 €':money(e.amount)}${e.type==='reserveDraw'?' (z rezervy, bez zmeny súčtu)':e.type==='transfer'?` (presun; plán ${money(e.planned)})`:''}`).join(' · '):`Bežná spotreba podľa plánu: ${money(-day.events.filter(e=>e.type==='daily').reduce((n,e)=>n+e.amount,0))}`}${day.checking<0?'<br>Záporná suma je chýbajúce financovanie, nie poskytnutý úver.':''}`;}
 function finalLoanMoment(p){
  if(!p.loanBorrowed)return '';
  return `<article data-moment="loan">
   <span class="final-moment-icon">${icon('coins',25)}</span>
   <div>
    <h3>Koľko stojí pôžička?</h3>
    <p>${character?'Postava si požičala':'Požičal si si'} <strong>${money(p.loanBorrowed)}</strong>. ${character?'Spolu vráti':'Vrátiš celkom'} <strong>${money(p.loanBorrowed+p.loanCost)}</strong> – teda <strong>${money(p.loanCost)} navyše za celú pôžičku</strong>.</p>
    <p>Splácanie: <strong>${run.rescue.term} mesačných splátok približne po ${money(run.rescue.payment)}</strong>. Preplatenie nie je ďalší mesačný poplatok.</p>
    <p>Zážitok kúpený na pôžičku sa môže skončiť dávno pred poslednou splátkou. Každá splátka znižuje sumu, ktorá ostáva na ďalšie výdavky a odkladanie.</p>
    <p class="loan-offer-note">Ponuku pôžičky sme zámerne podali lákavo, podobne môžu pôsobiť aj skutočné ponuky.</p>
   </div>
  </article>`;
 }
 function balanceTrend(key,label,change){
  if(!['reserve','future'].includes(key))return '';
  const values=[projection.opening[key],...YearJourney.months(projection).map(month=>month[key])];
  const min=Math.min(0,...values),max=Math.max(1,...values),width=132,height=28;
  const points=values.map((value,index)=>[4+index*width/(values.length-1),58-(value-min)/(max-min)*height]);
  const path=points.map(([x,y],index)=>`${index?'L':'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' '),last=points.at(-1);
  const direction=values.at(-1)>values[0]?'vzrástla':values.at(-1)<values[0]?'klesla':'zostala na rovnakej sume';
  const delta=change>0?'+ '+money(change):change<0?'− '+money(Math.abs(change)):money(0);
  let marker='',markerDescription='';
  if(key==='reserve'){
   const cutDate=[run.rescue?.kind==='cut'&&run.rescue.date,run.crisis?.date,run.joyReview?.accepted&&run.joyReview.date,run.reservePlan?.cutJoy&&run.reservePlan.date,run.turbo?.enabled&&run.turbo.date].filter(Boolean).sort()[0];
   const start=cutDate?E.addDays(cutDate,1):projection.ledger.find(entry=>entry.type==='transfer'&&entry.target==='reserve'&&entry.amount>0)?.date;
   if(start&&start<=projection.final.date){
    const month=Number(start.slice(5,7)),day=Number(start.slice(8));
    const daysInMonth=new Date(Date.UTC(run.year,month,0)).getUTCDate();
    const fraction=day/daysInMonth,[left,priorY]=points[month-1],[right,endY]=points[month];
    const x=left+(right-left)*fraction,y=priorY+(endY-priorY)*fraction;
    const caption=cutDate?'Začiatok šetrenia':'Prvý vklad';
    markerDescription=` ${caption} – ${date(start)}.`;
    marker=`<g class="reserve-saving-marker"><title>${markerDescription}</title>
     <text x="${Math.max(4,Math.min(x-32,68))}" y="21">${caption}</text>
     <path d="M${x} 24V${y-3} m-2 -3 2 3 2 -3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
   }
  }
  return `<svg class="balance-trend trend-${key}" data-balance-trend="${key}" viewBox="${marker?'0 11 140 63':'0 20 140 54'}" role="img" aria-label="${label}: priebeh tohto roka, ${direction}, zo ${money(values[0])} na ${money(values.at(-1))}. Zmena ${delta} ${previous?'oproti výsledku pred úpravou':'oproti začiatku roka'}.${markerDescription}"><title>${label} - priebeh tohto roka od januára do decembra</title><path d="M4 60H136" stroke="currentColor" opacity=".3"/><path d="${path} L136,60 L4,60 Z" fill="currentColor" opacity=".14"/><path d="${path}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${last[0]}" cy="${last[1]}" r="3" fill="currentColor"/>${marker}<text x="4" y="72">jan</text><text x="136" y="72" text-anchor="end">dec</text></svg>`;
 }
 function finalBalance(key,label,glyph,before){
  const value=projection.final[key],change=value-(before[key]||0);
  const delta=change>0?'+ '+money(change):change<0?'− '+money(-change):money(0);
  return `<article class="final-pocket final-pocket-${key}" data-final-balance="${key}">
   <h2>${icon(glyph,22)}${label}</h2>
   <strong class="final-pocket-value">${money(value)}</strong>
   <div class="final-pocket-before"><span>${previous?'Pred úpravou':'Na začiatku'} <b>${money(before[key]||0)}</b></span>${key==='checking'?'':`<span class="final-pocket-change" data-balance-change="${key}" aria-label="Zmena ${delta}">${delta}</span>`}</div>
   ${balanceTrend(key,label,change)}
   ${key==='reserve'&&projection.reserveBonus?`
    <p class="year-reserve-bonus">
     <span>Modelový bonus banky <strong>+ ${money(projection.reserveBonus)}</strong></span>
     <small>1 % z priemernej dennej rezervy ${money(Math.round(projection.averageReserve))}, pripísané 31. decembra.${projection.reserveBonusUsed?` Z toho ${money(projection.reserveBonusUsed)} pomohlo pokryť mínus na účte.`:''}</small>
    </p>`:''}
  </article>`;
 }
 function finalDiscipline(){
  const labels=character?characterAnswers:answers;
  const question=character?`Ako často sa ho ${genders[character]==='female'?'držala':'držal'}?`:'Ako často sa ho podľa teba ľudia držia?';
  const position=(run.answer-1)/(labels.length-1)*100;
  return `<section class="final-discipline" aria-labelledby="final-discipline-title">
   <h3 id="final-discipline-title"><span>Dodržanie rozpočtu</span>${question}</h3>
   <strong class="discipline-answer">${labels[run.answer-1]}</strong>
   <div class="discipline-scale" aria-hidden="true" style="--discipline-position:${position}%">
    <div class="discipline-track">
     <svg class="discipline-line" viewBox="0 0 500 16" preserveAspectRatio="none" fill="none"><path d="M1 9 Q110 6 225 8 T499 7" stroke="#4267c9" stroke-width="3.5"/><path d="M1 11 Q135 7 260 10 T499 9" stroke="#aebdf2" stroke-width="1.5"/></svg>
     ${labels.map(()=>'<i></i>').join('')}
     <svg class="discipline-ring" viewBox="0 0 50 42" fill="none"><path pathLength="1" d="M34 6 C23 1 5 9 5 22 C4 34 19 38 32 34 C45 31 48 18 40 10 C35 5 26 4 20 7"/></svg>
    </div>
    <div class="discipline-ends"><span>${labels[0].replace(/\.$/,'')}</span><span>${labels.at(-1).replace(/\.$/,'')}</span></div>
   </div>
   <p>Rozpočet pomáha vidieť, kam idú peniaze. Aj s plánom občas na niečo zabudneme, zláka nás nákup alebo sa nám zmenia priority. ${character?'Tvoje nastavenie ovplyvnilo bežné nákupy nad plán. Nečakané opravy a ďalšie životné udalosti hra pripravila zvlášť.':'Podľa tvojho odhadu hra nastavila výdavky nad plán a počet niektorých udalostí navyše.'}</p>
  </section>`;
 }
 function finalMoments(p,drawn){
  const purchases=p.ledger.filter(entry=>entry.type==='temptation'&&entry.amount<0);
  const purchaseTotal=purchases.reduce((total,entry)=>total-entry.amount,0);
  const moments=[
   purchaseTotal&&['purchases','bag',money(purchaseTotal),'Nákupy z ponúk',purchases.map(entry=>entry.name).join(', ')],
   drawn&&['reserve','shield',money(drawn),'Zaplatené z rezervy','Túto sumu pokryla rezerva, keď na účte nebolo dosť peňazí.'],
   p.insured&&['insurance','shield',money(p.insured),'Pokryté poistením','Túto časť výdavkov uhradilo poistenie.'],
   p.extra&&['income','euro',money(p.extra),'Príjmy navyše','Patria sem peniaze mimo pravidelnej mzdy.']
  ].filter(Boolean).slice(0,2);
  if(p.loanBorrowed&&moments.length===2&&moments[0][0]==='reserve')moments.reverse();
  const cards=moments.map(([key,glyph,value,title,detail])=>`<article data-moment="${key}"><span class="final-moment-icon">${icon(glyph,25)}</span><div><h3>${title}</h3><strong>${value}</strong><p>${esc(detail)}</p></div></article>`).join('')+finalLoanMoment(p);
  return `<section class="final-moments" aria-labelledby="final-moments-title"><h2 id="final-moments-title">${character?'Čo ovplyvnilo rozpočet postavy':'Čo ovplyvnilo tvoj rozpočet'}</h2>${finalDiscipline()}${cards?`<div>${cards}</div>`:''}</section>`;
 }
 const badgeDescriptions={
  today:'Keď máš niečo navyše, vieš si to užiť hneď. Napríklad si kúpiš lístok na koncert, aj keď si tento mesiac odložíš menej.',
  split:'Časť peňazí si necháš na niečo príjemné a časť odložíš. Na koncert tak môžeš ísť aj bez toho, aby si siahol na rezervu.',
  later:'Keď máš niečo navyše, radšej si to odložíš. Lístok na koncert možno oželieš, lebo ti viac záleží na tom, aby si mal z čoho zaplatiť nečakanú opravu.'
 };
 function badgeDecision(moment){
  switch(moment.kind){
   case 'turbo': return 'Počas roka si zapol turbo a zvýšil mesačnú sumu na sporenie.';
   case 'redirect': return `Po naplnení rezervy si sa rozhodol odkladať ${moment.share} % ďalších vkladov na budúcnosť.`;
   case 'reserve-first': return 'Časť ďalších vkladov na budúcnosť si dočasne presmeroval do rezervy.';
   case 'refund': return moment.refund.decision==='save'?`Keď prišiel daňový preplatok, odložil si z neho ${money(moment.refund.amount)} na budúcnosť.`:'Daňový preplatok si sa rozhodol minúť.';
   case 'purchase': {
    const event=moment.event,offer=YearChoices.offers.find(item=>item.id===event.offerId);
    return `Vybral si si ${offer?'ponuku „'+offer.name+'“':'nákup'} za ${money(E.cents(event.amount))}${event.reserveDraw?', z toho '+money(event.reserveDraw)+' z rezervy':''}.`;
   }
   case 'spending-plan': return `Zvýšil si sumu na radosti. Podľa nového plánu si chcel odkladať ${money(moment.saving)} mesačne, teda ${moment.share} % peňazí po základných platbách.`;
   case 'joy-cut': case 'rescue-cut': return `Na radosti si vyhradil o ${money(moment.cut)} mesačne menej.`;
   case 'loan': return `Keď chýbali peniaze, rozhodol si sa pre pôžičku vo výške ${money(moment.amount)}.`;
   case 'decline': return 'Ponuku si mohol prijať, ale peniaze si si tentoraz nechal.';
   default: return '';
  }
 }
 function amuletDebrief(){
  const person=character?identity(BudgetCharacters.profiles.find(profile=>profile.id===character)):null;
  const share=person?traits.future:50;
  const start=MoneyAmulet.initial(share);
  const {state:end,change}=MoneyAmulet.progress(share,run,projection.final.date);
  const leaning={today:'skôr si dopriať niečo dnes',split:'niečo si dopriať a niečo odložiť',later:'skôr si odložiť na neskôr'}[end.id];
  const subject=person?(genders[character]==='female'?person.possessive.replace(/in$/,'ina'):person.possessive+'a')+' tendencia':'Tvoja tendencia';
  const beginning=person?`V januári si chcel pre ${esc(person.accusative)} odkladať ${money(Y.totals(budget).saving)} mesačne (${share} % peňazí po základných platbách).`:'Pri vlastnom rozpočte začínaš s odznakom Napoly.';
  const decision=badgeDecision(MoneyAmulet.yearMoment(budget,run,projection,change));
  const reflection={today:'Podľa tohto kola ti bolo bližšie dopriať si niečo hneď.',later:'Podľa tohto kola ti bolo bližšie odložiť si peniaze na neskôr.',split:'V tomto kole ti vyšiel stred medzi míňaním a sporením.'}[end.id];
  const result=change?`Z odznaku ${change.from.label} si sa tým, ako si hral, posunul k odznaku ${end.label}.`:`Na konci hry ti zostal odznak ${start.label}.`;
  const badges=[0,50,100].map(value=>{
   const state=MoneyAmulet.initial(value);
   return `<button type="button" class="tendency-option" data-action="badge-description" data-badge="${state.id}" aria-pressed="${state.id===end.id}" aria-controls="badge-description">${MoneyAmulet.mark(state,{decorative:true})}<strong>${state.label}</strong></button>`;
  }).join('');
  return `<section class="amulet-debrief" aria-labelledby="amulet-debrief-title"><div class="debrief-inner">
    <header class="debrief-heading"><h2 id="amulet-debrief-title">Čo prezradil odznak?</h2>
     <p>${subject} · <strong>${end.label}</strong></p><p>Tendencia alebo spôsob hospodárenia: ${leaning}.</p></header>
    ${person?`<div class="debrief-visual"><div class="debrief-character"><img src="assets/avatars/${person.avatar}.png" alt="${esc(person.name)}" width="260" height="260">${portraitBadge(person,MoneyAmulet.mark(end,{decorative:true}))}</div></div>`:''}
    <div class="debrief-story"><p>${reflection} ${beginning} ${esc(decision)} ${result}</p>
     <p class="badge-prompt">Vyber si odznak a pozri sa, čo znamená.</p>
     <div class="tendency-options" role="group" aria-label="Význam odznakov">${badges}</div>
     <p id="badge-description" aria-live="polite">${badgeDescriptions[end.id]}</p>
    </div>
    <div class="debrief-identity">
     <p>Podobne si svoj spôsob hospodárenia vytvárame aj mimo hry. Niektoré návyky preberieme doma, iné si osvojíme vlastnou skúsenosťou. Časom môžeme zistiť, že nám viac vyhovuje iný prístup.</p>
     <p>Takto sa formuje aj naša <strong>finančná identita</strong>, teda predstava o tom, akí sme, keď ide o peniaze. Výskum naznačuje, že to, ako sme si svoj prístup vytvorili, môže súvisieť aj s tým, ako spokojní sme so svojimi financiami. Svoj prístup môžeme meniť počas celého života.</p>
    </div>
    <small class="tendency-source">Zdroj: Rachel Cruze, <a href="https://www.ramseysolutions.com/budgeting/what-are-money-tendencies" target="_blank" rel="noopener noreferrer" lang="en">What Are the 7 Money Tendencies?</a></small>
   </div>
  </section>`;
 }

 const finalSectionStops=[
  ['.final-hero','Výsledky roka'],
  ['.final-moments','Čo ovplyvnilo rozpočet'],
  ['.year-loan-warning','Rozhodnutie o pôžičke'],
  ['.amulet-debrief','Odznak postavy'],
  ['.next-questions','Tipy na ďalšiu výplatu'],
  ['.final-follow-up','Čo ďalej']
 ];
 let finalWheelDirection=0, finalWheelRelease, finalScrollFrame=0;
 function finalStops(){
  const screen=$('#journey .final-screen');
  if(!screen)return [];
  return [...screen.querySelectorAll(finalSectionStops.map(([selector])=>selector).join(','))];
 }
 function currentFinalStop(stops){
  return Math.max(0,stops.findLastIndex(section=>section.getBoundingClientRect().top<=24));
 }
 const mobileFinalLayout=matchMedia('(max-width: 850px)');
 function updateMobileFinalMotion(stops){
  const viewport=window.innerHeight;
  if(!mobileFinalLayout.matches||reduced.matches||!viewport)return;
  for(const section of stops){
   if(!section.matches('.final-moments, .next-questions, .final-hero'))continue;
   const bounds=section.getBoundingClientRect();
   const length=Math.min(viewport,bounds.height);
   if(!length)continue;
   if(section.matches('.final-hero')){
    const exit=Math.min(-bounds.top,viewport-bounds.bottom);
    section.style.setProperty('--mobile-hero-exit',String(Math.max(0,Math.min(1,exit/(length*.67)))));
   }else if(section.matches('.final-moments')){
    const first=section.querySelector('article');
    if(!first)continue;
    const seam=first.getBoundingClientRect().bottom;
    const start=viewport*.98;
    const end=Math.max(viewport*.4,Math.min(viewport*.83,seam-bounds.top+12));
    const gap=(seam-end)/(start-end);
    section.style.setProperty('--mobile-bubble-gap',String(Math.max(0,Math.min(1,gap))));
   }else{
    const entry=(viewport-bounds.top)/(length*.88);
    section.style.setProperty('--mobile-bubble-gap',String(1-Math.max(0,Math.min(1,entry))));
   }
  }
 }
 function markFinalStop(){
  if(step!=='result')return;
  const stops=finalStops();
  if(!stops.length)return;
  updateMobileFinalMotion(stops);
  const nav=$('#final-section-nav');
  if(nav?.getBoundingClientRect&&document.elementsFromPoint){
   const {left,top,width,height}=nav.getBoundingClientRect();
   const background=document.elementsFromPoint(left+width/2,top+height/2).find(element=>stops.includes(element));
   nav.classList.toggle('on-light',!background?.matches('.final-hero, .amulet-debrief, .final-follow-up'));
  }
  const active=currentFinalStop(stops);
  document.querySelectorAll('#final-section-nav button').forEach((button,index)=>{
   if(index===active)button.setAttribute('aria-current','location');
   else button.removeAttribute('aria-current');
  });
 }
 function goToFinalStop(section){
  cancelAnimationFrame(finalScrollFrame);
  const start=window.scrollY;
  const limit=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
  const target=Math.max(0,Math.min(limit,start+section.getBoundingClientRect().top));
  if(reduced.matches||Math.abs(target-start)<2){
   window.scrollTo({top:target,behavior:'instant'});return;
  }
  const duration=Math.max(750,Math.min(1300,Math.abs(target-start)*1.2));
  let started;
  function advance(time){
   finalScrollFrame=0;
   if(step!=='result'||!section.isConnected)return;
   started??=time;
   const progress=Math.min(1,(time-started)/duration);
   const eased=progress*progress*(3-2*progress);
   window.scrollTo({top:start+(target-start)*eased,behavior:'instant'});
   if(progress<1)finalScrollFrame=requestAnimationFrame(advance);
  }
  finalScrollFrame=requestAnimationFrame(advance);
 }
 window.addEventListener('scroll',markFinalStop,{passive:true});
 window.addEventListener('wheel',event=>{
  if(step!=='result'||!event.cancelable||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||
    !event.deltaY||Math.abs(event.deltaX)>Math.abs(event.deltaY)||$('dialog[open]')?.open)return;
  const direction=Math.sign(event.deltaY);
  const holdGesture=()=>{
   finalWheelDirection=direction;
   clearTimeout(finalWheelRelease);
   finalWheelRelease=setTimeout(()=>{finalWheelDirection=0;},160);
  };
  if(finalWheelDirection===direction){
   event.preventDefault();holdGesture();return;
  }
  if(finalScrollFrame){
   cancelAnimationFrame(finalScrollFrame);finalScrollFrame=0;
  }
  const stops=finalStops();
  if(!stops.length)return;
  const active=currentFinalStop(stops),section=stops[active];
  const bounds=section.getBoundingClientRect();
  const atEnd=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;
  const insideLongSection=direction<0&&bounds.top<-24&&
   !(atEnd&&!$('.final-details')?.open);
  if(direction>0&&bounds.bottom>window.innerHeight+20)return;
  const stepPixels=Math.abs(event.deltaY)*(event.deltaMode===1?16:event.deltaMode===2?window.innerHeight:1);
  if(insideLongSection&&bounds.top+stepPixels<-24)return;
  const next=insideLongSection?section:stops[active+direction];
  if(!next)return;
  event.preventDefault();
  holdGesture();
  goToFinalStop(next);
 },{passive:false});
 function mountFinalSectionNav(){
  const nav=$('#final-section-nav');
  const stops=finalStops();
  if(!nav||!stops.length)return;
  const sections=stops.map(section=>finalSectionStops.find(([selector])=>section.matches(selector)));
  nav.innerHTML=sections.map(([,label],index)=>
   `<button type="button" data-final-stop="${index}" aria-label="${label}" title="${label}"></button>`).join('');
  nav.addEventListener('click',event=>{
   const button=event.target.closest('[data-final-stop]');
   if(button)goToFinalStop(finalStops()[Number(button.dataset.finalStop)]);
  });
  markFinalStop();
 }
 let disciplineObserver;
 function animateFinalDiscipline(){
  disciplineObserver?.disconnect();
  const section=$('.final-screen .final-discipline');
  if(!section||reduced.matches||typeof IntersectionObserver!=='function')return;
  section.classList.add('is-waiting');
  disciplineObserver=new IntersectionObserver(([entry],observer)=>{
   if(!entry.isIntersecting)return;
   section.classList.replace('is-waiting','is-drawing');
   observer.disconnect();
  },{threshold:0.2});
  disciplineObserver.observe(section);
 }
 let amuletDebriefObserver;
 function animateAmuletDebrief(){
  amuletDebriefObserver?.disconnect();
  if(reduced.matches||typeof IntersectionObserver!=='function')return;
  const section=$('.final-screen .amulet-debrief');
  if(!section)return;
  amuletDebriefObserver=new IntersectionObserver((entries,observer)=>{
   for(const entry of entries){
    if(!entry.isIntersecting)continue;
    entry.target.classList.replace('is-waiting','is-drawing');
    observer.unobserve(entry.target);
   }
  },{rootMargin:'0px 0px -96px 0px'});
  section.querySelectorAll('h2, .debrief-visual, .debrief-story, .debrief-identity')
   .forEach(element=>{
    element.classList.add('debrief-reveal-piece','is-waiting');
    amuletDebriefObserver.observe(element);
   });
 }
 let pathsObserver;
 function animateFinalPaths(){
  pathsObserver?.disconnect();
  const section=$('.final-follow-up');
  if(!section||reduced.matches||typeof IntersectionObserver!=='function')return;
  const drawing=section.querySelector('.final-path-branches');
  const firstOption=section.querySelector('.final-path');
  const visibilityThreshold=.15;
  pathsObserver=new IntersectionObserver((entries,observer)=>{
   if(!entries.some(entry=>entry.intersectionRatio>=visibilityThreshold))return;
   section.classList.replace('paths-waiting','paths-drawing');
   observer.disconnect();
  },{threshold:visibilityThreshold});
  pathsObserver.observe(drawing);
  pathsObserver.observe(firstOption);
  section.classList.add('paths-waiting');
 }
 const budgetPathIcon=`<svg class="final-budget-icon" width="92" height="92" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <path d="M5 4h14v5H5Z"/>
   <path class="final-budget-middle" d="M7 9v5h14V9"/>
   <g class="final-budget-bottom"><path d="M3 14h14v6H3Z"/><path class="final-budget-slot" d="M7 17h6"/></g>
   <path class="final-budget-entries" d="M7.5 6.5h5m2.5 0h1m-8.5 5h5m2.5 0h1m-8.5 5.5h5m2.5 0h1"/>
  </svg>`;
 const bookPathIcon=`<svg class="final-book-icon" width="92" height="92" viewBox="0 0 24 24" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <g class="final-book">
    <path d="M12 5 22 3v16l-10 2m0-16v16"/>
    <g class="final-book-cover">
     <path d="M12 5 2 3v16l10 2"/>
     <g class="final-book-mark" transform="translate(14 0) scale(-1 1)">
      <svg x="4.3" y="9" width="5.4" height="5.4" viewBox="2 5 157 142" overflow="hidden">
       <image href="assets/5penazi-tag-white.png" width="500" height="188"/>
      </svg>
     </g>
    </g>
   </g>
  </svg>`;
 function finalScreen(){
  const p=projection,f=p.final,drawn=p.ledger.filter(e=>e.type==='reserveDraw').reduce((n,e)=>n+e.amount,0);
  const before=previous?previous.final:p.opening;
  const items=[['checking','Zostatok na účte','euro'],['reserve','Rezerva','shield'],['future','Na budúcnosť','star']];
  const insight=p.firstDeficit?'Niektoré dni chýbali peniaze aj po použití rezervy. Na zostatku z konca roka to nemusí byť vidieť.':p.shortSaving?'Plánované odkladanie sa nepodarilo celé.':'Všetky výdavky sa podarilo pokryť z účtu alebo z rezervy. V inom roku môže rezerva pomôcť pri väčšej nečakanej platbe.';
  const reserveChange=f.reserve-p.opening.reserve;
  let outcome=p.shortSaving?'Časť plánovaných úspor sa nepodarilo odložiť.':'Rozpočet zvládol všetky výdavky.';
  if(f.available<0){
   outcome=`Na konci roka ${character?'v rozpočte':'ti ešte'} chýbalo ${money(-f.available)}.`;
  }else if(reserveChange<0){
   outcome=`Rezerva sa znížila o ${money(-reserveChange)}.`;
   if(p.firstDeficit)outcome+=character?' Niektoré platby počas roka nemali krytie.':' Pri niektorých výdavkoch ti peniaze chýbali.';
  }else if(reserveChange>0){
   if(p.opening.reserve===0)outcome=character?`Na konci roka bola v rezerve suma ${money(f.reserve)}.`:`Rok si uzavrel s rezervou ${money(f.reserve)}.`;
   else if(reserveChange*4>=p.opening.reserve)outcome=`Rezerva výrazne narástla, o ${money(reserveChange)}.`;
   else outcome=`Rezerva narástla o ${money(reserveChange)}.`;
   if(p.firstDeficit)outcome+=character?' Do konca roka sa rozpočet dostal z mínusu.':' Z mínusu si sa do konca roka dostal.';
  }else if(p.firstDeficit){
   outcome=character?'Do konca roka sa rozpočet dostal z mínusu.':'Z mínusu si sa do konca roka dostal.';
  }
  const endLabel=previous?'Po úprave':'Na konci roka';
  const showDebt=p.debtRemaining||previous?.debtRemaining;
  $('#journey').innerHTML=`<section class="final-screen">
   <header class="final-hero">
    <div class="final-hero-pointer" aria-hidden="true"></div>
    <div class="final-hero-panel">
     <div class="final-intro">
      <div class="final-title-window"><h1 tabindex="-1">${character?'Ako dopadol rok postavy?':'Čo ukázal tvoj rok?'}</h1></div>
     </div>
     <div class="final-results">
      <div class="final-results-heading">
       <time datetime="${run.year}-12-31">31. december ${run.year}</time>
       <p class="final-outcome">${outcome}</p>
      </div>
      <p class="final-pocket-caption">${endLabel}</p>
      <div class="final-pocket-grid">${items.map(([key,label,glyph])=>finalBalance(key,label,glyph,before)).join('')}</div>
      ${showDebt?`<dl class="final-debt"><div><dt>Zostáva splatiť</dt><dd>${money(p.debtRemaining)}${previous?`<small>Pred úpravou ${money(previous.debtRemaining||0)}</small>`:''}</dd></div><div><dt>Účet + rezerva − dlh</dt><dd>${money(f.available-p.debtRemaining)}${previous?`<small>Pred úpravou ${money(before.available-(previous.debtRemaining||0))}</small>`:''}</dd></div></dl>`:''}
     </div>
    </div>
   </header>
   ${finalMoments(p,drawn)}
  ${amuletDebrief()}<section class="next-questions" aria-labelledby="next-title"><h2 id="next-title">Čo môžeš skúsiť pri ďalšej výplate?</h2><div class="advice-bubbles">
   ${Object.entries(BudgetAdvice).map(([key,item])=>`<button type="button" class="advice-bubble advice-${key}" data-action="advice" data-advice="${key}" aria-haspopup="dialog">
    <span class="advice-icon">${icon(item.icon,28)}</span><strong>${esc(item.label)}</strong><span class="advice-description">${esc(item.description)}</span><span class="advice-link">Pozrieť tipy <span aria-hidden="true">↗</span></span>
   </button>`).join('')}
   <button type="button" class="advice-bubble advice-identity" data-action="read-identity" aria-controls="financial-identity" aria-haspopup="dialog">
    <span class="advice-icon">${icon('fingerprint',28)}</span><strong>Ako si budovať finančnú identitu?</strong><span class="advice-description">Zisti, čo formuje tvoj prístup k peniazom a ako ho môžeš meniť.</span><span class="advice-link">Objaviť viac <span aria-hidden="true">↗</span></span>
   </button>
  </div>
  <div class="final-review" hidden>
  <details class="final-details"><summary>Priebeh roka a výdavky</summary>${p.loanBorrowed?`<p class="final-breakdown">Pôžička priniesla ${money(p.loanBorrowed)}. ${character?'Do konca roka sa splatilo':'Do konca roka si splatil'} ${money(p.loanPaid)}; zostáva ${money(p.debtRemaining)}. Požičané peniaze nie sú zárobok.</p>`:''}<p class="final-breakdown">${insight}</p><p class="final-breakdown">Z rezervy sa počas roka čerpalo ${money(drawn)}.${p.firstDeficit?` Prvý nekrytý výdavok: ${date(p.firstDeficit)}.`: ''}</p><p class="final-breakdown">Spotreba nad plán: −${money(p.deviation)}. Životné výdavky: −${money(p.life)}. Príjmy navyše: +${money(p.extra)}. Poistenie pokrylo ${money(p.insured)}.</p><p class="final-breakdown">Oproti plánu bez udalostí navyše zostalo na účte a v rezerve ${money(f.available-p.debtRemaining-plan.final.available)} po odpočítaní dlhu a na budúcnosť ${money(f.future-plan.final.future)}. Z plánovaných úspor sa nepodarilo odložiť: ${money(p.shortSaving)}.</p><section class="year-stage year-result-calendar">${yearSceneContent()}</section><div id="moment" class="moment">Vyber udalosť zo zoznamu.</div>${eventList()}</details><p class="quiet-note">${character?'Výsledok vychádza z plánu postavy a udalostí v hre.':'Výsledok vychádza zo súm, ktoré si zadal, a udalostí v hre.'} <button class="text-link" data-action="help">Ako to funguje</button></p>
  </div></section>
  <section class="final-follow-up" aria-labelledby="final-paths-title">
   <h1 id="final-paths-title">Kam bude smerovať tvoja ďalšia cesta?</h1>
   <svg class="final-path-branches" viewBox="0 0 900 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path class="final-path-trunk" pathLength="1" d="M450 5 V29"/>
    <path pathLength="1" d="M450 29 V91"/>
    <path pathLength="1" d="M450 29 Q446 48 400 48 H199 Q150 48 150 91"/>
    <path pathLength="1" d="M450 29 Q454 48 500 48 H701 Q750 48 750 91"/>
    <path class="final-path-arrowheads" pathLength="1" d="M150 91 L140 80 M150 91 L160 80 M450 91 L440 80 M450 91 L460 80 M750 91 L740 80 M750 91 L760 80"/>
   </svg>
   <div class="final-path-choices">
    <button type="button" class="final-path" data-action="retry">${icon('switch',92)}<span class="final-path-label">Vyskúšať znova s iným rozpočtom</span></button>
    <button type="button" class="final-path" data-action="begin">${budgetPathIcon}<span class="final-path-label">Vyskúšať si svoj rozpočet</span></button>
    <a class="final-path final-path-book" href="https://5penazi.sk/" aria-labelledby="final-book-label" aria-describedby="final-book-topics">
     <span class="final-book-stage">${bookPathIcon}</span>
     <span id="final-book-label" class="final-path-label">Čo ďalšie robíme v 5peňazí?</span>
     <span id="final-book-topics" class="final-book-topics">
      <span class="final-book-page"><span>Učitelia a školy</span><span>Rodiny s deťmi</span></span>
      <span class="final-book-page"><span>Organizácie</span><span>Dospelí</span></span>
     </span>
    </a>
   </div>
   <button type="button" class="final-path-end" data-action="finish">Koniec</button>
  </section>
  <nav id="final-section-nav" aria-label="Sekcie výsledkov"></nav></section>`;
  mountFinalSectionNav();
  animateFinalDiscipline();
  animateAmuletDebrief();
  animateFinalPaths();
 }
 let identityObserver;
 function enableIdentityScales(map){
  if(!map)return;
  const panel=map.parentElement?.nextElementSibling;
  if(!panel||!panel.hidden)return;
  panel.hidden=false;
  const [exploration,commitment]=panel.querySelectorAll('input');
  const feedback=panel.querySelector('[role="status"]');
  const descriptions={
   borrowed:'Mám zaužívaný spôsob hospodárenia a iné možnosti som zatiaľ veľmi nezvažoval.',
   own:'Zvážil som viac možností a viem, ktorý spôsob hospodárenia mi vyhovuje.',
   diffuse:'Zatiaľ som nad možnosťami veľmi nerozmýšľal a svoj spôsob hospodárenia ešte nemám.',
   exploring:'Zvážil som rôzne možnosti a ešte len zisťujem, ktorá mi vyhovuje.'
  };
  panel.oninput=()=>{
   const x=exploration.valueAsNumber,y=commitment.valueAsNumber;
   const key=x===2||y===2?'':(x>2?(y>2?'own':'exploring'):(y>2?'borrowed':'diffuse'));
   for(const tile of map.querySelectorAll('.identity-tile')){
    tile.classList.toggle('identity-selected',Boolean(key)&&tile.classList.contains('identity-'+key));
   }
   const title=map.querySelector('.identity-selected h4');
   feedback.textContent=title?'Najbližší opis: '+title.textContent+' · '+descriptions[key]:'Týmto odpovediam môže zodpovedať viac opisov.';
  };
 }
 function morphIdentityMap(stage){
  const source=stage.querySelector('.identity-matrix');
  const map=stage.querySelector('.identity-map');
  const start=[...source.querySelectorAll('.identity-tile')].map(tile=>({
   box:tile.getBoundingClientRect(),
   title:tile.querySelector('h4').getBoundingClientRect()
  }));
  const height=stage.offsetHeight;
  stage.classList.replace('identity-map-ready','identity-map-morphing');
  const endHeight=stage.offsetHeight;
  const motion={duration:1840,delay:820,easing:'cubic-bezier(.25,.7,.25,1)',fill:'both'};
  const animations=[stage.animate([{height:height+'px'},{height:endHeight+'px'}],motion)];
  map.querySelectorAll('.identity-tile').forEach((tile,index)=>{
   const title=tile.querySelector('h4');
   const box=tile.getBoundingClientRect(),label=title.getBoundingClientRect(),from=start[index];
   const sx=from.box.width/box.width,sy=from.box.height/box.height;
   animations.push(tile.animate([
    {transform:`translate(${from.box.left-box.left}px,${from.box.top-box.top}px) scale(${sx},${sy})`},
    {transform:'none'}
   ],motion));
   // Move the heading independently so scaling the tile does not stretch its text.
   const x=(from.title.left-from.box.left)/sx-(label.left-box.left);
   const y=(from.title.top-from.box.top)/sy-(label.top-box.top);
   animations.push(title.animate([
    {transform:`translate(${x}px,${y}px) scale(${1/sx},${1/sy})`},
    {transform:'none'}
   ],motion));
  });
  source.querySelectorAll('.identity-axis-x, .identity-axis-y, .identity-tile p, .identity-tile small')
   .forEach(node=>node.animate([{opacity:1},{opacity:0}],{duration:420,delay:380,fill:'forwards'}));
  Promise.all(animations.map(animation=>animation.finished)).then(()=>{
   stage.classList.replace('identity-map-morphing','identity-map-revealed');
   animations.forEach(animation=>animation.cancel());
   Promise.allSettled(map.getAnimations({subtree:true}).map(a=>a.finished)).then(()=>enableIdentityScales(map));
  }).catch(()=>{
   stage.classList.remove('identity-map-morphing');
   enableIdentityScales(map);
  });
 }
 function animateFinancialIdentity(scrollArea){
  identityObserver?.disconnect();
  const map=scrollArea.querySelector('.identity-map-stage');
  if(reduced.matches||typeof IntersectionObserver!=='function'){
   enableIdentityScales(map?.querySelector('.identity-map'));
   return;
  }
  identityObserver=new IntersectionObserver((entries,observer)=>{
   for(const entry of entries){
    if(entry.intersectionRatio<.2)continue;
    if(entry.target.classList.contains('identity-map-ready'))morphIdentityMap(entry.target);
    else entry.target.classList.add('identity-animated');
    observer.unobserve(entry.target);
   }
  },{root:scrollArea,threshold:.2});
  if(typeof map?.animate==='function'){
   map.classList.add('identity-map-ready');
   identityObserver.observe(map);
  }else enableIdentityScales(map?.querySelector('.identity-map'));
  scrollArea.querySelectorAll('.identity-model-figure, .identity-benefits')
   .forEach(element=>identityObserver.observe(element));
 }
 function showFinancialIdentity(trigger){
  const dialog=$('#financial-identity');
  if(dialog.open)return;
  if(finalScrollFrame){
   cancelAnimationFrame(finalScrollFrame);finalScrollFrame=0;
  }
  dialog.innerHTML=financialIdentityContent();
  trigger.focus?.({preventScroll:true});
  dialog.showModal();
  animateFinancialIdentity(dialog.querySelector('.education-dialog-scroll'));
 }
 $('#financial-identity')?.addEventListener('close',()=>identityObserver?.disconnect());

 function educationDialog({title,titleId,glyph,close,content}){
  return `<div class="education-dialog-layout">
   <header class="education-dialog-header">
    <span class="education-dialog-icon" aria-hidden="true">${icon(glyph,24)}</span>
    <h2 id="${titleId}">${esc(title)}</h2>
    <button type="button" class="dialog-close" data-action="${close}" aria-label="Zavrieť" autofocus>×</button>
   </header>
   <div class="education-dialog-scroll" tabindex="0" role="region" aria-labelledby="${titleId}">
    ${content}
    <div class="editor-actions">${primary(close,'Späť k výsledkom')}</div>
   </div>
  </div>`;
 }

 function financialIdentityContent(){
  const states=[
   ['borrowed','Prevzatá identita','Robím to tak, ako ma to naučili.','Mám zaužívaný prístup.'],
   ['own','Dosiahnutá identita','Viem, čo mi funguje, a rozumiem prečo.','Mám vlastný prístup.'],
   ['diffuse','Difúzna identita','Peniaze riešim, až keď musím.','Zatiaľ si nehľadám systém.'],
   ['exploring','Hľadanie identity','Zaujímam sa, skúšam, ale ešte nemám jasno.','Objavujem možnosti.']
  ];
  const matrix=`<div class="identity-matrix">
    <div class="identity-axis-y" aria-label="Stotožnenie sa s prístupom, od slabého po silné"><strong>Stotožnenie sa s prístupom</strong><span>Silné</span><span>Slabé</span></div>
    <div class="identity-quadrants">
     ${states.map(([key,title,quote,meaning])=>`<div class="identity-tile identity-${key}">
      <h4>${title}</h4><p>„${quote}“</p><small>${meaning}</small>
     </div>`).join('')}
    </div>
    <div class="identity-axis-x"><span>Nízke</span><strong>Skúmanie možností</strong><span>Vysoké</span></div>
   </div>`;
  const swatch=key=>`<span class="identity-swatch identity-${key}" aria-hidden="true"></span>`;
  const benefits=[
   ['wallet','Lepší pocit z vlastných financií','Ako hodnotím svoju finančnú situáciu a ako sa mi s ňou žije.'],
   ['compass','Väčšia dôvera vo vlastné schopnosti','Mám pocit, že rozhodnutia o peniazoch dokážem zvládnuť.'],
   ['book','Lepšie finančné znalosti','Rozumiem viacerým možnostiam, ktoré pri peniazoch mám.'],
   ['sun','Vyššia spokojnosť so životom','Som spokojnejší so svojím životom celkovo.']
  ];
  const actions=[
   ['diffuse','compass','Ak sa o peniaze veľmi nezaujímaš, začni ich objavovať.','Pozri si výdavky za posledný mesiac. Ktoré ti urobili radosť? Za čo si zaplatil bez toho, aby si si to vôbec uvedomil? Zatiaľ stačí zistiť, kam peniaze idú.'],
   ['borrowed','switch','Ak hospodáriš tak, ako ťa to naučili, pozri sa aj na iné možnosti.','Možno rodičia odkladali peniaze na bežný účet. Možno ste sa doma o peniazoch nerozprávali. Pozri sa, čo ti z naučeného pomáha aj dnes a čo by si chcel vyskúšať inak.'],
   ['exploring','coins','Ak ešte hľadáš svoj spôsob, skús jednu zmenu.','Na mesiac si nastav automatické odkladanie alebo si pred väčším nákupom nechaj pár dní na rozhodnutie. Všímaj si, či ti to vyhovuje aj po niekoľkých týždňoch.'],
   ['own','switch','Ak máš vlastný systém, občas ho prehodnoť.','Príjem, rodina aj plány sa menia. To, čo ti sedelo pred piatimi rokmi, dnes už môžeš potrebovať nastaviť inak.']
  ];
  return educationDialog({
   title:'Kto si, keď ide o peniaze?',titleId:'financial-identity-title',glyph:'fingerprint',close:'close-identity',
   content:`
    <div class="identity-block identity-intro">
     <p>Predstav si dvoch ľudí, ktorí zarábajú rovnako, bývajú v podobných bytoch a majú podobné výdavky. Jeden má pocit, že svoje financie zvláda. Druhý má z peňazí často obavy. Aj pri podobnom zostatku môžu svojim peniazom inak rozumieť a svojim rozhodnutiam rôzne dôverovať.</p>
     <p>Časom zisťujeme, aká práca nás baví, na čom nám záleží alebo ako chceme tráviť voľný čas. Podobne si vytvárame predstavu o sebe aj pri peniazoch. Hovorí sa jej <strong>finančná identita</strong>.</p>
    </div>
    <section class="identity-block" aria-labelledby="identity-model-title">
     <h3 id="identity-model-title">Ako si vytvárame vlastný prístup k peniazom?</h3>
     <p>Psychológovia rozlišujú štyri stavy finančnej identity. Líšia sa tým, koľko možností človek skúma a nakoľko sa stotožňuje so svojím spôsobom hospodárenia.</p>
     <figure class="identity-figure identity-model-figure">
      ${matrix}
      <figcaption>Model štyroch stavov finančnej identity v zjednodušenej podobe. Vľavo sa možnosti skúmajú menej, vpravo viac. Horný riadok ukazuje väčšie stotožnenie s prístupom.</figcaption>
     </figure>
     <p>Možno sa spoznáš v jednom opise alebo vo viacerých. Prístup k peniazom sa môže meniť počas celého života.</p>
    </section>
    <section class="identity-block" aria-labelledby="identity-research-title">
     <h3 id="identity-research-title">Oplatí sa vôbec zaujímať o vlastné financie?</h3>
     <p>Do medzinárodnej štúdie sa zapojilo <strong>4 960 mladých dospelých</strong>. Výskumníci porovnali profily 3 925 účastníkov zo siedmich krajín. V skupine s ${swatch("own")}vlastným, preskúmaným prístupom sa ľudia cítili najlepšie vo svojich financiách a uvádzali najvyššiu spokojnosť so životom. Aj ľudia, ktorí svoj prístup ešte ${swatch("exploring")}prehodnocovali, vykazovali priaznivejšie výsledky než skupiny s ${swatch("borrowed")}prevzatým alebo ${swatch("diffuse")}menej ustáleným prístupom.</p>
     <p>Starší výskum našiel súvislosť aj s väčšou dôverou vo vlastné finančné schopnosti a lepšími znalosťami.</p>
     <div class="identity-benefits">
      ${benefits.map(([glyph,title,description])=>`<article><span>${icon(glyph,28)}</span><h4>${title}</h4><p>${description}</p></article>`).join('')}
     </div>
     <p class="identity-note">Štúdie ukazujú súvislosti. Z týchto výsledkov sa nedá určiť, či samotná zmena prístupu zlepší spokojnosť.</p>
     <p>Aj keď svoj spôsob ešte len hľadáš, môžeš začať jednou vecou, ktorej by si pri svojich peniazoch chcel lepšie rozumieť.</p>
    </section>
    <section class="identity-block" aria-labelledby="identity-paths-title">
     <h3 id="identity-paths-title">Ako si môžeš budovať vlastnú finančnú identitu?</h3>
     <p>Šípky ukazujú, ako sa prístup k peniazom môže časom meniť.</p>
     <figure class="identity-figure">
      <div class="identity-map-stage">
       ${matrix}
       <div class="identity-map">
        ${states.map(([key,title])=>`<div class="identity-tile identity-${key}"><h4>${title}</h4></div>`).join('')}
        <svg viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none">
         <defs><marker id="identity-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9Z" fill="#ff6201"/></marker></defs>
         <path pathLength="1" d="M405 51H586"/>
         <path pathLength="1" d="M405 249H586"/>
         <path pathLength="1" d="M796 190V110"/>
         <path class="identity-map-dashed" d="M357 107Q430 169 594 195"/>
        </svg>
        <span class="identity-map-review">Prehodnoť prevzaté návyky</span><span class="identity-map-own">Nájdi si vlastný prístup</span><span class="identity-map-start">Prebuď svoj záujem</span>
       </div>
      </div>
      <figcaption class="identity-scales" hidden>
       <h4>A kde sa dnes vidíš ty?</h4>
       <p>Mapa podľa tvojich odpovedí orientačne ukáže, ktorý opis ti môže byť blízky.</p>
       <label for="identity-exploration">Nakoľko som zvažoval rôzne spôsoby hospodárenia?</label>
       <input id="identity-exploration" type="range" min="0" max="4" value="2" aria-describedby="identity-exploration-ends">
       <div id="identity-exploration-ends"><span>Takmer vôbec</span><span>Zvážil som viac možností</span></div>
       <label for="identity-commitment">Nakoľko mám jasno v tom, ako chcem hospodáriť?</label>
       <input id="identity-commitment" type="range" min="0" max="4" value="2" aria-describedby="identity-commitment-ends">
       <div id="identity-commitment-ends"><span>Ešte v tom nemám jasno</span><span>Viem, čo mi vyhovuje</span></div>
       <p role="status">Nastav si oba posuvníky podľa seba.</p>
      </figcaption>
     </figure>
     <ul class="identity-actions">
      ${actions.map(([key,glyph,title,description])=>`<li><span class="identity-tile identity-${key}">${icon(glyph,24)}</span><div><h4>${title}</h4><p>${description}</p></div></li>`).join('')}
     </ul>
    </section>
    <section class="identity-challenge" aria-labelledby="identity-challenge-title">
     <h3 id="identity-challenge-title">Daj svojim financiám trochu pozornosti.</h3>
     <p>${character?'V hre si strávil rok rozhodovaním o peniazoch postavy. Videl si, čo jej plán vydržal a kedy ho stálo za to prehodnotiť.':'V hre si si na svojom rozpočte vyskúšal, čo sa môže za rok zmeniť.'} Kedy si naposledy venoval podobnú pozornosť vlastným financiám?</p>
     <h4>Skús si tento mesiac vyhradiť 30 minút na svoje peniaze.</h4>
     <p>Pozri si výdavky. Zisti, čo znamená pojem, ktorému si doteraz nerozumel, alebo si over, či spôsob, akým hospodáriš, stále sedí k tomu, čo chceš robiť.</p>
     <p><strong>Aj krátka pravidelná chvíľa ti môže pomôcť lepšie sa vyznať vo vlastných peniazoch.</strong></p>
    </section>
    <p class="identity-sources">Model podľa Marciu (1966) a Barbera a kol. (2011). Zjednodušené edukačné spracovanie podľa <a href="https://doi.org/10.1007/s10834-025-10054-8">Sorgente a kol. (2026)</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). K znalostiam a dôvere vo vlastné schopnosti <a href="https://doi.org/10.1111/joca.12002">Shim a kol. (2013)</a>.</p>
   `
  });
 }

 const adviceEnvelope=`<div class="advice-envelope-example" aria-hidden="true">
   <div class="advice-envelope"><strong>80 €</strong><span>Na radosti</span></div>
   <div class="advice-envelope-purchase"><strong>−35 €</strong><span>Slúchadlá</span></div>
   <div class="advice-envelope advice-envelope-left"><strong>45 €</strong><span>Zostáva</span></div>
  </div>`;
 function showAdvice(key){
  const item=BudgetAdvice[key];if(!item)return;
  $('#info-dialog').classList.add('advice-dialog');
  const next=item.next;
  $('#info-dialog').innerHTML=educationDialog({
   title:item.title,titleId:'info-title',glyph:item.icon,close:'close-info',
   content:`
   <p class="advice-intro">${esc(item.intro)}</p>
   <ol class="advice-steps">${item.steps.map(([heading,text,illustration],i)=>`<li>
    <span class="advice-step-number" aria-hidden="true">0${i+1}</span>
    <div><h3>${esc(heading)}</h3>
     ${[text].flat().map((paragraph,index)=>`<p>${esc(paragraph)}</p>${index===0&&illustration==='envelope'?adviceEnvelope:''}`).join('')}
    </div>
   </li>`).join('')}</ol>
   <div class="advice-try"><span class="eyebrow">SKÚS JEDNU VEC</span><p>${esc(item.try)}</p></div>
   <section class="advice-next" aria-labelledby="advice-next-title">
    <h3 id="advice-next-title">${esc(next.title)}</h3>
    <p>${esc(next.text)}</p>
    <ul class="advice-courses">${next.links.map(([text,url])=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}<span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
    <p class="advice-course-note"><em>${esc(next.note)}</em></p>
   </section>
   `
  });
  $('#info-dialog').showModal();
 }
 function eventList(){return `<details class="year-event-list"><summary>Udalosti roka</summary><div>${run.events.map(raw=>{const e=presentEvent(raw);return `<button data-action="inspect" data-day="${E.diffDays(`${run.year}-01-01`,e.date)}">${icon(e.icon,18)}<span>${date(e.date)} · ${esc(e.name)}</span><strong>${e.damageAmount?`Škoda <s>${money(e.damageAmount)}</s> · spoluúčasť ${money(e.deductible)}`:e.included||e.type==='covered'?'navyše 0 €':`${e.type==='extraIncome'?'+':'−'}${money(E.cents(e.amount))}`}</strong></button>`;}).join('')}</div></details>`;}
 function yearWallet(row,scale){
  const radius=82,circ=2*Math.PI*radius,total=Math.abs(row.available),ratio=Math.min(1,total/scale);
  const checking=row.available<0?0:Math.max(0,row.checking)/scale,reserve=row.available<0?0:Math.max(0,row.reserve)/scale;
  return `<div class="year-wallet ${row.available<0?'in-deficit':''}" role="img" aria-label="${months[row.month]}: účet a rezerva spolu ${money(row.available)}"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="82" fill="none" stroke="#e6eaf4" stroke-width="14"/>${[['checking','#4479ff',checking,0],['reserve','#8c7be3',reserve,-checking*circ],['deficit','#c34152',row.available<0?ratio:0,0]].map(([key,color,value,offset])=>`<circle data-year-ring="${key}" cx="100" cy="100" r="82" fill="none" stroke="${color}" stroke-width="14" stroke-dasharray="${value*circ} ${circ}" stroke-dashoffset="${offset}" transform="rotate(-90 100 100)"/>`).join('')}</svg><div><span>Účet + rezerva</span><strong data-year-total>${money(row.available)}</strong><small data-year-date>na konci mesiaca</small></div></div>`;
 }
 function yearCrisisImpact(row){
  if(!run.crisis||row.date<run.crisis.date)return '';
  const turbo=run.turbo?.enabled&&row.date>=run.turbo.date,impact=turbo?YearChoices.turboPlan(budget,run):YearChoices.crisisPlan(budget,run);
  return `<aside class="year-austerity-impact ${turbo?'is-turbo':''}"><span class="eyebrow">${turbo?'TURBO REŽIM':'ÚSPORNÝ REŽIM'} · OD ${date(E.addDays(turbo?run.turbo.date:run.crisis.date,1))}</span><strong>Radosti <s>${money(impact.before)}</s> → ${money(impact.after)} / mesiac</strong><p>Hra pozastavila automatické nákupy nad plán.</p><p>Na konci mesiaca hra nechá na účte 100 € a sumu na nesplatený dlh. Zvyšok odloží.</p>${row.surplusReserve||row.surplusFuture?`<p><strong>Tento mesiac išlo bokom</strong> ${money(row.surplusReserve)} do rezervy · ${money(row.surplusFuture)} na budúcnosť.</p>`:''}</aside>`;
 }
 function taxRefundSummary(row){
  const refund=run.taxRefund;
  if(!refund||row.date.slice(0,7)!==refund.date.slice(0,7)||refund.decision==='pending')return '';
  const use=(character?{spend:'použitý na nákup',save:'odložený na budúcnosť',keep:'pripísaný na bežný účet'}:{spend:'minul si ho',save:'odložil si ho na budúcnosť',keep:'pripísal sa na bežný účet'})[refund.decision];
  return `<p class="year-direction-note">Preplatok na dani <strong>+ ${money(refund.amount)}</strong> · ${use}</p>`;
 }
 function compactBalance(cents){
  if(cents!==0&&Math.abs(cents)<100)return cents<0?'−<1 €':'<1 €';
  return yearMoney.format(cents/100);
 }
 function yearSceneContent(){
  const rows=YearJourney.months(projection),reached=projection.days[Math.max(0,cursor)].month;
  const preview=yearIntroPreview&&reached===0;
  const selected=preview?1:yearSelected!==null&&yearSelected<=reached?yearSelected:reached;
  const row=preview?{...rows[1],checking:rows[0].checking,reserve:rows[0].reserve,future:rows[0].future,available:rows[0].available,debtRemaining:rows[0].debtRemaining,firstGap:null}:rows[selected],scale=YearJourney.scale(projection),event=preview?null:row.featured;
    return `<div class="year-stage-header"><div><span class="eyebrow">${run.year} · ${selected+1} / 12</span><h1 tabindex="-1">${months[selected]}</h1></div><span class="year-play-state">${playing?'Simulácia beží':cursor>=projection.days.length-1?(character?'Koniec roka':'Rok za tebou'):'Pozastavené'}</span></div><div class="year-month-progress" aria-hidden="true"><i data-year-progress></i></div><div class="year-focus"><div class="year-focus-money">${yearWallet(row,scale)}<div class="year-pocket-legend"><span><i></i>Účet <strong data-year-pocket="checking">${money(row.checking)}</strong></span><span><i></i>Rezerva <strong data-year-pocket="reserve">${money(row.reserve)}</strong></span><span class="pocket-future"><i></i>Na budúcnosť <strong data-year-pocket="future">${money(row.future)}</strong></span></div>${taxRefundSummary(row)}${run.joyReview?.accepted&&row.date>=run.joyReview.date?`<p class="year-direction-note">${character?'Od ďalšieho mesiaca má postava v pláne o 10 % menej na radosti.':'Od ďalšieho mesiaca míňaš na radosti o 10 % menej.'}</p>`:''}${run.reservePlan&&row.date>=run.reservePlan.date?`<p class="year-direction-note">${run.reservePlan.cutJoy?(character?'Od ďalšieho mesiaca má postava v pláne o 10 % menej na radosti. Ušetrené peniaze pôjdu do rezervy a po jej naplnení na budúcnosť.':'Od ďalšieho mesiaca míňaš na radosti o 10 % menej. Ušetrené peniaze odkladáš do rezervy a po jej naplnení na budúcnosť.'):run.reservePlan.share?`${run.reservePlan.share} % ďalších vkladov do rezervy smeruje na budúcnosť.`:(character?'Rezerva má pokryť šesť mesiacov výdavkov. Potom ďalšie vklady pôjdu na budúcnosť.':'Rezervu buduješ do 6 mesiacov výdavkov; ďalšie vklady pôjdu na budúcnosť.')}</p>`:''}${row.debtRemaining?`<p class="year-debt-strip">Zostáva splatiť <strong data-year-debt>${money(row.debtRemaining)}</strong> <span>· splátka ${money(run.rescue.payment)} / mes.</span></p>`:''}${!run.crisis&&run.rescue?.kind==='cut'&&row.date>=run.rescue.date?'<p class="year-change-strip">Radosti −10 % od tvojho rozhodnutia</p>':''}</div><div class="year-month-story"><span class="year-story-icon">${icon(event?.icon||'basket',30)}</span><span class="eyebrow">${event?'MOMENT MESIACA':'BEŽNÝ MESIAC'}</span><h2>${event?esc(event.name):'Bez udalosti navyše'}</h2>${event?.damageAmount?insuranceCoverage(event):event?`<strong class="year-story-amount ${event.amount<0?'outgoing':'incoming'}">${event.amount<0?'− ':event.amount>0?'+ ':''}${money(Math.abs(event.amount))}</strong>`:''}<p>${event?date(event.date):'Tento mesiac prebehli platby z mesačného plánu.'}</p><div class="year-gap ${row.firstGap?'':'is-empty'}" ${row.firstGap?'':'aria-hidden="true"'}>${icon('euro',18)}<span>Počas mesiaca chýbali peniaze.</span></div></div></div>${yearCrisisImpact(row)}<div class="year-axis"><b>Účet + rezerva</b><span>Vyber mesiac</span><div class="month-paging">${[-1,1].map(delta=>{
    const target=rows[selected+delta];
    return `<button type="button" data-action="year-month" data-month="${selected+delta}" aria-label="${delta<0?'Predchádzajúci':'Nasledujúci'} mesiac" ${!target||target.endIndex>cursor?'disabled':''}>${delta<0?'←':'→'}</button>`;
   }).join('')}</div></div><div class="year-calendar" role="group" aria-label="Mesiace roka, účet a rezerva na konci mesiaca">${rows.map(m=>{
   const seen=m.endIndex<=cursor,current=m.month===selected,status=YearJourney.monthStatus(m);
   return `<button class="year-month-tile ${current?'is-current':''} ${seen?'is-complete':'is-pending'} ${m.available<0&&seen?'has-deficit':''}" data-action="year-month" data-month="${m.month}" ${seen?'':'disabled'} aria-pressed="${current}" aria-label="${months[m.month]}${seen?': účet a rezerva '+money(m.available)+(m.firstGap?', počas mesiaca nedostatok':''):', ešte neprehrané'}"><span class="tile-month"><span>${months[m.month].slice(0,3)}</span>${seen?`<b class="month-status status-${status.tone}" data-year-status role="img" aria-label="${status.label}" title="${status.label}">${status.symbol}</b>`:''}</span><strong ${current?'data-year-total':''}>${seen?money(m.available):'—'}</strong><span class="mobile-balance" aria-hidden="true">${seen?compactBalance(m.available):"—"}</span><span class="tile-bar" aria-hidden="true"><i style="height:${seen?Math.abs(m.available)/scale*100:0}%"></i></span></button>`;
  }).join('')}</div><details class="year-explanation"><summary>Čo ukazujú mesiace?</summary>${fundingOrder()}<p>Stĺpce ukazujú súčet peňazí na účte a v rezerve na konci mesiaca. Vyber mesiac a v kruhu uvidíš presnú sumu. Červený stĺpec pod čiarou ukazuje, koľko chýbalo. Žltá pomlčka znamená presne nulu. Žltý výkričník označuje mínus, ktoré sa do konca mesiaca vyrovnalo. Červený označuje mínus aj na konci mesiaca.</p></details>`;
 }
 const overdraftNote='<p class="year-overdraft-note">Keď sa mínus opakuje, časť každej ďalšej výplaty padne na vyrovnanie dlhu. Pri povolenom prečerpaní platíš aj úroky za dni v mínuse. Hra náklady za mínus na účte nepripočítava.</p>';
 function openYearDecision(checkpoint,snapshot){
  if(step!=='year'||yearDecision)return;
  stop();yearDecision={...checkpoint,snapshot};const dialog=$('#year-decision');
  updateTopbarAmulet(snapshot.date);
  const balances=`<div class="year-choice-balances"><span>Na účte <strong>${money(snapshot.checking)}</strong></span><span>Rezerva <strong>${money(snapshot.reserve)}</strong></span><span>Na budúcnosť <strong>${money(snapshot.future)}</strong></span></div>`;
  if(checkpoint.kind==='purchase'){
   const item=YearChoices.offer(snapshot,run,checkpoint.eventId),number=run.events.filter(e=>e.decision&&e.decision!=='pending').length+1,total=run.events.filter(e=>e.decision).length;
   const nextPlan=character&&!item.yes&&item.canBuy?YearChoices.moreForJoy(budget,run,snapshot.date):null;
   const offerHeader=item.id==='black-friday'?`<div class="black-friday-poster">
    <h2 id="year-decision-title">${esc(item.title)}</h2>
    <div class="black-friday-product">Bezdrôtové slúchadlá</div>
    <div class="black-friday-prices"><del aria-label="Pôvodná cena">${money(E.cents(item.regularPrice))}</del>
     <strong aria-label="Akciová cena">${money(E.cents(item.amount))}</strong>
     <b class="black-friday-discount">−${money(E.cents(item.regularPrice-item.amount))}</b></div>
   </div><p>${esc(item.text)}</p>`:item.id==='christmas'?`<div class="christmas-gift-card">
    <span aria-hidden="true">${icon('gift',32)}</span><h2 id="year-decision-title">${esc(item.title)}</h2>
   </div><p>${esc(item.text)}</p><strong class="year-choice-price">${money(E.cents(item.amount))} navyše</strong>`:`<span class="year-choice-icon">${icon(item.icon,32)}</span><h2 id="year-decision-title">${esc(item.title)}</h2><p>${esc(item.text)}</p><strong class="year-choice-price">${money(E.cents(item.amount))}</strong>`;
   dialog.innerHTML=`<span class="eyebrow">TERAZ ROZHODUJEŠ TY · ${number} / ${total}</span>${offerHeader}${balances}<div class="year-choice-impact ${item.canBuy?'':'is-empty'}">${item.canBuy?`<p>Na účte po kúpe zostane <strong>${money(item.afterChecking)}</strong></p>${item.reserveDraw?`<p class="year-reserve-impact">${character?'Z rezervy ubudne':'Z rezervy ti ubudne'} <strong>${money(item.reserveDraw)}</strong>.<small>Po kúpe v rezerve zostane ${money(item.afterReserve)}.</small></p>`:''}`:''}</div><div class="year-choice-actions"><span class="year-buy-wrap"><button class="button primary" data-action="year-buy">${esc(item.yes||'Áno, kúpiť')}</button><span class="year-money-tooltip" id="year-money-tooltip" role="tooltip" hidden></span></span><button class="button year-choice-no" data-action="year-decline">${esc(item.no||'Teraz nie')}</button></div>`;
   if(nextPlan)dialog.innerHTML+=`<div class="year-rescue-cut"><strong>Viac na radosti aj v ďalších mesiacoch?</strong><p>Od budúceho mesiaca pôjde na radosti o ${money(nextPlan.extraJoy)} viac. Na odkladanie zostane ${money(nextPlan.saving)} mesačne.</p><button class="button year-choice-no" data-action="year-buy" data-plan="more-joy">Kúpiť a upraviť mesačný plán</button></div>`;
  }else if(checkpoint.kind==='tax-refund'){
   const amount=run.taxRefund.amount,canUseRefund=snapshot.checking>=amount;
   dialog.innerHTML=`<span class="year-choice-icon">${icon('euro',32)}</span><h2 id="year-decision-title">${character?'Postava dostala daňový preplatok':'Vrátili ti preplatok na dani'}</h2><strong class="year-choice-price is-income">+ ${money(amount)}</strong><p>${character?`Zamestnávateľ postave vlani zrazil o ${money(amount)} viac, než mala zaplatiť na dani.`:`Pri ročnom zúčtovaní preddavkov na daň vyšlo, že ti zamestnávateľ za minulý rok zrazil o ${money(amount)} viac, než bola tvoja daň.`}</p>${balances}${canUseRefund?`<p>Čo spravíš s peniazmi?</p><div class="year-choice-actions"><button class="button primary" data-action="year-tax-refund" data-kind="spend">Niečo si za ${money(amount)} kúpim</button><button class="button year-choice-no" data-action="year-tax-refund" data-kind="save">Odložím ${money(amount)} na budúcnosť</button></div>`:'<p>Preplatok pomohol pokryť mínus na účte.</p>'}<button class="text-link year-choice-later" data-action="year-tax-refund" data-kind="keep">${canUseRefund?'Ponechám na účte':'Pokračovať'}</button>`;
  }else if(checkpoint.kind==='joy-review'){
   const monthlyCut=YearChoices.reserveJoyCut(budget,run);
   dialog.innerHTML=`<span class="eyebrow">${character?'ROZPOČET POSTAVY':'TVOJ ROZPOČET'}</span><h2 id="year-decision-title">${character?'Má postava odkladať o niečo viac?':'Chceš si odkladať o niečo viac?'}</h2><p>${character?'Postava má v rezerve':'V rezerve máš'} <strong>${money(snapshot.reserve)}</strong>. Ak od budúceho mesiaca znížiš plánované výdavky na radosti o 10 %, môžeš odložiť až <strong>${money(monthlyCut)}</strong> mesačne navyše.</p><div class="year-choice-actions"><button class="button primary" data-action="year-joy-review" data-enabled="yes">Uskromniť sa a viac odkladať</button><button class="button year-choice-no" data-action="year-joy-review" data-enabled="no">Nechať rozpočet tak</button></div>`;
  }else if(checkpoint.kind==='reserve-review'){
   dialog.innerHTML=`<span class="eyebrow">REZERVA A BUDÚCNOSŤ</span><h2 id="year-decision-title">Čo ak príde nečakaný výdavok?</h2><p>Za posledné dva mesiace išlo na budúcnosť aspoň 10 % mesačného príjmu a do rezervy menej ako 5 %. Teraz je v rezerve <strong>${money(snapshot.reserve)}</strong>.</p><p>Časť ďalších vkladov môžeš presmerovať do rezervy. Hra sa do nej pokúsi odložiť aspoň <strong>${money(projection.reserveMinimum)}</strong> mesačne. Keď rezerva pokryje tri mesiace výdavkov, vklady sa vrátia k pôvodnému rozdeleniu.</p><div class="year-choice-actions"><button class="button primary" data-action="year-reserve-review" data-enabled="yes">Teraz posilniť rezervu</button><button class="button year-choice-no" data-action="year-reserve-review" data-enabled="no">Nechať vklady podľa plánu</button></div>`;
  }else if(checkpoint.kind==='reserve'){
   const monthsCovered=snapshot.reserve/projection.monthlyExpenses,atCap=monthsCovered>=6;
   const nextBudget=Y.monthlyBudget(budget,run,E.addDays(snapshot.date,1));
   yearDecision.reserveShare=atCap?100:50;yearDecision.monthlyContribution=nextBudget.saving.reduce((sum,row)=>sum+E.cents(row.amount),0);
   if(!yearDecision.monthlyContribution)yearDecision.monthlyContribution=projection.ledger.filter(e=>e.surplus&&e.date.slice(0,7)===snapshot.date.slice(0,7)).reduce((sum,e)=>sum+e.amount,0);
   const monthlyCut=YearChoices.reserveJoyCut(budget,run);
   dialog.innerHTML=`<span class="eyebrow">REZERVA</span><h2 id="year-decision-title">Kam pôjdu ďalšie vklady?</h2><p>${character?'Postava má v rezerve':'V rezerve máš'} <strong>${money(snapshot.reserve)}</strong>. To pokryje aspoň ${atCap?'6 mesiacov':'3 mesiace'} plánovaných výdavkov (${money(projection.monthlyExpenses)} / mesiac).</p><p>Časť ďalších vkladov môže ísť na budúcnosť. Táto voľba sa týka len nových vkladov.</p><label class="year-reserve-label" for="year-reserve-share">Koľko z ďalších vkladov do rezervy presmeruješ na budúcnosť?</label><input id="year-reserve-share" type="range" min="0" max="100" step="10" value="${yearDecision.reserveShare}" style="--fill:${yearDecision.reserveShare}%" ${atCap?'disabled':''}><output class="year-reserve-preview" id="year-reserve-preview" for="year-reserve-share" aria-live="polite"></output><div class="year-choice-actions"><button class="button primary" data-action="year-reserve" data-kind="redirect">Áno, investovať 50 %</button>${atCap?'':`<button class="button year-choice-no" data-action="year-reserve" data-kind="keep">Pokračovať v budovaní rezervy do 6 mesiacov</button>`}</div>${monthlyCut?`<div class="year-rescue-cut"><strong>Odkladať ešte viac</strong><p>Znížiš výdavky na jedlo vonku, oblečenie a voľný čas o 10 %. Z toho môžeš odložiť navyše až <strong>${money(monthlyCut)}</strong> mesačne. Keď rezerva pokryje 6 mesiacov výdavkov, ďalšie peniaze pôjdu na budúcnosť.</p><button class="button year-choice-no" data-action="year-reserve" data-kind="cut">Uskromniť sa a viac odkladať</button></div>`:''}<p class="year-reserve-context">Nové rozdelenie platí od budúceho mesiaca. Keď rezerva pokryje 6 mesiacov výdavkov, ďalšie vklady pôjdu na budúcnosť. Skutočná investícia môže získať aj stratiť na hodnote. Hra zmeny hodnoty investície nesimuluje.</p>`;
   updateReserveDecision();
  }else if(checkpoint.kind==='turbo'){
   const impact=YearChoices.turboPlan(budget,run);
   dialog.innerHTML=`<span class="eyebrow">ÚSPORNÝ PLÁN STÁLE NESTAČÍ</span><h2 id="year-decision-title">Zapnúť turbo a rýchlejšie znížiť mínus?</h2><p>Úsporný režim beží aspoň tri mesiace a peniaze stále chýbajú. S turbom pôjde od budúceho mesiaca do konca roka na plánované radosti 0 €. Na vyrovnanie mínusu tak ostane viac.</p><div class="year-crisis-comparison"><span>Plánované radosti mesačne</span><strong><s>${money(impact.before)}</s><span aria-hidden="true">→</span>${money(impact.after)}</strong><small>Potraviny, bývanie, doprava aj splátky pokračujú. Ponuky nákupov zostávajú na tvojom rozhodnutí.</small></div>${overdraftNote}<div class="year-choice-actions"><button class="button primary" data-action="year-turbo" data-enabled="yes">Zapnúť turbo režim</button><button class="button year-choice-no" data-action="year-turbo" data-enabled="no">Nechať úsporný režim</button></div>`;
  }else if(checkpoint.kind==='crisis'){
   const impact=YearChoices.crisisPlan(budget,run);
   dialog.innerHTML=`<span class="eyebrow">HERNÉ PRAVIDLO · ÚSPORNÝ REŽIM</span><h2 id="year-decision-title">Dva mesiace v mínuse</h2><p>Dva mesiace po sebe chýbali peniaze aj na konci mesiaca. Od budúceho mesiaca hra zníži sumu na radosti.</p><div class="year-crisis-comparison"><span>Radosti mesačne</span><strong><s>${money(impact.before)}</s><span aria-hidden="true">→</span>${money(impact.after)}</strong><small>Automatické nákupy nad plán sa zastavia. Pri ďalších ponukách rozhodneš ty.</small></div><p class="year-crisis-note">Základné platby aj splátky pokračujú. Na konci mesiaca hra nechá na účte 100 € a sumu potrebnú na splatenie dlhu. Zvyšok bežne rozdelí z 90 % do rezervy a z 10 % na budúcnosť.</p>${overdraftNote}<button class="button primary year-crisis-start" data-action="year-crisis">Zapnúť úsporný režim</button>`;
  }else{
   const offer=YearChoices.loan(snapshot),saving=budget.consumption.filter(r=>['outside','clothes','leisure'].includes(r.id)).reduce((sum,r)=>sum+E.cents(r.amount),0)*.1;
   dialog.innerHTML=`<span class="eyebrow">NA PLATBY CHÝBAJÚ PENIAZE</span><h2 id="year-decision-title">Čo teraz?</h2>${balances}<div class="year-rescue-offer"><span class="loan-opportunity-badge">Jedinečná príležitosť!</span><span>Peniaze na účet hneď</span><strong>+ ${money(E.cents(offer.principal))}</strong><p>Herná pôžička: ${offer.term} splátok, približne ${money(offer.payment)} mesačne od budúceho mesiaca. Spolu ${money(offer.total)}, z toho cena pôžičky ${money(offer.cost)}.</p><button class="button primary" data-action="year-rescue" data-kind="loan">Vziať pôžičku</button></div><div class="year-rescue-cut"><strong>O 10 % menej na radosti</strong><p>Od zajtra pôjde menej na radosti aj na automatické nákupy nad plán. Za celý mesiac je to na radostiach asi o ${money(Math.round(saving))} menej. Dnešné mínus zostáva. Na konci mesiaca hra nechá na účte 100 € a sumu na nesplatený dlh. Zvyšok bežne rozdelí z 90 % do rezervy a z 10 % na budúcnosť.</p><button class="button year-choice-no" data-action="year-rescue" data-kind="cut">Znížiť radosti o 10 %</button></div><button class="text-link year-choice-later" data-action="year-rescue" data-kind="none">Pokračovať bez zmeny</button>`;
  }
  sound?.play('reveal');dialog.showModal();
 }
 function updateReserveDecision(){
  if(yearDecision?.kind!=='reserve')return;
  const share=yearDecision.reserveShare,nextBudget=Y.monthlyBudget(budget,run,E.addDays(yearDecision.snapshot.date,1));
  const allocation=Y.reserveAllocation(nextBudget,{share,expenseBase:projection.monthlyExpenses},yearDecision.snapshot,share,yearDecision.monthlyContribution);
  $('#year-reserve-preview').innerHTML=`<strong>${share} % na budúcnosť</strong><span>Rezerva ${money(allocation.reserve)} / mesiac</span><span>Budúcnosť ${money(allocation.future)} / mesiac</span>${budget.saving.some(row=>row.amount>0)?'':'<small>Orientačne podľa prebytku posledného mesiaca.</small>'}`;
  $('#year-reserve-share').setAttribute('aria-valuetext',`${share} %, rezerva ${money(allocation.reserve)}, budúcnosť ${money(allocation.future)}`);
  $('#year-reserve-share').style.setProperty('--fill',share+'%');
  $('#year-decision [data-action="year-reserve"][data-kind="redirect"]').textContent=`Áno, investovať ${share} %`;
 }
 function resolveYearDecision(answer,adjustPlan=false){
  if(!yearDecision)return;
  const {kind,eventId,snapshot}=yearDecision;
  if(kind==='purchase'&&answer&&!YearChoices.offer(snapshot,run,eventId).canBuy){
   const tip=$('#year-money-tooltip'),button=$('#year-decision [data-action="year-buy"]');
   tip.textContent='Na tento nákup nestačí účet ani rezerva.';tip.hidden=false;
   button.setAttribute('aria-describedby','year-money-tooltip');button.focus();return;
  }
  if(kind==='purchase'&&answer&&run.turbo?.enabled&&snapshot.date>run.turbo.date&&!yearDecision.confirmed){
   yearDecision.confirmed=true;
   const button=$('#year-decision [data-action="year-buy"]');button.textContent='Potvrdiť nákup';
   button.classList.add('is-reconsidering');button.setAttribute('aria-label','Skutočne kúpiť aj v turbo režime?');button.focus();return;
  }
  const updated=kind==='tax-refund'?YearChoices.chooseTaxRefund(run,snapshot,answer):kind==='purchase'?YearChoices.purchase(run,eventId,answer,snapshot,adjustPlan&&character?budget:null):kind==='crisis'?YearChoices.activateCrisis(run,snapshot):kind==='turbo'?YearChoices.activateTurbo(run,snapshot,answer):kind==='joy-review'?YearChoices.reviewJoy(run,snapshot,answer,budget):kind==='reserve-review'?YearChoices.reviewReserve(run,snapshot,answer,projection):kind==='reserve'?YearChoices.directReserve(run,snapshot,answer==='cut'?0:answer,projection.monthlyExpenses,answer==='cut'?budget:null):YearChoices.rescue(run,answer,snapshot);
  if(updated===run)return;
  run=updated;projection=Y.simulate(budget,run);updateTopbarAmulet(snapshot.date);yearDecision=null;$('#year-decision').close();yearContinuation=snapshot;yearMotion?.reset();
  playing=true;scene(true);if((kind==='purchase'&&answer)||(kind==='tax-refund'&&answer==='spend'))sound?.play('expense');else if(kind==='tax-refund'&&answer==='save')sound?.play('transfer');else if(kind==='rescue'&&answer==='loan')sound?.play('income');
  if(playing&&cursor<projection.days.length-1)timer=setTimeout(tick,3500);else if(!yearDecision)playing=false;
  saveScreen();
 }
 $('#year-decision')?.addEventListener?.('cancel',e=>{e.preventDefault();if(yearDecision&&yearDecision.kind!=='crisis')resolveYearDecision(yearDecision.kind==='tax-refund'?'keep':yearDecision.kind==='reserve'?0:['purchase','turbo','reserve-review','joy-review'].includes(yearDecision.kind)?false:'none');});
 function animateYearMonth(animate){
  if(!yearMotion||yearIntroPreview)return;
  const stage=$('#journey [data-year-scene]');if(!stage)return;
  const reached=projection.days[Math.max(0,cursor)].month;
  const selected=yearSelected??reached,scale=YearJourney.scale(projection),circ=2*Math.PI*82;
  const totals=[...stage.querySelectorAll('[data-year-total]')],pockets=[...stage.querySelectorAll('[data-year-pocket]')];
  const ring=stage.querySelector('.year-wallet'),rings=Object.fromEntries([...stage.querySelectorAll('[data-year-ring]')].map(node=>[node.dataset.yearRing,node]));
  const progress=stage.querySelector('[data-year-progress]'),label=stage.querySelector('[data-year-date]'),tile=stage.querySelector('.is-current'),bar=stage.querySelector('.is-current .tile-bar>i');
  const compact=tile?.querySelector('.mobile-balance');
  const continuation=yearContinuation;yearContinuation=null;
  const offerJoyReview=yearSelected===null&&character&&traits.future===50&&YearChoices.reserveJoyCut(budget,run)>0;
  const points=run.interactive?YearChoices.timeline(projection,run,selected,continuation,offerJoyReview):YearJourney.frames(projection,selected);
  const elapsed=continuation?Math.min(1,Number(continuation.date.slice(8))/Number(points.at(-1).date.slice(8))):0;
  const debt=stage.querySelector('[data-year-debt]');
  yearMotion.render({id:selected,points,animate:animate&&!reduced.matches,duration:continuation?1600:selected===1?2700:2200,onCheckpoint:openYearDecision,draw:value=>{
   if(debt)debt.textContent=money(value.debtRemaining);
   const settled=value.progress===1,format=n=>settled?money(n):yearMoney.format(n/100);
   if(yearSelected===null)updateTopbarAmulet(settled?points.at(-1).date:continuation?.date||points[0].date);
   totals.forEach(node=>{node.textContent=format(value.available);});pockets.forEach(node=>{node.textContent=format(value[node.dataset.yearPocket]);});
   const negative=value.available<0,checking=negative?0:Math.max(0,value.checking)/scale,reserve=negative?0:Math.max(0,value.reserve)/scale;
   for(const [key,ratio] of [['checking',checking],['reserve',reserve],['deficit',negative?Math.abs(value.available)/scale:0]])rings[key].setAttribute('stroke-dasharray',`${Math.min(1,ratio)*circ} ${circ}`);
   rings.reserve.setAttribute('stroke-dashoffset',-checking*circ);ring.classList.toggle('in-deficit',negative);
   tile?.classList.toggle('has-deficit',negative);
   const status=tile?.querySelector('[data-year-status]');if(status)status.hidden=!settled;
   if(compact)compact.textContent=compactBalance(value.available);
   if(bar)bar.style.height=`${Math.min(1,Math.abs(value.available)/scale)*100}%`;
   label.textContent=settled?'na konci mesiaca':date(value.date);progress.style.width=`${(elapsed+(1-elapsed)*value.progress)*100}%`;
   stage.classList.toggle('is-year-moving',!settled);stage.setAttribute('aria-busy',String(!settled));
  }});
 }
 function scene(animateYear=false){
  if(step!=='year'||!yearMotion||yearIntroPreview||yearSelected!==null)updateTopbarAmulet();
  if(step==='january'){januaryScene();return;}
  if(step==='result'){finalScreen();return;}
  receiptCounter?.reset();
  const focusAction=document.activeElement?.dataset?.action,done=cursor>=projection.days.length-1,content=yearSceneContent();
  const stage=$('#journey [data-year-scene]');
  if(playing&&stage?.matches?.('[data-year-scene]')&&$('#journey .scene-actions>.primary')?.getAttribute?.('aria-busy')==='true'){stage.innerHTML=content;animateYearMonth(animateYear);return;}
  $('#journey').innerHTML=`<section class="year-journey"><section class="year-stage" data-year-scene>${content}</section><div class="flow-actions scene-actions year-actions"><button class="button secondary scene-back" type="button" data-action="screen-back">← Späť</button>${done?primary('results','Pozrieť výsledok roka',run.events.some(e=>e.decision==='pending')):primary('play',playing?'Pozastaviť rok':'Pokračovať v roku')}<div class="scene-skip">${done?'':`<button class="text-link" data-action="skip">${run.interactive?'Dokončiť bez ďalších nákupov':'Preskočiť na výsledok'}</button>`}</div></div></section>`;
  animateYearMonth(animateYear);
  if(focusAction)($(`#journey [data-action="${focusAction}"]`)||$('#journey .scene-actions>.primary'))?.focus({preventScroll:true});
 }
 function startYearIntro(){
   run=YearChoices.prepare(run,{withTaxRefund:true});projection=Y.simulate(budget,run);yearSelected=null;cursor=30;yearIntroPreview=!reduced.matches;nav('year');
  if(reduced.matches){scene();return;}
  const dialog=$('#year-intro');
  dialog.innerHTML='<div class="year-intro-content"><p class="eyebrow">OD FEBRUÁRA DO DECEMBRA</p><h2 id="year-intro-title">Čo prinesie<br><span>zvyšok roka?</span></h2><span class="intro-year-line" aria-hidden="true">JAN ━━━━━━━━━ DEC</span></div>';
  dialog.showModal();
  dialog.classList.remove('is-leaving');timer=setTimeout(finishYearIntro,1800);
 }
 function finishYearIntro(){
  clearTimeout(timer);const dialog=$('#year-intro');if(!dialog.open||step!=='year')return;
  dialog.classList.add('is-leaving');timer=setTimeout(()=>{
   dialog.close();dialog.classList.remove('is-leaving');yearIntroPreview=false;playing=true;tick();
  },350);
 }
 $('#year-intro')?.addEventListener?.('cancel',e=>{e.preventDefault();finishYearIntro();});
 function monthBeat(){
  if(cursor<0)return 850;
  const day=projection.days[cursor];
  const main=run.events.some(e=>e.date===day.date);
  const count=monthPayments(day.events).length;
  const readingTime=count?paymentDelay(count-1)+paymentTiming.duration+50:0;
  return Math.max(readingTime,main?1450:600);
 }
 function paymentDelay(index){return Math.floor(index/2)*paymentTiming.interval+(index%2)*paymentTiming.stagger;}
 function tick(){if(!playing)return;if(step==='year')yearIntroPreview=false;const jan=step==='january',end=jan?30:projection.days.length-1;cursor=Math.min(end,jan?cursor+1:YearJourney.nextIndex(projection,cursor));inspected=null;if(cursor===end)stop();scene(!jan);if(jan&&cursor<end)pushPayments();if(!jan)sound?.play(YearJourney.months(projection)[projection.days[cursor].month].featured?.amount>0?'income':'expense');if(jan&&cursor===end){window.scrollTo({top:0,behavior:'instant'});$('#month-result-title')?.focus({preventScroll:true});}if(playing)timer=setTimeout(tick,jan?monthBeat():(YearJourney.months(projection)[projection.days[cursor].month].featured?(projection.days[cursor].month===1?4700:4200):3600));}
 function finishReveal(restore=true){
  clearTimeout(revealTimer);flight?.cancel();flight=null;
  const dialog=$('#event-reveal');if(dialog?.open)dialog.close();
  const target=pendingEvent?$(`[data-event-id="${pendingEvent}"]`):null;target?.classList.remove('landing-pending');
  pendingEvent=null;revealBusy=false;
  if(restore)$('#journey .scene-actions>.primary')?.focus({preventScroll:true});
 }
 function revealEvent(){
  if(step!=='january'||cursor>=0||revealBusy||revealed>=3)return;
  const event=run.events.filter(e=>e.date.startsWith(run.year+'-01'))[revealed];
  if(!event)return;revealed++;revealBusy=true;showRandomEvent(event);sound?.unlock();sound?.play('reveal');
 }
 function showRandomEvent(raw){
  const event=presentEvent(raw),dialog=$('#event-reveal'),covered=event.included||event.type==='covered';
  dialog.innerHTML=`<div class="event-reveal-card random-event-focus" data-preview-event="${esc(event.id)}"><p class="eyebrow">Tento mesiac nás čaká · ${revealed} / 3</p><div class="random-event-dots" aria-hidden="true">${[1,2,3].map(n=>`<i class="${n<=revealed?'seen':''}"></i>`).join('')}</div><div class="big-event-icon">${icon(event.icon,46)}</div><span class="reveal-date">${date(event.date)}</span><h2 id="reveal-title">${esc(event.name)}</h2>${event.damageAmount?insuranceCoverage(event):`<strong class="reveal-amount ${covered?'is-covered':'is-expense'}">${covered?'Navyše 0 €':`− ${money(E.cents(event.amount))}`}</strong>`}<p>${esc(event.text)}</p>${event.damageAmount?'':`<span class="reveal-footnote">${covered?'Už zahrnuté v pláne.':'Platba príde počas mesiaca.'}</span>`}<button class="reveal-continue" data-action="next-event">${revealed<3?(previous?'Ďalšia udalosť':'Vylosovať ďalšiu udalosť'):'Prehrať mesiac'} <span aria-hidden="true">→</span></button></div>`;
  if(!dialog.open)dialog.showModal();else $('.reveal-continue')?.focus({preventScroll:true});
 }
 function refreshStickers(){
  for(const zone of ['active','settled']){
   const container=$(`[data-sticker-zone="${zone}"]`);
   if(container)container.outerHTML=monthStickers(zone);
  }
 }
 function monthStickers(zone='settled'){
  const events=run.events.filter(event=>event.date.startsWith(run.year+'-01')).slice(0,revealed);
  return `<div class="month-stickers stickers-${zone}" data-sticker-zone="${zone}">${events.map(raw=>{
   const event=presentEvent(raw),paid=cursor>=0&&event.date<=projection.days[cursor].date;
   if(paid&&!settledStickers.has(event.id)&&!stickerTimers.has(event.id)){
    const activeRun=run;
    stickerTimers.set(event.id,setTimeout(()=>{
     if(step!=='january'||run!==activeRun){stickerTimers.delete(event.id);return;}
     const node=$(`[data-sticker-id="${event.id}"]`);
     const finish=()=>{
      stickerTimers.delete(event.id);settledStickers.add(event.id);
      if(step==='january'&&run===activeRun)refreshStickers();
     };
     if(!reduced.matches&&node?.animate){
      const animation=node.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(45px) rotate(6deg)'}],{duration:280,easing:'ease-in',fill:'forwards'});
      animation.onfinish=finish;
     }else finish();
    },2000));
   }
   const settled=settledStickers.has(event.id)||cursor>=30;
   if((zone==='settled')!==settled)return '';
   return `<div class="month-sticker ${paid?'is-paid':''}" data-sticker-id="${esc(event.id)}"><span>${icon(event.icon,20)}</span><div><strong>${esc(event.name)}</strong><small>${date(event.date)}</small></div>${paid?'<span class="sticker-check" aria-label="Zaúčtované">✓</span>':''}</div>`;
  }).join('')}</div>`;
 }
 function nextRandomEvent(){
  if(!revealBusy||step!=='january'||cursor>=0||flight)return;
  const card=$('#event-reveal .random-event-focus');
  const rect=card?.getBoundingClientRect?.();
  const event=run.events.filter(e=>e.date.startsWith(run.year+'-01'))[revealed-1];
  $('#event-reveal').close();
  januaryScene(true);
  const target=event?$(`[data-sticker-id="${event.id}"]`):null;
  const proceed=()=>{
   flight=null;
   if(revealed<3){revealBusy=false;revealEvent();return;}
   finishReveal(false);sound?.unlock();playing=true;tick();window.scrollTo({top:0,behavior:'instant'});
  };
  if(reduced.matches||!rect||!target?.animate){proceed();return;}
  const end=target.getBoundingClientRect();
  const clone=target.cloneNode(true);
  clone.removeAttribute('data-sticker-id');
  clone.classList.add('sticker-flight');clone.setAttribute('aria-hidden','true');
  Object.assign(clone.style,{left:end.left+'px',top:end.top+'px',width:end.width+'px'});
  document.body.append(clone);
  target.style.visibility='hidden';
  const animation=clone.animate([
   {transform:`translate(${rect.left+rect.width/2-end.left-end.width/2}px,${rect.top+rect.height/2-end.top-end.height/2}px) scale(1.4) rotate(-8deg)`,opacity:.8},
   {transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1}
  ],{duration:480,easing:'cubic-bezier(.22,.72,.28,1)'});
  const cleanup=()=>{clone.remove();target.style.visibility='';};
  flight={cancel(){animation.cancel();cleanup();}};
  animation.onfinish=()=>{cleanup();if(step==='january'&&cursor<0&&revealBusy)proceed();};
 }
 $('#event-reveal')?.addEventListener?.('cancel',e=>{e.preventDefault();nav(character?'character':'budget');});
 function showInfo(privacy=false){if(character&&!privacy){if(playing){stop();scene();}$('#info-dialog').classList.remove('advice-dialog');$('#info-dialog').innerHTML=`<button class="dialog-close" data-action="close-info" aria-label="Zavrieť">×</button><h2 id="info-title">Ako funguje rozpočet postavy?</h2><ul class="method-list"><li><strong>Modelové postavy</strong>Sumy za bývanie, príjem a výdavky sú vymyslené pre hru.</li><li><strong>Dodržanie rozpočtu</strong>Podľa zvolenej polohy hra pripočíta nákupy nad plán vo výške 80 %, 55 %, 30 %, 15 %, 5 % alebo 0 % bežných mesačných výdavkov na spotrebu.</li><li><strong>Radosti a odkladanie</strong>Po základných platbách vrátane zvoleného poistenia sa zvyšok delí medzi radosti a odkladanie. Pri odkladaní určuješ, koľko má ísť do rezervy a koľko na budúcnosť.</li><li><strong>Rezerva</strong>Postava začína s rezervou od 0 € do 1 000 € podľa tvojho nastavenia. Pri platbe hra najprv použije účet, potom rezervu. Ak oboje nestačí, na účte uvidíš mínus. Hra odkladá podľa plánu len z peňazí, ktoré sú na účte.</li><li><strong>Rovnaký mesiac</strong>Pri opakovaní po zmene plánu ostanú životné udalosti aj ich dátumy rovnaké. Zmení sa rozpočet postavy a výška nákupov nad plán. Pri spustení nového roka hra vylosuje nové udalosti.</li><li><strong>Kruh</strong>Plný kruh ukazuje sumu na účte na začiatku januára vrátane mzdy. Mierka ostáva rovnaká. Červená ukazuje, koľko na účte chýba. Rezervu a peniaze na budúcnosť vidíš zvlášť.</li></ul><div class="editor-actions">${primary('close-info','Rozumiem')}</div>`;$('#info-dialog').showModal();return;}$('#info-dialog').classList.remove('advice-dialog');if(playing){stop();scene();}$('#info-dialog').innerHTML=`<button class="dialog-close" data-action="close-info" aria-label="Zavrieť">×</button><h2 id="info-title">${privacy?'Čo sa deje s tvojimi údajmi?':'Ako funguje vlastný rozpočet?'}</h2>${privacy?'<p>Hra tvoje sumy, odpoveď a priebeh drží v prehliadači. Po obnovení stránky sa vymažú. Hra ich neposiela na server, nepoužíva analytiku a nepotrebuješ účet. Skôr uložené rozpočty táto verzia nenačíta.</p>':`<ul class="method-list"><li><strong>Nákupy nad plán</strong>Šesť odpovedí v hre zodpovedá 20 %, 15 %, 10 %, 6 %, 3 % alebo 0 % bežnej spotreby navyše. Hra túto sumu rozdelí medzi konkrétne nákupy počas roka. Nájom, splátky a odkladanie sa do základu nepočítajú.</li><li><strong>Udalosti v hre</strong>Príjmy navyše a základné životné udalosti hra žrebuje zvlášť. Podľa odpovede pridá 14, 12, 10, 8, 6 alebo 4 ďalšie situácie z ponuky 20 možností. V januári pri odpovediach 1–2 pribudnú tri výdavky navyše, pri 3–4 dva a pri 5–6 jeden. Zvyšné januárové udalosti sú súčasťou plánu. Typy aj poradie hra žrebuje. Pri slabšom dodržaní plánu môže byť januárová udalosť drahšia. Ide o herné pravidlá.</li><li><strong>Modelové poistenie</strong>Keď zadáš poistné vyššie ako 0 € mesačne, poistenie v hre uhradí označenú škodu z vytopenia alebo krupobitia v plnej výške. Poistné sa platí každý mesiac. Bežné poruchy a opotrebovanie sa nekryjú.</li><li><strong>Účet, rezerva a budúcnosť</strong>Pri platbe hra najprv použije účet, potom rezervu. Peniaze na budúcnosť nechá bokom. Čo sa nepodarí zaplatiť, uvidíš na účte ako mínus. Ďalší príjem ho najprv vyrovná.</li><li><strong>Kedy prídu platby</strong>Mzda príde prvého, pravidelné platby šiesteho, jednorazové príjmy dvanásteho a zadané jednorazové výdavky osemnásteho. Vklady do rezervy sú v pláne prvého a vklady na budúcnosť dvadsiateho ôsmeho. Bežné výdavky hra rozdelí na jednotlivé dni.</li><li><strong>Ten istý rok</strong>Pri opakovaní hra zachová udalosti, dátumy aj sumy. Graf zachytí aj to, keď peniaze chýbali len časť dňa. Kliknutím na ikonu otvoríš platby a udalosti, ktoré sú pod ňou.</li><li><strong>Známe platby bez zdvojenia</strong>Platbu označenú „už zahrnuté“ hra započíta len v mesačnom pláne. Cenu pôžičky a splátky uvidíš v ponuke. Hra neráta s infláciou ani s výnosmi sporenia.</li></ul>`}<div class="editor-actions">${primary('close-info','Rozumiem')}</div>`;$('#info-dialog').showModal();}
 document.addEventListener('input',e=>{
  const t=e.target,k=t.dataset?.characterField;
  if(t.id==='year-reserve-share'){if(yearDecision?.kind==='reserve'){yearDecision.reserveShare=Math.max(0,Math.min(100,Math.round(Number(t.value)/10)*10));updateReserveDecision();}return;}
  if(k||t.id==='discipline-scale'||t.dataset?.key)forgetForward();
  if(k){
   if(k==='insurance'){characterInsured=t.checked;updateCharacterSummary('insurance');return;}
   if(k==='income'||t.value===''||t.validity?.valid===false)return;
   if(t.type==='range')haptic(t.value);
   const value=Number(t.value);
   if(k==='reserve'){
    characterReserve=Math.max(0,Math.min(1000,Math.round(value/100)*100));
    t.value=characterReserve;
    $('#character-reserve-value').textContent=money(E.cents(characterReserve));
    $('#character-reserve-shield').style.setProperty('--reserve-level',characterReserve/1000);
    t.setAttribute?.('aria-valuetext',money(E.cents(characterReserve)));
   }else{
    traits[k]=value;
    answer=traits.discipline;
    $('#discipline-label').innerHTML=characterAnswers[traits.discipline-1];
   }
   if(t.style)t.style.setProperty('--fill',((Number(t.value)-Number(t.min))/(Number(t.max)-Number(t.min))*100)+'%');
   updateCharacterSummary(k);
   return;
  }
  if(t.id==='discipline-scale'){haptic(t.value);selectAnswer(t.value);return;}if(!t.dataset.key)return;if(t.type==='range')haptic(t.value);const {key,id,field}=t.dataset;if(t.type==='number'&&(!t.validity.valid||t.value===''))return;const r=key==='initial'?budget.initial:budget[key].find(r=>r.id===id);r[field]=field==='name'?t.value:field==='included'?t.checked:Number(t.value);if(['number','range'].includes(t.type)){const pair=t.closest('.paired-input'),n=pair.querySelector('[type=number]'),slider=pair.querySelector('[type=range]');n.value=r[field];slider.max=key==='income'&&id==='salary'?3000:Math.max(2000,Math.ceil(r[field]/500)*500);slider.value=r[field];slider.style.setProperty('--fill',`${(r[field]-Number(slider.min||0))/(Number(slider.max)-Number(slider.min||0))*100}%`);}updateTotals();});
 document.addEventListener('submit',e=>{if(e.target.id!=='annual-budget')return;e.preventDefault();saveScreen();if(!editing&&screenHistory[screenIndex+1]?.step==='question')restoreScreen(screenIndex+1);else if(editing)launch(true);else nav('question');});
 document.addEventListener('keydown',e=>{if(e.target.matches('g[data-action]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
 document.addEventListener('click',e=>{if(e.target.id==='discipline-scale'){haptic(e.target.value);selectAnswer(e.target.value);return;}const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action;
  if(a==='deal-sample'){
   sampleIndex=(sampleIndex+1)%samples.length;
   $('#sample-slot').innerHTML=sampleCard();
   return;
  }
  if(a==='say-hi'){
   const note=$('.aside-note');
   clearTimeout(asideTimer);
   note.textContent=note.textContent?'':asides[character];
   asideTimer=setTimeout(()=>{note.textContent='';},3600);
   return;
  }
  if(a==='scan-code'){
   const message=$('.scan-message');
   message.textContent=message.textContent?'':'Reklamácie prijímame 32. januára.';
   b.setAttribute('aria-pressed',String(!!message.textContent));
   return;
  }
  if(a==='badge-description'){
   const group=b.closest('.tendency-options');
   for(const option of group.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option===b));
   $('#badge-description').textContent=badgeDescriptions[b.dataset.badge];
   return;
  }

  if(a==='finish'){window.location.replace(new URL('./index.html',window.location.href).href);return;}
  saveScreen();
  if(yearDecision){if(a==='year-reserve'&&yearDecision.kind==='reserve')resolveYearDecision(b.dataset.kind==='redirect'?yearDecision.reserveShare:b.dataset.kind==='cut'?'cut':0);else if(a==='year-tax-refund'&&yearDecision.kind==='tax-refund')resolveYearDecision(b.dataset.kind);else if(a==='year-joy-review'&&yearDecision.kind==='joy-review')resolveYearDecision(b.dataset.enabled==='yes');else if(a==='year-reserve-review'&&yearDecision.kind==='reserve-review')resolveYearDecision(b.dataset.enabled==='yes');else if(a==='year-turbo'&&yearDecision.kind==='turbo')resolveYearDecision(b.dataset.enabled==='yes');else if(a==='year-crisis'&&yearDecision.kind==='crisis')resolveYearDecision('crisis');else if(a==='year-buy'||a==='year-decline')resolveYearDecision(a==='year-buy',b.dataset.plan==='more-joy');else if(a==='year-rescue')resolveYearDecision(b.dataset.kind);return;}
  if(a==='screen-back'){if(screenIndex>0)restoreScreen(screenIndex-1);return;}
  if(a==='screen-forward'){if(screenIndex<screenHistory.length-1)restoreScreen(screenIndex+1);return;}
  const nextStep=screenHistory[screenIndex+1]?.step;
  const expectedStep={'choose-character':'character','begin':'budget','character-start':'january','start-year':'january','rest':'year','results':'result','edit-before':character?'character':'budget'}[a];
  if(expectedStep&&nextStep===expectedStep&&(a!=='choose-character'||b.dataset.character===screenHistory[screenIndex+1].character)){
   if($('#character-picker')?.open)$('#character-picker').close();
   restoreScreen(screenIndex+1);return;
  }
  if(a==='edit-before'&&screenHistory[screenIndex-1]?.step===expectedStep){restoreScreen(screenIndex-1);return;}
  if(['choose-character','begin','character-retry','retry','new-year','gender','clear','add','remove','home'].includes(a))forgetForward();

  if(a==='year-month'){const month=Number(b.dataset.month),row=YearJourney.months(projection)[month];if(!['year','result'].includes(step)||!row||row.endIndex>cursor||yearMotion?.busy())return;stop();yearMotion?.reset();yearSelected=month;scene();if(step==='result')$('.final-details').open=true;else if($('.year-stage')?.getBoundingClientRect?.().top<0) $('.year-stage').scrollIntoView({block:'start',behavior:'instant'});$(`.year-calendar [data-action="year-month"][data-month="${month}"]`)?.focus({preventScroll:true});}else if(a==='sound'){sound?.toggle();januaryScene(true);}else if(a==='gender'){if(step!=='welcome')return;const p=BudgetCharacters.profiles.find(p=>p.id===b.dataset.character);if(!p||!p.variants[b.dataset.gender])return;genders[p.id]=b.dataset.gender;welcome();document.querySelector(`[data-action="gender"][data-character="${p.id}"][data-gender="${b.dataset.gender}"]`)?.focus();}else if(a==='home')nav('welcome');else if(a==='open-character-picker'&&step==='character')openCharacterPicker();else if(a==='close-character-picker')$('#character-picker').close();else if(a==='choose-character'){const p=BudgetCharacters.profiles.find(p=>p.id===b.dataset.character);if(!p||(step==='character'&&p.id===character))return;const picker=$('#character-picker');if(picker.open)picker.close();attempt=1;character=p.id;characterIncome=p.income;characterReserve=1000;characterInsured=false;traits={discipline:4,future:50,goalShare:50};characterSeed=null;run=null;previous=null;editing=false;nav('character');}else if(a==='character-start'){sound?.unlock();if([...document.querySelectorAll('[data-character-field]')].some(input=>!input.reportValidity()))return;launch();}else if(a==='character-retry'){previous=projection;attempt++;editing=true;nav('character');if(['discipline','future'].includes(b.dataset.focus))$('#character-'+b.dataset.focus)?.focus({preventScroll:false});}else if(a==='begin'){attempt=1;character=null;budget=Y.defaults();answer=null;run=null;previous=null;editing=false;nav('budget');}else if(a==='edit-before')nav(character?'character':'budget');
  else if(a==='add'){const {key}=b.dataset;budget[key].push({id:crypto.randomUUID(),name:'Vlastná položka',amount:0,month:0,included:false});const open=[...document.querySelectorAll('.budget-group')].map(d=>d.open);form();document.querySelectorAll('.budget-group').forEach((d,i)=>d.open=open[i]);}
  else if(a==='remove'){const {key,id}=b.dataset;budget[key]=budget[key].filter(r=>r.id!==id);b.closest('.budget-row').remove();updateTotals();}
  else if(a==='clear'){for(const key of ['income','fixed','insurance','consumption','saving','goals','irregular','known'])for(const r of budget[key])r.amount=0;budget.initial={checking:0,reserve:0,future:0};budget.income[0].amount=750;form();}
  else if(a==='start-year'){sound?.unlock();launch(!!run&&run.answer===answer);}else if(a==='next-event')nextRandomEvent();else if(a==='reveal')revealEvent();else if(a==='finish-reveal')nextRandomEvent();
  else if(a==='play'){if(step==='year'&&!playing&&yearMotion?.busy()){playing=true;scene();timer=setTimeout(tick,yearMotion.remaining()+1700);return;}if(step==='year'&&!playing)yearSelected=null;if(step==='january'&&(revealBusy||revealed<3))return;sound?.unlock();const starting=cursor<0;if(playing){stop();scene();}else if(reduced.matches&&step==='january'){cursor=30;scene();}else {playing=true;tick();}if(starting)window.scrollTo({top:0,behavior:'instant'});}
  else if(a==='skip'){stop();yearMotion?.reset();yearSelected=null;if(step==='year'&&run.interactive){run=YearChoices.finish(run,projection);projection=Y.simulate(budget,run);const review=YearChoices.turboMonth(projection,run);if(review>=0)run=YearChoices.activateTurbo(run,projection.days.filter(day=>day.month===review).at(-1),false);const full=YearChoices.reserveMonth(projection,run);if(full>=0){run=YearChoices.directReserve(run,projection.days.filter(day=>day.month===full).at(-1),0,projection.monthlyExpenses);projection=Y.simulate(budget,run);}}cursor=step==='january'?30:projection.days.length-1;scene();window.scrollTo({top:0,behavior:'instant'});$('#month-result-title')?.focus({preventScroll:true});}
  else if(a==='restart'){stop();yearMotion?.reset();yearSelected=null;sound?.unlock();cursor=step==='january'?-1:30;lastPaymentDay=null;inspected=null;scene();if(!reduced.matches){playing=true;tick();}}
  else if(a==='rest')startYearIntro();
  else if(a==='results'){if(run.events.some(e=>e.decision==='pending')||yearMotion?.busy())return;nav('result');}else if(a==='retry'){previous=projection;attempt++;editing=true;nav(character?'character':'budget');}else if(a==='new-year'){attempt=1;previous=null;run=null;characterSeed=null;launch();}
  else if(a==='inspect'){inspected=Number(b.dataset.day);const dates=b.dataset.dates?.split(',');const detail=dates?dates.map(d=>`<strong>${date(d)}</strong> `+summarizeEvents(projection.ledger.filter(e=>e.date===d)).map(e=>`${esc(e.name)}: ${money(e.amount)}${e.type==='transfer'||e.type==='reserveDraw'?' (presun)':''}`).join(' · ')).join('<br>'):moment();$('#moment').innerHTML=(step==='january'&&inspected>cursor?'Náhľad, zatiaľ nezúčtované: ':'')+detail;$('#moment').scrollIntoView({block:'nearest',behavior:'instant'});}
  else if(a==='read-identity'&&step==='result')showFinancialIdentity(b);
  else if(a==='close-identity')$('#financial-identity').close();
  else if(a==='advice')showAdvice(b.dataset.advice);else if(a==='help'||a==='privacy')showInfo(a==='privacy');else if(a==='close-info')$('#info-dialog').close();
 });
 document.addEventListener('toggle',e=>{if(e.target.isConnected===false)return;const key=e.target.dataset?.monthDisclosure;if(key==='events')eventCardsOpen=e.target.open;if(key==='rules')monthRulesOpen=e.target.open;if(key==='transfers')receiptTransfersOpen=e.target.open;},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){stop();scene();}});
 reduced.addEventListener('change',()=>{if(reduced.matches&&revealBusy)finishReveal();if(reduced.matches&&playing){stop();if(step==='january')cursor=30;else yearMotion?.reset();scene();}});
 let resize;window.addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(()=>{if(['january','year'].includes(step))scene();else if(step==='result')markFinalStop();},120);});render();screenHistory.push(rememberScreen());screenIndex=0;screenNavigation();
})();
