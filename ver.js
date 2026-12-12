// Apresentação de projeto para o cliente: ver.html?p=<id>. Dados em projetos-cliente.js; mesmo desenho do portal.
const id=new URLSearchParams(location.search).get('p'),d=P[id],m=document.getElementById('ver');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const fala=t=>`<div class="acoes fala"><a class="bt" href="${ELOI.zap(t)}" target="_blank" rel="noopener">${ELOI.BT.zap}Falar no WhatsApp</a></div>`;
if(!d){document.title='Projeto não encontrado · eloi studio';
  m.innerHTML=`<div class="w"><h1>Projeto não encontrado</h1><p class="abre-tx">Confira o link ou me peça de novo no WhatsApp.</p>${fala('Oi, Wilker! O link do meu projeto não abriu.')}</div>`}
else{document.title=d.nome+' · eloi studio';
  m.innerHTML=`<div class="w"><h1>${esc(d.nome)}</h1><p class="abre-tx">${esc(d.abre)}</p>
  <h2>O que fiz</h2><ul class="lista">${d.fez.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
  <h2>Veja o projeto</h2><ul class="links">${d.links.map(l=>`<li><a href="${esc(l[2])}" target="_blank" rel="noopener"><b>${esc(l[0])}</b><span class="leg">${esc(l[1])}</span>${ELOI.BT.fora}</a></li>`).join('')}</ul>
  ${fala('Oi, Wilker! Vi a apresentação do projeto '+d.nome+'.')}</div>`}
