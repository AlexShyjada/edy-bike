// Reserva do bike tour em etapas. O pedido sai pronto no WhatsApp da equipe, que confirma o dia e o guia.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const e=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=[...ROTEIROS,{f:'tour-farol',n:'Monte o seu roteiro',d:'Você diz os lugares, a gente combina o passeio',c:'livre'}];
const preco=n=>n<2?329:n<3?249:n<6?219:189,brl=n=>'R$ '+n.toLocaleString('pt-BR');
const seta='<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></i>';
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,dt=s=>{const[a,m,d]=s.split('-');return new Date(+a,m-1,+d)};
const hoje=new Date();hoje.setHours(0,0,0,0);const amanha=new Date(+hoje);amanha.setDate(amanha.getDate()+1);
const data=s=>{const d=dt(s);return`${SEM[d.getDay()]}, ${d.getDate()} de ${MES[d.getMonth()]}`};
const pessoas=n=>n===1?'1 pessoa':`${n} pessoas`,vagasT=n=>n===1?'1 vaga':`${n} vagas`;

// Vagas: um número por roteiro, que vale para todo dia, e exceções em dias específicos
const dia=n=>{const d=new Date(+hoje);d.setDate(d.getDate()+n);return iso(d)};
const V={todo:R.map(()=>10),dias:{},res:{}};// dias['roteiro|data']=vagas ; res['roteiro|data']=[{nome,n,ok}]
const cota=(r,d)=>V.dias[r+'|'+d]??V.todo[r],lst=(r,d)=>V.res[r+'|'+d]||[],usadas=(r,d)=>lst(r,d).reduce((s,x)=>s+(x.ok?x.n:0),0),livres=(r,d)=>Math.max(0,cota(r,d)-usadas(r,d));

// Calendário
const grade=(v,cel)=>{const p=new Date(v.a,v.m,1),n=new Date(v.a,v.m+1,0).getDate();let t='<tr>'+'<td></td>'.repeat(p.getDay());for(let i=1;i<=n;i++){const d=new Date(v.a,v.m,i);t+=`<td>${cel(d,iso(d))}</td>`;if(d.getDay()===6&&i<n)t+='</tr><tr>'}return t+'</tr>'};
const cal=(v,cel)=>{const at=v.a===hoje.getFullYear()&&v.m===hoje.getMonth(),fim=(v.a-hoje.getFullYear())*12+v.m-hoje.getMonth()>=5;return`<div class="cal"><div class="cal__c"><h2 aria-live="polite">${MES[v.m][0].toUpperCase()+MES[v.m].slice(1)} de ${v.a}</h2><button type="button" data-mes="-1" aria-label="Mês anterior"${at?' disabled':''}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-mes="1" aria-label="Próximo mês"${fim?' disabled':''}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div><table><thead><tr>${SEM.map(s=>`<th scope="col" abbr="${s}">${s.slice(0,3)}</th>`).join('')}</tr></thead><tbody>${grade(v,cel)}</tbody></table></div>`};
const anda=(v,k)=>{const d=new Date(v.a,v.m+k,1);v.a=d.getFullYear();v.m=d.getMonth()};
const mes=()=>({a:amanha.getFullYear(),m:amanha.getMonth()});

