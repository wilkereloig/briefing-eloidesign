// Navegação guiada (Wilker, 2026-12-29: "toda a navegação, tanto mobile quanto desktop, guiada"): um gesto leva à próxima tela, como no site do Sweet & Coffee Week.
// Tela = .tela ou o rodapé .fim. [data-passo] dentro de .presa = momentos de uma tela que fica parada enquanto o conteúdo troca. [data-parada] = bloco que enche a tela no celular.
// Toque: quem encaixa é o navegador (scroll-snap em telas.css), aqui só dizemos onde. Mouse, trackpad e teclado: aqui. Tela mais alta que a janela anda por dentro antes de passar.
(()=>{
const R=document.documentElement,q=(s,e=document)=>[...e.querySelectorAll(s)],mouse=matchMedia('(hover:hover) and (pointer:fine)'),calmo=matchMedia('(prefers-reduced-motion:reduce)'),estreita=matchMedia('(max-width:767px)');
const telas=()=>q('main .tela,.fim').filter(e=>e.offsetHeight),topoDe=e=>{let y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y},barra=document.querySelector('.barra'),topo=document.querySelector('.topo');
const nome=e=>(e.dataset.nome||e.querySelector('h1,h2,h3')?.textContent||'Tela').trim(),ehMar=e=>e.matches('.mar,.fim'),dois=e=>e.matches('.dl');
// tudo em que um gesto pode parar: a tela, ou cada momento da que fica presa
const lugares=()=>telas().flatMap(s=>{const m=q('[data-passo]',s).filter(e=>e.offsetParent!==null);return m.length?m.map(e=>({s,e,nome:e.dataset.passo,topo:topoDe(e),altura:innerHeight})):[{s,e:s,nome:nome(s),topo:topoDe(s),altura:s.offsetHeight}]});

/* ---- rolagem por código: solta o encaixe até a página parar ---- */
let vigia=0;const religa=()=>{clearInterval(vigia);vigia=0;removeEventListener('touchmove',religa);delete R.dataset.solta};
const solta=(ateDeslizar)=>{clearInterval(vigia);R.dataset.solta='';addEventListener('touchmove',religa,{passive:true});if(ateDeslizar)return;let y=scrollY,n=0;vigia=setInterval(()=>{n=scrollY===y?n+1:0;y=scrollY;if(n>=4)religa()},60)};

/* ---- mouse, trackpad e teclado ---- */
let quadro=0;const max=()=>R.scrollHeight-innerHeight,curva=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,para=()=>{cancelAnimationFrame(quadro);quadro=0};
const leva=y=>{y=Math.max(0,Math.min(y,max()));para();if(calmo.matches)return scrollTo({top:y,behavior:'instant'});const de=scrollY,t0=performance.now(),vai=t=>{const k=Math.min(1,(t-t0)/850);scrollTo({top:de+(y-de)*curva(k),behavior:'instant'});quadro=k<1?requestAnimationFrame(vai):0};quadro=requestAnimationFrame(vai)};
const vaiPara=e=>{const y=topoDe(e);if(mouse.matches&&!calmo.matches)leva(y);else{solta();scrollTo({top:y,behavior:calmo.matches?'instant':'smooth'})}};
const livre=()=>!mouse.matches||calmo.matches||innerHeight<520||q('dialog[open],[aria-modal=true]').some(e=>e.getClientRects().length);
const dentro=(e,s)=>{for(;e&&e!==document.body;e=e.parentElement){if(e.nodeType!==1||e.scrollHeight<=e.clientHeight+1||!/auto|scroll/.test(getComputedStyle(e).overflowY))continue;if(s<0?e.scrollTop>0:e.scrollTop+e.clientHeight<e.scrollHeight-1)return true}return false};
// sobra de até 40 px é só respiro do pé: não vale um gesto
const proxima=s=>{const L=lugares(),y=scrollY,vh=innerHeight,i=L.findLastIndex(c=>c.topo<=y+4);if(i<0)return s>0&&L[0]?L[0].topo:null;const pe=c=>c.altura-vh>40?c.topo+c.altura-vh:c.topo,{topo:t}=L[i],fim=pe(L[i]);
 if(s>0)return fim>y+8?(fim-y<vh?fim:y+vh*.8):L[i+1]?.topo??null;if(y>t+8)return y-t<vh?t:y-vh*.8;const p=L[i-1];return p?pe(p):t>0?0:null};
const move=s=>{const y=proxima(s);if(y==null||Math.abs(Math.min(y,max())-scrollY)<2)return false;leva(y);return true};
// quantos gestos há numa enxurrada da roda: volta de mouse vale por si; no trackpad a inércia não conta como gesto novo
const media=l=>l.reduce((s,e)=>s+e.f,0)/l.length,G={ev:[],sobe:0,lado:0,desde:0};
function gesto(hora,delta,roda,ocupado){const f=Math.abs(delta),lado=Math.sign(delta);if(!lado)return 0;const antes=G.ev.at(-1);if(!antes||hora-antes.h>160||lado!==G.lado){G.ev=[];G.sobe=0;G.lado=lado;G.desde=0}
 const rec=G.ev.slice(-4);G.sobe=rec.length>2&&f>20&&f>media(rec)*1.6?G.sobe+1:0;G.ev.push({h:hora,f});G.ev=G.ev.filter(e=>hora-e.h<500);if(ocupado){G.sobe=0;G.desde||=hora;return 0}
 const vale=()=>{G.desde=hora;G.sobe=0;G.ev=G.ev.slice(-1);return lado};if(roda&&(G.ev.length<2||Math.abs(f-antes.f)<1))return vale();if(!G.desde)return G.ev.reduce((s,e)=>s+e.f,0)>=12?vale():0;if(G.sobe>=2)return vale();
 const v=G.ev.filter(e=>hora-e.h>280),n=G.ev.filter(e=>hora-e.h<140);return hora-G.desde>400&&v.length>2&&n.length>2&&media(n)>8&&media(n)>media(v)*.92?vale():0}
addEventListener('wheel',e=>{if(e.ctrlKey||e.defaultPrevented||livre()||Math.abs(e.deltaX)>Math.abs(e.deltaY)||dentro(e.target,Math.sign(e.deltaY)))return;e.preventDefault();
 const d=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?innerHeight:1),roda=e.deltaMode!==0||Math.abs(d)>=80&&!!e.wheelDeltaY&&e.wheelDeltaY%120===0&&e.wheelDeltaY!==-3*e.deltaY,s=gesto(e.timeStamp,d,roda,!!quadro);if(s)move(s)},{passive:false});
const TECLA={ArrowDown:1,PageDown:1,' ':1,ArrowUp:-1,PageUp:-1};
addEventListener('keydown',e=>{const s=e.key===' '&&e.shiftKey?-1:TECLA[e.key];if(!s||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||livre())return;const o=e.target instanceof Element?e.target:document.body;
 if(o.closest('input,textarea,select,[contenteditable=true],[role=slider],video,audio')||e.key===' '&&o.closest('button,a,summary')||dentro(o,s))return;if(quadro||move(s))e.preventDefault()});
addEventListener('pointerdown',()=>quadro&&para());
// Tab: a tela de quem recebe o foco encaixa inteira
addEventListener('focusin',e=>{if(livre()||!(e.target instanceof Element)||!e.target.matches(':focus-visible'))return;const pj=e.target.closest('[data-cena]'),t=e.target.closest('.tela,.fim');if(!t)return;para();requestAnimationFrame(()=>{const m=pj&&q('[data-passo]',t).filter(x=>x.offsetParent!==null)[[...pj.parentElement.children].indexOf(pj)],y=topoDe(m||t);if((m||t.offsetHeight<=innerHeight+2)&&Math.abs(y-scrollY)>4)leva(y)})});
// atalho para uma tela da mesma página
addEventListener('click',e=>{const a=e.target.closest?.('a[href*="#"]');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||a.pathname!==location.pathname||a.hash.length<2)return;const alvo=document.getElementById(a.hash.slice(1));if(!alvo)return;e.preventDefault();history.pushState(null,'',a.hash);vaiPara(alvo.closest('.tela,.fim')&&!alvo.matches('[data-parada]')?alvo.closest('.tela,.fim'):alvo)});

