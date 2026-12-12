const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const revealedEvents=html=>JSON.stringify([...html.matchAll(/data-event-id="([^"]+)"/g)].map(match=>match[1]));
const renderedBalances=html=>JSON.stringify([...html.matchAll(/data-balance="(checking|reserve|future)" data-value="(-?\d+)"/g)].map(m=>[m[1],Number(m[2])]));
test('podoba sa volí na úvode a drží sa aj pri opakovaní mesiaca',()=>{
 const h=harness(),html=()=>h.node('#journey').innerHTML;
 h.click('gender',{character:'jozko',gender:'female'});assert.match(html(),/jozka.png/);assert.match(html(),/Jožka/);
 h.click('choose-character',{character:'jozko'});assert.match(html(),/<h2>Jožka<\/h2>/);
 assert.doesNotMatch(html(),/flow-progress|data-action="gender"/);
 assert.match(html(),/Nastav rozpočet postavy/);
 h.input({dataset:{characterField:'income'},value:'1500'});h.input({dataset:{characterField:'reserve'},value:'500'});h.input({dataset:{characterField:'future'},value:'80'});h.input({dataset:{characterField:'discipline'},value:'6'});
 h.click('character-start');h.click('skip');const balances=renderedBalances(html());
 h.click('character-retry');assert.match(html(),/<h2>Jožka<\/h2>/);assert.doesNotMatch(html(),/data-action="gender"|data-character-field="income"/);assert.match(html(),/1\s100/);assert.match(html(),/value="500"/);assert.match(html(),/value="80"/);
 h.click('character-start');h.click('skip');assert.equal(renderedBalances(html()),balances);
 for(const [character,gender,name] of [['ferko','female','Ferka'],['janka','male','Janko']]){h.click('home');h.click('gender',{character,gender});h.click('choose-character',{character});assert.ok(html().includes('<h2>'+name+'</h2>'));}
});
test('postava prejde mesiacom, zmena správania zachová externé udalosti a vlastný rozpočet resetuje režim',()=>{
 const h=harness(),html=()=>h.node('#journey').innerHTML;
 h.click('choose-character',{character:'janka'});assert.match(html(),/<h2>Janka<\/h2>/);
 assert.match(html(),/Ako často sa bude držať svojho rozpočtu\?/);
 h.input({dataset:{characterField:'future'},value:'100'});assert.match(h.node('#character-budget-summary').innerHTML,/Do rezervy/);
 h.click('character-start');for(let i=0;i<3;i++)h.click('reveal');h.click('skip');assert.match(html(),/Január postavy/);
 h.click('character-retry');assert.match(html(),/Zopakovať mesiac s novým plánom/);
 const plan=h.node('#character-budget-summary').innerHTML,basket=h.node('#character-basket').innerHTML;
 assert.doesNotMatch(plan,/Nákupy nad plán/i);
 h.input({dataset:{characterField:'discipline'},value:'6'});
 assert.match(h.node('#discipline-label').innerHTML,/Vždy/);
 assert.equal(h.node('#character-budget-summary').innerHTML,plan);assert.equal(h.node('#character-basket').innerHTML,basket);
 h.click('character-start');for(let i=0;i<3;i++)h.click('reveal');h.click('skip');assert.match(html(),/Zmena rezervy za mesiac/);
 assert.doesNotMatch(html(),/data-action="help"/);
 h.click('rest');h.click('skip');assert.doesNotMatch(html(),/data-action="help"/);
 h.click('results');assert.match(html(),/data-action="help">Ako to funguje/);
 h.click('help');assert.match(h.node('#info-dialog').innerHTML,/80 %, 55 %/);h.click('close-info');
 h.click('retry');assert.match(html(),/character-settings/);
 h.click('home');h.click('begin');assert.match(html(),/annual-budget/);assert.doesNotMatch(html(),/character-settings/);
});
test('rýchly výber vymení postavu priamo na obrazovke nastavení',()=>{
 const h=harness(),journey=h.node('#journey'),picker=h.node('#character-picker');
 h.click('choose-character',{character:'jozko'});
 h.click('open-character-picker');
 assert.equal(picker.open,true);
 assert.match(picker.innerHTML,/data-character="jozko" disabled/);
 h.click('close-character-picker');
 assert.equal(picker.open,false);
 assert.match(journey.innerHTML,/<h2>Jožko<\/h2>/);
 h.click('open-character-picker');h.click('choose-character',{character:'ferko'});
 assert.equal(picker.open,false);
 assert.match(journey.innerHTML,/<h2>Ferko<\/h2>/);
 assert.doesNotMatch(journey.innerHTML,/character-grid/);
});
test('vyhodnotenie zakrúžkuje pôvodnú voľbu a zachová význam škály v oboch režimoch',()=>{
 for(const [profile,choice,percent,label] of [['janka',5,80,'Takmer vždy.'],[null,1,0,'Takmer vôbec.'],[null,6,100,'Takmer vždy.']]){
  const h=harness({scenario:(b,d,seed)=>({year:2027,seed,answer:d,events:[]})});
  if(profile){
   h.click('choose-character',{character:profile});
   h.input({dataset:{characterField:'discipline'},value:String(choice)});
   h.click('character-start');
  }else{
   h.click('begin');h.submit();
   h.input({id:'discipline-scale',value:String(choice)});h.click('start-year');
  }
  h.click('skip');h.click('rest');h.click('skip');h.click('results');
  const html=h.node('#journey').innerHTML;
  assert.ok(html.includes(`--discipline-position:${percent}%`));
  assert.ok(html.includes(`class="discipline-answer">${label}</strong>`));
  assert.ok(html.includes(profile?'Ako často sa ho držala?':'Ako často sa ho podľa teba ľudia držia?'));
  assert.match(html,/Aj s plánom občas na niečo zabudneme/);
 assert.ok(html.includes(profile?'<span>Takmer nikdy</span><span>Vždy</span>':'<span>Takmer vôbec</span><span>Takmer vždy</span>'));
  if(!profile){
   h.click('read-identity');
   assert.match(h.node('#financial-identity').innerHTML,/V hre si si na svojom rozpočte vyskúšal/);
   h.click('close-identity');
  }
 }
});
test('amulet reaguje na odkladanie, drží sa postavy počas hry a význam odkryje až vo výsledku',()=>{
 const h=harness({scenario:(b,d,seed)=>({year:2027,seed,answer:d,events:[]})});
 const portrait=h.node('#portrait-amulet'),header=h.node('#topbar-amulet'),journey=h.node('#journey');
 h.click('choose-character',{character:'ferko'});
 assert.match(portrait.innerHTML,/data-money-amulet="split"/);
 assert.match(portrait.innerHTML,/amulet-winged-euro.*amulet-vault-wheel/);
 for(const [value,state] of [[0,'today'],[30,'today'],[40,'split'],[60,'split'],[70,'later'],[100,'later'],[90,'later']]){
  h.input({dataset:{characterField:'future'},value:String(value)});
  assert.ok(portrait.innerHTML.includes(`data-money-amulet="${state}"`));
  assert.match(portrait.innerHTML,/aria-label="Odznak postavy"/);
 }
 assert.doesNotMatch(portrait.innerHTML,/Sporič|Míňač/);
 assert.equal(header.innerHTML,'');
 h.input({dataset:{characterField:'future'},value:'70'});
 h.click('character-start');
 assert.match(header.innerHTML,/data-money-amulet="later"/);
 assert.doesNotMatch(header.innerHTML,/Sporič|Míňač/);
 h.click('screen-back');assert.equal(header.hidden,true);
 h.click('screen-forward');assert.equal(header.hidden,false);
 h.click('skip');h.click('rest');h.click('skip');
 assert.doesNotMatch(journey.innerHTML,/amulet-debrief/);
 h.click('results');
 assert.match(journey.innerHTML,/<h2 id="amulet-debrief-title">Čo prezradil odznak[^]*Ferkova tendencia/);
 assert.match(journey.innerHTML,/debrief-character[^]*ferko.png/);
 assert.match(journey.innerHTML,/V januári si chcel pre Ferka odkladať 476\s€/);
 assert.match(journey.innerHTML,/70 % peňazí po základných platbách/);
 assert.match(journey.innerHTML,/class="debrief-identity"[^]*<strong>finančná identita<\/strong>/);
 assert.doesNotMatch(journey.innerHTML,/Na konci roka mal v rezerve/);
 assert.equal((journey.innerHTML.match(/data-action="badge-description"/g)||[]).length,3);
 assert.match(journey.innerHTML,/data-badge="later" aria-pressed="true"/);
 const result=journey.innerHTML;
 assert.match(result,/data-action="read-identity" aria-controls="financial-identity" aria-haspopup="dialog"/);
 assert.doesNotMatch(result,/data-action="money-mindset"|Čo ak mi chýbajú peniaze|id="financial-identity"|Kto si, keď ide o peniaze/);
 assert.match(result,/class="next-questions"[^]*<\/div><\/section>\s*<section class="final-follow-up"/);
 h.click('read-identity');
 const dialog=h.node('#financial-identity');
 assert.equal(dialog.open,true);
 assert.match(dialog.innerHTML,/data-action="close-identity"[^>]*autofocus/);
 assert.match(dialog.innerHTML,/class="education-dialog-header"/);
 assert.match(dialog.innerHTML,/class="education-dialog-scroll" tabindex="0"/);
 assert.match(dialog.innerHTML,/class="identity-map-stage"[^]*class="identity-matrix"[^]*class="identity-map"/);
 for(const key of ['own','exploring','borrowed','diffuse'])assert.match(dialog.innerHTML,new RegExp('class="identity-swatch identity-'+key+'"'));

 for(const text of ['Kto si, keď ide o peniaze','Ako si vytvárame vlastný prístup k peniazom','Prevzatá identita','Dosiahnutá identita','Difúzna identita','Hľadanie identity','4 960 mladých dospelých','3 925 účastníkov','CC BY 4.0','30 minút na svoje peniaze'])assert.ok(dialog.innerHTML.includes(text),text);
 h.click('close-identity');
 assert.equal(dialog.open,false);
 assert.equal(journey.innerHTML,result);
 h.click('read-identity');assert.equal(dialog.open,true);
 h.click('close-identity');
 assert.notEqual(h.node('#info-dialog').open,true);
 for(const key of ['saving','spending']){
  h.click('advice',{advice:key});
  const tips=h.node('#info-dialog');
  assert.equal(tips.open,true);
  assert.match(tips.innerHTML,/class="education-dialog-header"/);
  assert.match(tips.innerHTML,/class="education-dialog-scroll" tabindex="0"/);
  assert.match(tips.innerHTML,/class="advice-steps"[^]*class="advice-courses"/);
  h.click('close-info');
  assert.equal(tips.open,false);
 }
 h.click('home');h.click('begin');assert.equal(header.hidden,true);
});
function harness({reduced=true,clock=false,motion=false,scenario=null}={}){
 let motionFrame=null,motionBusy=false;
 let time=0,timerId=0;const timers=new Map();
 const nodes=new Map(),handlers={},sounds=[];
 const location={href:"https://example.test/rozpocet/?demo=1#vysledok",replace(url){this.destination=url;}};
 const node=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',querySelector:selector=>node(selector),querySelectorAll:()=>[],style:{setProperty(name,value){this[name]=value;}},classList:{add(){},remove(){},toggle(){}},setAttribute(){},addEventListener(){},focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;},showModal(){this.open=true;},close(){this.open=false;}});return nodes.get(s);};
 const document={querySelector:node,querySelectorAll:()=>[],addEventListener:(n,f)=>handlers[n]=f};
 const context={YearChoices:require('../year-choices'),YearJourney:require('../year-journey'),SimulationSound:{create:()=>({muted:false,unlock(){},play:kind=>sounds.push(kind),toggle(){this.muted=!this.muted;}})},JourneyInsights:require('../journey-insights'),BudgetReceipt:require('../receipt'),BudgetCharacters:require('../characters'),BudgetEngine:require('../engine'),YearEngine:require('../year-engine'),BudgetAdvice:require('../final-content'),document,window:{location,scrollTo(){},addEventListener(){}},URL,matchMedia:()=>({matches:reduced,addEventListener(){}}),crypto:require('node:crypto').webcrypto,setTimeout:(fn,delay)=>{if(!clock)return 0;timers.set(++timerId,{fn,at:time+delay});return timerId;},clearTimeout:id=>timers.delete(id),console};
 if(scenario)context.BudgetCharacters={...context.BudgetCharacters,scenario};
 context.MoneyAmulet=require('../money-amulet');
 if(motion)Object.assign(context,{ReceiptCounter:require('../receipt-counter'),YearMotion:{create:()=>({render:options=>{motionFrame=options;},reset:()=>{motionBusy=false;},busy:()=>motionBusy,remaining:()=>1000})},requestAnimationFrame:()=>0,cancelAnimationFrame(){},performance:{now:()=>time}});
 vm.runInNewContext(fs.readFileSync(require.resolve('../app'),'utf8'),context);
 const advance=ms=>{const end=time+ms;for(let i=0;i<100;i++){const next=[...timers].filter(([,v])=>v.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];if(!next)break;timers.delete(next[0]);time=next[1].at;next[1].fn();}time=end;};
 const checkpoint=kind=>{const point=motionFrame?.points.find(p=>p.checkpoint?.kind===kind);if(!point)return null;motionBusy=true;const {date,checking,reserve,future,debtRemaining}=point;motionFrame.onCheckpoint(point.checkpoint,{date,checking,reserve,future,debtRemaining,available:checking+reserve,progress:.5});return point;};
 return {node,location,sounds,advance,checkpoint,motion:()=>motionFrame,input:target=>handlers.input({target}),click:(action,extra={})=>handlers.click({target:{closest:()=>({dataset:{action,...extra}})}}),submit:()=>handlers.submit({target:{id:'annual-budget'},preventDefault(){}})};
}
test('späť a ďalej obnoví január aj celý rok bez nového prehrávania',()=>{
 const h=harness(),html=()=>h.node('#journey').innerHTML;
 h.click('choose-character',{character:'ferko'});h.click('character-start');h.click('skip');
 const january=renderedBalances(html());
 h.click('rest');h.click('skip');const year=html();
 h.click('results');const final=html(),sounds=[...h.sounds];
 h.click('screen-back');assert.equal(html(),year);
 h.click('screen-back');assert.equal(renderedBalances(html()),january);
 h.click('screen-back');assert.match(html(),/money-ring/);assert.match(html(),/Účtenka za január/);assert.doesNotMatch(html(),/month-finale/);
 assert.equal(renderedBalances(html()),january);
 h.click('screen-back');assert.match(html(),/character-settings/);
 h.click('character-start');assert.equal(renderedBalances(html()),january);
 h.click('screen-forward');assert.match(html(),/month-finale/);
 h.click('rest');assert.equal(html(),year);
 h.click('results');assert.equal(html(),final);assert.deepEqual(h.sounds,sounds);
 assert.match(html(),/data-action="finish">Koniec<\/button>/);
 h.click('finish');
 assert.equal(h.location.destination,'https://example.test/rozpocet/index.html');
});
test('zmena nastavenia po návrate zruší uložený ďalší priebeh',()=>{
 const h=harness();
 h.click('choose-character',{character:'ferko'});h.click('character-start');h.click('skip');
 h.click('screen-back');h.click('screen-back');
 h.input({dataset:{characterField:'reserve'},value:'0'});
 assert.doesNotMatch(h.node('#screen-navigation').innerHTML,/screen-forward/);
 h.click('character-start');
 assert.match(h.node('#journey').innerHTML,/Odkryť januárovú udalosť/);
 assert.match(h.node('#journey').innerHTML,/data-balance="reserve" data-value="0"/);
});
test('celý postup od úvodu po výsledok a opakovanie bez zmeny udalostí',()=>{
 const h=harness(),html=()=>h.node('#journey').innerHTML;
 assert.match(html(),/Výplata príde/);h.click('begin');assert.match(html(),/Predvyplnené sumy sú príklad/);h.submit();assert.match(html(),/disabled/);h.input({id:'discipline-scale',value:'6'});h.click('start-year');
 const balances=()=>renderedBalances(html());const initial=balances();
 assert.equal(balances(),initial);assert.doesNotMatch(html(),/prediction/);assert.match(html(),/Odkryť januárovú udalosť/);
 const cards=revealedEvents(html());
 h.click('skip');assert.notEqual(balances(),initial);h.click('rest');h.click('skip');h.click('results');assert.match(html(),/Čo ukázal tvoj rok/);
 h.click('retry');h.submit();for(let i=0;i<3;i++)h.click('reveal');assert.equal(revealedEvents(html()),cards);assert.match(html(),/payment-stream/);
});
test('prehrať znova nemení januárový výsledok',()=>{const h=harness();h.click('begin');h.submit();h.input({id:'discipline-scale',value:'1'});h.click('start-year');for(let i=0;i<3;i++)h.click('reveal');h.click('skip');const first=h.node('#journey').innerHTML;h.click('restart');h.click('skip');assert.equal(h.node('#journey').innerHTML,first);});
test('mzda je hore ako mesačný príjem; sekcia pravidelných príjmov je preč',()=>{
 const h=harness();h.click('begin');const html=h.node('#journey').innerHTML;
 assert.match(html,/salary-row/);assert.match(html,/čistý mesačný príjem/);assert.doesNotMatch(html,/Pravidelné príjmy/);assert.match(html,/Už mám niečo na účte/);
 assert.match(html,/type="range" min="750" max="3000"[^>]*value="1200"/);
 assert.ok(html.indexOf('<strong>Poistenia</strong>')<html.indexOf('<strong>Rezerva</strong>'));
 assert.match(html,/<span class="group-index">03<\/span><span><strong>Poistenia/);
});
test('škála nemá predvolenú odpoveď a po interakcii umožní pokračovať',()=>{
 const h=harness();h.click('begin');h.submit();const html=h.node('#journey').innerHTML;
 assert.match(html,/id="discipline-scale" type="range"/);assert.match(html,/Zatiaľ bez odpovede/);assert.doesNotMatch(html,/class="answer /);
 h.input({id:'discipline-scale',value:'6'});assert.equal(h.node('#journey [data-action="start-year"]').disabled,false);assert.match(h.node('#scale-value').innerHTML,/Takmer vždy/);h.click('start-year');assert.match(h.node('#journey').innerHTML,/Január/);
});
test('ručný výdavok nad rozsah rozšíri posuvník a zmení mesačný súčet',()=>{
 const h=harness();h.click('begin');const slider={style:{setProperty(){}}},number={};const pair={querySelector:s=>s==='[type=number]'?number:slider};
 h.input({type:'number',dataset:{key:'fixed',id:'housing',field:'amount'},validity:{valid:true},value:'5200.25',closest:()=>pair});
 assert.equal(number.value,5200.25);assert.equal(slider.value,5200.25);assert.ok(slider.max>=5200.25);assert.match(h.node('#monthly-summary').innerHTML,/5\s775,25/);
});
test('tri náhodné udalosti sa ukážu po jednej a pauza nemení zostatky',()=>{
 const h=harness({reduced:false});h.click('choose-character',{character:'ferko'});h.click('character-start');
 h.click('reveal');for(let i=0;i<3;i++)h.click('next-event');
 const balance=()=>renderedBalances(h.node('#journey').innerHTML),initial=balance();
 assert.match(h.node('#journey').innerHTML,/Pozastaviť mesiac/);
 assert.doesNotMatch(h.node('#journey').innerHTML,/prediction|mystery-grid/);
 h.click('play');assert.equal(balance(),initial);assert.match(h.node('#journey').innerHTML,/Pokračovať/);
 h.click('skip');assert.match(h.node('#journey').innerHTML,/month-finale/);
});

test('záver zohľadní návrat z mínusu, rast rezervy aj pretrvávajúci nedostatok',()=>{
 for(const [shockDate,cost,recoveryDate,bonus] of [
  ['2027-01-08',4500,'2027-01-20',8000],
  ['2027-11-16',5000,'2027-12-30',5000],
  ['2027-12-30',12000,null,0]
 ]){
  const events=[{id:'shock',date:shockDate,type:'life',name:'Oprava',amount:cost}];
  if(recoveryDate)events.push({id:'recovery',date:recoveryDate,type:'extraIncome',name:'Mimoriadny príjem',amount:bonus});
  const h=harness({scenario:(b,d)=>({year:2027,seed:3,answer:d,events})});
  h.click('choose-character',{character:'ferko'});h.click('character-start');h.click('skip');h.click('rest');h.click('skip');h.click('results');
  const outcome=h.node('#journey').innerHTML.match(/<p class="final-outcome">([^<]+)<\/p>/)?.[1];
  if(recoveryDate==='2027-01-20')assert.match(outcome,/^Rezerva výrazne narástla, o [\d\s,]+€\. Do konca roka sa rozpočet dostal z mínusu\.$/);
  else if(recoveryDate)assert.match(outcome,/^Rezerva sa znížila o [\d\s,]+€\. Niektoré platby počas roka nemali krytie\.$/);
  else assert.match(outcome,/^Na konci roka v rozpočte chýbalo [\d\s,]+€\.$/);
 }
});

test('koncový bod grafu ukazuje bežný účet a kategórie pribudnú pri prehratí',()=>{
 const h=harness();h.click('begin');h.submit();h.input({id:'discipline-scale',value:'6'});h.click('start-year');
 assert.doesNotMatch(h.node('#journey').innerHTML,/class="end-balance"/);
 for(let i=0;i<3;i++)h.click('reveal');h.click('skip');
 const html=h.node('#journey').innerHTML,checking=html.match(/data-balance="checking" data-value="(-?\d+)"/)[1];
 assert.ok(Number.isFinite(Number(checking)));assert.match(html,/class="month-finale"/);assert.doesNotMatch(html,/category-legend/);assert.match(html,/Účtenka za január/);assert.match(html,/Potraviny/);assert.match(html,/Telefón/);
 assert.match(html,/class="receipt-purchases".*Týždenný nákup potravín/);
});
test('nový záver zobrazí tri zostatky, porovnanie a dva dialógy s odkazom na finančnú identitu',()=>{
 const h=harness();h.click('begin');h.submit();h.input({id:'discipline-scale',value:'6'});h.click('start-year');for(let i=0;i<3;i++)h.click('reveal');h.click('skip');h.click('rest');h.click('skip');h.click('results');
 const html=h.node('#journey').innerHTML;
 assert.match(html,/class="final-hero"/);for(const key of ['checking','reserve','future'])assert.ok(html.includes('data-final-balance="'+key+'"'));
 assert.equal((html.match(/data-balance-trend=/g)||[]).length,2);assert.match(html,/data-balance-trend="reserve"/);assert.match(html,/data-balance-trend="future"/);assert.doesNotMatch(html,/data-balance-trend="checking"|NaN/);
 assert.match(html,/Na začiatku/);assert.match(html,/Na konci/);assert.equal((html.match(/class="final-pocket-grid"/g)||[]).length,1);assert.doesNotMatch(html,/class="before-after"|class="final-balances"|januárovú mzdu/);assert.equal((html.match(/data-action="advice"/g)||[]).length,2);
 for(const key of ['saving','spending']){h.click('advice',{advice:key});assert.equal(h.node('#info-dialog').open,true);assert.match(h.node('#info-dialog').innerHTML,/SKÚS JEDNU VEC/);h.click('close-info');assert.equal(h.node('#info-dialog').open,false);assert.equal(h.node('#journey').innerHTML,html);}
 h.click('retry');h.submit();for(let i=0;i<3;i++)h.click('reveal');h.click('skip');h.click('rest');h.click('skip');h.click('results');assert.match(h.node('#journey').innerHTML,/Pred úpravou/);assert.match(h.node('#journey').innerHTML,/Po úprave/);
});
test('prasknuté potrubie ukáže škodu podľa toho, či hráč zapol poistenie',()=>{
 const scenario=(b,d,seed)=>({year:2027,seed,answer:d,events:[{
  id:'flood-fixture',date:'2027-01-14',type:'life',name:'Prasknuté potrubie',amount:1200,insurance:'household',icon:'home',text:'Praskne vodovodné potrubie.'
 }]});
 for(const insured of [false,true]){
  const h=harness({scenario});
  h.click('choose-character',{character:'ferko'});
  h.input({dataset:{characterField:'insurance'},checked:insured});
  h.click('character-start');h.click('reveal');
  const card=h.node('#event-reveal').innerHTML;
  assert.match(card,/Prasknuté potrubie/);
  if(insured){
   assert.match(card,/<s>1\s200\s€<\/s><\/span><strong>50\s€<\/strong><small>Spoluúčasť/);
   h.click('next-event');h.click('skip');
   assert.match(h.node('#journey').innerHTML,/class="receipt-insurance"><b>Prasknuté potrubie<\/b>/);
   assert.match(h.node('#journey').innerHTML,/<s>1\s200,00\s€<\/s><\/span><strong>50,00\s€<\/strong>/);
  }else{
   assert.match(card,/is-expense">− 1\s200\s€/);
   assert.doesNotMatch(card,/Pokrylo poistenie/);
  }
 }
});
test('nové poradie formulára, stav simulácie a úvod celého roka',()=>{
 const h=harness({reduced:false});h.click('begin');let html=h.node('#journey').innerHTML;
 assert.match(html,/class="opening-cash" hidden/);assert.doesNotMatch(html,/Niečo platíš iba raz za čas/);
 assert.ok(html.indexOf('Nepravidelné príjmy')<html.indexOf('Pravidelné výdavky'));
 h.submit();h.input({id:'discipline-scale',value:'6'});h.click('start-year');
 h.click('reveal');for(let i=0;i<3;i++)h.click('next-event');
 assert.match(h.node('#journey').innerHTML,/Pozastaviť mesiac/);
 html=h.node('#journey').innerHTML;assert.match(html,/Pozastaviť mesiac/);assert.match(html,/simulation-spinner/);assert.match(html,/payment-stage/); assert.match(html,/receipt-list/);
 h.click('skip');h.click('rest');assert.equal(h.node('#year-intro').open,true);assert.match(h.node('#year-intro').innerHTML,/Čo prinesie/);
});

test('kratší úvod pripraví február s januárovými zostatkami a bez ďalšej pauzy ho spustí',()=>{
 const h=harness({reduced:false,clock:true}),html=()=>h.node('#journey').innerHTML;
 h.click('choose-character',{character:'ferko'});h.click('character-start');h.click('skip');h.click('rest');
 assert.match(html(),/<h1 tabindex="-1">Február/);
 assert.match(html(),/data-year-pocket="checking"/);assert.match(html(),/data-year-pocket="reserve"/);
 h.advance(1799);assert.equal(h.node('#year-intro').open,true);
 h.advance(1);assert.equal(h.node('#year-intro').open,true);
 h.advance(349);assert.equal(h.node('#year-intro').open,true);
 h.advance(1);assert.equal(h.node('#year-intro').open,false);assert.match(html(),/<h1 tabindex="-1">Február/);
 h.advance(4699);assert.match(html(),/<h1 tabindex="-1">Február/);
 h.advance(1);assert.match(html(),/<h1 tabindex="-1">Marec/);
});


test('január má jediný hlavný zostatok, účtenku bez presunov medzi nákupmi a uzavretie mesiaca',()=>{
 const h=harness();h.click('choose-character',{character:'ferko'});h.click('character-start');
 let html=h.node('#journey').innerHTML;
 assert.equal((html.match(/data-balance="checking"/g)||[]).length,1);
 assert.doesNotMatch(html,/annual-available|three-balances|category-legend|balance-explain|class="moment"|UŽ PREŠLO ÚČTOM/);
 assert.match(html,/payment-stream/);assert.doesNotMatch(html,/SPOLU MINUTÉ/);
 for(let i=0;i<3;i++)h.click('reveal');h.click('skip');html=h.node('#journey').innerHTML;
 assert.match(html,/JANUÁR VYBAVENÝ/);assert.match(html,/Všetky januárové platby/);assert.match(html,/SPOLU MINUTÉ/);
 assert.match(html,/<p class="receipt-period">01\. – 31\. 01\. 2027<\/p>/);
 assert.match(html,/data-receipt-amount="total"[^>]*>[^<]+,\d{2}\s€<\/strong>/);
 assert.doesNotMatch(html,/data-month-disclosure="events"|debrief-cause|guess-result/);
 assert.doesNotMatch(html,/receipt-row[^>]*>[^]*?Presun z rezervy[^]*?<\/strong><\/div>/);
 assert.doesNotMatch(html,/NaN|undefined/);
});


test('postava má pevný príjem a rezervu 0 až 1000 eur po stovkách',()=>{
 const h=harness();h.click('choose-character',{character:'ferko'});
 const html=h.node('#journey').innerHTML;
 assert.doesNotMatch(html,/preset-section/);
 assert.doesNotMatch(html,/data-character-field="income"/);
 assert.match(html,/data-character-field="reserve" type="range" min="0" max="1000" step="100" value="1000"/);
 assert.match(html,/<\/aside><div class="trait-panel">[^]*id="character-goalShare"[^]*id="character-insurance" type="checkbox"[^]*id="character-budget-summary"/);

 const summary=h.node('#character-budget-summary').innerHTML;
 h.input({dataset:{characterField:'income'},value:'3000'});
 assert.equal(h.node('#character-budget-summary').innerHTML,summary);
 for(const [input,expected] of [['0','0'],['300','300'],['1000','1\\s000'],['1300','1\\s000']]){
  h.input({dataset:{characterField:'reserve'},type:'range',value:input});
  assert.match(h.node('#character-reserve-value').textContent,new RegExp(expected));
  assert.equal(h.node('#character-reserve-shield').style['--reserve-level'],Math.min(1,Number(input)/1000));
 }
 h.click('character-start');assert.match(h.node('#journey').innerHTML,/data-balance="checking" data-value="160000"/);
 assert.match(h.node('#journey').innerHTML,/data-balance="reserve" data-value="100000"/);
});

test('odkladanie aktualizuje mesačný pás a košík priamo na obrazovke',()=>{
 const h=harness();h.click('choose-character',{character:'ferko'});
 const initial=h.node('#character-basket').innerHTML;
 assert.match(initial,/class="basket-chart"/);assert.match(initial,/<svg[^>]+role="img"/);
 assert.equal((initial.match(/<path /g)||[]).length,8);
 assert.match(initial,/Bývanie a energie/);assert.match(initial,/Potraviny/);
 h.input({dataset:{characterField:'future'},value:'100'});
 assert.match(h.node('[data-allocation-value="save"]').textContent,/340/);
 assert.match(h.node('[data-allocation-value="future"]').textContent,/340/);
 assert.match(h.node('[data-allocation-value="joy"]').textContent,/^0\s€/);
 assert.equal(h.node('[data-allocation-segment="save"]').style.width,'21.25%');
 const updated=h.node('#character-basket').innerHTML;
 assert.notEqual(updated,initial);assert.doesNotMatch(updated,/NaN|undefined/);
 assert.match(updated,/520/);assert.match(updated,/270/);
});

test('sporenie na budúcnosť má vlastné nastavenie, rozdelenie aj zachovaný ďalší pokus',()=>{
 const h=harness();h.click('choose-character',{character:'ferko'});
 assert.match(h.node('#journey').innerHTML,/data-character-field="goalShare"/);
 assert.match(h.node('#character-budget-summary').innerHTML,/Na budúcnosť/);
 h.input({dataset:{characterField:'goalShare'},value:'100'});
 assert.match(h.node('[data-allocation-value="save"]').textContent,/0/);
 assert.match(h.node('[data-allocation-value="future"]').textContent,/340/);
 h.click('character-start');h.click('skip');h.click('character-retry');
 assert.match(h.node('#journey').innerHTML,/data-character-field="goalShare"[^>]*value="100"/);
 h.input({dataset:{characterField:'future'},value:'0'});assert.equal(h.node('#character-goalShare').disabled,true);
});

test('obe obálky sú viditeľné aj pri nule počas januára, v jeho výsledku aj pri ročnom kruhu',()=>{
 const h=harness(),html=()=>h.node('#journey').innerHTML;
 h.click('choose-character',{character:'ferko'});h.input({dataset:{characterField:'goalShare'},value:'0'});h.click('character-start');
 assert.match(html(),/class="pocket-future" data-balance="future" data-value="0"/);assert.match(html(),/Najprv sa platí z účtu/);
 h.click('skip');assert.match(html(),/class="pocket-future" data-balance="future" data-value="0"/);assert.match(html(),/Odložené na budúcnosť/);
 h.click('rest');assert.match(html(),/Na budúcnosť <strong data-year-pocket="future">0/);assert.match(html(),/Peniaze na budúcnosť ostávajú bokom/);
 assert.doesNotMatch(html(),/Účet \+ rezerva \+ budúcnosť/);
});


test('stručný výsledok umožní opakovanie bez odhadov a medzikrokov',()=>{
 const h=harness();h.click('choose-character',{character:'ferko'});h.click('character-start');h.click('skip');
 const before=renderedBalances(h.node('#journey').innerHTML);
 assert.doesNotMatch(h.node('#journey').innerHTML,/prediction|Tvoj tip|ČO ROZHODLO|ČO SKÚSIŠ/);
 h.click('character-retry');h.click('character-start');h.click('skip');
 assert.equal(renderedBalances(h.node('#journey').innerHTML),before);
 assert.doesNotMatch(h.node('#journey').innerHTML,/data-action="character-retry"|Skúsiť iný plán/);assert.match(h.node('#journey').innerHTML,/<summary>Výsledok<\/summary>/);
});


test('každá z troch kariet drží pozornosť sama a náhľad nemení účet',()=>{
 const h=harness({reduced:false});h.click('choose-character',{character:'ferko'});h.click('character-start');
 const initial=renderedBalances(h.node('#journey').innerHTML),ids=[];
 assert.notEqual(h.node('#event-reveal').open,true);assert.match(h.node('#journey').innerHTML,/Odkryť januárovú udalosť/);
 h.click('play');assert.equal(renderedBalances(h.node('#journey').innerHTML),initial);
 h.click('reveal');
 for(let i=1;i<=3;i++){
  const card=h.node('#event-reveal').innerHTML;
  assert.equal(h.node('#event-reveal').open,true);assert.match(card,new RegExp('Tento mesiac nás čaká · '+i+' / 3'));
  assert.equal((card.match(/data-preview-event=/g)||[]).length,1);ids.push(card.match(/data-preview-event="([^"]+)"/)[1]);
  assert.equal(renderedBalances(h.node('#journey').innerHTML),initial);
  h.click('play');assert.equal(renderedBalances(h.node('#journey').innerHTML),initial);
  h.click('next-event');
  assert.match(h.node('#journey').innerHTML,new RegExp('data-sticker-id="'+ids[i-1]+'"'));
 }
 assert.equal(new Set(ids).size,3);assert.equal(h.node('#event-reveal').open,false);
 assert.match(h.node('#journey').innerHTML,/Pozastaviť mesiac/);assert.notEqual(renderedBalances(h.node('#journey').innerHTML),initial);
 h.click('skip');h.click('character-retry');h.click('character-start');
 assert.notEqual(h.node('#event-reveal').open,true);h.click('reveal');
 assert.match(h.node('#event-reveal').innerHTML,/Tento mesiac nás čaká · 1 \/ 3/);
 assert.equal(h.node('#event-reveal').innerHTML.match(/data-preview-event="([^"]+)"/)[1],ids[0]);
});


test('vylosovanie každej z troch udalostí spustí zvuk presne raz',()=>{
 const h=harness();h.click('choose-character',{character:'ferko'});h.click('character-start');
 assert.deepEqual(h.sounds,[]);h.click('reveal');assert.deepEqual(h.sounds,['reveal']);
 h.click('reveal');assert.equal(h.sounds.length,1);
 h.click('next-event');assert.equal(h.sounds.length,2);
 h.click('next-event');assert.equal(h.sounds.length,3);
 h.click('next-event');assert.deepEqual(h.sounds,['reveal','reveal','reveal']);
});


test('ročný pohľad má kalendár namiesto čiary a odkrýva iba odohrané mesiace',()=>{
 const h=harness({reduced:false}),html=()=>h.node('#journey').innerHTML;
 h.click('choose-character',{character:'ferko'});h.click('character-start');h.click('skip');h.click('rest');
 assert.doesNotMatch(html(),/flow-progress|budget-chart|year-chart|year-legend|three-balances/);
 assert.equal((html().match(/class="year-month-tile /g)||[]).length,12);
 assert.equal((html().match(/is-pending/g)||[]).length,11);
 h.click('play');assert.match(html(),/<h1 tabindex="-1">Február/);
 assert.equal((html().match(/is-pending/g)||[]).length,10);
 h.click('year-month',{month:'0'});assert.match(html(),/<h1 tabindex="-1">Január/);
 assert.equal((html().match(/is-pending/g)||[]).length,10);
 const before=html();h.click('year-month',{month:'11'});assert.equal(html(),before);
 h.click('play');assert.match(html(),/<h1 tabindex="-1">Marec/);
 h.click('skip');assert.equal((html().match(/is-pending/g)||[]).length,0);
 h.click('results');assert.doesNotMatch(html(),/budget-chart|year-chart/);
 h.click('year-month',{month:'5'});assert.match(html(),/<h1 tabindex="-1">Jún/);
 h.click('screen-back');assert.match(html(),/<h1 tabindex="-1">December/);
 h.click('screen-forward');assert.match(html(),/<h1 tabindex="-1">Jún/);
});

test('rozhodovacie okno drží rok, teraz nie pokračuje a pôžička ostane viditeľná ako dlh',()=>{
 const h=harness({reduced:false,motion:true}),html=()=>h.node('#journey').innerHTML;
 h.click('choose-character',{character:'jozko'});
 h.input({dataset:{characterField:'reserve'},value:'50'});h.input({dataset:{characterField:'discipline'},value:'1'});
 h.click('character-start');h.click('skip');h.click('rest');
 let shortage;
 for(let i=0;i<11&&!shortage;i++){h.click('play');shortage=h.checkpoint('rescue');if(!shortage&&h.checkpoint('purchase'))h.click('year-decline');}
 assert.ok(shortage);assert.equal(h.node('#year-decision').open,true);
 assert.match(h.node('#year-decision').innerHTML,/12 splátok|12 splát/);assert.match(h.node('#year-decision').innerHTML,/od budúceho mesiaca/);
 const stopped=html();h.click('skip');assert.equal(html(),stopped);assert.equal(h.node('#year-decision').open,true);
 h.click('year-rescue',{kind:'loan'});assert.equal(h.node('#year-decision').open,false);assert.match(html(),/Zostáva splatiť/);
 assert.equal(h.motion().points[0].checking,shortage.checking);
 if(h.checkpoint('purchase')){assert.match(h.node('#year-decision').innerHTML,/Áno, kúpiť/);assert.match(h.node('#year-decision').innerHTML,/Teraz nie/);h.click('year-decline');assert.equal(h.node('#year-decision').open,false);}
 h.click('skip');h.click('results');assert.match(html(),/class="final-debt"/);assert.match(html(),/Účet \+ rezerva − dlh/);assert.match(html(),/Požičané peniaze nie sú zárobok/);
 assert.match(html(),/class="final-moments"[^]*data-moment="reserve"[^]*data-moment="loan"[^]*Koľko stojí pôžička\?[^]*class="loan-offer-note"[^]*<\/article><\/div><\/section>/);
 assert.match(html(),/12 mesačných splátok približne po/);assert.match(html(),/navyše za celú pôžičku/);assert.match(html(),/Spolu vráti/);assert.match(html(),/nie je ďalší mesačný poplatok/);assert.match(html(),/Zážitok kúpený na pôžičku/);
 h.click('retry');h.click('character-start');h.click('skip');h.click('rest');
 assert.doesNotMatch(html(),/year-debt-strip/);
 h.click('skip');h.click('results');assert.doesNotMatch(html(),/data-moment="loan"|loan-offer-note/);
});

test('pri nákupe teraz nie nezruší zvyšok rozhodnutí a opakované stlačenie nič nestrhne',()=>{
 const h=harness({reduced:false,motion:true});h.click('choose-character',{character:'janka'});h.input({dataset:{characterField:'discipline'},value:'6'});
 h.click('character-start');h.click('skip');h.click('rest');let purchase;
 for(let i=0;i<11&&!purchase;i++){
  h.click('play');if(h.checkpoint('rescue'))h.click('year-rescue',{kind:'none'});purchase=h.checkpoint('purchase');
 }
 assert.ok(purchase);assert.equal(h.node('#year-decision').open,true);assert.match(h.node('#year-decision').innerHTML,/1 \/ 4/);
 h.click('year-decline');assert.equal(h.node('#year-decision').open,false);
 const continued=h.node('#journey').innerHTML;h.click('year-decline');assert.equal(h.node('#journey').innerHTML,continued);
 assert.equal(h.motion().points.filter(p=>p.checkpoint?.eventId===purchase.checkpoint.eventId).length,0);
 assert.equal(h.motion().points[0].checking,purchase.checking);
});

test('dva záporné mesiace otvoria jediný úsporný krok a po ňom je zmena výdavkov viditeľná',()=>{
 const scenario=(budget,discipline)=>require('../characters').scenario(budget,discipline,1);
 const h=harness({reduced:false,motion:true,scenario});h.click('choose-character',{character:'jozko'});
 h.input({dataset:{characterField:'reserve'},value:'0'});h.input({dataset:{characterField:'discipline'},value:'1'});h.input({dataset:{characterField:'future'},value:'0'});
 h.click('character-start');h.click('skip');h.click('rest');let crisis;
 for(let i=0;i<11&&!crisis;i++){
  h.click('play');if(h.checkpoint('rescue'))h.click('year-rescue',{kind:'none'});
  if(h.checkpoint('purchase'))h.click('year-decline');crisis=h.checkpoint('crisis');
 }
 assert.ok(crisis);assert.equal(h.node('#year-decision').open,true);
 const modal=h.node('#year-decision').innerHTML;
 assert.equal((modal.match(/data-action=/g)||[]).length,1);assert.match(modal,/Zapnúť úsporný režim/);assert.match(modal,/Dva mesiace po sebe/);assert.match(modal,/<s>/);
 assert.match(modal,/Pri povolenom prečerpaní platíš aj úroky za dni v mínuse/);
 h.click('skip');assert.equal(h.node('#year-decision').open,true);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="today"/);
 h.click('year-crisis');assert.equal(h.node('#year-decision').open,false);assert.match(h.node('#journey').innerHTML,/year-austerity-impact/);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="today"/);
 assert.equal(h.motion().points.filter(p=>p.checkpoint?.kind==='crisis').length,0);
 let nextOffer;
 for(let i=0;i<30&&!nextOffer;i++){h.click('play');if(h.checkpoint('tax-refund'))h.click('year-tax-refund',{kind:'keep'});if(h.checkpoint('turbo'))h.click('year-turbo',{enabled:'no'});nextOffer=h.checkpoint('purchase');}
 assert.ok(nextOffer);assert.equal(h.node('#year-decision').open,true);
 assert.doesNotMatch(h.node('#year-decision').innerHTML,/Nemáme peniaze, musíme šetriť|data-action="year-buy" disabled/);
 const unchanged=h.node('#journey').innerHTML;
 h.click('year-buy');assert.equal(h.node('#year-decision').open,true);
 assert.equal(h.node('#year-money-tooltip').textContent,'Na tento nákup nestačí účet ani rezerva.');assert.equal(h.node('#year-money-tooltip').hidden,false);
 assert.equal(h.node('#journey').innerHTML,unchanged);assert.match(h.node('#year-decision').innerHTML,/data-action="year-buy"/);assert.doesNotMatch(h.node('#year-decision').innerHTML,/Rozumiem, teraz nie/);
 h.click('year-decline');assert.equal(h.node('#year-decision').open,false);
});

test('ponuka turba počká na voľbu a nadviaže na rovnaký zostatok bez nového dlhu',()=>{
 const scenario=(b,d,seed)=>{const run=require('../characters').scenario(b,d,seed);return {...run,events:[...run.events,{id:'deep-deficit',date:'2027-01-01',type:'life',name:'Veľká oprava',amount:10000}].sort((a,b)=>a.date.localeCompare(b.date))};};
 const h=harness({reduced:false,motion:true,scenario});h.click('choose-character',{character:'jozko'});
 h.input({dataset:{characterField:'reserve'},value:'0'});h.input({dataset:{characterField:'discipline'},value:'1'});h.input({dataset:{characterField:'future'},value:'0'});
 h.click('character-start');h.click('skip');h.click('rest');let turbo;
 for(let i=0;i<11&&!turbo;i++){
  h.click('play');if(h.checkpoint('rescue'))h.click('year-rescue',{kind:'none'});
  if(h.checkpoint('purchase'))h.click('year-decline');if(h.checkpoint('crisis'))h.click('year-crisis');turbo=h.checkpoint('turbo');
 }
 assert.ok(turbo);assert.equal(h.node('#year-decision').open,true);
 assert.match(h.node('#year-decision').innerHTML,/Zapnúť turbo režim/);assert.match(h.node('#year-decision').innerHTML,/Nechať úsporný režim/);
 assert.match(h.node('#year-decision').innerHTML,/náklady za mínus na účte nepripočítava/);
 h.click('year-turbo',{enabled:'yes'});assert.equal(h.node('#year-decision').open,false);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="today"/);
 assert.match(h.node('#journey').innerHTML,/TURBO REŽIM/);assert.equal(h.motion().points[0].checking,turbo.checking);
 assert.equal(h.motion().points.filter(p=>p.checkpoint?.kind==='turbo').length,0);
 h.click('skip');h.click('results');
 assert.doesNotMatch(h.node('#journey').innerHTML,/debrief-badges/);
 assert.match(h.node('#journey').innerHTML,/si zapol turbo/);
});

test('ročné zhodnotenie ukáže skutočný bonus rezervy a pri nulovej rezerve ho nevymyslí',()=>{
 const h=harness();h.click('choose-character',{character:'ferko'});h.click('character-start');h.click('skip');h.click('rest');h.click('skip');h.click('results');
 const html=h.node('#journey').innerHTML;
 const reserveCard=html.match(/<article[^>]*data-final-balance="reserve"[^>]*>[\s\S]*?<\/article>/)?.[0];
 assert.ok(reserveCard);
 assert.match(reserveCard,/year-reserve-bonus/);
 assert.match(reserveCard,/1 % z priemernej dennej rezervy/);
 assert.match(reserveCard,/pripísané 31. decembra/);
 assert.equal(html.match(/year-reserve-bonus/g)?.length,1);
 const clean=harness({scenario:(b,d,seed)=>({year:2027,seed,answer:d,events:[]})});clean.click('choose-character',{character:'ferko'});clean.input({dataset:{characterField:'reserve'},value:'0'});clean.input({dataset:{characterField:'future'},value:'0'});
 clean.click('character-start');clean.click('skip');clean.click('rest');clean.click('skip');clean.click('results');assert.doesNotMatch(clean.node('#journey').innerHTML,/year-reserve-bonus/);
});

test('dostupný nákup v turbo režime najprv zmení tlačidlo a až druhý klik ho raz zaúčtuje',()=>{
 const scenario=(b,discipline,seed)=>({year:2027,seed:23,answer:discipline,events:[
  {id:'shock',date:'2027-01-08',type:'life',name:'Veľká oprava',amount:10000},
  ...Array.from({length:11},(_,i)=>({id:'auto-'+i,date:`2027-${String(i+2).padStart(2,'0')}-14`,type:'deviation',name:'Nákup navyše',amount:100})),
  {id:'recovery',date:'2027-07-01',type:'extraIncome',name:'Mimoriadny príjem',amount:50000}
 ].sort((a,b)=>a.date.localeCompare(b.date))});
 const h=harness({reduced:false,motion:true,scenario});h.click('choose-character',{character:'ferko'});h.input({dataset:{characterField:'reserve'},value:'0'});
 h.click('character-start');h.click('skip');h.click('rest');let turbo=false,purchase;
 for(let i=0;i<24&&!purchase;i++){
  h.click('play');if(h.checkpoint('rescue'))h.click('year-rescue',{kind:'none'});
  const offer=h.checkpoint('purchase');if(offer){if(turbo&&offer.checking+offer.reserve>=120000)purchase=offer;else h.click('year-decline');}
  if(!purchase&&h.checkpoint('crisis'))h.click('year-crisis');if(!purchase&&h.checkpoint('turbo')){h.click('year-turbo',{enabled:'yes'});turbo=true;}
  if(!purchase&&h.checkpoint('reserve'))h.click('year-reserve',{kind:'keep'});
 }
 assert.ok(turbo&&purchase);assert.ok(purchase.checking+purchase.reserve>=120000);
 const balances=h.node('#journey').innerHTML,sounds=[...h.sounds];
 h.click('year-buy');assert.equal(h.node('#year-decision').open,true);assert.equal(h.node('#journey').innerHTML,balances);assert.deepEqual(h.sounds,sounds);
 assert.equal(h.node('#year-decision [data-action="year-buy"]').textContent,'Potvrdiť nákup');
 h.click('year-buy');assert.equal(h.node('#year-decision').open,false);assert.equal(h.sounds.filter(s=>s==='expense').length,sounds.filter(s=>s==='expense').length+1);
 const settled=h.node('#journey').innerHTML;h.click('year-buy');assert.equal(h.node('#journey').innerHTML,settled);
});

test('plná rezerva otvorí percentá, náhľad reaguje na slider a voľba pokračuje bez presunu starej rezervy',()=>{
 const h=harness({reduced:false,motion:true,scenario:(b,d,seed)=>({year:2027,seed,answer:d,events:[]})});h.click('choose-character',{character:'ferko'});
 h.input({dataset:{characterField:'future'},value:'100'});h.input({dataset:{characterField:'goalShare'},value:'0'});
 h.click('character-start');h.click('skip');h.click('rest');let full;
 for(let i=0;i<10&&!full;i++){h.click('play');full=h.checkpoint('reserve');}
 assert.ok(full);assert.equal(h.node('#year-decision').open,true);assert.match(h.node('#year-decision').innerHTML,/3 mesiace plánovaných výdavkov/);
 assert.match(h.node('#year-decision').innerHTML,/Pokračovať v budovaní rezervy/);
 h.input({id:'year-reserve-share',value:'100'});assert.match(h.node('#year-reserve-preview').innerHTML,/100 % na budúcnosť/);assert.match(h.node('#year-reserve-preview').innerHTML,/Rezerva 0/);assert.match(h.node('#year-reserve-preview').innerHTML,/680/);
 h.click('year-reserve',{kind:'redirect'});assert.equal(h.node('#year-decision').open,false);assert.equal(h.motion().points[0].reserve,full.reserve);
 assert.match(h.node('#journey').innerHTML,/100 % ďalších vkladov/);assert.equal(h.motion().points.filter(p=>p.checkpoint?.kind==='reserve').length,0);
});

test('odkladanie na budúcnosť pri nízkej rezerve ponúkne posilniť rezervu a nezmení odznak',()=>{
 const h=harness({reduced:false,motion:true,scenario:(b,d,seed)=>({year:2027,seed,answer:d,events:[]})});
 h.click('choose-character',{character:'janka'});
 h.input({dataset:{characterField:'goalShare'},value:'100'});
 h.click('character-start');h.click('skip');h.click('rest');h.click('play');
 assert.ok(h.checkpoint('reserve-review'));
 assert.match(h.node('#year-decision').innerHTML,/Teraz posilniť rezervu/);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="split"/);
 h.click('year-reserve-review',{enabled:'yes'});
 assert.equal(h.node('#year-decision').open,false);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="split"/);
 h.click('skip');h.click('results');
 assert.match(h.node('#journey').innerHTML,/Časť ďalších vkladov na budúcnosť si dočasne presmeroval do rezervy/);
});

test('Pri rozdelení 50 na 50 postava dostane možnosť uskromniť sa už pred naplnením rezervy',()=>{
 const h=harness({reduced:false,motion:true,scenario:(b,d,seed)=>({year:2027,seed,answer:d,events:[]})});
 h.click('choose-character',{character:'ferko'});
 h.click('character-start');h.click('skip');h.click('rest');
 let review;
 for(let i=0;i<8&&!review;i++){h.click('play');review=h.checkpoint('joy-review');}
 assert.ok(review);assert.equal(review.date,'2027-03-31');
 assert.equal(review.reserve,151000);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="split"/);
 h.click('year-joy-review',{enabled:'yes'});
 assert.equal(h.node('#year-decision').open,false);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="split"/);
});

