// Projetos em andamento mostrados ao cliente: no portal (/portal/, pela chave ?p= do projeto_link) e em ver.html?p=<id>.
const P={
 cazzabela:{nome:'Cazzabela',abre:'Marca, site e sistema do ateliê de móveis em madeira maciça de Natal.',
  fez:['Logo e identidade visual, com a logo animada.','Site com catálogo, coleções, sob medida, marcas curadas e showroom.','Painel interno para pedidos, clientes, agenda, estoque e análises.','Manual do site com paleta, tipografia e regras de uso.'],
  links:[['Manual do site','Paleta, tipografia e como usar a marca.','/ver/cazzabela/manual/'],['Site','O projeto navegável.','https://cazzabela.vercel.app/']]},
 hop:{nome:'Hospital de Olhos de Parnamirim',abre:'Marca nova e protótipo de site para o hospital de olhos de Parnamirim.',
  fez:['Símbolo refeito no Illustrator.','Paleta em verde clínico, com o nome em dourado na assinatura.','Manual da marca com 13 capítulos.','Protótipo de site com a estrutura de páginas nova.'],
  links:[['Manual da marca','Símbolo, cores, fontes e regras de uso.','https://hop-previa.vercel.app/marca/manual.html'],['Protótipo do site','O projeto navegável.','https://hop-previa.vercel.app/site/']]},
 'santa-beatriz':{nome:'Clínica de Olhos Santa Beatriz',abre:'Logo nova e prévia do site para a clínica que atende em Natal desde 1974.',
  fez:['Logo refeita, em no máximo três cores.','Paleta em azul-marinho e fonte própria.','Prévia do site com a estrutura nova de páginas.'],
  links:[['Prévia do site','O projeto navegável.','https://santa-beatriz-previa.vercel.app']]}
};

// Fontes pagas (Adobe Fonts) das marcas de cliente: o kit web de cada uma, pelo nome da fonte no manifest.
window.FONTES_MARCA={"Meno Banner Condensed":"https://use.typekit.net/ngx4uek.css"};
