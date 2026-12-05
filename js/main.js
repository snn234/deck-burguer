/* Ícones dos produtos sem foto (provisório, até chegarem as fotos do cliente). SVG fixo, sem dados de fora. */
window.ICONES_PRODUTO = (function () {
  var a = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var burger = '<path d="M10 29c0-10 9.8-17 22-17s22 7 22 17z"/><path d="M25 19.5h.01M32 17.5h.01M39 19.5h.01"/><path d="M8 35.5c3.2 0 3.2 3 6.4 3s3.2-3 6.4-3 3.2 3 6.4 3 3.2-3 6.4-3 3.2 3 6.4 3 3.2-3 6.4-3 3.2 3 6.4 3 3.2-3 6.4-3"/><rect x="9" y="42" width="46" height="6.5" rx="3.25"/><path d="M11 53h42c0 3.3-2.7 5-6 5H17c-3.3 0-6-1.7-6-5z"/>';
  var batata = '<path d="M18 28l3.6 28h20.8L46 28"/><path d="M18 28c4.6 3.6 9.3 5.4 14 5.4s9.4-1.8 14-5.4"/><path d="M23 27.5L21 11M28.5 30V7M34.5 30V9M40.5 27.5L43 12"/>';
  var bebida = '<path d="M18 20h28l-3.4 36.2a3 3 0 0 1-3 2.8H24.4a3 3 0 0 1-3-2.8z"/><path d="M16 20h32"/><path d="M35 20l4-14h7"/><path d="M20 32h24"/>';
  var aneis = '<ellipse cx="22" cy="36" rx="14" ry="9"/><ellipse cx="22" cy="36" rx="6" ry="3.5"/><ellipse cx="42" cy="26" rx="14" ry="9"/><ellipse cx="42" cy="26" rx="6" ry="3.5"/><path d="M10 50c8 4 36 4 44 0"/>';
  var petisco = '<rect x="10" y="30" width="14" height="14" rx="3"/><rect x="28" y="24" width="14" height="14" rx="3"/><rect x="40" y="38" width="14" height="14" rx="3"/><path d="M8 56h48"/><path d="M47 12c4 2 5 6 3 9"/>';
  var lata = '<path d="M21 12h22l2 6v34l-2 6H21l-2-6V18z"/><path d="M19 18h26M19 52h26"/><path d="M28 9h8"/><path d="M26 30h12M26 38h12"/>';
  var agua = '<path d="M27 6h10v6l4 6v38a3 3 0 0 1-3 3H26a3 3 0 0 1-3-3V18l4-6z"/><path d="M23 28h18M23 46h18"/>';
  var cerveja = '<path d="M14 18h28v38a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z"/><path d="M42 26h5a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-5"/><path d="M14 18c0-5 4-8 8-8 2-3 9-3 11 0 4 0 9 3 9 8"/><path d="M22 28v22M30 28v22"/>';
  var drink = '<path d="M12 12h40L32 36z"/><path d="M32 36v18M22 56h20"/><path d="M38 12l8-8"/><circle cx="44" cy="18" r="4"/>';
  var shake = '<path d="M19 24h26l-3.5 32a3 3 0 0 1-3 2.6h-13a3 3 0 0 1-3-2.6z"/><path d="M17 24h30"/><path d="M20 24c0-6 5-10 12-10s12 4 12 10"/><path d="M30 14c0-3 2-5 5-5"/><path d="M36 14l5-10"/><path d="M22 36h20"/>';
  var I = {};
  [['burger', burger], ['batata', batata], ['bebida', bebida], ['aneis', aneis], ['petisco', petisco], ['lata', lata], ['agua', agua], ['cerveja', cerveja], ['drink', drink], ['shake', shake]]
    .forEach(function (x) { I[x[0]] = a + x[1] + '</svg>'; });
  return I;
})();
window.iconeDoProduto = function (p) {
  var I = window.ICONES_PRODUTO;
  var cat = (window.CATEGORIAS || []).filter(function (c) { return c.id === p.categoria; })[0];
  return I[p.icone] || (cat && I[cat.icone]) || I.burger;
};

