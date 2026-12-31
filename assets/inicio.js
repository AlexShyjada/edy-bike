// Início: no celular, os roteiros passam arrastando; nada anda sozinho.
document.querySelectorAll('.ant .routes,.ant .opcoes,.planos,.rots').forEach(F=>{
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,passo=()=>{const v=[...F.children].filter(x=>!x.hidden);return v[1]?v[1].offsetLeft-v[0].offsetLeft:F.clientWidth};
let x0=null,s0=0;F.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.button&&F.scrollWidth>F.clientWidth+2){x0=e.clientX;s0=F.scrollLeft}});
addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>6)F.classList.add('puxa');F.scrollLeft=s0-d});
addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(!F.classList.contains('puxa'))return;const n=Math.round(s0/passo())+(Math.abs(d)>40?-Math.sign(d)*Math.max(1,Math.round(Math.abs(d)/passo())):0);F.scrollTo({left:n*passo(),behavior:calmo?'auto':'smooth'});setTimeout(()=>F.classList.remove('puxa'),calmo?0:420)});
F.addEventListener('dragstart',e=>e.preventDefault())});
