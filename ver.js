// Página de apresentação de projeto: ver.html?p=<id>. Dados em projetos-cliente.js; visual igual ao do portal (site.css, "Projeto do cliente").
const id=new URLSearchParams(location.search).get('p'),d=P[id],m=document.getElementById('ver');
const ZAP='<a class="zap" href="https://wa.me/5584991150600" target="_blank" rel="noopener">(84) 99115-0600</a>';
const SETA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" aria-hidden="true"><path d="M2.8 12H19M14.6 6.6 20 12l-5.4 5.4"/></svg>';
if(!d){m.innerHTML='<h1>Projeto não encontrado</h1><p class="intro">Confira o link ou me peça de novo no WhatsApp, '+ZAP+'.</p>'}
else{document.title=d.nome+' — eloi studio';
 m.innerHTML=`<h1>${d.nome}</h1><p class="intro">${d.abre}</p>
 <h2>O que fiz</h2><ul class="fez">${d.fez.map(x=>`<li>${x}</li>`).join('')}</ul>
 <h2>Veja o projeto</h2><ul class="links">${d.links.map(l=>`<li><a href="${l[2]}" target="_blank" rel="noopener"><b>${l[0]}</b><span>${l[1]}</span>${SETA}</a></li>`).join('')}</ul>
 <p class="rodape">Dúvidas ou ajustes: fale comigo no WhatsApp, ${ZAP}.</p>`}