(function () {
  'use strict';

  /* ---------- Indicador de funcionamento (horário de Belém/Portel, UTC-3) ----------
     Instagram do cliente: terça a domingo, 17h às 23h05 (fecha segunda). CONFIRMAR com o cliente. */
  var status = document.getElementById('status');
  if (status) {
    var agora = new Date(Date.now() - 3 * 3600 * 1000); // relógio de Belém
    var dia = agora.getUTCDay(), min = agora.getUTCHours() * 60 + agora.getUTCMinutes();
    var abre = 17 * 60, fecha = 23 * 60 + 5;
    if (dia !== 1 && min >= abre && min < fecha) {
      status.textContent = 'Aberto agora · até 23h05';
      status.classList.add('is-aberto');
    } else {
      var hoje = dia !== 1 && min < abre;
      status.textContent = 'Fechado agora · abre ' + (hoje ? 'hoje' : (dia === 0 ? 'terça' : 'amanhã')) + ' às 17h';
      status.classList.add('is-fechado');
    }
  }

  /* ---------- Cardápio e sacola ---------- */
  var PRODUTOS = window.PRODUTOS || [];
  var CATEGORIAS = window.CATEGORIAS || [];
  var sacola = {}; // id -> quantidade

  var totalTexto = function (t) { return t.semPreco ? 'A confirmar' : fmt(t.valor); };
  var fmt = function (v) {
    return 'R$ ' + v.toFixed(2).replace('.', ',');
  };
  // preço 0 = ainda não definido (cardápio provisório)
  var precoItem = function (p, q) { return p.preco ? fmt(p.preco * (q || 1)) : 'A definir'; };
  var porId = function (id) {
    return PRODUTOS.filter(function (p) { return p.id === id; })[0];
  };
  var el = function (tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };

  var raiz = document.getElementById('produtos');
  var barra = document.getElementById('barra-sacola');
  var barraTxt = document.getElementById('barra-sacola-texto');
  var dialogo = document.getElementById('sacola');
  var listaSacola = document.getElementById('sacola-lista');
  var totalSacola = document.getElementById('sacola-total');
  var form = document.getElementById('sacola-form');

  function totais() {
    var itens = 0, valor = 0, semPreco = false;
    Object.keys(sacola).forEach(function (id) {
      var p = porId(id);
      if (!p) return;
      itens += sacola[id];
      valor += sacola[id] * (p.preco || 0);
      if (!p.preco) semPreco = true;
    });
    return { itens: itens, valor: valor, semPreco: semPreco };
  }

  function mudar(id, delta, semFoco) {
    var ativo = document.activeElement;
    var rotulo = ativo && ativo.getAttribute && ativo.getAttribute('aria-label');
    var naSacola = !!(ativo && ativo.closest && ativo.closest('#sacola-lista'));
    var n = (sacola[id] || 0) + delta;
    if (n <= 0) delete sacola[id]; else sacola[id] = Math.min(n, 20);
    atualizar();
    if (semFoco) return; // clique vindo da hero: o foco fica onde está
    // os botões são recriados: devolve o foco ao botão equivalente (teclado e leitor de tela)
    var area = naSacola ? listaSacola : document.querySelector('.produto[data-id="' + id + '"]');
    if (!area) return;
    var alvo = null;
    if (rotulo) {
      area.querySelectorAll('button').forEach(function (b) {
        if (b.getAttribute('aria-label') === rotulo) alvo = b;
      });
    }
    if (!alvo) alvo = area.querySelector('.stepper__btn:last-child') || area.querySelector('.produto__acao button');
    if (!naSacola && !alvo) return;
    if (alvo) alvo.focus();
  }

  function stepper(id, rotulo) {
    var box = el('div', 'stepper');
    var menos = el('button', 'stepper__btn', '−');
    menos.type = 'button';
    menos.setAttribute('aria-label', 'Tirar um ' + rotulo);
    menos.addEventListener('click', function () { mudar(id, -1); });
    var qtd = el('span', 'stepper__qtd', String(sacola[id] || 0));
    qtd.setAttribute('aria-live', 'polite');
    var mais = el('button', 'stepper__btn', '+');
    mais.type = 'button';
    mais.setAttribute('aria-label', 'Adicionar mais um ' + rotulo);
    mais.addEventListener('click', function () { mudar(id, 1); });
    box.append(menos, qtd, mais);
    return box;
  }

  var CESTA = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10h17l-1.6 8.6a2 2 0 0 1-2 1.6H7.1a2 2 0 0 1-2-1.6L3.5 10z"/><path d="M8 10l3-6M16 10l-3-6M9.5 13.5v3.5M14.5 13.5v3.5"/></svg>';

  function cartao(p) {
    var recorte = p.ajuste === 'recorte';
    var art = el('article', 'produto' + (p.destaque ? ' produto--destaque' : ''));
    art.dataset.id = p.id;
    var c = el('div', 'cartao');

    var fig;
    if (p.foto) {
      fig = el('div', 'cartao__foto ' + (recorte ? 'cartao__foto--recorte' : 'cartao__foto--moldura'));
      var img = el('img');
      img.src = p.foto;
      img.width = recorte ? 560 : 480; img.height = recorte ? 374 : 320;
      img.loading = 'lazy';
      img.alt = p.nome + ' do Deck Burguer';
      fig.append(img);
    } else {
      // sem foto ainda: ícone no lugar (some sozinho quando o item ganhar 'foto' em produtos.js)
      fig = el('div', 'cartao__foto cartao__foto--icone');
      fig.innerHTML = window.iconeDoProduto(p);
    }

    var rod = el('div', 'cartao__rodape');
    rod.append(el('p', 'produto__desc', p.descricao), el('div', 'produto__acao'));
    c.append(fig, el('p', 'cartao__preco', precoItem(p)), el('h4', 'produto__nome', p.nome), rod);
    art.append(c);
    return art;
  }

  function renderAcao(art) {
    var p = porId(art.dataset.id);
    var acao = art.querySelector('.produto__acao');
    acao.textContent = '';
    art.classList.toggle('produto--ativo', !!sacola[p.id]);
    if (sacola[p.id]) {
      acao.append(stepper(p.id, p.nome));
    } else {
      var b = el('button', 'cesta');
      b.type = 'button';
      b.innerHTML = CESTA; // SVG fixo, sem dados de fora
      b.setAttribute('aria-label', 'Adicionar ' + p.nome + ' ao pedido');
      b.addEventListener('click', function () { mudar(p.id, 1); });
      acao.append(b);
    }
  }

  function montar() {
    if (!raiz) return;
    var abas = document.getElementById('abas-cardapio');
    if (abas) CATEGORIAS.forEach(function (c) {
      var a = el('a', null, c.titulo);
      a.href = '#' + c.id;
      abas.append(a);
    });
    CATEGORIAS.forEach(function (c) {
      var sec = el('div', 'grupo');
      sec.id = c.id;
      var h = el('div', 'grupo__cab');
      h.append(el('h3', 'grupo__titulo', c.titulo), el('p', 'grupo__sub', c.sub));
      if (c.aviso) h.append(el('p', 'grupo__aviso', c.aviso));
      var grade = el('div', 'grade');
      PRODUTOS.filter(function (p) { return p.categoria === c.id; })
        .forEach(function (p) { grade.append(cartao(p)); });
      sec.append(h, grade);
      raiz.append(sec);
    });
  }

  function renderSacola() {
    listaSacola.textContent = '';
    Object.keys(sacola).forEach(function (id) {
      var p = porId(id);
      var li = el('li', 'sacola__item');
      var info = el('div', 'sacola__info');
      info.append(el('strong', null, p.nome), el('span', null, precoItem(p, sacola[id])));
      li.append(info, stepper(id, p.nome));
      listaSacola.append(li);
    });
    totalSacola.textContent = totalTexto(totais());
  }

  function atualizar() {
    document.querySelectorAll('.produto').forEach(renderAcao);
    document.querySelectorAll('[data-add]').forEach(function (b) {
      var q = sacola[b.dataset.add] || 0;
      b.querySelector('.btn__txt').textContent = q ? 'No pedido (' + q + ')' : 'Adicionar';
    });
    var t = totais();
    var qtdTopo = document.getElementById('carrinho-qtd');
    if (qtdTopo) { qtdTopo.textContent = t.itens; qtdTopo.hidden = !t.itens; }
    if (t.itens > 0) {
      barra.hidden = false;
      barraTxt.textContent = 'Ver pedido · ' + t.itens + (t.itens === 1 ? ' item' : ' itens') + (t.semPreco ? '' : ' · ' + fmt(t.valor));
      document.body.classList.add('com-barra');
    } else {
      barra.hidden = true;
      document.body.classList.remove('com-barra');
      if (dialogo && dialogo.open) dialogo.close();
    }
    if (dialogo && dialogo.open) renderSacola();
  }

  function mensagem(dados) {
    var linhas = ['Olá! Quero fazer um pedido pelo site:', ''];
    Object.keys(sacola).forEach(function (id) {
      var p = porId(id);
      linhas.push(sacola[id] + 'x ' + p.nome + ' — ' + precoItem(p, sacola[id]));
    });
    var t = totais(), entrega = dados.tipo === 'Entrega';
    linhas.push('', 'Total dos itens: ' + (t.semPreco ? 'a confirmar' : fmt(t.valor) + (entrega ? ' (sem a taxa de entrega)' : '')), '');
    linhas.push('Como receber: ' + dados.tipo);
    linhas.push('Nome: ' + dados.nome);
    if (entrega) {
      linhas.push('Endereço: ' + dados.endereco);
      if (dados.ref) linhas.push('Ponto de referência: ' + dados.ref);
    }
    if (dados.obs) linhas.push('Observações: ' + dados.obs);
    return linhas.join('\n');
  }

  if (barra && dialogo) {
    barra.addEventListener('click', function () {
      renderSacola();
      dialogo.showModal();
    });
    dialogo.querySelector('[data-fechar]').addEventListener('click', function () { dialogo.close(); });
    var camposEntrega = document.getElementById('campos-entrega');
    var avisoRetirada = document.getElementById('aviso-retirada');
    var campoEnd = document.getElementById('f-end');
    form.querySelectorAll('input[name="tipo"]').forEach(function (r) {
      r.addEventListener('change', function () {
        var entrega = form.querySelector('input[name="tipo"]:checked').value === 'Entrega';
        camposEntrega.hidden = !entrega;
        avisoRetirada.hidden = entrega;
        campoEnd.required = entrega;
      });
    });
    dialogo.addEventListener('click', function (e) { if (e.target === dialogo) dialogo.close(); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!totais().itens) return;
      var f = new FormData(form);
      var texto = mensagem({
        tipo: String(f.get('tipo') || 'Entrega'),
        nome: String(f.get('nome') || '').trim(),
        endereco: String(f.get('endereco') || '').trim(),
        ref: String(f.get('ref') || '').trim(),
        obs: String(f.get('obs') || '').trim()
      });
      var url = 'https://wa.me/' + window.WHATSAPP + '?text=' + encodeURIComponent(texto);
      window.open(url, '_blank', 'noopener');
    });
  }

  document.querySelectorAll('[data-add]').forEach(function (b) {
    b.addEventListener('click', function () { mudar(b.dataset.add, 1, true); });
  });

  montar();
  atualizar();

  /* ---------- Menu do topo: destaca a seção que está na tela ---------- */
  var links = document.querySelectorAll('.topo__links a');
  if (links.length && 'IntersectionObserver' in window) {
    var alvos = [];
    links.forEach(function (a) {
      var href = a.getAttribute('href');
      if (href.charAt(0) !== '#') return;
      var s = document.querySelector(href);
      if (s) alvos.push({ a: a, s: s });
    });
    var marcar = function (a) {
      links.forEach(function (l) { l.removeAttribute('aria-current'); });
      a.setAttribute('aria-current', 'true');
    };
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        alvos.forEach(function (x) { if (x.s === e.target) marcar(x.a); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    alvos.forEach(function (x) { io.observe(x.s); });
    marcar(links[0]);
  }
})();

/* ---------- Detalhes: topo com sombra ao rolar, entrada dos cards, pulo da barra do pedido ---------- */
(function () {
  'use strict';
  var topo = document.querySelector('.topo');
  if (topo) {
    var rolar = function () {
      topo.classList.toggle('topo--rolou', window.scrollY > 8);
    };
    window.addEventListener('scroll', rolar, { passive: true });
    rolar();
  }

  var movimento = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (movimento && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-vis'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    document.querySelectorAll('.produto').forEach(function (p, i) {
      p.classList.add('revelar');
      p.style.transitionDelay = (i % 2) * 70 + 'ms';
      io.observe(p);
    });
    var cab = document.querySelector('.compra__cab');
    if (cab) io.observe(cab);
  }

  // barra do pedido dá um pulinho quando o total de itens muda
  var barra = document.getElementById('barra-sacola');
  var texto = document.getElementById('barra-sacola-texto');
  if (barra && texto && movimento && 'MutationObserver' in window) {
    new MutationObserver(function () {
      barra.classList.remove('bump');
      void barra.offsetWidth;
      barra.classList.add('bump');
    }).observe(texto, { childList: true, characterData: true, subtree: true });
  }
})();

