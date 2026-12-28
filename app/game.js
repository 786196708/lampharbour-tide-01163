'use strict';
const $=s=>document.getElementById(s),nameOf=id=>TIDE.cards[id].name;
let state=Duel.open(),choices=[];
document.querySelector('.coast').innerHTML=Ink.coast();
function meter(side,n,preview){
 const lo=Math.min(n,preview),diff=Math.abs(n-preview);
 const title=side==='mine'?'雾湾':'沉礁';
 $(side).innerHTML=`<div><b>${title}</b><strong>${n}<small> / 20</small></strong></div><div class="rail" aria-label="${title}当前耐久 ${n}，预计变为 ${preview}"><i style="width:${lo*5}%"></i><i class="${n>preview?'loss':'heal'}" style="width:${diff*5}%"></i></div>`
}
function choose(c){
 if(state.result)return;
 const idx=choices.indexOf(c);
 if(idx>=0)choices.splice(idx,1);
 else if(Duel.valid(state,choices.concat(c)))choices.push(c);
 render()
}
function makeCard(id,i){
 const c=TIDE.cards[id],b=document.createElement('button');
 const family=c.type==='守护'||c.guard?'green':c.pierce||c.boost?'purple':'red';
 b.className='card '+family;b.dataset.id=id;b.setAttribute('aria-keyshortcuts',String(i+1));
 b.innerHTML=`<span class="cost" aria-label="消耗 ${c.cost}">${c.cost}</span><span class="no" hidden></span><b>${c.name}</b>
 <small>${c.type}</small>${Ink.card(id)}<span class="rule">${c.rule}</span>`;
 b.onclick=()=>choose(id);return b
}
function record(e){
 return `第 ${e.turn} 潮　${e.names.map(nameOf).join(' → ')||'空过'}　我方 ${e.a} / 对手 ${e.b}`
}
function next(){
 $('deck').replaceChildren();$('latest').textContent=state.log.length?record(state.log.at(-1)):'还未交锋';
 $('log').replaceChildren(...state.log.map(e=>{
   const li=document.createElement('li');
   li.textContent=record(e)+`。敌攻 ${e.enemyAtk} 盾 ${e.enemyGuard}。恢复 ${e.restored}，承伤 ${e.received}，造成 ${e.dealt}（含穿透 ${e.pierce}，反击 ${e.riposte}）。`;
   return li;
 }));
 if(!state.result)state.rows[state.i][0].forEach((id,i)=>$('deck').append(makeCard(id,i)));
 choices=[];render()
}
function render(){
 const over=!!state.result,sim=over?state:Duel.play(state,choices),e=sim.log.at(-1);
 const left=over?0:TIDE.energy-Duel.cost(choices);
 $('power').textContent=left+' / 3';
 $('gems').innerHTML=[0,1,2].map(n=>`<i class="${n<left?'live':''}"></i>`).join('');
 $('route').textContent='航线 '+String(state.seed).padStart(4,'0')+(state.seed?'':' · 教学');
 $('counter').textContent=over?'已结束':`第 ${state.i+1} / 7 潮`;
 meter('mine',state.a,sim.a);meter('theirs',state.b,sim.b);
 $('undo').disabled=!choices.length;
 document.querySelector('.handline h2').textContent=over?'本局结束':'选择出战卡牌';
 if(over){
   $('deck').innerHTML=`<div class="answer" role="status"><b>${state.result}</b><p>第 ${state.i} 潮结束 · 雾湾 ${state.a}　沉礁 ${state.b}</p>可回看航行记录，或换航线试试另一组牌。</div>`;
   $('intent').textContent=state.a*state.b===0?'灯塔耐久归零':'第七潮 · 耐久比较';
   $('combo').textContent='同一航线可重复挑战';$('predict').textContent=record(e);
   $('go').textContent='再来一局';return
 }
 const [,a,g]=state.rows[state.i];
 $('intent').innerHTML=`沉礁 · ${TIDE.enemy[state.i]}　<b>攻 ${a}</b>　<em>盾 ${g}</em>`;
 [...$('deck').children].forEach(b=>{
  const c=b.dataset.id,idx=choices.indexOf(c),pos=b.querySelector('.no');
  b.setAttribute('aria-pressed',idx>=0);pos.hidden=idx<0;pos.textContent=idx>=0?idx+1:'';
  b.disabled=idx<0&&!Duel.valid(state,choices.concat(c))
 });
 $('combo').textContent=choices.length?'顺序　'+choices.map(nameOf).join(' → '):'每潮最多两张 · 先选牌，再结算';
 const effects=[];
 if(e.restored)effects.push('恢复 +'+e.restored);
 if(e.riposte)effects.push(e.dealt===e.riposte?'反击 '+e.riposte:'总伤害 '+e.dealt+'（含反击 '+e.riposte+'）');
 else if(e.dealt||!effects.length)effects.push('伤害 '+e.dealt);
 $('predict').innerHTML=`预计　雾湾 <em>${sim.a}</em>　沉礁 ${sim.b}　${effects.join(' · ')}${sim.result?' · '+sim.result:''}`;
 $('go').textContent=choices.length?'结算本潮 →':'空过本潮';
}
function restart(seed){
 state=Duel.open(seed);$('journal').open=false;next()
}
$('go').onclick=()=>{
 if(state.result){restart(state.seed);return}
 state=Duel.play(state,choices);next()
};
$('undo').onclick=()=>{choices.pop();render()};
$('help').onclick=()=>$('guide').showModal();
$('reset').onclick=()=>{if(!state.i&&!choices.length||state.result)restart(state.seed);else $('confirm').showModal()};
$('stay').onclick=()=>$('confirm').close();
$('again').onclick=()=>{$('confirm').close();restart(state.seed)};
$('new').onclick=()=>{$('routeNo').value=(state.seed+1)%10000;$('choose').showModal()};
$('cancel').onclick=()=>$('choose').close();
$('routes').onsubmit=e=>{e.preventDefault();const n=$('routeNo').valueAsNumber;if(!Number.isInteger(n)||n<0||n>9999)return;
 $('choose').close();restart(n)};
document.addEventListener('keydown',e=>{
 if(state.result||e.repeat||e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]'))return;
 if(/^[1234]$/.test(e.key))choose(state.rows[state.i][0][Number(e.key)-1]);
 if(e.key.toLowerCase()==='u')$('undo').click()
});
next();