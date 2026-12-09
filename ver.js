// Página de apresentação de projeto para o cliente: ver.html?p=<id>. Dados aqui; visual no marca.css.
const P={
 cazzabela:{nome:'Cazzabela',abre:'Marca, site e sistema do ateliê de móveis em madeira maciça de Natal.',
  fez:['Logo e identidade visual, com a logo animada.','Site com catálogo, coleções, sob medida, marcas curadas e showroom.','Painel interno para pedidos, clientes, agenda, estoque e análises.','Manual do site com paleta, tipografia e regras de uso.'],
  links:[['Manual do site','Paleta, tipografia e como usar a marca.','ver/cazzabela/manual/'],['Site','O projeto navegável.','https://cazzabela.vercel.app/']]},
 hop:{nome:'Hospital de Olhos de Parnamirim',abre:'Marca nova e protótipo de site para o hospital de olhos de Parnamirim.',
  fez:['Símbolo refeito no Illustrator.','Paleta em verde clínico, com o nome em dourado na assinatura.','Manual da marca com 13 capítulos.','Protótipo de site com a estrutura de páginas nova.'],
  links:[['Manual da marca','Símbolo, cores, fontes e regras de uso.','https://hop-previa.vercel.app/marca/manual.html'],['Protótipo do site','O projeto navegável.','https://hop-previa.vercel.app/site/']]},
 'santa-beatriz':{nome:'Clínica de Olhos Santa Beatriz',abre:'Logo nova e prévia do site para a clínica que atende em Natal desde 1974.',
  fez:['Logo refeita, em no máximo três cores.','Paleta em azul-marinho e fonte própria.','Prévia do site com a estrutura nova de páginas.'],
  links:[['Prévia do site','O projeto navegável.','https://santa-beatriz-previa.vercel.app']]}
};
const id=new URLSearchParams(location.search).get('p'),d=P[id],m=document.getElementById('ver');
if(!d){m.innerHTML='<h1>Projeto não encontrado</h1><p class="v-abre">Peça o link de novo ao ELOI Studio: contato@eloidesign.com.br</p>'}
else{document.title=d.nome+' — eloi studio';
 m.innerHTML=`<p class="v-de">Projeto do ELOI Studio para</p><h1>${d.nome}</h1><p class="v-abre">${d.abre}</p>
 <h2>O que fiz</h2><ul class="v-fez">${d.fez.map(x=>`<li>${x}</li>`).join('')}</ul>
 <h2>Acesse</h2><div class="v-links">${d.links.map(l=>`<a href="${l[2]}" target="_blank" rel="noopener"><b>${l[0]}</b><span>${l[1]}</span></a>`).join('')}</div>
 <p class="v-rodape">Dúvidas ou ajustes: contato@eloidesign.com.br</p>`}
