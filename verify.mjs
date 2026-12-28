import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const {Duel:D,TIDE:T,Ink:I}=vm.runInNewContext(['input/tide.js','app/duel.js','app/art.js'].map(f=>readFileSync(new URL(f,import.meta.url),'utf8')).join('\n')+';({Duel,TIDE,Ink})');
const eq=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b);
let s=D.open(),r=0;
const lesson=[['lamp','whale'],['crab','shell'],['shell','narwhal'],['lamp','ray'],['shell','whale']];
const expected=[[16,13],[16,9],[15,5],[12,1],[11,0]];
eq([D.play(s,['whale','lamp']).b,D.play(s,['lamp','whale']).b],[16,13]);
const rejection=[['shell','shell'],['whale','gull','lamp'],['crab'],['bad']];
for(const q of rejection)assert.throws(()=>D.play(s,q));
assert.throws(()=>D.play({...s,i:3},['lamp','shark']));
for(let i=0;i<lesson.length;i++){s=D.play(s,lesson[i]);eq([s.a,s.b],expected[i])}
assert.equal(s.result,'胜利');
assert.throws(()=>D.play(s,[]));
assert.throws(()=>D.open(-1));
assert.throws(()=>D.open(1.5));
assert.throws(()=>D.open(10000));
s=D.open();while(!s.result)s=D.play(s,[]);eq([s.i,s.result],[4,'落败']);
assert.equal(D.play({...D.open(),a:4,b:7},lesson[0]).result,'平局');
assert.equal(D.play({...D.open(),i:6,a:13,b:5},[]).result,'平局');
assert.equal(D.play({...D.open(),i:1,a:19},['kelp']).a,13);
assert.equal(D.play({...D.open(),i:1},['crab']).b,20);
// 单独构造无敌攻边界，本题的固定七轮敌攻均大于零。
const calm=D.open();
calm.i=1;calm.rows[1][1]=0;
eq([D.play(calm,['crab']).b,D.play(calm,['crab']).log.at(-1).riposte],[20,0]);
const combined=D.play({...D.open(),i:1},['crab','pearl']).log.at(-1);
eq([combined.riposte,combined.dealt,combined.received],[4,5,0]);
assert.equal(D.play({...D.open(),i:2},['narwhal']).b,16);
for(const id of Object.keys(T.cards))assert(!/undefined|NaN|<image|href=/.test(I.card(id)));
let deals=0;
for(let k=0;k<=9999;k++){
 const a=D.open(k),b=D.open(k);
 assert.equal(JSON.stringify(a.rows),JSON.stringify(b.rows));
 assert.equal(a.rows.length,7);
 for(let [hand,attack,guard] of a.rows){
  assert.equal(new Set(hand).size,4);assert(hand.every(id=>T.cards[id]));
  assert(attack>0&&guard>=0);deals++
 }
}
// 教学局逐层合并同回合、同耐久且未来只依赖这些值的状态。独立核对结算公式。
const outcomes={};let states=0;
let layer=[D.open()];
while(layer.length){
 const newLayer=new Map();
 for(const start of layer){
  states++;
  const [hand,x,y]=start.rows[start.i];
  const legal=[[],...hand.map(n=>[n])];
  for(const a of hand)for(const b of hand)if(a!==b&&T.cards[a].cost+T.cards[b].cost<=3)legal.push([a,b]);
  eq(D.options(start).map(a=>a.join('/')).sort(),legal.map(a=>a.join('/')).sort());
  for(const q of legal){
   const next=D.play(start,q);r++;
   const p=q.map(k=>T.cards[k]),sum=k=>p.reduce((t,c)=>t+(c[k]||0),0);
   const dmg=sum('atk')+((q[0]==='lamp'&&p[1]?.atk)?3:0);
   const a=Math.max(0,Math.min(20,start.a+sum('heal'))-Math.max(0,x-sum('guard')));
   const b=Math.max(0,start.b-Math.max(0,dmg-y)-sum('pierce')-(x>0&&sum('guard')>=x?sum('counter'):0));
   eq([next.a,next.b,next.i,next.log.length],[a,b,start.i+1,start.i+1]);
   if(next.result){
    assert(!a||!b||next.i===7);
    assert.equal(next.result,a>b?'胜利':a===b?'平局':'落败');
    outcomes[next.result]=(outcomes[next.result]||0)+1
   }else newLayer.set([a,b].join(','),next)
  }
 }
 layer=[...newLayer.values()]
}
assert.equal(Object.keys(outcomes).length,3);
console.log({seeds:10000,deals,states,transitions:r,outcomes,tutorial:expected});