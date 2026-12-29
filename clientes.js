// Andamento de cada cliente na Área do cliente. Chave = ?p= do projeto_link cadastrado no painel.
// Uma linha por parte: [frente, 'pronto' ou 'fazendo', texto do botão, link]. Mudou o andamento, muda aqui.
const CLIENTES={
 cazzabela:{nome:'Cazzabela',partes:[['marca','pronto','Ver o manual','https://www.eloidesign.com.br/ver/cazzabela/manual/'],['site','fazendo','Ver como está','https://cazzabela.vercel.app/'],['sistemas','fazendo']]},
 hop:{nome:'Hospital de Olhos de Parnamirim',partes:[['marca','fazendo','Ver o manual','https://hop-previa.vercel.app/marca/manual.html'],['site','fazendo','Ver como está','https://hop-previa.vercel.app/site/']]},
 'santa-beatriz':{nome:'Clínica de Olhos Santa Beatriz',partes:[['marca','fazendo'],['site','fazendo','Ver como está','https://santa-beatriz-previa.vercel.app']]}
};
// Fontes pagas (Adobe Fonts) das marcas de cliente: o kit de cada uma, pelo nome da fonte no manifest.
const FONTES_MARCA={'Meno Banner Condensed':'https://use.typekit.net/ngx4uek.css'};
// A minha, aberta para quem ainda não é cliente.
const EXEMPLO={nome:'eloi studio',partes:[['marca','pronto'],['site','pronto','Ver o site','https://www.eloidesign.com.br'],['conteudo','fazendo']],
 arquivos:[['ic-nota','Manual de marca','As regras de uso, para abrir no navegador.','ver','https://www.eloidesign.com.br/manual-eloi/'],['ic-pdf','Apresentação','Quem sou, o que faço e como trabalho. PDF de 1,4 MB.','fixo','eloi-studio-apresentacao.pdf'],['ic-marca','Marca completa','Todas as versões da logo num arquivo só.','fixo','eloi-studio-marca-completa.zip']],
 manifest:{slug:'eloi-studio',marca:'eloi studio',semFundo:['#FF5A1F'],paleta:[{hex:'#2213E8',nome:'Ultramar'},{hex:'#FF5A1F',nome:'Sol'},{hex:'#060727',nome:'Noite'},{hex:'#CBD5FF',nome:'Céu',claro:true},{hex:'#F3EFE6',nome:'Areia',claro:true}],
  tipografia:[{nome:'Archivo',papel:'Títulos e textos',licenca:'Uso livre',cssFamily:'Archivo',link:'https://fonts.google.com/specimen/Archivo',acao:'Baixar a fonte'}],
  variacoes:[{id:'assinatura',nome:'Com studio',arquivos:{'#2213E8':{png:'eloi-studio-ultramar.png'},'#F3EFE6':{png:'eloi-studio-areia.png'},'#060727':{png:'eloi-studio-noite.png'}}},{id:'eloi',nome:'Só eloi',arquivos:{'#2213E8':{svg:'eloi-ultramar.svg',png:'eloi-ultramar.png'},'#F3EFE6':{svg:'eloi-areia.svg',png:'eloi-areia.png'},'#060727':{svg:'eloi-noite.svg',png:'eloi-noite.png'}}},{id:'simbolo',nome:'Perfil',arquivos:{'#2213E8':{svg:'eloi-perfil.svg',png:'eloi-perfil.png'}}}]}};
