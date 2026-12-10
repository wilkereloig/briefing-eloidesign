// Início. 1) Sol guia: um sol só na página, que sai do ponto do i e vai, com mola, até o ponto de onde você está.
// 2) Segurar (botão ou tecla F) mostra o fundo: a grade e as medidas reais da página.
(()=>{const {mola,parado}=Marca,html=document.documentElement,g=document.querySelector('.guia'),rot=g.querySelector('.guia-rot');
let X=innerWidth/2,Y=-40,R=0,solto=null;
const draw=()=>{g.style.width=g.style.height=(2*R).toFixed(1)+'px';g.style.transform='translate('+(X-R).toFixed(1)+'px,'+(Y-R).toFixed(1)+'px)';
  if(html.classList.contains('fundo'))rot.textContent='sol · '+Math.round(X)+', '+Math.round(Y)+' · ⌀ '+Math.round(2*R)};
const mx=mola(v=>{X=v;draw()},70,12),my=mola(v=>{Y=v;draw()},70,12),mr=mola(v=>{R=Math.max(0,v);draw()},120,14);
mx.ja(X);my.ja(Y);
const logo=()=>{const h=document.querySelector('.nasce .eloi-sol g'),r=h&&h.getBoundingClientRect();return r&&r.bottom>90?h:document.querySelector('[data-guia-logo] .eloi-sol g')};
// ponytail: ponto ativo = o visível mais perto de 40% da altura da tela; nenhum visível = volta ao i da logo
const ancora=()=>{if(solto)return solto;if(document.querySelector('.nasce').getBoundingClientRect().bottom>innerHeight*.45)return logo();let a=null,d=1e9;
  for(const p of document.querySelectorAll('[data-guia]')){const t=p.getBoundingClientRect().top,k=Math.abs(t-innerHeight*.4);if(t>90&&t<innerHeight-40&&k<d){d=k;a=p}}return a||logo()};
let primeiro=1,intro=false;
// O que faço: uma frente ativa por vez (a do meio da tela, ou a do mouse). No computador as demos moram num palco
// preso na tela, ao lado da lista; no celular cada demo fica dentro da sua frente. A demo se monta quando a frente ativa.
const lis=[...document.querySelectorAll('.frentes>li')],palco=document.querySelector('.palco-f'),largo=matchMedia('(min-width:861px)');
lis.forEach(l=>{l._demo=l.querySelector('.demo');l._demo.dataset.frente=l.dataset.frente});
const ativa=li=>lis.forEach(l=>{const on=l===li;l.classList.toggle('on',on);l._demo.classList.toggle('on',on)});
const arruma=()=>lis.forEach(l=>(largo.matches?palco:l).append(l._demo));
arruma();largo.addEventListener('change',arruma);
const vistaFrente=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&ativa(e.target)),{rootMargin:'-42% 0px -42% 0px'});
lis.forEach(l=>{vistaFrente.observe(l);l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')ativa(l)})});
const passo=()=>{const el=intro?null:ancora();if(el){const r=el.getBoundingClientRect();if(r.width){const x=r.left+r.width/2,y=r.top+r.height/2,rr=r.width/2;
  if(primeiro&&!intro||parado){mx.ja(x);my.ja(y);mr.ja(rr);primeiro=0}else{mx.ir(x);my.ir(y);mr.ir(rr)}}}requestAnimationFrame(passo)};
requestAnimationFrame(passo);

// Abertura: o ponto do eloi grande é o sol guia; o topo fica azul enquanto a abertura está na tela.
g.classList.add('livre');const topo=document.querySelector('.topo'),nasce=document.querySelector('.nasce');
// O menu veste a cor da seção que está embaixo dele; a cor nova entra num disco que nasce do sol guia.
const tinta=document.createElement('i');tinta.className='topo-tinta';tinta.setAttribute('aria-hidden','true');topo.prepend(tinta);
const fundoDe=el=>{for(;el&&el!==document.body;el=el.parentElement){const c=getComputedStyle(el).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c}return getComputedStyle(document.body).backgroundColor};
const claro=c=>{if(c==='transparent')return false;const [r,g2,b]=c.match(/\d+/g).map(Number);return r*.3+g2*.59+b*.11>150};
let corTopo=null,anima=null;
const veste=c=>{topo.style.setProperty('--topo-bg',c);topo.classList.toggle('escuro',!claro(c))};
const confere=()=>{const y=topo.getBoundingClientRect().bottom+1,sec=[...document.querySelectorAll('main>section')].find(s=>{const r=s.getBoundingClientRect();return r.top<=y&&r.bottom>y});
  const c=sec===nasce?'transparent':fundoDe(sec);if(c===corTopo)return;const antes=corTopo;corTopo=c;
  if(antes===null||parado){veste(c);return}
  const t=topo.getBoundingClientRect(),gr=g.getBoundingClientRect(),x=Math.max(0,Math.min(t.width,gr.left+gr.width/2-t.left)),yy=Math.max(0,Math.min(t.height,gr.top+gr.height/2-t.top));
  const raio=Math.hypot(Math.max(x,t.width-x),Math.max(yy,t.height-yy));
  if(anima)anima.finish();tinta.style.background=c;const vira=setTimeout(()=>topo.classList.toggle('escuro',!claro(c)),240);
  anima=tinta.animate({clipPath:['circle(0px at '+x+'px '+yy+'px)','circle('+raio+'px at '+x+'px '+yy+'px)']},{duration:620,easing:'cubic-bezier(.3,.7,.2,1)'});
  anima.onfinish=()=>{clearTimeout(vira);veste(c);tinta.style.background='';anima=null}};
let pendC=0;addEventListener('scroll',()=>{if(!pendC)pendC=requestAnimationFrame(()=>{pendC=0;confere()})},{passive:true});const alturaTopo=()=>html.style.setProperty('--topo-h',topo.offsetHeight+'px');new ResizeObserver(alturaTopo).observe(topo);
addEventListener('resize',confere);confere();
// A logo do topo nasce do eloi grande: ao rolar, ele encolhe e sobe até o lugar dela. No celular a logo já fica no topo.
const big=nasce.querySelector('.eloi'),mini=topo.querySelector('.assina .eloi'),estreito=matchMedia('(max-width:860px)');let pendM=0;
const morfa=()=>{pendM=0;big.style.transform='';if(estreito.matches){topo.classList.remove('tem-eloi');return}
  const a=big.getBoundingClientRect(),b=mini.getBoundingClientRect();if(!a.width||!b.width)return;
  const y=scrollY,t0=a.top+y,fim=nasce.offsetHeight*.55,q=Math.min(1,y/fim),p=q*q*(3-2*q);
  big.style.transform='translate('+((b.left-a.left)*p).toFixed(1)+'px,'+(y+(b.top-t0)*p).toFixed(1)+'px) scale('+(1+(b.width/a.width-1)*p).toFixed(4)+')';
  topo.classList.toggle('tem-eloi',q<1)};
const pedeM=()=>{if(!pendM)pendM=requestAnimationFrame(morfa)};
addEventListener('scroll',pedeM,{passive:true});addEventListener('resize',pedeM);addEventListener('load',pedeM);estreito.addEventListener('change',pedeM);new ResizeObserver(pedeM).observe(big);

// O sol pula para o que você aponta: item do menu, sol do botão.
document.querySelectorAll('.topo nav a,.contato .bt').forEach(a=>{const alvo=a.querySelector('[data-guia-alvo]');
  const vai=()=>solto=alvo,volta=()=>{if(solto===alvo)solto=null};
  a.addEventListener('pointerenter',vai);a.addEventListener('pointerleave',volta);a.addEventListener('focus',vai);a.addEventListener('blur',volta)});

// Fundo
let on=false;
const mede=()=>document.querySelectorAll('[data-bloco]').forEach(el=>{const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
  let s=el.dataset.bloco+' · '+Math.round(r.width)+' × '+Math.round(r.height);
  if(/^H[12]$/.test(el.tagName))s+=' · Archivo '+Math.round(parseFloat(cs.fontSize))+' px';el.dataset.medida=s});
const troca=v=>{if(v===on)return;on=v;if(v)mede();html.style.setProperty('--vx',X+'px');html.style.setProperty('--vy',Y+'px');
  const f=()=>{html.classList.toggle('fundo',v);draw()};
  if(!document.startViewTransition||parado){f();return}
  html.classList.remove('vt-abre','vt-fecha');html.classList.add(v?'vt-abre':'vt-fecha');
  document.startViewTransition(f).finished.finally(()=>html.classList.remove(v?'vt-abre':'vt-fecha'))};
const b=document.querySelector('[data-segura]');
b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);troca(true)});
['pointerup','pointercancel','lostpointercapture'].forEach(t=>b.addEventListener(t,()=>troca(false)));
b.addEventListener('contextmenu',e=>e.preventDefault());
b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();troca(true)}});
b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')troca(false)});
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='f'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))troca(true)});
addEventListener('keyup',e=>{if(e.key.toLowerCase()==='f')troca(false)});
addEventListener('blur',()=>troca(false));

