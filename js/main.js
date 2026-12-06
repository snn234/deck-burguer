/* Ícones dos produtos sem foto (provisório, até chegarem as fotos do cliente). SVG fixo, sem dados de fora. */
window.ICONES_PRODUTO = (function () {
  // Traço simples e uniforme (grade 24x24), sem sombra nem brilho.
  var a = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var burger = '<path d="M4 11c0-3.6 3.6-6 8-6s8 2.4 8 6z"/><path d="M3 14.5h18"/><path d="M5 18h14v.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5z"/>';
  var batata = '<path d="M6 10h12l-1.5 10h-9z"/><path d="M8.5 10V5M11 10V3.5M13.5 10V4.5M16 10V6"/>';
  var bebida = '<path d="M7 8h10l-1 12H8z"/><path d="M12 8l1.5-5H16"/>';
  var aneis = '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3"/>';
  var petisco = '<rect x="4" y="13" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13" width="6.5" height="6.5" rx="1.2"/><rect x="8.75" y="4.5" width="6.5" height="6.5" rx="1.2"/>';
  var lata = '<rect x="7" y="3.5" width="10" height="17" rx="2"/><path d="M7 7h10M7 17h10"/>';
  var agua = '<path d="M10 3h4v3l2 3v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3z"/><path d="M8 13h8"/>';
  var cerveja = '<path d="M5 7h10v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M15 10h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2"/>';
  var drink = '<path d="M5 4h14l-7 8z"/><path d="M12 12v8M8 20h8"/>';
  var shake = '<path d="M7 10h10l-1.2 10H8.2z"/><path d="M8 10a4 4 0 0 1 8 0"/><path d="M13 6l2-4"/>';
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
      h.append(el('h3', 'grupo__titulo', c.titulo));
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
      // miniatura: foto do produto ou o ícone provisório
      var mini = el('div', 'sacola__mini' + (p.foto ? '' : ' sacola__mini--icone'));
      if (p.foto) { var im = el('img'); im.src = p.foto; im.alt = ''; im.width = 64; im.height = 64; mini.append(im); }
      else mini.innerHTML = window.iconeDoProduto(p);
      var info = el('div', 'sacola__info');
      info.append(el('strong', null, p.nome), el('span', null, p.preco ? fmt(p.preco) + ' cada' : 'Preço a definir'));
      var dir = el('div', 'sacola__dir');
      dir.append(el('b', 'sacola__linha', precoItem(p, sacola[id])), stepper(id, p.nome));
      li.append(mini, info, dir);
      listaSacola.append(li);
    });
    var t = totais();
    totalSacola.textContent = totalTexto(t);
    var rodTotal = document.getElementById('sacola-total-rodape');
    if (rodTotal) rodTotal.textContent = totalTexto(t);
    var qtd = document.getElementById('sacola-qtd');
    if (qtd) qtd.textContent = t.itens + (t.itens === 1 ? ' item' : ' itens');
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
      barraTxt.textContent = t.semPreco ? 'total a confirmar' : fmt(t.valor);
      var bq = document.getElementById('barra-sacola-qtd');
      if (bq) { bq.textContent = t.itens; barra.setAttribute('aria-label', 'Ver pedido: ' + t.itens + (t.itens === 1 ? ' item' : ' itens') + ', ' + barraTxt.textContent); }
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
        var le = document.getElementById('linha-entrega');
        if (le) le.hidden = !entrega;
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
    dlg.classList.toggle('foto-produto--recorte', !!p.foto && p.ajuste === 'recorte');
    if (p.foto) {
      img.hidden = false; icone.hidden = true;
      img.src = p.fotoG || p.foto;
      img.alt = p.nome + ' do Deck Burguer';
    } else {
      img.hidden = true; img.removeAttribute('src');
      icone.hidden = false; icone.innerHTML = window.iconeDoProduto(p);
    }
    document.getElementById('fp-cat').textContent = cat ? cat.titulo : '';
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