/* ---- toque: onde a página para ---- */
const caixa=document.createElement('div');caixa.className='paradas';caixa.setAttribute('aria-hidden','true');const regua0=document.createElement('b');caixa.append(regua0);document.body.append(caixa);
const CONTEUDO='h1,h2,h3,p,a,button,li,img,svg,video,textarea,figure',PERTO=90;
const alto=e=>{let h=e.getBoundingClientRect().height;for(let p=e.parentElement;p&&!p.matches('.tela,.fim');p=p.parentElement)if(/hidden|clip/.test(getComputedStyle(p).overflowY))h=Math.min(h,p.offsetHeight);return h};
function marcas(vis,tela){return telas().flatMap((s,n)=>{const ini=n?topoDe(s):0,fim=topoDe(s)+s.offsetHeight,passos=q('[data-passo]',s).filter(e=>e.offsetParent!==null);if(passos.length)return passos.map((e,i)=>({c:`${n}.${i}`,topo:topoDe(e),alto:1}));
 const cortes=q('[data-parada]',s).filter(b=>b.offsetHeight>=vis*.75).map(topoDe).filter(y=>y>ini+60&&y<fim-60),pontas=[ini,...new Set(cortes),fim],pecas=q(CONTEUDO,s).filter(e=>!e.closest('.cena,.so,[aria-hidden=true]')&&(e.offsetHeight??e.clientHeight)>3).map(e=>{const y=e.offsetParent!==undefined?topoDe(e):0;return[y,y+(e.tagName==='IMG'?alto(e):e.offsetHeight??0)]});
 return pontas.slice(0,-1).flatMap((topo,i)=>{const lim=pontas[i+1],P=pecas.filter(([y])=>y>=topo-2&&y<lim-2),de=topo?Math.min(lim,...P.map(p=>p[0])):0,ate=Math.min(lim,Math.max(topo,...P.map(p=>p[1]))),c=`${n}.${i}`;
  if(ate<=topo+vis+14)return[{c:c+'t',topo,alto:1}];if(ate-de<=vis-8)return[{c:c+'t',topo:ate-vis,alto:1}];
  const base=Math.min(lim,ate+20),ult=base-vis,dobra=topo+vis,cort=ult-topo>tela||ult-topo<2*PERTO?[]:P.filter(([y,p])=>p>dobra+2&&y<ult&&p-y<vis*.6),pe={c:c+'p',pe:1,topo:base-1,alto:1};if(!cort.length)return[{c:c+'t',topo,alto:lim-topo},pe];
  let meio=Math.min(...cort.map(p=>p[0]))-12;if(ult-meio<2*PERTO)meio=Math.round(Math.min(meio,Math.max((topo+ult)/2,Math.max(...cort.map(p=>p[1]))+12-vis)));return[{c:c+'t',topo,alto:lim-topo},{c:c+'m',topo:meio,alto:1},pe]})})}
