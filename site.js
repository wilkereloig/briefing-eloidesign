// Site ELOI Studio. Os projetos moram em projetos.js; marca.js faz logo, sol, botões, Abrir e Chegar.
const P=window.PROJETOS||[],$=s=>document.querySelector(s);
const ZAP=t=>'https://wa.me/5584991150600?text='+encodeURIComponent(t);
const SETA='<svg class="bt-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" aria-hidden="true"><path d="M2.8 12H14M9.6 6.6 15 12 9.6 17.4"/><circle cx="20.2" cy="12" r="3" fill="var(--sol-ic,var(--sol))" stroke="none"/></svg>';

// Movimento. Tudo aparece sem JS e com "reduzir movimento"; a classe .mov no <html> liga as entradas.
const semMov=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!semMov)document.documentElement.classList.add('mov');
const lim=v=>Math.max(0,Math.min(1,v));
// prog: quanto o elemento já atravessou a tela (0 = entrando por baixo, 1 = saiu por cima)
const prog=el=>{const r=el.getBoundingClientRect();return lim((innerHeight-r.top)/(innerHeight+r.height))};
const quadros=[];let pendQ=0;const pede=()=>{if(!pendQ)pendQ=requestAnimationFrame(()=>{pendQ=0;quadros.forEach(f=>f())})};
const aoRolar=f=>{if(semMov)return;quadros.push(f);f()};
addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);addEventListener('load',pede);
const ver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visto');e.target._visto&&e.target._visto();ver.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
const revela=raiz=>raiz.querySelectorAll('[data-rev]').forEach(e=>ver.observe(e));
// aparelho de verdade recortado (img/aparelhos/note.webp e cel.webp, tela vazada): o site fica atrás da moldura e aparece pela tela
const ap=(t,dentro,extra='')=>`<div class="ap ap-${t}"><div class="ap-v"${extra}>${dentro}</div><img class="ap-m" src="img/aparelhos/${t==='note'?'tela':t}.webp" alt="" aria-hidden="true"></div>`;
// par: notebook + celular com a tela de abertura do case (suf "l" = captura da página inteira, que rola dentro do aparelho)
const par=(p,suf,alt)=>ap('note',`<img src="img/casos/${p.capa}-d${suf}.jpg" alt="${alt}" loading="lazy">`)+ap('cel',`<img src="img/casos/${p.capaM||p.capa}-m${suf}.jpg" alt="" loading="lazy">`);
const rola=(raiz,x)=>raiz.querySelectorAll('.ap-v>img').forEach(im=>{const s=im.offsetHeight-im.parentNode.clientHeight;im.style.transform='translateY('+(-x*Math.max(0,s)).toFixed(1)+'px)'});
const palavras=(t,cls)=>t.split(' ').map((w,i)=>`<span class="${cls}"><span style="--i:${i}">${w}</span></span>`).join(' ');

// Lista de cases (início e Projetos): o site no notebook e no celular, o resultado e os números.
// O celular sobe um pouco no case marcado (o do meio da tela, ou sob o mouse).
document.querySelectorAll('[data-casos]').forEach(ul=>{
  ul.innerHTML=P.map(p=>`<li data-id="${p.id}"><a href="projeto.html?c=${p.id}" data-abrir>
    <div class="caso-ap" data-rev>${par(p,'','Site '+p.nome+' no notebook e no celular')}</div>
    <div class="caso-txt" data-rev><h3 class="caso-nome"><i data-sol-de></i>${p.nome}</h3><p class="caso-frase">${p.frase}</p>
      <ul class="caso-nums">${p.numeros.map(([n,l])=>`<li><b>${n}</b>${l}</li>`).join('')}</ul>
      <span class="caso-ver">Ver como foi feito${SETA}</span></div></a></li>`).join('');
  if(document.body.classList.contains('inicio'))ul.querySelectorAll('.caso-nome i').forEach(i=>{i.className='ponto-g';i.setAttribute('data-guia','')});
  const lis=[...ul.querySelectorAll('li[data-id]')],marca=id=>lis.forEach(l=>l.classList.toggle('on',l.dataset.id===id));
  ul.addEventListener('pointerover',e=>{const l=e.target.closest('li[data-id]');l&&marca(l.dataset.id)});
  ul.addEventListener('focusin',e=>{const l=e.target.closest('li[data-id]');l&&marca(l.dataset.id)});
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&marca(e.target.dataset.id)),{rootMargin:'-45% 0px -45% 0px'});
  lis.forEach(l=>io.observe(l));revela(ul);

});