test('aprílový preplatok zastaví prehrávanie a umožní odložiť 50 eur na budúcnosť',()=>{
 const h=harness({reduced:false,motion:true,scenario:(b,d,seed)=>({year:2027,seed,answer:d,events:[]})});
 h.click('choose-character',{character:'ferko'});
 h.input({dataset:{characterField:'future'},value:'60'});
 h.click('character-start');h.click('skip');h.click('rest');
 let refund;
 for(let i=0;i<9&&!refund;i++){h.click('play');refund=h.checkpoint('tax-refund');}
 assert.ok(refund);assert.equal(refund.date,'2027-04-12');
 assert.match(h.node('#year-decision').innerHTML,/Postava dostala daňový preplatok/);
 assert.match(h.node('#year-decision').innerHTML,/Odložím 50\s€ na budúcnosť/);
 h.click('year-tax-refund',{kind:'save'});
 assert.equal(h.node('#year-decision').open,false);
 assert.ok(h.motion().points.some(point=>point.date===refund.date&&point.future===refund.future+5000));
 assert.ok(h.sounds.includes('transfer'));
 h.click('skip');h.click('results');
 assert.match(h.node('#journey').innerHTML,/pre Ferka odkladať 408\s€[^]*Keď prišiel daňový preplatok, odložil si z neho 50\s€ na budúcnosť\. Na konci hry ti zostal odznak/);
});