/* ---------- Topo: menu de três linhas e botão do carrinho ---------- */
(function () {
  'use strict';
  var topo = document.querySelector('.topo');
  var botao = document.getElementById('botao-menu');
  var painel = document.getElementById('menu-links');
  if (!topo || !botao || !painel) return;
  function definir(aberto) {
    topo.classList.toggle('topo--menu', aberto);
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  }
  botao.addEventListener('click', function (e) { e.stopPropagation(); definir(!topo.classList.contains('topo--menu')); });
  painel.addEventListener('click', function (e) { if (e.target.closest('a')) definir(false); });
  document.addEventListener('click', function (e) { if (!topo.contains(e.target)) definir(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { definir(false); } });

  // carrinho: com itens abre o pedido; vazio leva ao cardápio
  var carrinho = document.getElementById('botao-carrinho');
  if (carrinho) carrinho.addEventListener('click', function () {
    var barra = document.getElementById('barra-sacola');
    if (barra && !barra.hidden) barra.click();
    else document.getElementById('cardapio').scrollIntoView({ behavior: 'smooth' });
  });
})();

/* ---------- Hero: profundidade com o mouse (computador) e com a rolagem ----------
   Grava --mx/--my (-1 a 1, suavizados) e --sy (rolagem) no palco; o CSS move cada camada na proporção dela. */
(function () {
  'use strict';
  var palco = document.querySelector('.hero__palco');
  if (!palco || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var mx = 0, my = 0, tx = 0, ty = 0, raf = 0;
  function passo() {
    tx += (mx - tx) * 0.07; ty += (my - ty) * 0.07;
    palco.style.setProperty('--mx', tx.toFixed(4));
    palco.style.setProperty('--my', ty.toFixed(4));
    raf = (Math.abs(mx - tx) > 0.001 || Math.abs(my - ty) > 0.001) ? requestAnimationFrame(passo) : 0;
  }
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      if (window.scrollY > window.innerHeight) return; // hero fora da tela: não gasta processamento
      mx = e.clientX / window.innerWidth * 2 - 1;
      my = e.clientY / window.innerHeight * 2 - 1;
      if (!raf) raf = requestAnimationFrame(passo);
    }, { passive: true });
  }
  var rolando = 0;
  window.addEventListener('scroll', function () {
    if (rolando) return;
    rolando = requestAnimationFrame(function () {
      rolando = 0;
      palco.style.setProperty('--sy', Math.min(window.scrollY / window.innerHeight, 1.2).toFixed(3));
    });
  }, { passive: true });
})();