const postas=new Map;let ultima='',liga=0;
function mede(){const tela=regua0.offsetHeight,M=marcas(tela-(barra?.offsetHeight||0),tela),agora=JSON.stringify(M);if(agora===ultima)return;ultima=agora;for(const[c,i]of postas)if(!M.some(m=>m.c===c)){i.remove();postas.delete(c)}
 M.reverse().forEach((m,n)=>{const i=postas.get(m.c)||document.createElement('i');i.toggleAttribute('data-pe',!!m.pe);i.style.top=Math.round(m.topo)+'px';i.style.height=Math.round(m.alto)+'px';if(!postas.has(m.c)){postas.set(m.c,i);caixa.insertBefore(i,n?postas.get(M[n-1].c):null)}});
 liga||=requestAnimationFrame(()=>requestAnimationFrame(()=>caixa.toggleAttribute('data-pronta',true)))}
const olho=new ResizeObserver(()=>{mede();ve()});olho.observe(regua0);
const campo=e=>e.target.matches?.('input,textarea,select')&&solta(true);addEventListener('focusin',campo);addEventListener('focusout',campo);

/* ---- guia à vista: seta na abertura, régua no computador, cabeçalho na cor do fundo e a barra do celular ---- */
const seta=document.createElement('button');seta.type='button';seta.className='desce';seta.innerHTML='<span aria-hidden="true"><i></i><i></i></span>';seta.onclick=()=>{const p=lugares()[1];p&&vaiPara(p.e)};document.body.append(seta);
const regua=document.createElement('nav');regua.className='regua';regua.setAttribute('aria-label','Telas desta página');document.body.append(regua);let nomes='',pede=0;
// a marca da abertura: parada no texto ("Oi, eu sou o eloi"), voa até o topo com a rolagem e volta com ela
const nomeMarca=document.querySelector('.chega .nome'),noTopo=topo?.querySelector('a>img'),menu=topo?.querySelector('nav'),voa=nomeMarca&&noTopo?Object.assign(new Image(),{className:'voa',alt:'',src:noTopo.getAttribute('src')}):null;if(voa){voa.setAttribute('aria-hidden','true');document.body.append(voa)}
let voando=0;function voo(){voando=0;if(!voa)return;const y=scrollY,a=nomeMarca.getBoundingClientRect(),b=noTopo.getBoundingClientRect(),fim=Math.max(40,a.top+y-b.top),k=calmo.matches?+(y>fim/2):Math.min(1,Math.max(0,y/fim)),i=(u,v)=>u+(v-u)*k;
 R.classList.toggle('voo',k>0&&k<1);R.classList.toggle('saiu',k>0);R.classList.toggle('pouso',k<1);voa.style.width=a.width+'px';voa.style.transform=`translate(${i(a.left,b.left)}px,${i(a.top+y,b.top)}px) scale(${i(a.width,b.width)/a.width})`;
 // o menu ocupa o lugar da marca enquanto ela não chega; no celular ele só existe na abertura
 const cel=estreita.matches;menu.style.transform=k<1?`translateX(${-Math.max(0,1-k*1.7)*(menu.offsetLeft-noTopo.parentElement.offsetLeft)}px)`:'';menu.style.opacity=cel?Math.max(0,1-k*2.4):'';menu.style.visibility=cel&&k>.4?'hidden':''}
