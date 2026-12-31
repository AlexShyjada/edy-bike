// Troca de página: escolhe o lado do corte e espera a foto da abertura antes de mostrar a página nova.
document.documentElement.classList.add('js');
// foto pronta: entra por cima da prévia; se já estava guardada no aparelho, aparece direto
['load','error'].forEach(t=>document.addEventListener(t,e=>{const i=e.target;if(i.tagName!=='IMG')return;const r=performance.getEntriesByName(i.currentSrc).at(-1);if(r&&r.duration<40)i.classList.add('foto-ja');(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>i.classList.add('foto-ok'))},true));
(()=>{const n=u=>/bike-tour\//.test(u)?1:/aprenda-a-pedalar\//.test(u)?2:/clube-de-pedal\//.test(u)?3:0;
addEventListener('pagereveal',e=>{const v=e.viewTransition;if(!v)return;const de=self.navigation?.activation?.from?.url||document.referrer;
if(de&&n(location.href)<n(de))v.types?.add('volta');
v.finished.catch(()=>{});v.ready.then(()=>{const a=document.getAnimations().filter(x=>x.effect?.pseudoElement?.startsWith('::view-transition'));a.forEach(x=>x.pause());
const f=document.querySelector('.hf__f img,.faixas img'),anda=()=>a.forEach(x=>x.play());Promise.race([f?f.decode().then(()=>f.classList.add('foto-ja','foto-ok')).catch(()=>{}):0,new Promise(r=>setTimeout(r,700))]).then(anda)}).catch(()=>{})});
// deixa a foto de abertura da próxima página pronta: no computador, com calma; no celular, ao tocar no link
const pede=k=>{if(pede[k])return;pede[k]=1;const px=(innerWidth<900?innerWidth:innerWidth*.58)*devicePixelRatio,w=[480,900,1300,1816].find(x=>x>=px*.92)||1816,l=document.createElement('link');l.rel='prefetch';l.as='image';l.href=document.querySelector('script[src$="troca.js"]').src.replace('troca.js',`img/r/hero-${k}-${w}.webp`);document.head.append(l)},K=['','tour','escola','clube'];
const quer=e=>{const a=e.target.closest?.('a[href]'),k=a&&K[n(a.href)];if(k&&n(a.href)!==n(location.href))pede(k)};
['pointerover','touchstart','focusin'].forEach(t=>addEventListener(t,quer,{passive:true}));
addEventListener('load',()=>{if(innerWidth>=900&&!navigator.connection?.saveData)setTimeout(()=>K.forEach((k,i)=>k&&i!==n(location.href)&&pede(k)),1500)})})();

// entrar e sair da inscrição e da reserva, na mesma página, com o mesmo corte
window.entra=(muda,volta)=>{if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return muda();let t;try{t=document.startViewTransition({update:muda,types:volta?['volta']:[]})}catch{t=document.startViewTransition(muda)}['ready','finished','updateCallbackDone'].forEach(k=>t[k]?.catch(()=>{}))};
