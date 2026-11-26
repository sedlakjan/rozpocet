const {test}=require('node:test'),assert=require('node:assert/strict');
const Y=require('../year-engine');
function budget(){const b=Y.defaults();b.initial={checking:0,reserve:0,future:0};b.income=[{name:'Mzda',amount:1000}];b.fixed=[{name:'Bývanie',amount:500}];b.consumption=[{id:'leisure',name:'Voľný čas',amount:100}];b.insurance=[];b.saving=[];b.goals=[];return b;}
test('nulové odkladanie zostane nulové až do režimu, skutočný prebytok sa potom rozdelí 90/10',()=>{
 const b=budget(),run={year:2027,events:[],crisis:{date:'2027-01-31',joyFactor:.3}},p=Y.simulate(b,run),plain=Y.simulate(b,{year:2027,events:[]});
 assert.deepEqual(p.days.slice(0,31),plain.days.slice(0,31));assert.equal(plain.surplusReserve,0);assert.equal(plain.surplusFuture,0);
 const feb=p.ledger.filter(e=>e.surplus&&e.date==='2027-02-28');assert.deepEqual(feb.map(e=>[e.target,e.amount]),[['reserve',69300],['future',7700]]);
 assert.equal(p.days.find(d=>d.date==='2027-02-28').checking,10000);
 assert.equal(p.final.checking,10000);assert.equal(p.final.available+p.final.future,557000+p.reserveBonus);
 assert.ok(p.final.reserve-p.reserveBonus<=360000);assert.ok(p.final.future>0);assert.deepEqual(b.saving,[]);
});
test('z mínusu sa neodkladá, rovnako sa na úspory nepoužijú nesplatené požičané peniaze',()=>{
 const b=budget();b.income=[];b.fixed=[];b.consumption=[];
 const run={year:2027,events:[{date:'2027-01-02',type:'life',name:'Oprava',amount:1}],crisis:{date:'2027-01-01'},rescue:{kind:'loan',date:'2027-01-02',principal:300,total:33000,cost:3000,payment:2750,term:12}},p=Y.simulate(b,run);
 assert.equal(p.loanBorrowed,30000);assert.equal(p.surplusReserve,0);assert.equal(p.surplusFuture,0);assert.equal(p.final.reserve,0);assert.equal(p.final.future,0);
});
test('vlastné percento presmerovania platí aj na prebytok, staré úspory sa nemenia',()=>{
 const b=budget();b.initial.reserve=1800;
 const run={year:2027,events:[],crisis:{date:'2027-01-31'},reservePlan:{date:'2027-01-31',share:100,expenseBase:60000}},p=Y.simulate(b,run);
 assert.equal(p.surplusReserve,0);assert.equal(p.surplusFuture,547000);assert.equal(p.final.reserve,180000+p.reserveBonus);assert.equal(p.final.future,547000);assert.equal(p.final.checking,10000);
});
test('desaťpercentný úsporný krok odkladá až po všetkých platbách vrátane posledného dňa',()=>{
 const b=budget(),run={year:2027,events:[{date:'2027-02-28',type:'life',name:'Oprava',amount:900}],rescue:{kind:'cut',date:'2027-01-31'}},p=Y.simulate(b,run);
 assert.equal(p.ledger.filter(e=>e.surplus&&e.date==='2027-02-28').length,0);assert.ok(p.days.find(d=>d.date==='2027-02-28').checking<0);
 assert.ok(p.surplusReserve>0);assert.ok(p.surplusFuture>0);assert.equal(p.final.checking,10000);
});