// Reserva
let S;const novo=(o={})=>S={r:null,dia:null,hora:null,n:window.PESSOAS||2,idi:null,outro:'',lug:'',nome:'',passo:'passeio',v:mes(),...o};
const Q=['passeio','dia','pessoas','resumo','feito'],ETAPA={passeio:'Roteiro',dia:'Dia',pessoas:'Pessoas',resumo:'Resumo'};
const IDI=['Português','Inglês','Espanhol','Outro idioma'];
const fixa=()=>({'por-do-sol':'Fim da tarde',noite:'À noite'})[R[S.r]?.c];
const hora=()=>fixa()||S.hora;
const teto=()=>S.dia?Math.min(10,livres(S.r,S.dia)):10;
const op=(n,v,t,s,c,x='',fim='')=>`<label class="op"><input type="radio" name="${n}" value="${v}"${c?' checked':''}>${x}<span class="op__t"><b>${t}</b>${s?`<small>${s}</small>`:''}</span>${fim}</label>`;
const celDia=(d,s)=>{const f=d<amanha,l=livres(S.r,s),x=f||!l,on=S.dia===s;return`<button type="button" data-dia="${s}"${x?' disabled':''} aria-pressed="${on}" aria-label="${data(s)}${f?', indisponível':!l?', lotado':l<4?', '+vagasT(l):''}"><b>${d.getDate()}</b>${f?'':!l?'<small>Lotado</small>':l<4?`<small>${vagasT(l)}</small>`:''}</button>`};
const T={
passeio:()=>['Qual roteiro você quer fazer?','Todos têm até 4 horas, com guia, bike e capacete no preço.',`<fieldset class="ls"><legend class="sr">Roteiro</legend>${R.map((x,i)=>op('r',i,e(x.n),e(x.d),S.r===i,i<8?`<img class="op__f" src="../assets/img/r/${x.f}-480.webp" alt="" width="72" height="56">`:'<span class="op__f op__f--mais"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span>')).join('')}</fieldset>${S.r===8?`<div class="cx lug"><div class="cx__f"><input id="f-lug" placeholder=" " value="${e(S.lug)}"><label for="f-lug">Lugares que você quer conhecer</label></div></div>`:''}`,'Continuar'],
dia:()=>['Que dia você quer ir?','A equipe confirma o dia com você.',cal(S.v,celDia)+(fixa()?`<p class="fx__nota">Este passeio acontece ${fixa()==='À noite'?'à noite':'no fim da tarde'}. A equipe confirma o horário.</p>`:`<fieldset class="gr"><legend>Que horas você prefere?</legend><div class="gr__3 gr__h">${['Manhã','Tarde','Tanto faz'].map(h=>op('hora',h,h,'',S.hora===h)).join('')}</div></fieldset>`),'Continuar'],
pessoas:()=>['Quantas pessoas vão?','O passeio é só para você e quem você levar.',`<div class="qp"><button type="button" data-n="-1" aria-label="Menos uma pessoa"${S.n<=1?' disabled':''}><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><p aria-live="polite"><b>${S.n}</b>${S.n===1?'pessoa':'pessoas'}</p><button type="button" data-n="1" aria-label="Mais uma pessoa"${S.n>=teto()?' disabled':''}><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button></div><p class="qp__v">${brl(preco(S.n))}${S.n>1?' por pessoa':''}</p>${teto()<10?`<p class="fx__nota">Neste dia ${teto()===1?'resta 1 vaga':`restam ${teto()} vagas`} para este roteiro.</p>`:S.n===10?'<p class="fx__nota">Vão mais de 10 pessoas? Peça um orçamento pelo WhatsApp.</p>':''}<fieldset class="gr"><legend>Em qual idioma?</legend><div class="ls">${IDI.map(x=>op('idi',x,x,x==='Outro idioma'?'Nem todo idioma tem guia. Nesse caso, o passeio pode ser em inglês':'',S.idi===x)).join('')}</div></fieldset>${S.idi==='Outro idioma'?`<div class="cx lug"><div class="cx__f"><input id="f-outro" placeholder=" " value="${e(S.outro)}"><label for="f-outro">Qual idioma?</label></div></div>`:''}`,'Continuar'],
resumo:()=>['Confira o seu pedido','Ele vai pronto para o WhatsApp da equipe.',`${lista()}<div class="cx lug"><div class="cx__f"><input id="f-nome" autocomplete="name" placeholder=" " value="${e(S.nome)}"><label for="f-nome">Seu nome</label></div></div><p class="fx__nota">Você só paga o sinal depois que a equipe confirmar o dia e o guia.</p>`,'Enviar pelo WhatsApp'],
feito:()=>['Falta só enviar','O pedido abriu no WhatsApp. Envie a mensagem, e a equipe confirma o dia e o guia.',`${lista()}<div class="fx__fim"><a class="btn btn--mar btn--so" href="${zap()}" target="_blank" rel="noopener">Abrir o WhatsApp de novo</a><button type="button" class="btn btn--linha" data-ver="site">Voltar ao site</button></div>`,'']};
const zap=()=>'https://wa.me/5571982181723?text='+encodeURIComponent(`Oi! Quero reservar um bike tour.\n\nRoteiro: ${R[S.r].n}${S.r===8&&S.lug?` (${S.lug})`:''}\nDia: ${data(S.dia)}\nHorário: ${hora()==='Tanto faz'?'qualquer um':hora().toLowerCase()}\nPessoas: ${S.n}\nGuia em: ${idioma().toLowerCase()}\nTotal: ${brl(preco(S.n)*S.n)}\nNome: ${S.nome}`);
const idioma=()=>S.idi==='Outro idioma'?S.outro:S.idi;
const lista=()=>`<dl class="rs">${[['Roteiro',e(R[S.r].n)+(S.r===8&&S.lug?`<span>${e(S.lug)}</span>`:''),'passeio'],['Dia',`${data(S.dia)}<span>${hora()==='Tanto faz'?'Qualquer horário':hora()}</span>`,'dia'],['Pessoas',`${pessoas(S.n)}<span>Guia em ${e(idioma().toLowerCase())}</span>`,'pessoas'],['Total',`${brl(preco(S.n)*S.n)}<span>${S.n>1?brl(preco(S.n))+' por pessoa':'Experiência privativa'}</span>`]].map(([a,b,k])=>`<div><dt>${a}</dt><dd>${b}</dd>${k&&S.passo==='resumo'?`<button type="button" data-etapa="${k}" aria-label="Mudar ${a.toLowerCase()}">Mudar</button>`:''}</div>`).join('')}</dl>`;
const lado=()=>{const x=R[S.r??0],i=S.r==null?'hero-tour-900':x.f+'-'+(x.w||900);return`<div class="fx__ft"><img src="../assets/img/r/${i}.webp" alt="" style="object-position:${S.r==null?'62% 50%':'50% 50%'}"></div>${S.r==null?'':`<div class="fx__bd"><p class="fx__bn"><b>${e(x.n)}</b><span>${e(x.d)}</span></p><dl>${S.dia?`<div><dt>Dia</dt><dd>${dt(S.dia).getDate()} de ${MES[dt(S.dia).getMonth()]}</dd></div>`:''}${Q.indexOf(S.passo)>1?`<div><dt>Pessoas</dt><dd>${S.n}</dd></div><div><dt>Total</dt><dd>${brl(preco(S.n)*S.n)}</dd></div>`:''}</dl>${['dia','pessoas'].includes(S.passo)?'<button type="button" class="fx__tr" data-etapa="passeio">Trocar roteiro</button>':''}</div>`}`};
const rodape=()=>S.passo==='dia'&&S.dia?`${data(S.dia)[0].toUpperCase()+data(S.dia).slice(1)}`:['pessoas','resumo'].includes(S.passo)?`Total <b>${brl(preco(S.n)*S.n)}</b>`:'';
const ver=v=>{['site','fluxo','painel'].forEach(k=>$('#v-'+k).hidden=k!==v);if(v==='painel')painel();if(v!=='site'||volta==null)scrollTo(0,0);else{scrollTo({top:volta,behavior:'instant'});volta=null}};
let ant=null,volta=null;
const fluxo=(foco=true)=>{if($('#v-fluxo').hidden){ant=null;if(!$('#v-site').hidden)volta=scrollY;entra(()=>monta(foco))}else monta(foco)};
const monta=foco=>{const i=Q.indexOf(S.passo),[h,s,c,b]=T[S.passo](),f=S.passo==='feito',mudou=ant!==S.passo,y=scrollY;
$('#v-fluxo').innerHTML=`<div class="fx" data-passo="${S.passo}"><aside class="fx__l" aria-label="Seu passeio">${lado()}</aside><div class="fx__d"><div class="fx__top">${f?'':`<button type="button" class="fx__voltar" data-volta aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M19 12H5M12 5l-7 7 7 7"/></svg></button><ol class="fx__et">${Q.slice(0,-1).map((k,j)=>`<li${j===i?' aria-current="step"':''}>${j<i?`<button type="button" data-etapa="${k}">${ETAPA[k]}</button>`:`<span>${ETAPA[k]}</span>`}</li>`).join('')}</ol><p class="fx__n">${ETAPA[S.passo]}, ${i+1} de 4</p>`}<button type="button" class="fx__voltar fx__x" data-ver="site" aria-label="Fechar e voltar ao site"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="fx__c"><h1 tabindex="-1">${h}</h1>${s?`<p class="fx__sub">${s}</p>`:''}<div class="fx__corpo">${c}</div></div>${b?`<div class="fx__pe"><div><p class="erro" id="er" role="alert"></p><p id="fx-re" aria-live="polite">${rodape()}</p></div><button type="button" class="btn btn--mar btn--so" data-segue>${b}</button></div>`:''}</div></div>`;
if(ant&&mudou)$('.fx').classList.add(Q.indexOf(ant)>i?'vem-e':'vem-d');ant=S.passo;ver('fluxo');if(!mudou)scrollTo(0,y);if(foco&&mudou)$('#v-fluxo h1').focus({preventScroll:true})};
const refaz=sel=>{guarda();monta(false);$(sel)?.focus({preventScroll:true})};
const guarda=()=>{for(const[k,i]of[['lug','#f-lug'],['outro','#f-outro'],['nome','#f-nome']])if($(i))S[k]=$(i).value.trim()};
const falha=(t,c)=>{$('#fx-re').innerHTML='';$('#er').textContent=t;if(c){$(c).setAttribute('aria-invalid','true');$(c).focus()}};
const segue=()=>{guarda();
if(S.passo==='passeio'){if(S.r==null)return falha('Escolha um roteiro para continuar.');if(S.r===8&&!S.lug)return falha('Diga os lugares que você quer conhecer.','#f-lug')}
if(S.passo==='dia'){if(!S.dia)return falha('Escolha o dia.');if(!hora())return falha('Escolha um horário.');S.n=Math.min(S.n,teto())}
if(S.passo==='pessoas'){if(!S.idi)return falha('Escolha o idioma do guia.');if(S.idi==='Outro idioma'&&!S.outro)return falha('Diga qual idioma.','#f-outro')}
if(S.passo==='resumo'){if(!S.nome)return falha('Informe o seu nome.','#f-nome');open(zap(),'_blank','noopener')}
S.passo=Q[Q.indexOf(S.passo)+1];fluxo()};

