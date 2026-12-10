// Site ELOI Studio (protótipo). Os projetos moram em projetos.js; marca.js faz logo, sol, botões, Abrir e Chegar.
const P=window.PROJETOS||[],$=s=>document.querySelector(s);

// Início: lista de projetos. Mouse ou rolagem marca o projeto (o sol aparece no nome) e troca a imagem ao lado.
const ul=$('.proj');if(ul){
  ul.innerHTML=P.map(p=>`<li data-id="${p.id}"><a href="projeto.html?c=${p.id}" data-abrir><span class="nome"><i data-sol-de></i>${p.nome}</span><span class="tipo">${p.tipo}</span><span class="mini"><img src="${p.capa}" alt="" loading="lazy"></span></a></li>`).join('');
  const vit=$('.vitrine');vit.innerHTML=P.map(p=>`<img src="${p.capa}" alt="${p.nome}: ${p.tipo}" data-id="${p.id}">`).join('');
  const marca=id=>{ul.querySelectorAll('li').forEach(l=>l.classList.toggle('on',l.dataset.id===id));vit.querySelectorAll('img').forEach(i=>i.classList.toggle('on',i.dataset.id===id))};
  marca(P[0].id);
  ul.addEventListener('pointerover',e=>{const l=e.target.closest('li');l&&marca(l.dataset.id)});
  ul.addEventListener('focusin',e=>{const l=e.target.closest('li');l&&marca(l.dataset.id)});
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&marca(e.target.dataset.id)),{rootMargin:'-45% 0px -45% 0px'});
  ul.querySelectorAll('li').forEach(l=>io.observe(l));
}

// Página do cliente: monta pelo #id, vestida com o KV do cliente (cores e fonte vêm de projetos.js).
const pg=$('.pagina-proj');if(pg){
  const IC_SAI='<svg class="bt-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" aria-hidden="true"><path d="M2.8 12H14M9.6 6.6 15 12 9.6 17.4"/><circle cx="20.2" cy="12" r="3" fill="var(--sol-ic,var(--sol))" stroke="none"/></svg>';
  // vivo: o site de verdade, navegável, dentro do aparelho (iframe em 1440 e 390 px, reduzido para caber).
  // Só funciona depois que o site do cliente permitir ser aberto no eloidesign.com.br (frame-ancestors); até lá, a captura rola.
  const tela=(src,vivo,w,h,alt)=>vivo?`<iframe src="${src}" width="${w}" height="${h}" title="${alt}" loading="lazy" data-w="${w}"></iframe>`:`<img src="${src}" alt="${alt}" loading="lazy">`;
  const telas=(t,alt,vivo,url)=>`<div class="aparelhos"><figure class="mac"><div class="mac-tela" tabindex="0" aria-label="${alt} no notebook"${vivo?` style="background-image:url(${t.d})"`:''}>${tela(vivo?url:t.d,vivo,1440,900,alt+', no computador')}</div><span class="mac-base"></span></figure>
    <figure class="iphone"><div class="iphone-tela" tabindex="0" aria-label="${alt} no celular"${vivo?` style="background-image:url(${t.m})"`:''}>${tela(vivo?url:t.m,vivo,390,844,alt+', no celular')}</div></figure></div>`;
  const encaixa=()=>document.querySelectorAll('iframe[data-w]').forEach(f=>f.style.setProperty('--s',f.parentNode.clientWidth/f.dataset.w));
  const item=([f,n,txt])=>{const i=(window.FRENTES_ITENS[f]||[]).find(x=>x[0]===n);return `<li>${i?window.iconeFrente(i):''}<span>${txt||n}</span></li>`};
  const monta=()=>{const i=Math.max(0,P.findIndex(p=>p.id===(new URLSearchParams(location.search).get('c')||location.hash.slice(1)))),p=P[i],q=P[(i+1)%P.length],k=p.kv;
    document.title=p.nome+' · '+p.tipo+' — eloi studio';
    const url='https://www.eloidesign.com.br/projeto.html?c='+p.id;document.querySelector('meta[name=description]').content=p.resumo;document.querySelector('link[rel=canonical]').href=url;
    const l=document.createElement('link');l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${k.fonteUrl}&display=swap`;document.head.append(l);
    pg.style.cssText=`--kv-fundo:${k.fundo};--kv-tinta:${k.tinta};--kv-cor:${k.cor};--kv-cor-tx:${k.corTx};--kv-apoio:${k.apoio};--kv-fonte:${k.fonte}`;
    pg.innerHTML=`<section class="cab kv"><a class="volta" href="projetos.html" data-abrir>← Projetos</a><i class="kv-logo" role="img" aria-label="Logo ${p.nome}" style="--src:url(${p.logo[0]});--a:${p.logo[1]}"></i><h1 class="t">${p.nome}</h1>
      <p class="resumo">${p.resumo}</p><dl>${p.ficha.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
      <p class="abre-site"><a class="bt" href="${p.link}" target="_blank" rel="noopener">Abrir ${p.linkTxt}${IC_SAI}</a></p></section>
      <section class="kv kv-fiz"><h2>O que fiz</h2><ul class="fiz">${p.fiz.map(item).join('')}</ul></section>
      <section class="kv kv-telas">${telas(p.telas,p.telas.alt,p.vivo,p.link)}</section>
      ${p.guia?`<section class="kv kv-guia"><h2>O guia</h2><p class="sub">${p.guia.txt}</p><p><a class="bt" href="${p.guia.link}" target="_blank" rel="noopener">Abrir o guia${IC_SAI}</a></p>${telas(p.guia,'Guia de profissionais e clínicas',p.vivo,p.guia.link)}</section>`:''}
      ${p.edicoes?`<section class="kv kv-edicoes"><h2>As edições</h2><ul class="edicoes">${p.edicoes.map(([a,t,s])=>`<li><img src="img/scw/${s}.jpg" alt="Sweet & Coffee Week ${t}, ${a}" loading="lazy" onerror="this.parentNode.remove()"><b>${t}</b><span>${a}</span></li>`).join('')}</ul></section>`:''}
      <a class="prox" href="projeto.html?c=${q.id}" data-abrir><span><small>Próximo cliente</small><span class="t">${q.nome}<i data-sol-de></i></span></span><span>${q.tipo}</span></a>`;
    encaixa();scrollTo(0,0)};
  monta();addEventListener('resize',encaixa);
}
