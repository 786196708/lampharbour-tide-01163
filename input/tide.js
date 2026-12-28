// 每局 7 次潮汐。每个潮汐换一手四张牌，先后顺序由玩家决定。
const TIDE={
 max:20,energy:3,limit:2,
 cards:{
  gull:{name:'白鸥',cost:1,type:'打击',atk:3,rule:'攻击 3'},
  shell:{name:'月贝',cost:1,type:'守护',guard:4,rule:'护盾 4'},
  whale:{name:'鲸落',cost:2,type:'打击',atk:6,rule:'攻击 6'},
  ray:{name:'蝠鲼',cost:2,type:'反制',atk:3,guard:3,rule:'攻击 3 · 护盾 3'},
  kelp:{name:'海草',cost:1,type:'守护',heal:3,rule:'先恢复 3，最多 20'},
  narwhal:{name:'角鲸',cost:2,type:'穿透',pierce:4,rule:'穿透 4，忽略敌盾'},
  lamp:{name:'灯鱼',cost:1,type:'引路',boost:3,rule:'下一张若有普通攻击，额外 +3'},
  crab:{name:'红钳',cost:2,type:'反制',guard:5,counter:4,rule:'护盾 5 · 挡住全部来袭时反击 4'},
  pearl:{name:'珍珠',cost:1,type:'反制',atk:1,guard:2,rule:'攻击 1 · 护盾 2'},
  shark:{name:'礁鲨',cost:3,type:'打击',atk:9,rule:'攻击 9 · 本回合独占'}
 },
 // 固定可重演的第一局
 lesson:[
  [['gull','shell','whale','lamp'],4,2],
  [['crab','kelp','shell','pearl'],7,0],
  [['narwhal','gull','ray','shell'],5,6],
  [['lamp','ray','kelp','shark'],6,2],
  [['whale','shell','lamp','pearl'],5,3],
  [['crab','gull','kelp','narwhal'],4,1],
  [['shell','shark','pearl','ray'],8,0]
 ],
 allies:['雾湾','沉礁'],enemy:['探潮','卷浪','冰壳','破晓','回旋','浅滩','怒涛']
};