/* ---------- Foto do produto: abre ao clicar no card (nome, preço, descrição e botão de adicionar) ---------- */
(function () {
  'use strict';
  var raiz = document.getElementById('produtos');
  var dlg = document.getElementById('foto-produto');
  if (!raiz || !dlg) return;
  var img = document.getElementById('fp-img');
  var atual = null;
  // teclado: a foto de cada card abre com Enter ou espaço
  raiz.querySelectorAll('.cartao__foto:not(.cartao__foto--icone)').forEach(function (f) {
    f.tabIndex = 0; f.setAttribute('role', 'button');
    f.setAttribute('aria-label', 'Ver foto de ' + (f.querySelector('img') ? f.querySelector('img').alt : 'produto'));
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); } });
  });
  raiz.addEventListener('click', function (e) {
    var card = e.target.closest('.produto');
    if (!card || e.target.closest('.produto__acao')) return;
    var p = (window.PRODUTOS || []).filter(function (x) { return x.id === card.dataset.id; })[0];
    if (!p) return;
    var cat = (window.CATEGORIAS || []).filter(function (x) { return x.id === p.categoria; })[0];
    atual = card;
    var icone = document.getElementById('fp-icone');
    if (p.foto) {
      img.hidden = false; icone.hidden = true;
      img.src = p.fotoG || p.foto;
      img.alt = p.nome + ' do Deck Burguer';
    } else {
      img.hidden = true; img.removeAttribute('src');
      icone.hidden = false; icone.innerHTML = window.iconeDoProduto(p);
    }
    document.getElementById('fp-cat').textContent = cat ? cat.titulo + ' · ' + cat.sub : '';
    document.getElementById('fp-nome').textContent = p.nome;
    document.getElementById('fp-preco').textContent = p.preco ? 'R$ ' + p.preco.toFixed(2).replace('.', ',') : 'A definir';
    document.getElementById('fp-desc').textContent = p.descricao;
    dlg.showModal();
  });
  dlg.querySelector('[data-fechar-foto]').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  document.getElementById('fp-add').addEventListener('click', function () {
    var alvo = atual && (atual.querySelector('.cesta') || atual.querySelector('.stepper__btn:last-child'));
    if (alvo) alvo.click();
    dlg.close();
  });
})();
