/* Configuração da demonstração. Troque aqui para cada cliente. */
window.CONFIG = {
  whatsLoja: "5511988240332",     // recebe os pedidos do cardápio (demo)
  whatsGrafica: "5511988240332",  // recebe os pedidos de orçamento
  taxaEntrega: 6,
  loja: "Pizzaria Forno da Vila"
};

const img = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&h=400&q=70`;

window.SEED = [
  { id: 1, cat: "Pizzas salgadas", nome: "Margherita", desc: "Molho de tomate, muçarela, tomate e manjericão fresco.", preco: 49.9, img: img("photo-1574071318508-1cdbab80d002"), on: true, tag: "Mais pedida" },
  { id: 2, cat: "Pizzas salgadas", nome: "Calabresa", desc: "Calabresa fatiada, cebola roxa, muçarela e azeitonas.", preco: 47.9, img: img("photo-1628840042765-356cda07504e"), on: true },
  { id: 3, cat: "Pizzas salgadas", nome: "Frango com catupiry", desc: "Frango desfiado temperado com catupiry original.", preco: 54.9, img: img("photo-1565299624946-b28f40a0ae38"), on: true },
  { id: 4, cat: "Pizzas salgadas", nome: "Pepperoni", desc: "Pepperoni crocante e muçarela gratinada.", preco: 59.9, img: img("photo-1513104890138-7c749659a591"), on: true, tag: "Novidade" },
  { id: 5, cat: "Pizzas salgadas", nome: "Quatro queijos", desc: "Muçarela, provolone, parmesão e gorgonzola.", preco: 57.9, img: img("photo-1594007654729-407eedc4be65"), on: true },
  { id: 6, cat: "Pizzas doces", nome: "Chocolate com morango", desc: "Chocolate ao leite e morangos frescos.", preco: 52.9, img: img("photo-1601924582970-9238bcb495d9"), on: true },
  { id: 7, cat: "Pizzas doces", nome: "Romeu e Julieta", desc: "Goiabada cremosa com muçarela.", preco: 45.9, img: img("photo-1571407970349-bc81e7e96d47"), on: true },
  { id: 8, cat: "Combos", nome: "Combo família", desc: "Duas pizzas grandes salgadas e um refrigerante de 2 litros.", preco: 109.9, img: img("photo-1590947132387-155cc02f3212"), on: true, tag: "Mais em conta" },
  { id: 9, cat: "Bebidas", nome: "Refrigerante 2 litros", desc: "Cola, guaraná ou laranja.", preco: 14, img: img("photo-1622483767028-3f66f32aef97"), on: true },
  { id: 10, cat: "Bebidas", nome: "Suco natural 500 ml", desc: "Laranja, limão ou maracujá.", preco: 11, img: img("photo-1600271886742-f049cd451bba"), on: true }
];

window.PRODUTOS = [
  { nome: "Cartão de visita", art: "card", cor: "var(--blue)", de: "89,90", un: "500 unidades",
    itens: ["Couché 300g", "Frente e verso", "Verniz localizado opcional"],
    qtd: ["500", "1.000", "2.000", "5.000"], opt: ["Só frente (4x0)", "Frente e verso (4x4)", "Com verniz localizado", "Laminação fosca"] },
  { nome: "Panfleto", art: "flyer", cor: "var(--magenta)", de: "149,90", un: "2.500 unidades",
    itens: ["A5, A6 ou 10x14 cm", "Couché 90g ou 115g", "Ideal para delivery e divulgação"],
    qtd: ["1.000", "2.500", "5.000", "10.000"], opt: ["A6 frente", "A5 frente", "A5 frente e verso", "10x14 frente e verso"] },
  { nome: "Banner", art: "banner", cor: "var(--yellow)", de: "79,90", un: "por unidade",
    itens: ["Lona 440g", "Com bastão e cordão", "Tamanho sob medida"],
    qtd: ["1", "2", "5", "10"], opt: ["60x90 cm", "80x120 cm", "100x150 cm", "Tamanho personalizado"] },
  { nome: "Cardápio impresso", art: "menu", cor: "var(--orange)", de: "119,90", un: "20 unidades",
    itens: ["Plastificado ou laminado", "Dobrável ou jogo americano", "Combina com o cardápio digital"],
    qtd: ["20", "50", "100", "500"], opt: ["A4 plastificado", "A3 dobrável", "Jogo americano", "Impresso e digital"] },
  { nome: "Adesivos", art: "sticker", cor: "var(--green)", de: "69,90", un: "100 unidades",
    itens: ["Vinil com corte especial", "Para embalagens e vitrines", "Redondo ou personalizado"],
    qtd: ["100", "250", "500", "1.000"], opt: ["Redondo 5 cm", "Quadrado 5 cm", "Corte especial", "Recorte para vitrine"] },
  { nome: "Wind banner", art: "wind", cor: "var(--blue)", de: "249,90", un: "por unidade",
    itens: ["Haste e base inclusas", "Dupla face opcional", "Ideal para fachada"],
    qtd: ["1", "2", "3", "5"], opt: ["2,5 m", "3,5 m", "Dupla face", "Só a vela (reposição)"] }
];
