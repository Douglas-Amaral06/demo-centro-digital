// Dados de exemplo do inventário da gráfica. Tudo fictício.
window.INV_ACESSO = { usuario: "Teste", senha: "Teste@123", nome: "Usuário Teste" };

window.INV_CATS = [
  { id: "papeis", nome: "Papéis", cor: "#1a6cf0", icon: "paper" },
  { id: "lonas", nome: "Lonas e vinis", cor: "#e6197e", icon: "roll" },
  { id: "tintas", nome: "Tintas e toner", cor: "#e0a400", icon: "drop" },
  { id: "acabamento", nome: "Acabamento", cor: "#21a845", icon: "cut" },
  { id: "placas", nome: "Placas e chapas", cor: "#ff7a1a", icon: "board" },
  { id: "displays", nome: "Banners e displays", cor: "#0b0b0d", icon: "flag" },
  { id: "expedicao", nome: "Embalagem e expedição", cor: "#0e8fd6", icon: "box" },
  { id: "brindes", nome: "Brindes personalizáveis", cor: "#7b3fe4", icon: "gift" }
];

// [id, cat, nome, marca, modelo, un, qtd, min, local, descricao, codigo]
window.INV_SEED = [
  [1000, "papeis", "Couché brilho 115g A3+", "Suzano", "Couché 115g 33x48", "Folha", 320, 1000, "Prateleira P1", "Papel para panfleto e folheto. Pacote com 250 folhas.", "7891000100015"],
  [1001, "papeis", "Couché fosco 300g A3+", "Suzano", "Couché 300g 33x48", "Folha", 1850, 800, "Prateleira P1", "Base para cartão de visita, tag e cardápio.", "7891000100022"],
  [1002, "papeis", "Offset 75g A4", "Chamex", "Sulfite 75g", "Resma", 42, 15, "Prateleira P2", "Resma com 500 folhas para impressão do dia a dia.", "7891000100039"],
  [1003, "papeis", "Offset 180g A3", "International Paper", "Offset 180g", "Folha", 640, 300, "Prateleira P2", "Folhinha, convite e encarte.", "7891000100046"],
  [1004, "papeis", "Adesivo vinil branco A3", "Colacril", "Vinil adesivo A3", "Folha", 95, 200, "Prateleira P3", "Etiqueta e adesivo recortado.", "7891000100053"],
  [1005, "papeis", "Papel kraft 240g A3", "Klabin", "Kraft 240g", "Folha", 0, 100, "Prateleira P3", "Tag, embalagem e cardápio rústico.", "7891000100060"],
  [1006, "papeis", "Manta magnética 0,3mm", "Imantec", "Manta 0,3mm", "Metro", 18, 10, "Armário A1", "Ímã de geladeira. Bobina de 62cm.", "7891000100077"],
  [1100, "lonas", "Lona frontlight 440g", "Mactac", "Frontlight 440g 3,20m", "Metro", 64, 40, "Depósito D1", "Banner, faixa e fachada.", "7891000110014"],
  [1101, "lonas", "Lona backlight 510g", "Mactac", "Backlight 510g", "Metro", 9, 15, "Depósito D1", "Painel com iluminação traseira.", "7891000110021"],
  [1102, "lonas", "Vinil adesivo branco brilho", "Oracal", "Oracal 3651 1,27m", "Metro", 12, 20, "Depósito D1", "Adesivação de vitrine e veículo.", "7891000110038"],
  [1103, "lonas", "Vinil perfurado one way", "Avery", "One way 1,37m", "Metro", 25, 10, "Depósito D2", "Vitrine com visão de dentro para fora.", "7891000110045"],
  [1104, "lonas", "Vinil transparente", "Oracal", "Oracal 8300", "Metro", 31, 10, "Depósito D2", "Adesivo para vidro.", "7891000110052"],
  [1200, "tintas", "Toner preto", "Xerox", "Toner Versant K", "Unidade", 4, 2, "Armário A2", "Impressora digital de produção.", "7891000120013"],
  [1201, "tintas", "Toner ciano", "Xerox", "Toner Versant C", "Unidade", 1, 2, "Armário A2", "Impressora digital de produção.", "7891000120020"],
  [1202, "tintas", "Toner magenta", "Xerox", "Toner Versant M", "Unidade", 3, 2, "Armário A2", "Impressora digital de produção.", "7891000120037"],
  [1203, "tintas", "Toner amarelo", "Xerox", "Toner Versant Y", "Unidade", 2, 2, "Armário A2", "Impressora digital de produção.", "7891000120044"],
  [1204, "tintas", "Tinta eco solvente CMYK", "Roland", "ESL5 kit 4 cores", "Kit", 6, 3, "Armário A3", "Plotter de impressão de lona e vinil.", "7891000120051"],
  [1300, "acabamento", "Ilhós latão nº 0", "Metalúrgica Lux", "Ilhós nº 0", "Cento", 34, 10, "Gaveta G1", "Acabamento de banner e lona.", "7891000130012"],
  [1301, "acabamento", "Bobina de laminação fosca", "Prolam", "BOPP fosco 33cm", "Rolo", 3, 4, "Armário A4", "Laminação de cartão e cardápio.", "7891000130029"],
  [1302, "acabamento", "Bobina de laminação brilho", "Prolam", "BOPP brilho 33cm", "Rolo", 5, 4, "Armário A4", "Laminação de cartão e cardápio.", "7891000130036"],
  [1303, "acabamento", "Espiral para encadernação 17mm", "Spiral", "Espiral 17mm", "Pacote", 11, 5, "Gaveta G2", "Apostila e cardápio encadernado.", "7891000130043"],
  [1304, "acabamento", "Lâmina para guilhotina", "Menegotti", "Lâmina 52cm", "Unidade", 2, 1, "Gaveta G3", "Reposição da guilhotina.", "7891000130050"],
  [1400, "placas", "Chapa ACM branco 3mm", "Alucobond", "ACM 1,22x5m", "Chapa", 7, 4, "Depósito D3", "Fachada e letreiro.", "7891000140011"],
  [1401, "placas", "PVC expandido 2mm", "Day Brasil", "PVC 1,22x2,44m", "Chapa", 10, 5, "Depósito D3", "Placa de sinalização e display.", "7891000140028"],
  [1402, "placas", "Acrílico cristal 3mm", "Acrigel", "Acrílico 1x2m", "Chapa", 2, 3, "Depósito D3", "Placa de porta e totem.", "7891000140035"],
  [1500, "displays", "Kit wind banner 3m", "Expo Flex", "Wind 3m com base", "Kit", 3, 4, "Depósito D4", "Mastro, vela e base para enchimento.", "7891000150010"],
  [1501, "displays", "Suporte roll up 85x200", "Expo Flex", "Roll up 85x200", "Unidade", 6, 3, "Depósito D4", "Display retrátil com bolsa.", "7891000150027"],
  [1502, "displays", "Cavalete de madeira", "Marcenaria Bom Fim", "Cavalete 60x90", "Unidade", 4, 2, "Depósito D4", "Cavalete dupla face para calçada.", "7891000150034"],
  [1503, "displays", "Bastão e ponteira para banner", "Expo Flex", "Bastão 1m", "Par", 40, 20, "Gaveta G4", "Acabamento de banner com cordão.", "7891000150041"],
  [1600, "expedicao", "Caixa de papelão 30x20x10", "Embalagens SP", "Caixa P", "Unidade", 120, 50, "Expedição", "Entrega de cartão e panfleto.", "7891000160019"],
  [1601, "expedicao", "Fita adesiva transparente", "Adelbras", "Fita 48mm", "Rolo", 14, 10, "Expedição", "Fechamento de caixas.", "7891000160026"],
  [1602, "expedicao", "Saco plástico 30x40", "Embalagens SP", "Saco PP", "Pacote", 6, 5, "Expedição", "Proteção de impressos na entrega.", "7891000160033"],
  [1700, "brindes", "Caneca de porcelana branca", "Sublimax", "Caneca 325ml", "Unidade", 48, 24, "Armário A5", "Para sublimação.", "7891000170018"],
  [1701, "brindes", "Caneta plástica azul", "Brindes Max", "Caneta clic", "Unidade", 300, 100, "Armário A5", "Para gravação ou tampografia.", "7891000170025"],
  [1702, "brindes", "Ecobag de algodão cru", "Têxtil Sul", "Ecobag 35x40", "Unidade", 0, 20, "Armário A5", "Silk ou transfer.", "7891000170032"]
];

