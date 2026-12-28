'use strict';
const Ink=(()=>{
 const cuts={
  gull:'<path d="M8 17Q39 18 61 43 Q80 11 115 11 L94 24 L109 21 Q83 31 72 49 L80 53 67 55 55 68 Q53 43 8 17Z"/>',
  shell:'<path d="M47 68Q1 32 30 21Q45 7 60 15Q75 7 90 21Q119 32 73 68Z"/><path class="lines" d="M47 60L26 30M53 60L42 22M60 60V20M67 60L78 22M73 60L94 30"/>',
  whale:'<path d="M9 50Q15 22 44 22C67 21 73 44 96 37Q86 28 88 13Q99 15 102 28Q110 21 118 22L104 43Q82 65 47 65Q22 65 9 50M43 50Q61 51 70 74Q51 73 43 50"/><path class="lines" d="M14 51Q29 56 39 52M36 16Q32 5 22 6M40 15Q43 7 50 9"/><circle class="eye" cx="29" cy="38" r="2.7"/>',
  ray:'<path d="M58 16L62 16L69 9L76 23Q96 33 116 23Q94 51 68 57L60 52L52 57Q26 51 4 23Q24 33 44 23L51 9Z"/><path class="lines" d="M41 33Q60 45 79 33M45 40Q60 49 75 40"/><path d="M55 50Q72 60 61 77Q64 62 55 57"/>',
  kelp:'<path d="M56 75Q33 57 15 60Q23 43 52 57Q15 39 28 17Q53 31 54 48Q46 16 66 4Q77 19 63 49Q77 23 96 22Q95 47 66 57Q88 47 105 61Q74 57 64 75Z"/><path class="lines" d="M60 70Q54 33 65 14M33 30L58 62L85 35"/>',
  narwhal:'<path d="M10 30Q25 25 33 38Q40 12 52 11Q50 30 38 43Q60 34 73 29Q94 21 103 40L91 52Q56 71 36 49Z"/><path d="M80 31L119 6L92 34M68 45L52 71Q80 62 84 42"/><circle class="eye" cx="89" cy="37" r="2.5"/>',
  lamp:'<path d="M24 50Q46 12 83 41L105 26V65L82 51Q54 80 24 50"/><path fill="none" stroke="currentColor" stroke-width="3" d="M57 36C59 10 24 2 20 26"/><circle cx="20" cy="26" r="8"/><circle class="eye" cx="45" cy="43" r="4"/><path class="lines" d="M56 52L65 40M61 55L70 43"/>',
  crab:'<path d="M36 36Q60 25 84 36L87 51Q60 75 33 51ZM27 46Q1 34 12 10L22 23L29 10Q40 24 27 36L44 45M93 46Q119 34 108 10L98 23L91 10Q80 24 93 36L76 45"/><path stroke="currentColor" stroke-width="4" fill="none" d="M40 44L20 49L13 62M48 51L35 60L32 71M80 44L100 49L107 62M72 51L85 60L88 71"/><circle class="eye" cx="48" cy="41" r="3"/><circle class="eye" cx="72" cy="41" r="3"/>',
  pearl:'<path d="M10 39Q60 59 110 39Q94 71 60 71Q26 71 10 39"/><circle cx="60" cy="27" r="16"/><path class="lines" d="M53 25Q52 18 60 19M30 53Q60 69 90 53"/>',
  shark:'<path d="M7 49Q18 34 51 30L72 8L69 31Q84 34 95 42L116 19L112 44L118 61L95 51L59 57L66 71L42 55L19 54L40 48Z"/><circle class="eye" cx="32" cy="42" r="2.4"/><path class="lines" d="M47 38L45 45M52 38L50 45M57 38L55 45"/>'
 };
 function card(id){
  return '<svg viewBox="0 0 120 82" aria-hidden="true" fill="currentColor"><circle cx="60" cy="40" r="37" fill="none" stroke="currentColor" opacity=".3"/><circle cx="60" cy="40" r="33" fill="none" stroke="currentColor" opacity=".28" stroke-dasharray="1 4"/>'+cuts[id]+'</svg>'
 }
 function coast(){
  const tower=(x,c,angle)=>`<g transform="translate(${x} 100) scale(${angle} 1)">
   <path fill="${c}" opacity=".14" d="M0 -40L240 -85V-25Z"/>
   <g stroke="#101f2c" stroke-width="2">
   <path fill="#091d28" d="M-99 10L-36 -4L-7 -11L36 -5L94 10Z"/>
   <path fill="#eee3bd" d="M-6 -39H6L11 -5H-11Z"/>
   <path fill="${c}" d="M-7 -31L8 -27L9 -18L-9 -23Z"/>
   <path fill="${c}" d="M-6 -49H6V-39H-6Z"/>
   <path fill="#d1a75f" d="M-10 -49L0 -59L10 -49Z"/></g>
   <circle fill="${c}" cx="0" cy="-44" r="15" opacity=".17"/>
   <path fill="none" stroke="${c}" stroke-width="2" d="M-25 13H26 M-17 18H13 M-7 24H6"/>
  </g>`;
  return `<svg viewBox="0 0 900 147" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
  <circle cx="450" cy="55" r="32" fill="#f9dd9e" opacity=".75"/><circle cx="450" cy="55" r="43" fill="none" stroke="#e7d591" opacity=".38"/>
  <path d="M0 21L170 35L245 68L291 57L433 102L542 60L565 65L677 29L900 13V111H0Z" fill="#26485a"/>
  <path d="M0 56L104 66L167 50L242 68L340 91L400 83L460 109L568 84L641 72L693 38L760 45L900 38V113H0Z" fill="#193b4c"/>
  <path d="M0 105H900V147H0Z" fill="#0b3341"/>
  ${Array.from({length:64},(_,j)=>`<path d="M${(89*j+8)%900} ${109+j*13%36}h${12+j%29}" stroke="#8cd4c0" opacity=".16"/>`).join('')}
  ${tower(312,'#70efd2',1)}${tower(588,'#fa9a79',-1)}
  <path fill="none" stroke="#f9dd9e" opacity=".75" d="M416 112H484M434 118H465M428 124H476M439 133H456"/>
 </svg>`;
 }
 return {card,coast};
})();