test('lístok zaplatený aj z rezervy sa ukáže v príbehu spolu s pôvodným odznakom',()=>{
 const scenario=(b,d)=>({year:2027,seed:23,answer:d,events:[
  {id:'choice-2',date:'2027-03-30',type:'choice',decision:'pending',amount:0}
 ]});
 const h=harness({reduced:false,motion:true,scenario});
 h.click('choose-character',{character:'ferko'});
 h.input({dataset:{characterField:'future'},value:'40'});
 h.click('character-start');h.click('skip');h.click('rest');
 for(let i=0;i<4&&!h.checkpoint('purchase');i++)h.click('play');
 assert.ok(h.checkpoint('purchase'));
 assert.match(h.node('#year-decision').innerHTML,/25,87\s€/);
 h.click('year-buy');assert.equal(h.node('#year-decision').open,false);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="split"/);
 h.click('skip');h.click('results');
 const html=h.node('#journey').innerHTML;
 assert.match(html,/pre Ferka odkladať 272\s€[^]*ponuku „[^“]+“ za 50\s€, z toho 25,87\s€ z rezervy\./);
 assert.match(html,/Na konci hry ti zostal odznak/);
 assert.doesNotMatch(html,/debrief-badges/);
});

test('pri nákupe môže hráč zmeniť mesačný plán jednou voľbou do série',()=>{
 const scenario=(b,d)=>({year:2027,seed:23,answer:d,events:[
  {id:'choice-2',date:'2027-03-30',type:'choice',decision:'pending',amount:0}
 ]});
 const h=harness({reduced:false,motion:true,scenario});
 h.click('choose-character',{character:'ferko'});
 h.input({dataset:{characterField:'future'},value:'40'});
 h.click('character-start');h.click('skip');h.click('rest');
 for(let i=0;i<4&&!h.checkpoint('purchase');i++)h.click('play');
 assert.ok(h.checkpoint('purchase'));
 assert.match(h.node('#year-decision').innerHTML,/o 68\s€ viac[^]*204\s€ mesačne[^]*Kúpiť a upraviť mesačný plán/);
 h.click('year-buy',{plan:'more-joy'});
 assert.equal(h.node('#year-decision').open,false);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="today"/);
 h.click('skip');h.click('results');
 const html=h.node('#journey').innerHTML;
 assert.match(html,/Zvýšil si sumu na radosti[^]*204\s€ mesačne, teda 30 %/);
 assert.match(html,/data-badge="today" aria-pressed="true"/);
});