// Teste de cor das frentes (?tons): escolha a frente e clique num tom. Some quando a paleta for aprovada.
if(/tons/.test(location.search)){const fr=['site','sistemas','ativacao','marca','apresentacao','motion','conteudo','evento'],tons=[];
  for(const l of [.5,.6])for(let h=0;h<360;h+=26)tons.push('oklch('+l+' .17 '+h+')');
  const cx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});const hex=c=>{cx.fillStyle=c;cx.fillRect(0,0,1,1);return '#'+[...cx.getImageData(0,0,1,1).data].slice(0,3).map(n=>n.toString(16).padStart(2,'0')).join('')};
  const pn=document.createElement('div');pn.className='tons';pn.innerHTML='<nav>'+fr.map((f,i)=>'<button type="button" data-f="'+f+'"'+(i?'':' class="on"')+'>'+f+'</button>').join('')+'</nav><div class="amostras">'+tons.map(t=>'<button type="button" style="background:'+t+'" data-t="'+t+'" aria-label="'+t+'"></button>').join('')+'</div><p></p>';
  document.body.append(pn);let atual='site';const info=pn.querySelector('p');
  const mostra=()=>{info.textContent=fr.map(f=>f+' '+hex(getComputedStyle(html).getPropertyValue('--f-'+f).trim())).join(' · ')};
  pn.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.f){atual=b.dataset.f;pn.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b));document.querySelector('[data-frente='+atual+']').scrollIntoView({behavior:'smooth',block:'center'})}
    else{html.style.setProperty('--f-'+atual,hex(b.dataset.t));pn.querySelectorAll('.amostras button').forEach(x=>x.classList.toggle('on',x===b))}mostra()});mostra()}
})();

// Logos dos clientes: perspectiva que segue o cursor; no toque, a do meio da tela acende ao rolar.
(()=>{const ls=[...document.querySelectorAll('.clientes .logos a')];if(!ls.length)return;
  ls.forEach(a=>{a.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;a.style.setProperty('--ry',(x*22).toFixed(1));a.style.setProperty('--rx',(-y*22).toFixed(1))});
    a.addEventListener('pointerleave',()=>{a.style.setProperty('--rx',0);a.style.setProperty('--ry',0)})});
  if(matchMedia('(hover:none)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'-40% 0px -40% 0px'});ls.forEach(a=>io.observe(a))}
})();
