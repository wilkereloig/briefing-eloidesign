// Briefing: 8 perguntas = 8 gomos. Grava na edge function briefing-submit e manda cópia por e-mail (Formspree). ?t= = link enviado pelo painel.
const FN='https://hisechdcsmekbjctiijl.supabase.co/functions/v1/briefing-submit',COPIA='https://formspree.io/f/xpqeraow',ZAP='https://wa.me/5584991150600?text=';
const token=new URLSearchParams(location.search).get('t'),GUARDA='eloi-briefing'+(token?'-'+token.slice(0,12):''),$=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),cel=()=>innerWidth<768;
const PRAZOS=['O quanto antes','Em 1 ou 2 meses','Sem pressa','Tenho uma data'],dig=s=>(s||'').replace(/\D/g,'');
let R={},cur=0,foi=0,r=0,acabou=false;try{const g=JSON.parse(localStorage.getItem(GUARDA)||'{}');R=g.R||{};foi=Math.min(7,g.foi||0)}catch(_){}
// veio de Serviços: a frente escolhida lá já chega marcada
{const q=new URLSearchParams(location.search).get('quero');if(FRENTES.some(f=>f[0]===q)&&!R.q18)R={...R,q18:q,q18_outro:''}}
const salva=()=>{try{localStorage.setItem(GUARDA,JSON.stringify({R,foi}))}catch(_){}},tem=k=>!!(R[k]||'').trim();
const campo=(k,rot,o={})=>`<div class="campo">${rot?`<label for="${k}">${rot}</label>`:''}${o.area?`<textarea id="${k}" name="${k}" enterkeyhint="enter"`:`<input id="${k}" name="${k}" type="${o.tipo||'text'}" enterkeyhint="${o.fim?'done':'next'}"`} ${o.at||''} aria-describedby="erro"${rot?'':' aria-labelledby="h"'}${o.area?`>${esc(R[k])}</textarea>`:` value="${esc(R[k])}">`}</div>`;
// t título, s linha de apoio, h campos, ok = gomo pinta, falta = o que impede de seguir: [campo, recado]
const P=[
 {t:'O que você precisa?',s:'São 8 perguntas, e cada resposta pinta um gomo. Pode escolher mais de um.',h:()=>`<div class="op" role="group" aria-labelledby="h">${[...FRENTES.map(f=>[f[0],f[1],'ic-'+f[0]]),['nsei','Ainda não sei','ic-estudo']].map(([k,n,i])=>`<button type="button" data-op="${k}" aria-pressed="${k==='nsei'?tem('q18_outro'):(R.q18||'').split(',').includes(k)}"><img src="../img/${i}.svg" alt="" width="200" height="200">${n}</button>`).join('')}</div>`,ok:()=>tem('q18')||tem('q18_outro'),falta:()=>tem('q18')||tem('q18_outro')?0:['','Escolha pelo menos um. Se não souber, toque em “Ainda não sei”.']},
 {t:'Como se chama a sua empresa?',h:()=>campo('q1','',{at:'autocomplete="organization" autocapitalize="words"'}),ok:()=>tem('q1'),falta:()=>tem('q1')?0:['q1','Escreva o nome da empresa. Se ainda não tem, conte a ideia.']},
 {t:'O que ela faz?',s:'Do jeito que você explica para um cliente novo.',h:()=>campo('q2','',{area:1}),ok:()=>tem('q2'),falta:()=>tem('q2')?0:['q2','Conte em uma frase o que a empresa faz.']},
 {t:'Quem compra de você?',s:'Idade, bairro, jeito, profissão: o que você souber.',h:()=>campo('q4','',{area:1}),ok:()=>tem('q4')},
 {t:'Por que escolhem você?',s:'O que os clientes elogiam, ou o que os outros não fazem.',h:()=>campo('q7','',{area:1}),ok:()=>tem('q7')},
 {t:'O que eu posso olhar antes?',s:'Se não tiver, pode pular.',h:()=>campo('q16','Seu site ou Instagram',{at:'inputmode="url" autocapitalize="none" spellcheck="false"'})+campo('q10_link','Um site ou marca que você gosta',{at:'inputmode="url" autocapitalize="none" spellcheck="false"'}),ok:()=>tem('q16')||tem('q10_link')},
 {t:'Para quando?',h:()=>`<div class="quando" role="group" aria-labelledby="h">${PRAZOS.map((x,i)=>`<button type="button" data-pz="${i}" aria-pressed="${R._pz===String(i)}">${x}</button>`).join('')}</div><div id="data"${R._pz==='3'?'':' hidden'}>${campo('_dt','Qual data?',{tipo:'date',fim:1})}</div>`,ok:()=>R._pz&&(R._pz!=='3'||tem('_dt')),falta:()=>R._pz==='3'&&!tem('_dt')?['_dt','Escolha a data, ou toque em outra opção.']:0},
 {t:'Como eu falo com você?',s:'Uso só para responder o seu briefing.',h:()=>campo('nome','Seu nome',{at:'autocomplete="name" autocapitalize="words"'})+campo('whatsapp','WhatsApp com DDD',{tipo:'tel',at:'autocomplete="tel-national" inputmode="tel"'})+campo('email','E-mail, se quiser',{tipo:'email',fim:1,at:'autocomplete="email" autocapitalize="none" spellcheck="false"'}),ok:()=>tem('nome')&&dig(R.whatsapp).length>=10,
  falta:()=>!tem('nome')?['nome','Escreva o seu nome.']:dig(R.whatsapp).length<10?['whatsapp','Escreva o WhatsApp com DDD, como 84 99999-0000.']:tem('email')&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(R.email.trim())?['email','Confira o e-mail: falta alguma parte.']:0}
];
function pinta(){const g=$('gs').querySelectorAll('.gomo');g.forEach((x,i)=>{const ok=acabou===2||!!P[i].ok();x.classList.toggle('on',ok);x.classList.toggle('meio',!ok&&i===cur&&!acabou);x.classList.toggle('pode',!acabou&&i<=foi)});
 $('vai').textContent=cur===7?'Enviar':!P[cur].falta&&!P[cur].ok()||cur===6&&!R._pz?'Pular':'Continuar'}