test('dva nákupy a pôžička posunú odznak v hre aj vo výsledku napriek povinnému úspornému režimu',()=>{
 const scenario=(b,d)=>({year:2027,seed:23,answer:d,events:[
  {id:'choice-1',date:'2027-02-02',type:'choice',decision:'pending',amount:0},
  {id:'choice-2',date:'2027-03-02',type:'choice',decision:'pending',amount:0},
  {id:'repair',date:'2027-04-06',type:'life',amount:10000,name:'Veľká oprava'}
 ]});
 const h=harness({reduced:false,motion:true,scenario}),badge=()=>h.node('#topbar-amulet').innerHTML;
 h.click('choose-character',{character:'ferko'});
 h.input({dataset:{characterField:'future'},value:'50'});
 h.click('character-start');h.click('skip');h.click('rest');
 function reach(kind){
  for(let i=0;i<20;i++){
   const next=h.motion()?.points.find(point=>point.checkpoint)?.checkpoint.kind;
   if(next===kind)return h.checkpoint(kind);
   if(next==='joy-review'){h.checkpoint(next);h.click('year-joy-review',{enabled:'no'});}
   else if(next==='tax-refund'){h.checkpoint(next);h.click('year-tax-refund',{kind:'keep'});}
   else h.click('play');
  }
  return null;
 }
 for(let i=0;i<2;i++){
  assert.ok(reach('purchase'));h.click('year-buy');
  assert.equal(h.node('#year-decision').open,false);

 }
 assert.ok(reach('rescue'));h.click('year-rescue',{kind:'loan'});
 assert.match(badge(),/data-money-amulet="today"/);
 assert.ok(reach('crisis'));h.click('year-crisis');
 assert.match(h.node('#journey').innerHTML,/year-austerity-impact/);
 assert.match(badge(),/data-money-amulet="today"/);
 h.click('skip');h.click('results');
 const html=h.node('#journey').innerHTML;
 assert.match(badge(),/data-money-amulet="today"/);
 assert.match(html,/Z odznaku Napoly[^]*k odznaku Míňač/);
 assert.match(html,/data-badge="today" aria-pressed="true"/);
});

