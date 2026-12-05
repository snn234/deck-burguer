// Cardápio do Deck Burguer. Para mudar preço, texto ou foto, edite só este arquivo.
// PROVISÓRIO: nomes e descrições criados pela agência (05/12/2026) para montar o site; trocar pelo cardápio oficial.
//   Reais, vistos no Instagram do Deck: Deck Black (burger da hero), Deck Mali, cervejas artesanais, drinks e milk shakes.
//   preco: 0 aparece como "A definir" (o total vira "a confirmar" no pedido).
// FOTOS: enquanto um produto não tiver 'foto', o card mostra um ícone. Ao receber a foto, adicionar no item:
//   foto: 'assets/produtos/nome.webp'   (e, se for recorte sem fundo, ajuste: 'recorte')
// Ícones: burger, batata, aneis, petisco, bebida, lata, agua, cerveja, drink, shake (padrão vem da categoria).
window.CATEGORIAS = [
  { id: 'entradas', titulo: 'Entradas', sub: 'Pra abrir o apetite e dividir com a galera', icone: 'batata' },
  { id: 'burguers', titulo: 'Burguers', sub: 'Artesanais, no pão brioche', icone: 'burger' },
  { id: 'bebidas', titulo: 'Bebidas', sub: 'Tudo bem gelado', icone: 'bebida' },
  { id: 'drinks', titulo: 'Drinks e cervejas', sub: 'Pra acompanhar o burger', icone: 'drink',
    aviso: 'Venda proibida para menores de 18 anos. Se beber, não dirija.' },
  { id: 'shakes', titulo: 'Milk shakes', sub: 'Cremosos, pra fechar com chave de ouro', icone: 'shake' }
];

window.PRODUTOS = [
  // Entradas
  { id: 'batata-da-casa', categoria: 'entradas', nome: 'Batata da Casa', preco: 0,
    descricao: 'Batata frita crocante, temperada na hora.' },
  { id: 'batata-cheddar-bacon', categoria: 'entradas', nome: 'Batata Cheddar e Bacon', preco: 0,
    descricao: 'Batata frita coberta com cheddar cremoso e bacon crocante.' },
  { id: 'onion-rings', categoria: 'entradas', nome: 'Onion Rings', preco: 0, icone: 'aneis',
    descricao: 'Anéis de cebola empanados, sequinhos e crocantes.' },
  { id: 'dadinho-tapioca', categoria: 'entradas', nome: 'Dadinho de Tapioca', preco: 0, icone: 'petisco',
    descricao: 'Dadinhos de tapioca com queijo coalho e molho agridoce.' },

  // Burguers
  { id: 'deck-black', categoria: 'burguers', nome: 'Deck Black', preco: 0, destaque: true,
    descricao: 'O destaque da casa: blend no pão brioche, bacon, cebola caramelizada e molho cremoso de queijo.' },
  { id: 'deck-mali', categoria: 'burguers', nome: 'Deck Mali', preco: 0,
    descricao: 'Blend suculento no pão brioche com queijo derretido e molho especial da casa.' },
  { id: 'deck-classico', categoria: 'burguers', nome: 'Deck Clássico', preco: 0,
    descricao: 'Blend, queijo, alface, tomate e maionese da casa.' },
  { id: 'deck-cheddar-bacon', categoria: 'burguers', nome: 'Deck Cheddar Bacon', preco: 0,
    descricao: 'Blend, cheddar cremoso e bacon em fatias.' },
  { id: 'deck-duplo', categoria: 'burguers', nome: 'Deck Duplo', preco: 0,
    descricao: 'Dois blends, queijo em dobro e molho da casa.' },
  { id: 'deck-chicken', categoria: 'burguers', nome: 'Deck Chicken', preco: 0,
    descricao: 'Frango empanado crocante, queijo, alface e maionese temperada.' },

  // Bebidas
  { id: 'refri-lata', categoria: 'bebidas', nome: 'Refrigerante lata', preco: 0, icone: 'lata',
    descricao: '350 ml. Pergunte os sabores disponíveis.' },
  { id: 'refri-1l', categoria: 'bebidas', nome: 'Refrigerante 1 litro', preco: 0,
    descricao: 'Pra dividir na mesa. Pergunte os sabores disponíveis.' },
  { id: 'suco-natural', categoria: 'bebidas', nome: 'Suco natural', preco: 0,
    descricao: 'Feito na hora. Sabores do dia, incluindo frutas da região.' },
  { id: 'cha-gelado', categoria: 'bebidas', nome: 'Chá gelado de limão', preco: 0,
    descricao: 'Chá gelado com limão e bastante gelo.' },
  { id: 'agua', categoria: 'bebidas', nome: 'Água mineral', preco: 0, icone: 'agua',
    descricao: 'Com ou sem gás.' },

  // Drinks e cervejas (venda só para maiores de 18)
  { id: 'cerveja-long-neck', categoria: 'drinks', nome: 'Cerveja long neck', preco: 0, icone: 'cerveja',
    descricao: 'Bem gelada. Pergunte as marcas disponíveis.' },
  { id: 'cerveja-artesanal', categoria: 'drinks', nome: 'Cerveja artesanal', preco: 0, icone: 'cerveja',
    descricao: 'Rótulos artesanais selecionados. Consulte a carta do dia.' },
  { id: 'caipirinha', categoria: 'drinks', nome: 'Caipirinha', preco: 0,
    descricao: 'Limão, açúcar e cachaça. Também com outras frutas.' },
  { id: 'gin-tonica', categoria: 'drinks', nome: 'Gin tônica', preco: 0,
    descricao: 'Gin, água tônica, gelo e especiarias.' },
  { id: 'drink-tudo-passa', categoria: 'drinks', nome: 'Drink Tudo Passa', preco: 0,
    descricao: 'O drink da casa, inspirado no nosso neon: tudo passa, menos a fome.' },

  // Milk shakes
  { id: 'shake-chocolate', categoria: 'shakes', nome: 'Shake de Chocolate', preco: 0,
    descricao: 'Sorvete de chocolate batido, chantilly e calda.' },
  { id: 'shake-morango', categoria: 'shakes', nome: 'Shake de Morango', preco: 0,
    descricao: 'Sorvete de morango batido, chantilly e calda de frutas vermelhas.' },
  { id: 'shake-ovomaltine', categoria: 'shakes', nome: 'Shake de Ovomaltine', preco: 0,
    descricao: 'Sorvete de baunilha batido com Ovomaltine crocante.' },
  { id: 'shake-doce-de-leite', categoria: 'shakes', nome: 'Shake de Doce de Leite', preco: 0,
    descricao: 'Sorvete batido com doce de leite e chantilly.' }
];

// WhatsApp da hamburgueria: número ainda não recebido (o Instagram só mostra um link wa.me/message). Trocar quando chegar.
window.WHATSAPP = '5500000000000';
