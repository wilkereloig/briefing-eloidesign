// Página de apresentação de projeto: ver.html?p=<id>. Dados em projetos-cliente.js; visual no marca.css.
const id=new URLSearchParams(location.search).get('p'),d=P[id],m=document.getElementById('ver');
if(!d){m.innerHTML='<h1>Projeto não encontrado</h1><p class="v-abre">Peça o link de novo ao ELOI Studio: contato@eloidesign.com.br</p>'}
else{document.title=d.nome+' — eloi studio';
 m.innerHTML=`<p class="v-de">Projeto do ELOI Studio para</p><h1>${d.nome}</h1><p class="v-abre">${d.abre}</p>
 <h2>O que fiz</h2><ul class="v-fez">${d.fez.map(x=>`<li>${x}</li>`).join('')}</ul>
 <h2>Acesse</h2><div class="v-links">${d.links.map(l=>`<a href="${l[2]}" target="_blank" rel="noopener"><b>${l[0]}</b><span>${l[1]}</span></a>`).join('')}</div>
 <p class="v-rodape">Dúvidas ou ajustes: contato@eloidesign.com.br</p>`}
