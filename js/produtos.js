// Cardápio do Deck Burguer. Para mudar preço, texto ou foto, edite só este arquivo.
// PROVISÓRIO: os itens abaixo são marcadores até o cliente mandar o cardápio oficial (nomes, ingredientes e preços).
//   "Deck Mali" aparece no Instagram do Deck; os demais são vagas genéricas. preco: 0 aparece como "A definir".
// FOTOS: enquanto um produto não tiver 'foto', o card mostra um ícone. Ao receber a foto, adicionar no item:
//   foto: 'assets/produtos/nome.webp'   (e, se for recorte sem fundo, ajuste: 'recorte')
// Ícone opcional por item: icone: 'burger' | 'combo' | 'batata' | 'bebida' (padrão: combo na categoria combos, burger no resto).
window.CATEGORIAS = [
  { id: 'combos', titulo: 'Combos', sub: 'Burger com acompanhamento (itens a confirmar)' },
  { id: 'burguers', titulo: 'Burguers', sub: 'Burgers artesanais da casa (itens a confirmar)' }
];

var A_CONFIRMAR = 'Ingredientes e preço a confirmar com o Deck Burguer.';

window.PRODUTOS = [
  { id: 'combo-a', categoria: 'combos', nome: 'Combo (nome a definir)', preco: 0, descricao: A_CONFIRMAR },
  { id: 'combo-b', categoria: 'combos', nome: 'Combo (nome a definir)', preco: 0, descricao: A_CONFIRMAR },
  { id: 'deck-mali', categoria: 'burguers', nome: 'Deck Mali', preco: 0, descricao: A_CONFIRMAR },
  { id: 'burger-b', categoria: 'burguers', nome: 'Burger (nome a definir)', preco: 0, descricao: A_CONFIRMAR },
  { id: 'burger-c', categoria: 'burguers', nome: 'Burger (nome a definir)', preco: 0, descricao: A_CONFIRMAR }
];

// WhatsApp da hamburgueria: número ainda não recebido (o Instagram só mostra um link wa.me/message). Trocar quando chegar.
window.WHATSAPP = '5500000000000';
