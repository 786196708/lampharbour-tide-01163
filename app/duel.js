'use strict';
const Duel=(()=>{
 const {max,cards,energy,limit,lesson}=TIDE;
 const must=(v,s)=>{if(!v)throw new Error(s)};
 function rounds(seed){
  must(Number.isInteger(seed)&&seed>=0&&seed<=9999,'选择 0 至 9999 的整数航线');
  if(seed===0)return lesson.map(([h,a,g])=>[[...h],a,g]);
  let r=seed;
  function roll(n){r=r*48271%2147483647;return Math.floor(n*r/2147483647)}
  function shuffle(list){
   let a=[...list];for(let i=a.length-1;i>0;i--){let k=roll(i+1);[a[i],a[k]]=[a[k],a[i]]}return a
  }
  const pool=Object.keys(cards);
  return lesson.map(([,a,g])=>{
    let hand=[shuffle(['ray','whale','narwhal','shark'])[0],shuffle(['shell','pearl','crab'])[0]];
    hand=shuffle([...hand,...shuffle(pool.filter(n=>!hand.includes(n))).slice(0,2)]);
    return [hand,a+roll(3)-1,Math.max(0,g+roll(3)-1)]
  });
 }
 function open(seed=0){return {seed,rows:rounds(seed),i:0,a:max,b:max,result:'',log:[]}}
 function cost(names){return names.reduce((s,c)=>s+cards[c].cost,0)}
 function valid(s,names){
  if(s.result||!Array.isArray(names)||names.length>limit||new Set(names).size!==names.length)return false;
  const hand=s.rows[s.i][0];
  return names.every(c=>hand.includes(c))&&cost(names)<=energy
 }
 function play(s,names){
  must(valid(s,names),'这组牌不能在本回合出战');
  const [,enemyAtk,enemyGuard]=s.rows[s.i];
  let atk=0,guard=0,pierce=0,heal=0,bonus=0,counter=0;
  for(const key of names){
    const c=cards[key];
    if(c.atk)atk+=c.atk+bonus;
    guard+=c.guard||0;pierce+=c.pierce||0;heal+=c.heal||0;
    bonus=c.boost||0;counter+=c.counter||0;
  }
  const received=Math.max(enemyAtk-guard,0);
  const restored=Math.min(max-s.a,heal);
  const riposte=received===0&&enemyAtk>0?counter:0;
  const dealt=Math.max(atk-enemyGuard,0)+pierce+riposte;
  const a=Math.max(0,s.a+restored-received),b=Math.max(0,s.b-dealt);
  const i=s.i+1;
  const result=a*b===0||i===s.rows.length?(a===b?'平局':a>b?'胜利':'落败'):'';
  const event={turn:i,names:[...names],atk,guard,pierce,restored,riposte,received,dealt,enemyAtk,enemyGuard,a,b};
  return {...s,i,a,b,result,log:[...s.log,event]};
 }
 function options(s){
  if(s.result)return [];
  const ids=s.rows[s.i][0],out=[[]];
  for(const x of ids){out.push([x]);for(const y of ids)if(valid(s,[x,y]))out.push([x,y])}
  return out
 }
 return {open,valid,play,cost,options};
})();