// Painel: vagas e pedidos
let K={r:0,d:null,v:mes()};
const passo=(id,v,t,min=0,max=30)=>`<div class="pv__n"><span id="l-${id}">${t}</span><div><button type="button" data-vg="${id}" data-k="-1" aria-label="Menos uma vaga"${v<=min?' disabled':''}><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><output aria-labelledby="l-${id}">${v}</output><button type="button" data-vg="${id}" data-k="1" aria-label="Mais uma vaga"${v>=max?' disabled':''}><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button></div></div>`;
const celVaga=(d,s)=>{const f=d<amanha,q=cota(K.r,s),l=livres(K.r,s),p=lst(K.r,s).some(x=>!x.ok);return`<button type="button" data-pd="${s}"${f?' disabled':''} class="${!f&&!l?'cheio':''}" aria-pressed="${K.d===s}" aria-label="${data(s)}${f?'':!q?', fechado':!l?', lotado':', '+vagasT(l)+' de '+q}${p?', pedido novo':''}"><b>${d.getDate()}</b>${f?'':`<small>${!q?'Fechado':!l?'Lotado':`${l} de ${q}`}</small>`}${p?'<i></i>':''}</button>`};
const painel=()=>{const novos=i=>Object.entries(V.res).filter(([k])=>k.startsWith(i+'|')).flatMap(([,l])=>l).filter(x=>!x.ok).length;
$('#v-painel').innerHTML=`<div class="pn"><div class="pn__cab"><div><h1>Vagas do bike tour</h1><p class="pn__sub">Dia lotado ou fechado some da reserva no site.</p></div><button type="button" class="btn btn--linha" data-ver="site">Voltar ao site</button></div><div class="pn__grid"><div class="pn__l">${R.map((x,i)=>`<button type="button" class="pn__p" data-pr="${i}" aria-current="${i===K.r}"><span><strong>${e(x.n)}</strong><small>${V.todo[i]} vagas por dia</small></span>${novos(i)?`<em>${novos(i)} ${novos(i)>1?'novos':'novo'}</em>`:''}</button>`).join('')}</div><div id="pn-d"><h2>${e(R[K.r].n)}</h2>${passo('todo',V.todo[K.r],'Vagas por dia')}${cal(K.v,celVaga)}${K.d?detalhe():'<p class="fx__nota">Toque em um dia para mudar só as vagas dele ou ver quem reservou.</p>'}</div></div></div>`};
const detalhe=()=>{const l=lst(K.r,K.d),q=cota(K.r,K.d);return`<section class="pv" id="pv"><h3>${data(K.d)[0].toUpperCase()+data(K.d).slice(1)}</h3>${passo('dia',q,'Vagas neste dia',usadas(K.r,K.d))}<p class="pv__s">${!q?'Dia fechado.':`${usadas(K.r,K.d)} ${usadas(K.r,K.d)===1?'ocupada':'ocupadas'}, ${livres(K.r,K.d)} ${livres(K.r,K.d)===1?'livre':'livres'}.`}</p>${l.length?`<ul>${l.map((x,i)=>`<li><p><b>${e(x.nome)}</b><span>${pessoas(x.n)}${x.det?', '+e(x.det):''}</span></p>${x.ok?'<em>Confirmado</em>':`<button type="button" class="btn btn--mar btn--so" data-ok="${i}"${x.n>livres(K.r,K.d)?' disabled':''}>${x.n>livres(K.r,K.d)?'Sem vaga':'Confirmar sinal'}</button>`}</li>`).join('')}</ul>`:'<p class="fx__nota">Ninguém reservou este dia ainda.</p>'}</section>`};

