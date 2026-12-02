(function(root){
 'use strict';
 root.BudgetAdvice={
  saving:{
   icon:'coins',
   label:'Ako nechať peniaze pracovať pre seba?',
   description:'Od prvých odložených eur k pravidelnému sporeniu.',
   title:'Ako si odkladať každý mesiac',
   intro:'„Odložím si, čo mi zostane.“ Lenže do konca mesiaca sa zvyčajne nájde dosť príležitostí peniaze minúť. Pomôže, keď si odkladanie nastavíš hneď po výplate a nemusíš naň zakaždým myslieť.',
   steps:[
    ['Nechaj to na trvalý príkaz','Vyber si sumu, ktorú si môžeš odložiť bez toho, aby ti chýbala na bežné platby. Nastav si jej automatický prevod krátko po výplate. Aj keď na sporenie zabudneš alebo budeš mať plnú hlavu iných vecí, peniaze sa odložia. Pokojne začni s menšou sumou a neskôr ju uprav.'],
    ['Rezervu maj na inom mieste','Keď na účte vidíš 800 €, ľahko nadobudneš pocit, že ich máš k dispozícii. Aj keď si si z nich chcel 300 € nechať pre istotu. Presuň preto rezervu na samostatný sporiaci účet alebo do priečinka s názvom „Rezerva“. Pri platení ju nebudeš mať stále pred očami a bude jasnejšie, koľko môžeš minúť. Vyber si miesto, odkiaľ ju v prípade potreby vieš rýchlo vybrať.'],
    ['Začni menšou rezervou a postupne ju dopĺňaj','Prvým cieľom môže byť suma na mesiac nevyhnutných výdavkov: bývanie, jedlo či dopravu do práce. Postupne sa skús dostať na tri mesiace. Je to orientačný cieľ; pri nepravidelnom alebo neistom príjme môžeš potrebovať viac. Aj kým sa k nemu dopracuješ, odložené peniaze ti pomôžu zaplatiť nečakanú opravu bez pôžičky.']
   ],
   try:'Nastav si trvalý príkaz po najbližšej výplate. Po mesiaci sa pozri, či si odložené peniaze nepotreboval na bežné platby, a podľa toho uprav sumu. Potom už nemusíš každý prevod riešiť ručne. Nastavenie znova skontroluj, keď sa zmení tvoj príjem alebo výdavky.',
   next:{
    title:'A čo ďalej?',
    text:'Keď už máš dostatočnú rezervu, môžeš sa pozrieť aj na dlhodobé investovanie. To je určené pre peniaze, ktoré nebudeš potrebovať dlhé roky, napríklad až na dôchodku. Aj pri ňom sa dá nastaviť pravidelné odkladanie. Pred začiatkom však potrebuješ rozumieť tomu, do čoho investuješ, koľko to stojí a že hodnota investície môže aj klesnúť.',
    links:[
     ['Základy investovania v InvesTEACHnom kurze','https://recpenazi.sk/kurzy/kurz-3-investeachny-kurz/'],
     ['Ako sa pripraviť na dôchodok v kurze DôchodOK','https://recpenazi.sk/kurzy/dochodok/']
    ],
    note:'Kurzy Reč peňazí sú bezplatné, stačí sa zaregistrovať.'
   }
  },
  spending:{
   icon:'bag',
   label:'Ako míňať peniaze vedomejšie?',
   description:'Dopraj si veci, na ktorých ti záleží, a nechaj si priestor aj na ďalšie plány.',
   title:'Keď nákup nebol v pláne',
   intro:'Občas si chceš kúpiť niečo len tak pre radosť. Pomôže, keď vopred vieš, koľko na to máš. Pri každom nákupe potom vidíš, koľko ti zostane na ďalšie veci, ktoré si chceš dopriať.',
   steps:[
    ['Vytvor si obálku na radosti',[
     'Vyber si sumu, ktorú môžeš tento mesiac minúť po zaplatení potrebných výdavkov a odložení úspor. Daj ju do obálky, na samostatný účet alebo do priečinka v bankovej aplikácii. Pomenuj ho po svojom: „Radosti“, „Moje hobby“ alebo „Len tak“.',
     'Keď tieto peniaze oddelíš, pri nákupe sa môžeš pozrieť priamo na ne. Celkový zostatok na účte totiž zahŕňa aj peniaze, ktoré ešte budeš potrebovať na niečo iné.'
    ]],
    ['Pozri, čo ti po nákupe zostane',[
     'Máš na radosti 80 € a zaujmú ťa slúchadlá za 35 €. Po nákupe ti zostane 45 € do konca mesiaca. Stoja ti za to aj s vedomím, že na ostatné radosti budeš mať menej?',
     'Takto hneď vidíš, čo nákup urobí s tvojím rozpočtom. Keď obálku minieš, ďalšia radosť počká alebo sa vedome rozhodneš, na čom inom uberieš. Peniaze na nájom či jedlo si na to nepresúvaj.'
    ],'envelope'],
    ['Čo nemusíš kúpiť dnes, ulož si na zajtra',[
     'Ak ťa niečo nečakane zláka, pridaj si to do zoznamu želaní a vráť sa k tomu na druhý deň. Budeš mať čas zvážiť, či to chceš aj po tom, čo prvé nadšenie opadne.',
     'Ak často nakupuješ jedným kliknutím, skús zrušiť uloženú kartu v e-shope. Zadávanie údajov pridá krátku prestávku, počas ktorej si môžeš nákup ešte premyslieť.'
    ]]
   ],
   try:'Na najbližší týždeň si oddeľ peniaze na drobné radosti. Po každom nákupe sa pozri, koľko zostalo. Na konci týždňa si prejdi, čo ťa potešilo a čo by si si už druhýkrát nekúpil.',
   next:{
    title:'A čo ďalej?',
    text:'Prečo pri nákupoch zapíname autopilota a ako nás ovplyvňujú reklamy? Na to sa pozrieš v kurze Nakupovanie.',
    links:[['Kurz Nakupovanie v Reči peňazí','https://recpenazi.sk/kurzy/kurz-nakupovanie/']],
    note:'Kurzy Reč peňazí sú bezplatné, stačí sa zaregistrovať.'
   }
  }
 };
 if(typeof module!=='undefined'&&module.exports)module.exports=root.BudgetAdvice;
})(typeof window==='undefined'?globalThis:window);