test('pri veľkej rezerve sa dá uskromniť aj bez zmeny symbolu',()=>{
 const h=harness({reduced:false,motion:true,scenario:(b,d,seed)=>({year:2027,seed,answer:d,events:[]})});
 h.click('choose-character',{character:'janka'});
 h.input({dataset:{characterField:'goalShare'},value:'0'});
 h.click('character-start');h.click('skip');h.click('rest');
 let full;
 for(let i=0;i<22&&!full;i++){
  h.click('play');if(h.checkpoint('joy-review'))h.click('year-joy-review',{enabled:'no'});
  full=h.checkpoint('reserve');
 }
 assert.ok(full);
 assert.match(h.node('#year-decision').innerHTML,/Uskromniť sa a viac odkladať/);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="split"/);
 h.click('year-reserve',{kind:'cut'});
 assert.equal(h.node('#year-decision').open,false);
 assert.equal(h.motion().points[0].reserve,full.reserve);
 assert.match(h.node('#topbar-amulet').innerHTML,/data-money-amulet="split"/);
 h.click('skip');h.click('results');
 assert.match(h.node('#journey').innerHTML,/Na radosti si vyhradil o/);
 assert.match(h.node('#journey').innerHTML,/Čo prezradil odznak[^]*Jankina tendencia/);
 assert.match(h.node('#journey').innerHTML,/pre Janku odkladať 740\s€/);

 assert.match(h.node('#journey').innerHTML,/Na konci hry ti zostal odznak/);
 assert.doesNotMatch(h.node('#journey').innerHTML,/debrief-badges/);
});

