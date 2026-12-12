// O que entra em cada frente, com ícone. Ícones na linguagem do manual (seção "icones"):
// grade 24, traço único 2,8, cantos redondos, pontas cortadas, sol r 3 no ponto do sentido.
// Formato: [nome, traço (d), sol x, sol y]. O sol fica na cor da frente; vira laranja só no item tocado.
window.FRENTES_ITENS={
site:[
 ['Site institucional','M12 4.2H16.5C18.5 4.2 20 5.7 20 7.7V16.5C20 18.5 18.5 20 16.5 20H7.5C5.5 20 4 18.5 4 16.5V10.8H20',5.4,5.2],
 ['Landing page','M8 3.6H16C18 3.6 19.2 4.8 19.2 6.8V17.2C19.2 19.2 18 20.4 16 20.4H8C6 20.4 4.8 19.2 4.8 17.2V6.8C4.8 4.8 6 3.6 8 3.6ZM8.6 8.2H15.4',12,14.6],
 ['Loja virtual','M4.8 8.2H19.2L18.2 18C18 19.6 17 20.4 15.6 20.4H8.4C7 20.4 6 19.6 5.8 18L4.8 8.2M8.8 8.2V7C8.8 5 10.2 3.6 12 3.6S15.2 5 15.2 7V8.2',12,14.2],
 ['Portal de notícias','M4 6.8C4 5 5 4 6.8 4H14.6C16.4 4 17.4 5 17.4 6.8V20H6.8C5 20 4 19 4 17.2V6.8ZM17.4 10H20V17.6C20 19 19 20 17.6 20M7.6 16.2H13.8',10.7,9.4]],
sistemas:[
 ['Painel','M4 7.6C4 5.4 5.4 4 7.6 4H16.4C18.6 4 20 5.4 20 7.6V16.4C20 18.6 18.6 20 16.4 20H7.6C5.4 20 4 18.6 4 16.4V7.6ZM7.6 16V12.8M10.9 16V9.6',15.6,10.6],
 ['Orçamento','M14 3.6H7.6C5.6 3.6 4.4 4.8 4.4 6.8V17.2C4.4 19.2 5.6 20.4 7.6 20.4H16.4C18.4 20.4 19.6 19.2 19.6 17.2V10.2M8.6 12H15.4M8.6 16H12.8',18.6,5],
 ['Agenda','M8.3 2.8V7M15.7 2.8V7M4.2 12V17C4.2 19 5.6 20.4 7.6 20.4H16.4C18.4 20.4 19.8 19 19.8 17V8.6C19.8 6.6 18.4 5.2 16.4 5.2H7.6C5.6 5.2 4.2 6.6 4.2 8.6V9',12,13.6],
 ['Área do cliente','M3.8 21C4.6 16.6 7.8 13.6 12 13.6S19.2 16.4 19.9 20.4',12,7]],
ativacao:[
 ['Roleta','M12 8A6.6 6.6 0 1 1 12 21.2A6.6 6.6 0 1 1 12 8ZM12 8V21.2M5.4 14.6H18.6',12,3.4],
 ['Quiz','M8.4 8.6C8.4 6.2 10 4.4 12.3 4.4S16 6 16 8C16 10.6 12.6 11.2 12.6 14.2',12.6,18.8],
 ['Cadastro com prêmio','M4.6 10.6H19.4V18C19.4 19.4 18.4 20.4 17 20.4H7C5.6 20.4 4.6 19.4 4.6 18V10.6ZM3.6 10.6H20.4M12 10.6V20.4',12,5.6],
 ['Totem interativo','M7.6 3.6H16.4C17.8 3.6 18.8 4.6 18.8 6V15.4C18.8 16.8 17.8 17.8 16.4 17.8H7.6C6.2 17.8 5.2 16.8 5.2 15.4V6C5.2 4.6 6.2 3.6 7.6 3.6ZM12 17.8V20.6M8.2 20.6H15.8',12,10.7]],
marca:[
 ['Logo','M4.6 14.4C8.8 13.6 12.4 11.4 12.4 8.4 12.4 6.6 11.3 5.4 9.8 5.4 7.4 5.4 5.6 8.2 5.6 12 5.6 16.6 8.4 19.6 12 19.6 14.8 19.6 17 18.4 19 16.2',17.8,7.6],
 ['Paleta de cores','M12 4C7.4 4 4 7.4 4 11.8 4 16.6 7.6 20 12 20 13.4 20 14 19.2 14 18.2 14 17 13 16.4 13 15.2 13 14 14 13.2 15.4 13.2H17C18.8 13.2 20 12 20 10.2 20 6.6 16.6 4 12 4Z',9.4,10.4],
 ['Ícones','M5.6 3.8H8C9 3.8 9.8 4.6 9.8 5.6V8C9.8 9 9 9.8 8 9.8H5.6C4.6 9.8 3.8 9 3.8 8V5.6C3.8 4.6 4.6 3.8 5.6 3.8ZM16 3.8H18.4C19.4 3.8 20.2 4.6 20.2 5.6V8C20.2 9 19.4 9.8 18.4 9.8H16C15 9.8 14.2 9 14.2 8V5.6C14.2 4.6 15 3.8 16 3.8ZM5.6 14.2H8C9 14.2 9.8 15 9.8 16V18.4C9.8 19.4 9 20.2 8 20.2H5.6C4.6 20.2 3.8 19.4 3.8 18.4V16C3.8 15 4.6 14.2 5.6 14.2Z',17.2,17.2],
 ['Manual de marca','M5 5.6C5 4.4 5.8 3.6 7 3.6H19V17H7C5.8 17 5 17.8 5 19M5 5.6V19C5 20 5.8 20.4 7 20.4H19V17',12,10.2]],
apresentacao:[
 ['Apresentação de venda','M3.6 4.4H20.4M5 4.4V14.2C5 15.4 5.8 16.2 7 16.2H17C18.2 16.2 19 15.4 19 14.2V4.4M12 16.2V20.6',12,10.2],
 ['Book','M12 6.6C10.2 5.2 7.6 4.6 3.8 4.8V18.4C7.6 18.2 10.2 18.8 12 20.2 13.8 18.8 16.4 18.2 20.2 18.4V4.8C16.4 4.6 13.8 5.2 12 6.6ZM12 6.6V20.2',16.1,11.6],
 ['Proposta','M7.6 3.6H16.4C18.4 3.6 19.6 4.8 19.6 6.8V17.2C19.6 19.2 18.4 20.4 16.4 20.4H7.6C5.6 20.4 4.4 19.2 4.4 17.2V6.8C4.4 4.8 5.6 3.6 7.6 3.6ZM7.8 8.4H16.2M7.8 12.2H12.2',15.4,16.2]],
motion:[
 ['Vídeo','M14.6 5.4H7C5 5.4 3.6 6.8 3.6 8.8V15.2C3.6 17.2 5 18.6 7 18.6H17C19 18.6 20.4 17.2 20.4 15.2V10.6M10.2 9.4V14.6L14.4 12Z',19,5.8],
 ['Animação','M2.6 18C6.2 18 7 8.6 10.6 8.6S13.4 18 16.4 18C17.6 18 18.6 17.2 19.3 15.8',20.6,9.8],
 ['Logo animada','M3.4 20.2H20.6M5 20.2C6.4 13.6 10.4 9.2 15.4 8',18.6,7.4]],
conteudo:[
 ['Post','M7.4 4H16.6C18.6 4 20 5.4 20 7.4V16.6C20 18.6 18.6 20 16.6 20H7.4C5.4 20 4 18.6 4 16.6V7.4C4 5.4 5.4 4 7.4 4ZM4.6 17.2 9.4 12.4 13.6 16.6',15.4,9.2],
 ['Carrossel','M6.6 7.4H14.4C16 7.4 17 8.4 17 10V17.8C17 19.4 16 20.4 14.4 20.4H6.6C5 20.4 4 19.4 4 17.8V10C4 8.4 5 7.4 6.6 7.4ZM8.2 4H17.4C19 4 20 5 20 6.6V15.6',10.5,13.9],
 ['Stories','M8.4 3.6H15.6C17.4 3.6 18.4 4.6 18.4 6.4V17.6C18.4 19.4 17.4 20.4 15.6 20.4H8.4C6.6 20.4 5.6 19.4 5.6 17.6V6.4C5.6 4.6 6.6 3.6 8.4 3.6ZM8.6 7H12.4',12,13.4]],
evento:[
 ['Convite','M6.8 6H17.2C19 6 20 7 20 8.8V15.2C20 17 19 18 17.2 18H6.8C5 18 4 17 4 15.2V8.8C4 7 5 6 6.8 6ZM4.8 7.6 9.2 11.2M19.2 7.6 14.8 11.2',12,12.8],
 ['Credencial','M9 3.4 12 7.2 15 3.4M7.6 7.2H16.4C18 7.2 19 8.2 19 9.8V18C19 19.6 18 20.6 16.4 20.6H7.6C6 20.6 5 19.6 5 18V9.8C5 8.2 6 7.2 7.6 7.2ZM8.6 17.4H15.4',12,12.4],
 ['Estande','M3.6 9H20.4M5.2 9V20.4M18.8 9V20.4M3.6 20.4H20.4M9 20.4V14.8H15V20.4',12,5],
 ['Brinde','M5 7.6H15.6V15.6C15.6 18.2 13.8 20 11.2 20H9.4C6.8 20 5 18.2 5 15.6V7.6ZM15.6 9.8H17C18.8 9.8 19.8 11 19.8 12.6S18.8 15.4 17 15.4H15.6',10.3,13.2]]
};
// As 8 frentes (aprovadas pelo Wilker, 2026-12-08), na ordem do site. cor: só para identificar a frente.
window.FRENTES=[
 ['site','Site','Desenho e programo o site inteiro, do primeiro rascunho ao site no ar.'],
 ['sistemas','Sistemas','O sistema que organiza o negócio por trás do site: pedidos, orçamento, agenda, clientes.'],
 ['ativacao','Ativação','Jogo e tela interativa para evento e ponto de venda.'],
 ['marca','Marca','Logo, cores, ícones e o manual para usar tudo certo.'],
 ['apresentacao','Apresentação','Apresentação de vendas, book e proposta.'],
 ['motion','Motion','Vídeo curto, animação e logo animada.'],
 ['conteudo','Conteúdo','Post, carrossel e stories na identidade da marca.'],
 ['evento','Evento','Convite, credencial, estande e brinde.']];
// Ícone de um item: [nome, traço, sol x, sol y]. O sol fica na cor da frente (--fc).
window.iconeFrente=([nome,d,x,y])=>'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/><circle cx="'+x+'" cy="'+y+'" r="3" style="fill:var(--fc)"/></svg>';
