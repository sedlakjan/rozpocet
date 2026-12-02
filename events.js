(function(root){
  'use strict';
  const make=(id,type,icon,name,min,max,text,condition='always',included=false)=>({id,type,icon,name,min,max,text,condition,included});
  const catalog=[
    make('groceries','covered','basket','Bežný nákup',0,0,'Potraviny už majú v rozpočte vyhradenú sumu.','food',true),
    make('coffee','covered','cup','Káva s priateľmi',0,0,'Káva sa zmestila do sumy na jedlo vonku.','outside',true),
    make('ticket','covered','bus','Cesta do práce',0,0,'Cestovné je v rozpočte na dopravu.','transport',true),
    make('film','covered','star','Večer s filmom',0,0,'Film sa zaplatil z peňazí na voľný čas.','leisure',true),
    make('shirt','covered','bag','Nové tričko',0,0,'Tričko sa zmestilo do rozpočtu na oblečenie.','clothes',true),
    make('rent','covered','home','Bývanie zaplatené',0,0,'Táto platba už je medzi pravidelnými výdavkami.','housing',true),
    make('phone','covered','phone','Mesačný paušál',0,0,'Paušál je medzi pravidelnými platbami.','phone',true),
    make('subscription','covered','play','Predplatné na ďalší mesiac',0,0,'S predplatným sa v rozpočte počítalo.','subscription',true),
    make('sale','deviation','bag','Nákup v zľave',15,55,'Vec bola v akcii, ale v rozpočte s ňou nebol plán.'),
    make('takeaway','deviation','cup','Večera bez varenia',10,40,'Namiesto varenia doma sa objednala večera.'),
    make('weekend','deviation','star','Výdavky na víkend',20,70,'Cez víkend pribudol výlet, s ktorým rozpočet nerátal.'),
    make('small','deviation','basket','Drobnosti navyše',10,45,'Niekoľko drobností sa spolu predražilo.'),
    make('delivery','deviation','bag','Drahšia objednávka',15,65,'Do objednávky pribudlo niečo navyše.'),
    make('snacks','deviation','basket','Nákup nalačno',10,35,'K nákupu zo zoznamu pribudlo aj niečo pod zub.'),
    make('outing','deviation','star','Spontánny program',15,60,'Na sobotu pribudol neplánovaný program.'),
    make('treat','deviation','cup','Malá odmena',10,50,'Do rozpočtu pribudol nákup pre radosť.'),
    make('fridge','life','appliance','Pokazená chladnička',130,240,'Chladnička prestala chladiť a treba zavolať opravára.'),
    make('washer','life','appliance','Oprava práčky',90,190,'Práčka prestala fungovať. Oprava v rozpočte nebola.'),
    make('plumbing','life','home','Oprava v kúpeľni',70,160,'Malá oprava doma už nemôže čakať.'),
    make('phonefix','life','phone','Prasknutý displej',65,140,'Mobil spadol a treba vymeniť displej.'),
    make('dentist','life','health','Neplánované ošetrenie',50,130,'Za ošetrenie treba zaplatiť aj mimo plánu.'),
    make('keys','life','home','Náhradný kľúč',25,65,'Kľúč sa stratil a treba dať vyrobiť nový.'),
    make('shoes','life','bag','Výmena topánok',40,90,'Oprava alebo výmena sa nedá odkladať.'),
    make('glasses','life','health','Oprava okuliarov',35,95,'Poškodené okuliare treba dať opraviť.'),
    make('carfix','life','car','Auto v servise',120,320,'Na palubovke sa rozsvietila kontrolka. Auto potrebuje opravu.','car'),
    make('tyre','life','car','Poškodená pneumatika',65,130,'Pneumatiku treba vymeniť.','car'),
    make('school','life','book','Školský výlet navyše',30,80,'Zo školy prišiel oznam o platbe za výlet.','children'),
    make('club','life','book','Výbava na krúžok',25,65,'Na krúžok treba dokúpiť pomôcky.','children'),
    make('gift','extraIncome','gift','Darček v obálke',30,100,'V obálke od rodiny boli peniaze.'),
    make('refund','extraIncome','arrow','Vrátený preplatok',25,90,'Po vyúčtovaní vrátili časť zaplatených záloh.'),
    make('sold','extraIncome','bag','Predaj použitej veci',20,85,'Za vec, ktorá ležala doma, sa našiel kupec.'),
    make('bonus','extraIncome','gift','Jednorazová odmena',40,120,'V práci vyplatili odmenu nad rámec mzdy.')
  ];
  const config={rates:[.20,.15,.10,.06,.03,0],weights:[1.08,.92,1.04,.96,1.02,1.08,.94,1.06,.98,1.04,.92,.96]};
  const situations=[
    ['friend-gift','Darček kamarátovi',25,'pleasant','gift','Kamarát má narodeniny. V rozpočte pribudol darček.'],
    ['boss-gift','Spoločný darček šéfovi',10,'pleasant','gift','Kolegovia sa skladajú na darček pre šéfa.'],
    ['fare-fine','Pokuta v MHD',80,'unpleasant','bus','Kontrola v MHD odhalila jazdu bez platného lístka.'],
    ['headphones','Pokazené slúchadlá',45,'unpleasant','phone','Slúchadlá na každý deň prestali fungovať.'],
    ['concert','Lístok na koncert',75,'pleasant','star','Obľúbená kapela hrá v meste. V rozpočte pribudol lístok.'],
    ['wedding','Pozvánka na svadbu',250,'pleasant','gift','Dar, oblečenie a doprava niečo stoja.'],
    ['tooth','Nečakané ošetrenie zuba',140,'unpleasant','health','Rozbolel zub a návšteva zubára neznesie odklad.'],
    ['trip','Spontánny víkendový výlet',120,'pleasant','star','Kamaráti navrhli výlet na najbližší víkend.'],
    ['screen','Rozbitý displej',160,'unpleasant','phone','Po páde mobilu treba vymeniť displej.'],
    ['jacket','Bunda v zľave',65,'pleasant','bag','Bunda, ktorá už dlhšie lákala, je v 60 % zľave.'],
    ['forgot-sub','Zabudnuté predplatné',49,'unpleasant','play','Aplikácia stiahla platbu za ďalší rok predplatného.'],
    ['vet','Nečakaná návšteva veterinára',230,'unpleasant','health','Domáci miláčik potrebuje ošetrenie u veterinára.','pet'],
    ['bike','Defekt na bicykli',35,'unpleasant','bus','Na bicykli praskol plášť. Treba nový.','bike'],
    ['tow','Odťah auta a pokuta',190,'unpleasant','car','Auto odtiahli. Treba zaplatiť odťah aj pokutu.','car'],
    ['parents','Večera k výročiu rodičov',90,'pleasant','gift','Rodičia majú výročie. V rozpočte pribudla večera na oslavu.'],
    ['washer-new','Nová práčka',450,'unpleasant','appliance','Oprava práčky by bola pridrahá. Treba kúpiť novú.','always'],
    ['lock','Výmena zámku',110,'unpleasant','home','Po strate kľúčov treba vymeniť zámok.','always'],
    ['brakes','Problém s brzdami',380,'unpleasant','car','Auto vydáva zvláštne zvuky. Servis zistí problém s brzdami.','car'],
    ['holiday-deal','Ponuka na dovolenku',600,'pleasant','star','Na dlho plánovanú dovolenku sa našiel pobyt v akcii.'],
    ['flood','Prasknuté potrubie',1200,'unpleasant','home','Prasknuté potrubie vytopilo časť bytu.','always','household']
  ].map(([id,name,amount,mood,icon,text,condition='always',insurance=null])=>({id,name,amount,min:amount,max:amount,mood,icon,text,condition,insurance,type:mood==='pleasant'?'temptation':'life',included:false}));
  config.januaryNegativeSlots=[2,2,1,1,0,0];
  config.situationCount=[14,12,10,8,6,4];
  catalog.push({...make('hail','life','car','Auto po krupobití',900,900,'Krupobitie poškodilo karosériu auta.','car'),insurance:'car'});
  const api={catalog,situations,config}; if(typeof module!=='undefined')module.exports=api; root.BudgetEvents=api;
})(typeof window==='undefined'?globalThis:window);
