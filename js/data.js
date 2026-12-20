/* Configuração da demonstração. Troque aqui para cada cliente. */
window.CONFIG = {
  whats: "5511988240332",          // recebe os pedidos de orçamento
  empresa: "Gráfica Centro Digital"
};

/* Preço por faixa de quantidade: [quantidade, preço total]. Valores ilustrativos. */
window.SEED = [
  { id: "cartao", cat: "Cartões e papelaria", nome: "Cartão de visita", art: "card", on: true, destaque: "Mais pedido",
    desc: "Couché 300g, cantos retos, frente e verso.",
    acab: ["Frente e verso (4x4)", "Só frente (4x0)", "Verniz localizado", "Laminação fosca"],
    faixas: [[500, 89.9], [1000, 129.9], [2000, 219.9], [5000, 449.9]] },
  { id: "panfleto", cat: "Impressos", nome: "Panfleto", art: "flyer", on: true,
    desc: "Couché 115g, ideal para divulgação e delivery.",
    acab: ["A5 frente e verso", "A5 frente", "A6 frente e verso", "10x14 cm frente e verso"],
    faixas: [[1000, 99.9], [2500, 149.9], [5000, 239.9], [10000, 399.9]] },
  { id: "cardapio", cat: "Impressos", nome: "Cardápio", art: "menu", on: true, destaque: "Com QR Code",
    desc: "Plastificado, laminado ou jogo americano. Pode sair com QR Code para o cardápio digital.",
    acab: ["A4 plastificado", "A3 dobrável", "Jogo americano", "Impresso + cardápio digital"],
    faixas: [[20, 119.9], [50, 239.9], [100, 399.9], [500, 1290]] },
  { id: "folhinha", cat: "Impressos", nome: "Folhinha 2027", art: "calendar", on: true, destaque: "Fim de ano",
    desc: "Calendário de bolso ou de parede com a marca do cliente.",
    acab: ["Bolso 7x10 cm", "Parede A4", "Mesa com base"],
    faixas: [[500, 159.9], [1000, 249.9], [2000, 419.9]] },
  { id: "ima", cat: "Brindes", nome: "Ímã de geladeira", art: "magnet", on: true,
    desc: "Manta magnética 0,3 mm com impressão em alta.",
    acab: ["7x5 cm", "9x5 cm", "Corte especial"],
    faixas: [[500, 189.9], [1000, 299.9], [2000, 529.9]] },
  { id: "adesivo", cat: "Adesivos", nome: "Adesivo", art: "sticker", on: true,
    desc: "Vinil com corte especial para embalagens, vitrines e produtos.",
    acab: ["Redondo 5 cm", "Quadrado 5 cm", "Corte especial", "Recorte para vitrine"],
    faixas: [[100, 69.9], [250, 119.9], [500, 189.9], [1000, 319.9]] },
  { id: "graxa", cat: "Adesivos", nome: "Protetor de graxa", art: "door", on: true,
    desc: "Para portas de aço. Protege a fachada e divulga a loja.",
    acab: ["Porta até 3 m", "Porta até 4 m", "Sob medida"],
    faixas: [[1, 189.9], [2, 359.9], [4, 689.9]] },
  { id: "banner", cat: "Comunicação visual", nome: "Banner", art: "banner", on: true,
    desc: "Lona 440g com bastão e cordão.",
    acab: ["60x90 cm", "80x120 cm", "100x150 cm", "Sob medida"],
    faixas: [[1, 79.9], [2, 149.9], [5, 349.9]] },
  { id: "wind", cat: "Comunicação visual", nome: "Wind banner", art: "wind", on: true,
    desc: "Haste e base inclusas, ideal para fachada.",
    acab: ["2,5 m", "3,5 m", "Dupla face"],
    faixas: [[1, 249.9], [2, 479.9], [3, 699.9]] },
  { id: "cavalete", cat: "Comunicação visual", nome: "Cavalete", art: "easel", on: true,
    desc: "Estrutura dobrável com lona dupla face.",
    acab: ["60x90 cm", "80x120 cm"],
    faixas: [[1, 219.9], [2, 419.9]] },
  { id: "comvisual", cat: "Comunicação visual", nome: "Comunicação visual sob medida", art: "facade", on: true, consulta: true, destaque: "Sob consulta",
    desc: "Fachada, placa em ACM, letreiro, adesivação de vitrine e de veículo. Medimos e orçamos.",
    acab: ["Fachada / letreiro", "Placa em ACM", "Adesivação de vitrine", "Adesivação de veículo", "Lona sob medida"],
    faixas: [[1, 0]] },
  { id: "geral", cat: "Tudo em gráfica", nome: "Outro impresso", art: "box", on: true, consulta: true, destaque: "Sob consulta",
    desc: "Tag, etiqueta, envelope, pasta, bloco, talão, convite, caixa. Conte o que precisa.",
    acab: ["Tag / etiqueta", "Bloco / talão", "Envelope / pasta", "Convite", "Embalagem", "Outro"],
    faixas: [[1, 0]] }
];

