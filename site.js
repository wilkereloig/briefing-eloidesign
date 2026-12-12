// Moldura comum do site: topo, barra do celular, contato, rodapé, ícones e WhatsApp.
// Cada página diz quem é em <body data-pg="..."> e, se estiver numa pasta, data-raiz="../".
// Roda antes do marca.js (que desenha as logos e dá mola aos botões).
const B=document.body,RAIZ=B.dataset.raiz||'',PG=B.dataset.pg||'';
const ZAP_N='5584991150600',ZAP_TXT='(84) 99115-0600';
const zap=(t='Oi, Wilker! Vim pelo site e quero começar um projeto.')=>`https://wa.me/${ZAP_N}?text=${encodeURIComponent(t)}`;

// Ícones: grade 24, traço único 2,8, pontas cortadas, sol r 3 no ponto do sentido. Um desenho por uso.
const svg=(d,c,cls='ic')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/>${c?`<circle cx="${c[0]}" cy="${c[1]}" r="3"/>`:''}</svg>`;
const IC={
  inicio:svg('M4.4 20V10.4L12 4.2l7.6 6.2V20H4.4Z',[12,14.6]),
  projetos:svg('M4.2 8.4H15.6V19.8H4.2ZM8.4 4.2H19.8V15.6',[9.9,14.1]),
  servicos:svg('M10.6 6.4H20.2M10.6 12H20.2M10.6 17.6H20.2M3.8 12H6.8M3.8 17.6H6.8',[5.3,6.4]),
  contato:svg('M12 4.2c4.4 0 7.8 3 7.8 7s-3.4 7-7.8 7c-1.1 0-2.1-.2-3-.5l-4.6 1.4 1.2-3.9C4.7 14.8 4.2 13.2 4.2 11.2c0-4 3.4-7 7.8-7Z',[12,11.2]),
  area:svg('M6.2 10.8H17.8V20.2H6.2ZM8.8 10.8V8.1a3.2 3.2 0 0 1 6.4 0v2.7',[12,15.5]),
};
const BT={
  seta:svg('M2.8 12H14M9.6 6.6 15 12 9.6 17.4',[20.2,12],'bt-ic'),
  zap:svg('M12 4.2c4.4 0 7.8 3 7.8 7s-3.4 7-7.8 7c-1.1 0-2.1-.2-3-.5l-4.6 1.4 1.2-3.9C4.7 14.8 4.2 13.2 4.2 11.2c0-4 3.4-7 7.8-7Z',[12,11.2],'bt-ic'),
  baixa:svg('M12 3.2v10M7 8.4l5 5 5-5M3.8 20.2H14',[19.8,20.2],'bt-ic'),
  fora:svg('M10.2 4.6H6.6c-1.2 0-2 .8-2 2v10.8c0 1.2.8 2 2 2h10.8c1.2 0 2-.8 2-2v-3.6M13.4 10.6l6-6M14.6 4.6h4.8v4.8',[9.4,14.6],'bt-ic'),
};
window.ELOI={zap,ZAP_TXT,IC,BT,RAIZ};

// Chegar: uma vez por visita, o sol cobre a tela e encolhe até o ponto do i.
if(!sessionStorage.getItem('chegou')){sessionStorage.setItem('chegou','1');B.insertAdjacentHTML('afterbegin','<div class="abertura" aria-hidden="true"></div>')}

const atual=p=>p===PG?' aria-current="page"':'';
const MENU=[['projetos','Projetos','projetos.html'],['servicos','Serviços','servicos.html'],['portal','Área do cliente','portal/']];
B.insertAdjacentHTML('afterbegin',`<a class="so-leitor" href="#conteudo">Pular para o conteúdo</a>
<header class="topo" id="topo">
  <a class="assina" href="${RAIZ}index.html" aria-label="eloi studio, início" data-abrir><span class="eloi"></span><span class="studio">studio</span></a>
  <nav class="menu" aria-label="Principal">${MENU.map(([k,n,h])=>`<a href="${RAIZ}${h}"${atual(k)} data-abrir>${n}</a>`).join('')}<a href="${zap()}" target="_blank" rel="noopener">Contato</a></nav>
  <a class="cel-so" href="${RAIZ}portal/"${atual('portal')} aria-label="Área do cliente" data-abrir>${IC.area}</a>