test('odmietnutá pôžička sa vo vyhodnotení nezobrazí',()=>{
 const h=harness({reduced:false,motion:true}),html=()=>h.node('#journey').innerHTML;
 h.click('choose-character',{character:'jozko'});
 h.input({dataset:{characterField:'reserve'},value:'0'});h.input({dataset:{characterField:'discipline'},value:'1'});
 h.click('character-start');h.click('skip');h.click('rest');
 let shortage;
 for(let i=0;i<11&&!shortage;i++){h.click('play');shortage=h.checkpoint('rescue');if(!shortage&&h.checkpoint('purchase'))h.click('year-decline');}
 assert.ok(shortage);assert.match(h.node('#year-decision').innerHTML,/Jedinečná príležitosť!/);
 h.click('year-rescue',{kind:'none'});h.click('skip');h.click('results');
 assert.doesNotMatch(html(),/data-moment="loan"|loan-offer-note/);
 h.click('retry');h.click('character-start');h.click('skip');h.click('rest');h.click('skip');h.click('results');
 assert.doesNotMatch(html(),/loan-offer-note/);
});

test('výber postavy uvádza voľné peniaze a plán reaguje na poistenie',()=>{
 const h=harness(),home=h.node('#journey').innerHTML;
 assert.match(home,/room-left[^]*460\s*€[^]*680\s*€[^]*1\s*480\s*€/);
 h.click('choose-character',{character:'jozko'});
 assert.match(h.node('#split-explanation').textContent,/460\s*€[^]*230\s*€/);
 h.input({dataset:{characterField:'insurance'},checked:true});
 assert.match(h.node('#split-explanation').textContent,/410\s*€[^]*205\s*€/);
 h.input({dataset:{characterField:'future'},value:'0'});
 assert.equal(h.node('#character-goalShare').disabled,true);
 assert.match(h.node('#split-explanation').textContent,/410\s*€[^]*410\s*€/);
});
test('piata karta, myšlienka postavy a účtenka nemenia priebeh hry',()=>{
 const h=harness(),screen=()=>h.node('#journey').innerHTML;
 for(let i=0;i<4;i++)h.click('deal-sample');
 assert.match(h.node('#sample-slot').innerHTML,/TAJNÁ KARTA/);
 h.click('deal-sample');assert.match(h.node('#sample-slot').innerHTML,/Lístok na koncert/);
 h.click('choose-character',{character:'ferko'});
 h.click('say-hi');assert.ok(h.node('.aside-note').textContent);
 h.click('say-hi');assert.equal(h.node('.aside-note').textContent,'');
 h.click('character-start');for(let i=0;i<3;i++)h.click('reveal');
 h.click('skip');assert.match(screen(),/data-action="scan-code"/);
 h.click('rest');h.click('skip');h.click('results');
 assert.doesNotMatch(screen(),/replay-month|replay-stop/);
 assert.match(screen(),/data-balance-trend="reserve"/);
});