// Página do case: monta pelo ?c=, vestida com o KV do cliente (cores e fonte vêm de projetos.js).
const pg=$('.pagina-proj');if(pg){
  // vivo: o site de verdade, navegável, dentro do aparelho (iframe em 1440 e 390 px, reduzido para caber); a captura fica de fundo enquanto carrega.
  const quadro=(src,vivo,w,h,alt)=>vivo?`<iframe src="${src}" width="${w}" height="${h}" title="${alt}" loading="lazy" data-w="${w}"></iframe>`:`<img src="${src}" alt="${alt}" loading="lazy">`;
  const fundo=(vivo,src)=>vivo?` style="background-image:url(${src})"`:'';
  const aparelhos=(t,alt,vivo,url)=>`<div class="aparelhos">${ap('note',quadro(vivo?url:t.d,vivo,1440,900,alt+', no computador'),` tabindex="0" aria-label="${alt} no notebook"${fundo(vivo,t.d)}`)}${ap('cel',quadro(vivo?url:t.m,vivo,390,844,alt+', no celular'),` tabindex="0" aria-label="${alt} no celular"${fundo(vivo,t.m)}`)}</div>`;

  const encaixa=()=>document.querySelectorAll('iframe[data-w]').forEach(f=>f.style.setProperty('--s',f.parentNode.clientWidth/f.dataset.w));
  const i0=Math.max(0,P.findIndex(p=>p.id===(new URLSearchParams(location.search).get('c')||location.hash.slice(1)))),p=P[i0],q=P[(i0+1)%P.length],k=p.kv;
  document.title=p.nome+' · '+p.tipo+' — eloi studio';
  document.querySelector('meta[name=description]').content=p.resumo;document.querySelector('link[rel=canonical]').href='https://www.eloidesign.com.br/projeto.html?c='+p.id;
  const l=document.createElement('link');l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${k.fonteUrl}&display=swap`;document.head.append(l);
  pg.style.cssText=`--kv-fundo:${k.fundo};--kv-tinta:${k.tinta};--kv-cor:${k.cor};--kv-cor-tx:${k.corTx};--kv-apoio:${k.apoio};--kv-fonte:${k.fonte}`;
  const fs=p.funcoes.filter(f=>f[2]!==p.capa),ed=p.edicoes||[],meio=Math.ceil(ed.length/2);
  const fita=x=>`<ul class="fita">${x.map(([a,t,s])=>`<li><img src="img/scw/${s}.jpg" alt="Sweet & Coffee Week ${t}, ${a}" loading="lazy" onerror="this.parentNode.remove()"><b>${t}</b><span>${a}</span></li>`).join('')}</ul>`;
  pg.innerHTML=`<section class="cab kv"><a class="volta" href="projetos.html" data-abrir>← Projetos</a>
      <i class="kv-logo" role="img" aria-label="Logo ${p.nome}" style="--src:url(${p.logo[0]});--a:${p.logo[1]}"></i><h1 class="t">${p.nome}</h1>
      <p class="frase-kv" aria-label="${p.frase}">${palavras(p.frase,'pv')}</p>
      <div class="cab-pe"><dl>${p.ficha.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}<dt>Fiz</dt><dd>${p.tipo}</dd></dl>
      <a class="bt" href="${p.link}" target="_blank" rel="noopener">Abrir ${p.linkTxt}${SETA}</a></div></section>
    <section class="kv kv-capa"><div class="capa-ap">${par(p,'l','Site '+p.nome+' no notebook e no celular')}</div></section>
    <section class="kv kv-nums"><ul>${p.numeros.map(([n,t])=>`<li data-rev><b data-conta>${n}</b><span>${t}</span></li>`).join('')}</ul></section>
    <section class="kv kv-pedido"><h2>O pedido</h2><p aria-label="${p.pedido}">${palavras(p.pedido,'pl')}</p></section>
    <section class="kv kv-etapas"><h2>Como foi feito</h2><ol>${p.etapas.map(([n,t])=>`<li><b>${n}</b><p>${t}</p></li>`).join('')}</ol></section>
    <section class="kv kv-funcoes"><h2>O que o site faz</h2><div class="f-quadro"><ol class="funcoes">${fs.map(([n,t,b])=>`<li>
        <figure class="cena">${ap('note',`<img src="img/casos/${b}-dl.jpg" alt="${p.nome}: ${n}, no computador" loading="lazy">`)}${ap('cel',`<img src="img/casos/${b}-ml.jpg" alt="${p.nome}: ${n}, no celular" loading="lazy">`)}</figure>
        <div class="f-txt"><h3>${n}</h3><p>${t}</p></div></li>`).join('')}</ol><div class="f-palco" aria-hidden="true"></div></div></section>
    <section class="kv kv-mao"><figure class="mao">${ap('cel',`<img src="img/casos/${p.capaM||p.capa}-ml.jpg" alt="Site ${p.nome} no celular" loading="lazy">`)}</figure>
      <div><h2>E também</h2><ul class="extras">${p.extras.map(x=>`<li data-rev>${x}</li>`).join('')}</ul></div></section>
    <section class="kv kv-telas"><h2>Navegue no site</h2>${aparelhos(p.telas,p.telas.alt,p.vivo,p.link)}</section>
    ${ed.length?`<section class="kv kv-edicoes"><h2>As edições</h2><div class="fitas">${fita(ed.slice(0,meio))}${fita(ed.slice(meio))}</div></section>`:''}
    <a class="prox" href="projeto.html?c=${q.id}" data-abrir><span><small>Próximo case</small><span class="t">${q.nome}<i data-sol-de></i></span><span class="prox-tipo">${q.tipo}</span></span><span class="prox-foto">${ap('note',`<img src="img/casos/${q.capa}-d.jpg" alt="" loading="lazy">`)}</span></a>`;
  // O rodapé chama para um projeto como este, já citando o case na mensagem.
  const fim=$('.fim');if(fim){fim.querySelector('.t').textContent='Quer um projeto como o da '+p.nome+'? Me chama.';
    fim.querySelectorAll('a[href*="wa.me"]').forEach(a=>a.href=ZAP('Oi, Wilker! Vi o case da '+p.nome+' no seu site e quero conversar sobre um projeto.'))}
  encaixa();addEventListener('resize',encaixa);revela(pg);

  // Números: contam de zero até o valor quando aparecem.
  pg.querySelectorAll('[data-conta]').forEach(b=>{const m=b.textContent.match(/^([\d.,]+)(.*)$/);if(!m||semMov)return;
    const alvo=parseFloat(m[1].replace(/\./g,'').replace(',','.')),casas=(m[1].split(',')[1]||'').length,fmt=v=>v.toFixed(casas).replace('.',',')+m[2];
    b.textContent=fmt(0);b.closest('[data-rev]')._visto=()=>{const t0=performance.now(),f=n=>{const x=lim((n-t0)/1300),e=1-Math.pow(1-x,4);b.textContent=fmt(alvo*e);x<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}});

  // Funções: no computador, o texto rola à esquerda e um palco preso na tela troca de cena; a tela de cada função rola dentro do aparelho conforme a página rola.
  const lis=[...pg.querySelectorAll('.funcoes>li')],palco=pg.querySelector('.f-palco'),largo=matchMedia('(min-width:861px)');
  lis.forEach(li=>li._cena=li.querySelector('.cena'));
  const arruma=()=>lis.forEach(li=>largo.matches?palco.append(li._cena):li.prepend(li._cena));arruma();largo.addEventListener('change',arruma);
  const ativa=li=>lis.forEach(x=>{x.classList.toggle('on',x===li);x._cena.classList.toggle('on',x===li)});ativa(lis[0]);
  const ioF=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&ativa(e.target)),{rootMargin:'-48% 0px -48% 0px'});lis.forEach(li=>ioF.observe(li));
  const capa=pg.querySelector('.capa-ap'),ped=pg.querySelector('.kv-pedido p'),pls=[...ped.querySelectorAll('.pl')],ets=[...pg.querySelectorAll('.kv-etapas li')],eol=pg.querySelector('.kv-etapas ol'),mao=pg.querySelector('.mao'),fitas=[...pg.querySelectorAll('.fita')];
  aoRolar(()=>{
    rola(capa,lim(prog(capa)*1.7-.4));
    let r=ped.getBoundingClientRect(),v=lim((innerHeight*.86-r.top)/(r.height+innerHeight*.38));pls.forEach((w,i)=>w.classList.toggle('ac',i/pls.length<v));
    r=eol.getBoundingClientRect();v=lim((innerHeight*.82-r.top)/(r.height+innerHeight*.3))*ets.length;ets.forEach((li,i)=>{const x=lim(v-i);li.style.setProperty('--q',x.toFixed(3));li.classList.toggle('ac',x>.15)});
    lis.forEach(li=>{const r=li.getBoundingClientRect();rola(li._cena,lim((innerHeight*.62-r.top)/r.height))});
    rola(mao,lim(prog(mao)*1.6-.3));
    fitas.forEach((f,i)=>{const sobra=f.scrollWidth-f.parentNode.clientWidth,x=prog(f.parentNode);f.style.transform='translateX('+(-(i%2?1-x:x)*Math.max(0,sobra)).toFixed(1)+'px)'});
  });
}

// entradas das páginas montadas no HTML (Como trabalho, logos de clientes)
revela(document);
