// Run with Node.js 20+ from this repository. No network or dependencies.
const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const engine=html.split('<script id="engine">')[1].split('</script>')[0];
const context={module:{exports:{}}};
require('node:vm').runInNewContext(engine,context);
const Sim=context.module.exports,T=Sim._test;
const near=(a,b)=>assert(Math.abs(a-b)<1e-9);
for(let i=0;i<1000;i++){
 const players=2+i%5,o=T.setup({players,arena:true,plans:[{steady:true},{steady:true,ranks:true}]},false);
 const d=T.deal(o,T.mix(i)),s=T.state(o,d,[5,9,10][i%3]);
 for(let k=0;k<i%14;k++)T.action(s,(k+d.start)%players);
 assert.equal(new Set([...s.stock,...s.pile,...s.hands.flat()]).size,52);
 for(let p=0;p<players;p++){
   const unseen=T.ids.map((_,j)=>j).filter(j=>!(s.vis[j]&(1<<p)));
   assert.equal(s.views[p].unseen,unseen.length);
   for(let r=0;r<13;r++)assert.equal(s.views[p].counts[r],unseen.filter(j=>(j>>2)===r).length);
   if(!s.hands[p].length)continue;
   // Permuting cards invisible to this player must not affect the decision.
   const hand=s.hands;
   const signature=()=>[T.estimate(s,p),T.choice(s,p,s.pile.at(-1),false)];
   const before=signature();
   const lookup=new Map(unseen.map((id,j)=>[id,unseen[(j+9)%unseen.length]]));
   s.hands=hand.map(a=>a.map(id=>lookup.get(id)??id));
   assert.deepEqual(signature(),before);
   s.hands=hand;
 }
}
const run=Sim.arena({seed:9137601,n:10000});
near(run.seats.reduce((a,b)=>a+b,0),1);
for(const x of run.seats)assert(Math.abs(x-.25)<.02);
for(const r of run.rows)near(r.win-run.rows[0].win,r.delta);
near(run.rankEffect.delta,run.rows[2].win-run.rows[1].win);
assert.deepEqual(run,Sim.arena({seed:9137601,n:10000}));
const duel=Sim.arena({seed:9176,players:2,newThreshold:5,n:1000});
near(duel.rows[2].deltaSE,0);near(duel.rows[2].delta,0);
if(process.argv.includes('--reference')){
 const sample=Sim.arena({seed:9137601,n:100000});
 near(sample.rows[2].win,.2780541666666667);
 near(sample.rows[0].win,.2494966666666667);
 near(sample.rows[2].deltaSE,.0012443264723800045);
}
console.log('Arena checks passed.');