// Itens com foto real de licença livre. Os demais usam ilustração.
window.INV_FOTOS = [1000, 1001, 1002, 1003, 1005, 1200, 1201, 1202, 1203, 1204, 1301, 1302, 1303, 1400, 1401, 1402, 1500, 1600, 1601, 1700, 1701];
window.INV_CREDITOS = {"1000": "Sage Ross (WMF) · CC BY-SA 3.0", "1002": "Sage Ross (WMF) · CC BY-SA 3.0", "1005": "ThrasherDave · CC BY-SA 2.0", "1200": "FairToner · CC BY-SA 4.0", "1201": "Raimond Spekking · CC BY-SA 4.0", "1202": "Raimond Spekking · CC BY-SA 4.0", "1203": "Raimond Spekking · CC BY-SA 4.0", "1204": "Daniel Díez Sanquirce · CC BY-SA 3.0", "1301": "Sachinkothari123 · CC BY-SA 4.0", "1302": "Sachinkothari123 · CC BY-SA 4.0", "1400": "Phoenix7777 · CC BY-SA 4.0", "1401": "Matt Engler · CC BY-SA 4.0", "1402": "Roman Eisele · CC BY-SA 4.0", "1500": "Kenneth  Allen · CC BY-SA 2.0", "1600": "MrBeastRapper · CC BY-SA 4.0", "1700": "Ethan8808 · CC BY-SA 4.0", "1701": "Augustus Binu : flickr · CC BY-SA 3.0"};
