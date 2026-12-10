// Os projetos do site. Um objeto por cliente; a ordem aqui é a ordem na lista.
// kv: a página do cliente veste as cores e a fonte do KV dele (só cor chapada, sem degradê).
// frase: o resultado em uma frase · numeros: [número, o que é] · pedido: o problema do cliente.
// capa: a tela de abertura (img/casos/<capa>-d.jpg e -m.jpg); a função com a mesma tela não se repete no case.
// etapas: como foi feito, em ordem · funcoes: [nome, o que resolve, tela em img/casos/<x>-d.jpg e -m.jpg] · extras: o resto que o produto faz.
// fiz: [frente, nome do item em frentes-icones.js, texto que aparece (opcional)].
// telas: capturas da página inteira; rolam dentro do notebook e do iPhone (e ficam de fundo enquanto o site ao vivo carrega).
window.PROJETOS=[
{id:'sweet-coffee-week',logo:['img/clientes/scw.svg',1.29],nome:'Sweet & Coffee Week',tipo:'Festival, site e campanha',capa:'scw/inicio',capaM:'scw/edicoes',
 vivo:1,link:'https://www.sweetcoffeeweek.com.br/',linkTxt:'sweetcoffeeweek.com.br',
 kv:{fundo:'#FFF1E6',tinta:'#2B1810',cor:'#F9B315',corTx:'#2B1810',apoio:'#1DB5AE',fonte:"'Zilla Slab'",fonteUrl:'Zilla+Slab:wght@600;700'},
 resumo:'Festival gastronômico de Natal desde 2016: casas da cidade transformam um tema em combos de doce, salgado e bebida. Cada edição tem tema, identidade, campanha e site próprios.',
 frase:'Um festival que muda de tema a cada edição, e um site que muda junto.',
 numeros:[['18','edições desde 2016'],['123','marcas participantes'],['410','participações']],
 pedido:'Cada edição tem tema, marca e campanha novos, mas o público precisa achar as casas e os combos em poucos toques, e as marcas precisam de um jeito simples de entrar na próxima.',
 etapas:[['Tema','Do nome da edição saem a marca, as cores e os personagens.'],['Campanha','Posts, vídeos, vouchers e material de ponto de venda no mesmo KV.'],['Site','A edição da vez na abertura, as casas e os combos, e o acervo de todas as edições.'],['Gestão','Cadastro das marcas e painel da organização.']],
 funcoes:[['A edição da vez','A abertura veste o tema da edição. Hoje é Cartoon: datas, casas e combos na primeira tela.','scw/inicio'],['Todas as edições','O acervo do festival desde 2016, uma página por edição, com tema, marcas e combos.','scw/edicoes'],['Quero participar','As marcas se cadastram para as próximas edições pelo próprio site, sem planilha.','scw/participar']],
 extras:['Mapa das casas com a sua rota','Caça aos Carimbos com QR Code e ranking','Sweet Awards, com votação do público','Painel da organização'],
 ficha:[['Cliente','Sweet & Coffee Week'],['Desde','2016'],['Edições','18']],
 fiz:[['marca','Logo','Identidade de cada edição'],['site','Site institucional','Site do festival, mapa e caça aos carimbos'],['conteudo','Post','Campanha nas redes'],['motion','Vídeo'],['evento','Estande','Material de ponto de venda e vouchers']],
 telas:{d:'img/scw-d1.jpg',m:'img/scw-m1.jpg',alt:'Site da Sweet & Coffee Week, edição Cartoons'},
 edicoes:[['2026.2','Cartoons','2026-2-cartoons'],['2026.1','Lovers','2026-1-lovers'],['2026','10 anos','2026-10-anos'],['2025','Celebration','2025-celebration'],['2024','Books','2024-books'],['2023','Trip','2023-trip'],['2022','Movies','2022-movies'],['2021.2','Terras Potiguares','2021-2-terras-potiguares'],['2021.1','Séries','2021-1-series'],['2020.2','Heróis e Vilões','2020-2-herois-e-viloes'],['2020.1','No Ritmo da Música','2020-1-no-ritmo-da-musica'],['2019.2','Contos de Fadas','2019-2-contos-de-fadas'],['2019.1','Pâtisserie Francesa','2019-1-patisserie-francesa'],['2018.2','Sabores da Infância','2018-2-sabores-da-infancia'],['2018.1','Namorados','2018-1-namorados'],['2017.2','Doces do Mundo','2017-2-doces-do-mundo'],['2017.1','Páscoa','2017-1-pascoa'],['2016','A primeira','2016']]},
{id:'cazzabela',logo:['img/clientes/cazzabela.svg',9.45],nome:'Cazzabela',tipo:'Marca, site e sistema',capa:'cazzabela/inicio',
 vivo:1,link:'https://cazzabela.vercel.app/',linkTxt:'cazzabela.vercel.app',
 kv:{fundo:'#F2F1E9',tinta:'#40150C',cor:'#6A2C15',corTx:'#F2F1E9',apoio:'#BF9076',fonte:"'Inter Tight'",fonteUrl:'Inter+Tight:wght@600;700'},
 resumo:'Locação de mobiliário para eventos em Natal e região, desde 2017. Fiz a marca nova, e o catálogo saiu do Wix e virou site próprio, com painel para a equipe.',
 frase:'Do catálogo no Wix a um site que monta o evento com o cliente, e um painel que organiza a operação.',
 numeros:[['209','móveis em 21 categorias'],['23','cenários prontos'],['10 mil','eventos montados desde 2017']],
 pedido:'O catálogo morava no Wix e o pedido acontecia fora dele. A marca também pedia um desenho à altura dos eventos que a Cazzabela monta.',
 etapas:[['Marca','Logo nova, cores, tipografia e a logo animada.'],['Catálogo','Os 209 móveis migrados do Wix, com foto, medida e categoria.'],['Site','Catálogo por data, cenários de inspiração e o Monte seu evento.'],['Painel','Pedidos, equipe, veículos e entregas num lugar só.']],
 funcoes:[['Catálogo por data','O cliente marca a data do evento e navega por 21 categorias de móveis.','cazzabela/catalogo'],['Monte seu evento','Passo a passo, ou contando do seu jeito para a Bella: o site monta a lista de móveis.','cazzabela/monte'],['Cenários para se inspirar','23 cenários prontos por tipo de evento: casamento, aniversário, chá, corporativo.','cazzabela/cenarios'],['Manual da marca','Logo, cores, fotografia e aplicações num manual on-line, para a equipe e os fornecedores.','cazzabela/manual']],
 extras:['Lista de pedido e cadastro do cliente','Orçamento, pedido e recibo saem do painel','Área do motorista: entregas e recolhimentos','Análises do negócio no painel'],
 ficha:[['Cliente','Cazzabela'],['Ano','2026'],['Catálogo','209 móveis']],
 fiz:[['marca','Logo','Marca e identidade visual'],['site','Site institucional','Site com catálogo, busca e filtros'],['sistemas','Painel','Painel da equipe']],
 telas:{d:'img/sites/cazzabela-d.jpg',m:'img/sites/cazzabela-m.jpg',alt:'Site da Cazzabela'}},
{id:'viver-bem',logo:['img/clientes/viver-bem.svg',2.21],nome:'Guia Viver Bem',tipo:'Marca, portal e guia',capa:'viverbem/guia',
 vivo:1,link:'https://www.guiaviverbem.com.br/',linkTxt:'guiaviverbem.com.br',
 kv:{fundo:'#E9F8F1',tinta:'#184233',cor:'#184233',corTx:'#E9F8F1',apoio:'#48C68E',fonte:'Figtree',fonteUrl:'Figtree:wght@700;800'},
 resumo:'Portal de saúde do Rio Grande do Norte, no ar desde 2002. Marca e portal refeitos sem perder a posição no Google, e o guia de profissionais e clínicas virou produto próprio.',
 frase:'O portal de saúde do RN desde 2002, com cara nova, e um guia de profissionais que virou produto.',
 numeros:[['25 anos','falando de saúde no RN'],['9,6 mi','visualizações em 90 dias'],['142 mil','inscritos no YouTube']],
 pedido:'Milhares de matérias, revista, TV e podcast num site antigo. A marca precisava de cara nova sem perder a audiência que chega pelo Google.',
 etapas:[['Marca','Marca nova, manual e mídia kit.'],['Portal','Notícias por assunto, busca, TV, revista e eventos.'],['Guia','Profissionais e clínicas por sintoma, especialidade e bairro.'],['Comercial','Páginas para anunciar no portal e no guia.']],
 funcoes:[['Guia de profissionais','Quem procura acha médico, clínica ou terapia pelo sintoma, pela especialidade ou pelo bairro.','viverbem/guia'],['Uma busca para tudo','A mesma busca traz matérias, vídeos da TV e os profissionais do guia que cuidam do assunto.','viverbem/busca'],['Assuntos','Cada assunto reúne as matérias e os termos mais procurados.','viverbem/assunto'],['Anuncie','A audiência vira argumento de venda: números, formatos e contato para o anunciante.','viverbem/anuncie']],
 extras:['Revista com todas as edições','TV Viver Bem e podcast','Salvar matérias e profissionais','Painel da redação'],
 ficha:[['Cliente','Guia Viver Bem'],['Ano','2026'],['No ar desde','2002']],
 fiz:[['marca','Logo','Marca nova'],['marca','Manual de marca'],['site','Portal de notícias'],['sistemas','Área do cliente','Guia de profissionais e clínicas'],['apresentacao','Book','Revista e mídia kit'],['conteudo','Post','Posts e reels']],
 telas:{d:'img/sites/viverbem-d.jpg',m:'img/sites/viverbem-m.jpg',alt:'Portal Guia Viver Bem'}}
];