const abre=r=>{novo(r===''||r==null||!R[+r]?{}:{r:+r,passo:+r===8?'passeio':'dia'});fluxo()};
document.addEventListener('click',ev=>{const t=ev.target.closest('a,button');if(!t)return;const d=t.dataset;
if('reserva' in d){ev.preventDefault();return abre(d.reserva)}
if(d.ver){ev.preventDefault();if(d.ver==='painel'&&!$('#v-site').hidden)volta=scrollY;return entra(()=>ver(d.ver),d.ver==='site')}
if('segue' in d)return segue();
if(d.etapa){guarda();S.passo=d.etapa;return fluxo()}
if('volta' in d){guarda();const i=Q.indexOf(S.passo);if(!i)return entra(()=>ver('site'),1);S.passo=Q[i-1];return fluxo()}
if(d.mes){const p=!$('#v-painel').hidden;anda(p?K.v:S.v,+d.mes);if(p)painel();else refaz();($(`[data-mes="${d.mes}"]:not(:disabled)`)||$('[data-mes]:not(:disabled)'))?.focus({preventScroll:true});return}
if(d.dia){S.dia=d.dia;return refaz(`[data-dia="${d.dia}"]`)}
if(d.n){S.n=Math.min(teto(),Math.max(1,S.n+ +d.n));return refaz(`[data-n="${d.n}"]:not(:disabled)`)}
if(d.pr){K.r=+d.pr;K.d=null;painel();if(innerWidth<900)$('#pn-d').scrollIntoView();return}
if(d.pd){K.d=d.pd;painel();$(`[data-pd="${d.pd}"]`).focus({preventScroll:true});$('#pv').scrollIntoView({block:'nearest',behavior:'smooth'});return}
if(d.vg){const k=+d.k;if(d.vg==='todo')V.todo[K.r]=Math.max(0,V.todo[K.r]+k);else V.dias[K.r+'|'+K.d]=Math.max(0,cota(K.r,K.d)+k);painel();$(`[data-vg="${d.vg}"][data-k="${d.k}"]:not(:disabled)`)?.focus({preventScroll:true});return}
if(d.ok){lst(K.r,K.d)[+d.ok].ok=true;painel()}});
document.addEventListener('change',ev=>{const i=ev.target;if(i.type!=='radio'||!i.closest('#v-fluxo'))return;
if(i.name==='r'){if(S.r!==+i.value)S.dia=null;S.r=+i.value}if(i.name==='hora')S.hora=i.value;if(i.name==='idi')S.idi=i.value;
refaz(`[name=${i.name}]:checked`);if(i.name==='r'&&S.r===8||i.value==='Outro idioma')$('.lug input').focus()});
// vindo da página inicial, o link já abre a reserva
const m=location.hash.match(/^#reserva(?:-(\d))?$/);if(m){novo(m[1]==null?{}:{r:+m[1],passo:m[1]==='8'?'passeio':'dia'});monta(false);history.replaceState(null,'',location.pathname+location.search)}
})();
