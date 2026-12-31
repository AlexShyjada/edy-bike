// Contatos ainda sem envio, menu, filtro de roteiros, preço por pessoa e hero do início.
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
if(!$('#v-fluxo')){const a=$('.aviso');let t;document.addEventListener('click',e=>{const l=e.target.closest('[data-demo]');if(!l)return;e.preventDefault();a.textContent=`No site publicado, este botão abre ${l.dataset.demo}.`;a.classList.add('on');clearTimeout(t);t=setTimeout(()=>a.classList.remove('on'),2800)})}
const mb=$('.menu'),mn=$('.mn');if(mb&&mn){const fecha=()=>{if(!mn.open||mn.classList.contains('sai'))return;mn.classList.add('sai');const f=()=>{mn.classList.remove('sai');mn.close()};matchMedia('(prefers-reduced-motion:reduce)').matches?f():setTimeout(f,380)};
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))return;mn.showModal();document.documentElement.classList.add('trava')});$('.mn__x',mn).onclick=fecha;mn.addEventListener('cancel',e=>{e.preventDefault();fecha()});mn.addEventListener('close',()=>document.documentElement.classList.remove('trava'));
mn.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&(a.hash||a.pathname===location.pathname)&&a.pathname===location.pathname)fecha()});matchMedia('(min-width:1100px)').addEventListener('change',e=>{if(e.matches&&mn.open)mn.close()});addEventListener('pageshow',e=>{if(e.persisted&&mn.open)mn.close()})}
// roteiros
$$('.fil button').forEach(b=>b.onclick=()=>{$$('.fil button').forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;$$('.rots .rt').forEach(r=>{r.hidden=b.dataset.f!=='todos'&&r.dataset.c!==b.dataset.f;n+=!r.hidden});$('.rots').scrollLeft=0;$('#fil-r').textContent=`${n} roteiro${n>1?"s":""}`});
// preço
if($('#qt')){let q=2;const v=n=>n<2?329:n<3?249:n<6?219:189,B=$$('[data-q]');const p=()=>{window.PESSOAS=q;$('#qt').textContent=q;$('#tt').textContent='R$ '+(v(q)*q).toLocaleString('pt-BR');B[0].disabled=q===1;B[1].disabled=q===10;$$('.vt li').forEach(l=>l.classList.toggle('on',v(+l.dataset.de)===v(q)))};B.forEach(b=>b.onclick=()=>{q=Math.min(10,Math.max(1,q+ +b.dataset.q));p()});p()}
// início: as três frentes se revezam no desktop e no tablet; no celular ficam todas abertas
const F=$('.faixas');if(F){const L=$('.lado'),P=$('.pausa'),B=$$('.fx1',F),T=[['Conheça a cidade em um tour de bike particular, com guia local.','Escolher um roteiro'],['Aulas para quem nunca pedalou, com instrutor do seu lado.','Quero aprender'],['Uma turma que pedala por Salvador toda semana.','Conhecer a turma']];let n=0,k;
const vai=i=>{if(i===n)return;n=i;B.forEach((b,j)=>b.dataset.on=j===i);L.classList.add('troca');clearTimeout(k);k=setTimeout(()=>{$('#t').textContent=T[i][0];$('#c').textContent=T[i][1];$('#cta').href=B[i].href;L.classList.remove('troca')},240)};
const larga=matchMedia('(min-width:600px)'),toque=matchMedia('(hover:none)');
B.forEach((b,i)=>{b.onmouseenter=()=>toque.matches||vai(i);b.onfocus=()=>b.matches(':focus-visible')&&vai(i);b.onclick=e=>{if(larga.matches&&toque.matches&&i!==n){e.preventDefault();vai(i)}};b.addEventListener('animationend',e=>{if(e.animationName==='barra'&&i===n)vai((n+1)%3)})});
P.onclick=()=>{const on=F.classList.toggle('parado');P.setAttribute('aria-label',on?'Continuar o movimento':'Pausar o movimento')};
new IntersectionObserver(([e])=>F.classList.toggle('fora',!e.isIntersecting),{threshold:.2}).observe(F);F.classList.add('anda')}
// depoimentos: o vídeo abre aqui mesmo; quando houver arquivo, data-arquivo traz o endereço
const V=$$('[data-video]');if(V.length){const d=document.createElement('dialog');d.className='tv';d.innerHTML='<button type="button" class="tv__x" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="tv__v"></div><p class="tv__n"></p>';document.body.append(d);
const abre=a=>{const f=a.dataset.arquivo,c=a.dataset.capa;d.setAttribute('aria-label','Vídeo de '+a.dataset.video);$('.tv__v',d).innerHTML=f?`<video src="${f}" poster="${c}" controls autoplay playsinline></video>`:`<img src="${c}" alt=""><span>O vídeo toca aqui. Falta só o arquivo.</span>`;$('.tv__n',d).textContent=a.dataset.video;d.showModal()};
V.forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();abre(a)});a.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();abre(a)}})});
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.tv__x'))d.close()});d.addEventListener('close',()=>$('.tv__v',d).innerHTML='')}
})();
// barra de navegação: some ao descer e volta assim que a pessoa sobe um pouco, em todas as telas
(()=>{const $=(s,e=document)=>e.querySelector(s),o=$("header.nav");if(!o)return;const c=o.cloneNode(true);c.classList.add('nav--fixa');c.inert=true;const l=$('.nav__logo img',c);l.src=l.src.replace(/logo-\w+-curta/,'logo-tinta-curta');($('#v-site')||document.body).append(c);
let y=scrollY,sobe=0,on=false,t=0;const poe=v=>{if(v===on)return;on=v;c.classList.toggle('on',v);c.inert=!v};
const ve=()=>{t=0;const n=Math.max(0,scrollY),d=n-y;y=n;if(!o.offsetParent)return poe(false);if(o.getBoundingClientRect().bottom>0)return poe(false);if(d>0){sobe=0;if(d>2&&!c.querySelector(':focus-visible'))poe(false)}else if(d<0){sobe-=d;if(sobe>12)poe(true)}};
addEventListener('scroll',()=>{t||=requestAnimationFrame(ve)},{passive:true})})();