</header>`);

const main=document.querySelector('main');if(main&&!main.id)main.id='conteudo';
if(!B.hasAttribute('data-sem-contato'))(main||B).insertAdjacentHTML('afterend',`<section class="s noite contato" aria-labelledby="h-contato"><div class="w">
  <h2 id="h-contato">${B.dataset.contato||'Me conta o seu projeto.'}</h2>
  <div class="acoes"><a class="bt" href="${zap()}" target="_blank" rel="noopener">${BT.zap}Falar no WhatsApp</a><span class="leg num">${ZAP_TXT}</span></div>
</div></section>`);
B.insertAdjacentHTML('beforeend',`<footer class="pe"><div class="w">
  <a class="assina" href="${RAIZ}index.html" aria-label="eloi studio, início"><span class="eloi"></span><span class="studio">studio</span></a>
  <ul><li><a href="${zap()}" target="_blank" rel="noopener">WhatsApp ${ZAP_TXT}</a></li><li><a href="mailto:contato@eloidesign.com.br">contato@eloidesign.com.br</a></li><li><a href="${RAIZ}portal/">Área do cliente</a></li><li><a href="${RAIZ}marca/">Marca</a></li></ul>
</div></footer>
<nav class="barra" aria-label="Principal">
  <a href="${RAIZ}index.html"${atual('inicio')} data-abrir>${IC.inicio}Início</a>
  <a href="${RAIZ}projetos.html"${atual('projetos')} data-abrir>${IC.projetos}Projetos</a>
  <a href="${RAIZ}servicos.html"${atual('servicos')} data-abrir>${IC.servicos}Serviços</a>
  <a href="${zap()}" target="_blank" rel="noopener">${IC.contato}Contato</a>
</nav>
<p class="aviso" id="aviso" role="status"></p>`);

// Botões e links marcados no HTML: data-zap (frase opcional) e data-ic.
document.querySelectorAll('[data-zap]').forEach(a=>{a.href=zap(a.dataset.zap||undefined);a.target='_blank';a.rel='noopener'});
document.querySelectorAll('[data-ic]').forEach(a=>{const i=BT[a.dataset.ic];if(!i)return;a.dataset.ic==='seta'||a.dataset.ic==='fora'?a.insertAdjacentHTML('beforeend',i):a.insertAdjacentHTML('afterbegin',i)});

window.aviso=(t,fica)=>{const a=document.getElementById('aviso');a.textContent=t;a.classList.add('on');clearTimeout(a._t);if(!fica)a._t=setTimeout(()=>a.classList.remove('on'),4000)};

// Celular: o topo some ao descer e volta ao subir.
let yAnt=scrollY;const topo=document.getElementById('topo');
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-yAnt)<8)return;topo.classList.toggle('some',y>yAnt&&y>120);yAnt=y},{passive:true});

// Entrar: o que aparece sobe 16 px. No celular não há mouse: o item .vive no meio da tela ganha o efeito de mouse (.vivo).
const meio=matchMedia('(hover:none)').matches&&new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('vivo',e.isIntersecting)),{rootMargin:'-42% 0px -42% 0px'});
window.entrar=raiz=>{if(meio)(raiz||document).querySelectorAll('.vive').forEach(el=>meio.observe(el));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});(raiz||document).querySelectorAll('.entra:not(.on)').forEach(el=>io.observe(el))};
entrar();

// Aplicativo: guarda o que foi visto para abrir sem internet.
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register(RAIZ+'sw.js').catch(()=>{});
addEventListener('offline',()=>aviso('Sem internet. O que você já viu continua aqui.',1));
addEventListener('online',()=>document.getElementById('aviso').classList.remove('on'));