function gira(alvo){r+=((alvo-r)%360+540)%360-180;$('gs').firstElementChild?.style.setProperty('--r',r+'deg')}
function mostra(i,rev){cur=i;foi=Math.max(foi,i);salva();const p=P[i],q=$('q');
 q.innerHTML=`<h1 id="h" tabindex="-1">${p.t}</h1>${p.s?`<p class="s">${p.s}</p>`:''}${p.h()}`;q.classList.toggle('rev',!!rev);q.style.animation='none';q.offsetWidth;q.style.animation='';
 $('erro').textContent='';$('volta').hidden=!i;$('conta').textContent=`${i+1} de 8`;$('zera').hidden=!(i===0&&foi>0);pinta();gira((cel()?128:180)-(i-2)*45);scrollTo(0,0);document.title=`${i+1} de 8 · Briefing · eloi studio`}
const foca=()=>{const c=$('q').querySelector('input,textarea');(c&&c.offsetParent&&c.type!=='date'?c:$('h')).focus({preventScroll:true})};
// cada pergunta é um passo do histórico: o voltar do celular volta uma pergunta
function vai(i){if(i===cur||acabou)return;if(i<cur){history.go(i-cur);return}for(let n=cur+1;n<=i;n++)history.pushState({i:n},'');mostra(i);foca()}
addEventListener('popstate',e=>{if(!acabou&&e.state){const n=e.state.i;mostra(n,n<cur);$('h').focus({preventScroll:true})}});

