// Cardápio do Deck Burguer. Para mudar preço, texto ou foto, edite só este arquivo.
// PROVISÓRIO: nomes e descrições criados pela agência (05/12/2026) para montar o site; trocar pelo cardápio oficial.
//   Reais, vistos no Instagram do Deck: Deck Black (burger da hero), Deck Mali e milk shakes.
//   PREÇOS FICTÍCIOS (05/12/2026), só para a prévia: trocar pelos preços reais do Deck. preco: 0 aparece como "A definir".
//   FOTOS DOS BURGERS PROVISÓRIAS (imagens da internet enviadas pelo Neto, sem licença): trocar pelas fotos do Deck antes da entrega.
// FOTOS: enquanto um produto não tiver 'foto', o card mostra um ícone. Ao receber a foto, adicionar no item:
//   foto: 'assets/produtos/nome.webp'   (e, se for recorte sem fundo, ajuste: 'recorte')
// Ícones: burger, batata, aneis, petisco, bebida, lata, agua, shake (padrão vem da categoria).
// Entradas e Milk shakes removidas do cardápio (05/12/2026, pedido do Neto); os ícones continuam prontos caso voltem.
window.CATEGORIAS = [
  { id: 'burguers', titulo: 'Burguers', icone: 'burger' },
  { id: 'bebidas', titulo: 'Bebidas', icone: 'bebida' }
];

window.PRODUTOS = [
  // Burguers (fotos recortadas, sem fundo, em assets/produtos/)
  { id: 'deck-black', categoria: 'burguers', nome: 'Deck Black', preco: 34.90, destaque: true,
    foto: 'assets/produtos/burger-2.webp', ajuste: 'recorte',
    descricao: 'O destaque da casa: blend no pão brioche, bacon, cebola caramelizada e molho cremoso de queijo.' },
  { id: 'deck-mali', categoria: 'burguers', nome: 'Deck Mali', preco: 29.90,
    foto: 'assets/produtos/burger-1.webp', ajuste: 'recorte',
    descricao: 'Blend suculento no pão brioche com cheddar, tomate, cebola roxa, picles e alface.' },
  { id: 'deck-classico', categoria: 'burguers', nome: 'Deck Clássico', preco: 24.90,
    foto: 'assets/produtos/burger-6.webp', ajuste: 'recorte',
    descricao: 'Pão com gergelim, blend, queijo, cebola roxa, tomate, alface e ketchup da casa.' },
  { id: 'deck-duplo', categoria: 'burguers', nome: 'Deck Duplo', preco: 36.90,
    foto: 'assets/produtos/burger-4.webp', ajuste: 'recorte',
    descricao: 'Dois blends, cheddar em dobro, tomate e alface no pão brioche.' },
  { id: 'deck-costela', categoria: 'burguers', nome: 'Deck Costela', preco: 39.90,
    foto: 'assets/produtos/burger-5.webp', ajuste: 'recorte',
    descricao: 'Costela desfiada no pão brioche, picles, tomate e alface.' },
  { id: 'deck-monstro', categoria: 'burguers', nome: 'Deck Monstro', preco: 44.90,
    foto: 'assets/produtos/burger-3.webp', ajuste: 'recorte',
    descricao: 'Frango grelhado, dois blends, bacon, cheddar, tomate, cebola e alface. Pra quem chega com fome de verdade.' },

  // Bebidas (fotos das marcas recortadas, em assets/produtos/)
  { id: 'coca-lata', categoria: 'bebidas', nome: 'Coca-Cola lata', preco: 6.00, icone: 'lata',
    foto: 'assets/produtos/coca.webp', ajuste: 'recorte',
    descricao: 'Coca-Cola Sabor Original, lata de 350 ml, bem gelada.' },
  { id: 'guarana-lata', categoria: 'bebidas', nome: 'Guaraná Antarctica lata', preco: 5.50, icone: 'lata',
    foto: 'assets/produtos/guarana.webp', ajuste: 'recorte',
    descricao: 'Guaraná Antarctica, lata de 350 ml, bem gelado.' },
  { id: 'pepsi-lata', categoria: 'bebidas', nome: 'Pepsi lata', preco: 5.50, icone: 'lata',
    foto: 'assets/produtos/pepsi.webp', ajuste: 'recorte',
    descricao: 'Pepsi, lata de 350 ml, bem gelada.' },
  { id: 'agua', categoria: 'bebidas', nome: 'Água Crystal', preco: 4.00, icone: 'agua',
    foto: 'assets/produtos/agua.webp', ajuste: 'recorte',
    descricao: 'Água mineral sem gás, garrafa de 500 ml.' }
];

// WhatsApp da hamburgueria: número ainda não recebido (o Instagram só mostra um link wa.me/message). Trocar quando chegar.
window.WHATSAPP = '5500000000000';