/* Estoque de materiais: qtd atual, mínimo e unidade */
window.ESTOQUE_SEED = [
  { id: "couche300", nome: "Couché 300g (SRA3)", un: "folhas", qtd: 1800, min: 500 },
  { id: "couche115", nome: "Couché 115g (SRA3)", un: "folhas", qtd: 320, min: 1000 },
  { id: "lona440", nome: "Lona 440g", un: "m²", qtd: 64, min: 30 },
  { id: "vinil", nome: "Vinil adesivo branco", un: "m²", qtd: 12, min: 20 },
  { id: "manta", nome: "Manta magnética 0,3 mm", un: "m²", qtd: 18, min: 10 },
  { id: "bastao", nome: "Kit bastão e cordão", un: "kits", qtd: 25, min: 10 },
  { id: "windbase", nome: "Base e haste de wind banner", un: "kits", qtd: 3, min: 4 },
  { id: "plastif", nome: "Bobina de plastificação", un: "rolos", qtd: 6, min: 2 },
  { id: "tinta", nome: "Tinta eco-solvente (jogo CMYK)", un: "jogos", qtd: 2, min: 1 }
];
window.MOVS_SEED = [
  { hora: "Hoje 08:15", item: "Couché 115g (SRA3)", qtd: -680, obs: "Pedido #1286" },
  { hora: "Ontem 16:40", item: "Lona 440g", qtd: 50, obs: "Entrada: fornecedor" },
  { hora: "Ontem 10:02", item: "Vinil adesivo branco", qtd: -8, obs: "Pedido #1285" }
];

/* Agenda: dia relativo a hoje (0 = hoje) */
window.AGENDA_SEED = [
  { d: 0, h: "10:00", tipo: "Retirada", titulo: "Hamburgueria Brasa retira cardápios", ref: "#1284" },
  { d: 0, h: "15:30", tipo: "Produção", titulo: "Imprimir cartões Studio Bella Nails", ref: "#1286" },
  { d: 1, h: "09:00", tipo: "Instalação", titulo: "Protetor de graxa na Auto Peças Vila Nova", ref: "#1285" },
  { d: 1, h: "14:00", tipo: "Visita técnica", titulo: "Medir fachada, Mercadinho Bom Preço", ref: "" },
  { d: 2, h: "11:00", tipo: "Entrega", titulo: "Panfletos da Padaria Pão Nosso", ref: "#1287" },
  { d: 4, h: "16:00", tipo: "Produção", titulo: "Folhinhas 2027, lote de clientes", ref: "" }
];

/* Pedidos de exemplo para o painel */
window.PEDIDOS_SEED = [
  { n: 1287, cliente: "Padaria Pão Nosso", itens: "1.000 panfletos A5 frente e verso", total: 99.9, status: 0, hora: "09:12" },
  { n: 1286, cliente: "Studio Bella Nails", itens: "500 cartões de visita, verniz localizado", total: 89.9, status: 1, hora: "08:40" },
  { n: 1285, cliente: "Auto Peças Vila Nova", itens: "2 protetores de graxa até 3 m", total: 359.9, status: 1, hora: "Ontem" },
  { n: 1284, cliente: "Hamburgueria Brasa", itens: "50 cardápios A3 dobráveis + digital", total: 239.9, status: 2, hora: "Ontem" },
  { n: 1283, cliente: "Mercadinho Bom Preço", itens: "1 wind banner 3,5 m", total: 249.9, status: 3, hora: "17/12" }
];
window.STATUS = ["Novo orçamento", "Em produção", "Pronto para retirar", "Entregue"];