$('q').addEventListener('input',e=>{const k=e.target.name;if(!k)return;R[k]=e.target.value;e.target.removeAttribute('aria-invalid');$('erro').textContent='';salva();pinta()});
$('q').addEventListener('click',e=>{const o=e.target.closest('[data-op]'),z=e.target.closest('[data-pz]');if(!o&&!z)return;$('erro').textContent='';
 if(o){const k=o.dataset.op,v=o.getAttribute('aria-pressed')!=='true';if(k==='nsei'){R.q18_outro=v?'Ainda não sei':'';if(v)R.q18=''}else{const s=new Set((R.q18||'').split(',').filter(Boolean));v?s.add(k):s.delete(k);R.q18=FRENTES.map(f=>f[0]).filter(f=>s.has(f)).join(',');if(v)R.q18_outro=''}
  document.querySelectorAll('[data-op]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.op==='nsei'?tem('q18_outro'):(R.q18||'').split(',').includes(b.dataset.op)))}
 else{R._pz=z.dataset.pz;document.querySelectorAll('[data-pz]').forEach(b=>b.setAttribute('aria-pressed',b===z));$('data').hidden=R._pz!=='3'}
 salva();pinta()});
$('gs').onclick=e=>{const g=e.target.closest('.gomo.pode');if(g)vai(+g.dataset.f)};
$('volta').onclick=()=>vai(cur-1);
$('zera').onclick=()=>{R={};foi=0;salva();mostra(0)};
const recusa=f=>{$('erro').textContent=f[1];if(f[0]){$(f[0]).setAttribute('aria-invalid',true);$(f[0]).focus()}};
$('form').onsubmit=e=>{e.preventDefault();if(acabou)return;const f=P[cur].falta?.();if(f){recusa(f);return}if(cur<7){vai(cur+1);return}
 const n=P.findIndex(p=>p.falta?.());if(n>=0){const x=P[n].falta();vai(n);setTimeout(()=>recusa(x),60);return}envia()};

async function envia(){const b=$('vai'),raw={};for(const k of ['q18','q18_outro','q1','q2','q4','q7','q16','q10_link','nome','whatsapp','email'])if(tem(k))raw[k]=R[k].trim();
 if(R._pz)raw.prazo=R._pz==='3'?R._dt.split('-').reverse().join('/'):PRAZOS[R._pz];
 const casa=/(^|\.)eloidesign\.com\.br$/.test(location.hostname);raw.origem=!casa?'teste':token?'link do painel':'site';
 acabou=1;b.disabled=$('volta').disabled=true;b.textContent='Enviando…';$('erro').textContent='';
 const js=(u,d)=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).catch(()=>({ok:false,status:0}));
 const [a,c]=await Promise.all([js(FN,token?{token,raw}:{formulario:'briefing',raw}),js(COPIA,{_subject:(casa?'':'TESTE · ')+'Briefing · '+raw.q1,...raw})]);
 if(a.status===409){fecha('Este briefing já foi respondido','Se quiser mudar alguma resposta, me chama no WhatsApp.','Oi, Wilker! Quero mudar uma resposta do meu briefing.');return}
 if(a.ok||c.ok){fecha(`Recebi, ${esc(raw.nome.split(/\s+/)[0])}`,'Volto pelo WhatsApp com o próximo passo.','Oi, Wilker! Acabei de enviar o briefing.');return}
 acabou=false;b.disabled=$('volta').disabled=false;pinta();$('erro').textContent=a.status===429?'Foram muitos envios seguidos. Espere 15 minutos e tente de novo.':'Não enviou. As respostas estão guardadas: confira a internet e tente de novo.'}
function fecha(t,l,z){acabou=2;try{localStorage.removeItem(GUARDA)}catch(_){}$('form').hidden=true;document.querySelector('.brf').classList.add('pronto');const f=$('feito');f.hidden=false;f.innerHTML=`<h1 tabindex="-1">${t}</h1><p class="s">${l}</p><div class="acoes"><a class="bt on" href="${ZAP+encodeURIComponent(z)}">Falar no WhatsApp</a><a class="bt" href="../index.html#projetos">Ver os projetos</a></div>`;
 pinta();r+=360;$('gs').firstElementChild?.style.setProperty('--r',r+'deg');document.title='Briefing enviado · eloi studio';scrollTo(0,0);f.firstElementChild.focus({preventScroll:true})}

// quem já tinha começado volta para a pergunta em que parou
const parou=foi;history.replaceState({i:0},'');for(let n=1;n<=parou;n++)history.pushState({i:n},'');mostra(parou);
fetch('../img/gs-oito.svg').then(x=>x.text()).then(t=>{$('gs').innerHTML=t;pinta();gira((cel()?128:180)-(cur-2)*45)});