const pedeVoo=()=>voando||=requestAnimationFrame(voo);if(voa){addEventListener('scroll',pedeVoo,{passive:true});addEventListener('resize',pedeVoo);nomeMarca.addEventListener('load',pedeVoo);noTopo.addEventListener('transitionend',pedeVoo);document.fonts?.ready.then(pedeVoo)}
function ve(){pede=0;const L=lugares();if(!L.length)return;const y=scrollY,meio=y+innerHeight/2;let n=Math.max(0,L.findLastIndex(c=>c.topo<=meio));if(y>=max()-2)n=L.length-1;const at=L[n],t=L.map(c=>c.nome).join('|');
 if(t!==nomes){nomes=t;regua.innerHTML='';L.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<i></i><span>${c.nome.replace(/&/g,'&amp;')}</span>`;b.onclick=()=>{const x=lugares()[i];x&&vaiPara(x.e)};regua.append(b)});seta.setAttribute('aria-label','Descer para '+(L[1]?.nome||''));L.forEach(c=>olho.observe(c.s))}
 [...regua.children].forEach((b,i)=>i===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));regua.classList.toggle('esc',ehMar(at.s)||dois(at.s));regua.hidden=L.length<3||!n;
 seta.toggleAttribute('data-fora',y>40||L.length<2);seta.inert=y>40;
 // o cabeçalho pega a cor da tela que está atrás dele
 const atras=L.findLast(c=>c.topo<=y+50)||L[0],m=!estreita.matches||!!nomeMarca,escuro=ehMar(m?atras.s:L[0].s);topo?.classList.toggle('esc',escuro);topo?.classList.toggle('nu',m&&dois(atras.s));topo?.classList.toggle('rola',m&&y>40);const lg=topo?.querySelector('img');if(lg){lg.dataset.a??=lg.getAttribute('src');const u=escuro?lg.dataset.a.replace(/[^/]+$/,'eloi-giz-branca.svg'):lg.dataset.a;if(lg.getAttribute('src')!==u)lg.src=u}
 barra?.classList.toggle('noazul',ehMar(at.s));
 // a barra do celular mostra em que parte do Início a pessoa está
 if(barra&&document.querySelector('main.inicio')){const k=at.s.id==='projetos'?1:at.s.id==='contato'?3:0;[...barra.children].forEach((a,i)=>i===k?a.setAttribute('aria-current',k?'true':'page'):a.removeAttribute('aria-current'))}
 q('.presa').forEach(s=>{const p=q('[data-passo]',s),it=q('[data-cena]',s),preso=p[0]?.offsetParent!=null,k=Math.max(0,p.findLastIndex(e=>topoDe(e)<=y+innerHeight*.5));it.forEach((e,i)=>{e.classList.toggle('on',!preso||i===k);e.classList.toggle('antes',preso&&i<k)})})}
const pedeVer=()=>pede||=requestAnimationFrame(ve);addEventListener('scroll',pedeVer,{passive:true});addEventListener('resize',pedeVer);
// cada tela acorda uma vez, quando chega
const acorda=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vista');acorda.unobserve(e.target)}}),{threshold:.35});q('.tela,.fim').forEach(e=>acorda.observe(e));
mede();ve();voo();addEventListener('load',()=>{mede();ve();voo()});
})();
