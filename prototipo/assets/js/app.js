/* ==========================================================================
   Silva&Silva — protótipo: menu, carrinho, filtros e página de produto
   ========================================================================== */
(function () {
  "use strict";

  /* Número provisório — trocar pelo WhatsApp real da loja */
  var WHATSAPP = "5511999999999";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var params = new URLSearchParams(window.location.search);

  function escapar(texto) {
    return String(texto == null ? "" : texto).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function formatar(valor) {
    return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  function normalizar(texto) {
    return String(texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  /* ------------------------------- Sprite --------------------------------- */
  if (window.ARTE_SILVA && !document.getElementById("arte-silva")) {
    document.body.insertAdjacentHTML("afterbegin", window.ARTE_SILVA);
  }

  /* ------------------------------- Menu ----------------------------------- */
  var nav = $("[data-nav]");
  var botaoMenu = $("[data-menu]");
  if (nav && botaoMenu) {
    botaoMenu.addEventListener("click", function () {
      var aberto = nav.classList.toggle("is-aberto");
      botaoMenu.setAttribute("aria-expanded", String(aberto));
    });
    $$(".nav__link", nav).forEach(function (link) {
      link.addEventListener("click", function () { nav.classList.remove("is-aberto"); });
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) nav.classList.remove("is-aberto");
    });
  }

  /* ------------------------------ Carrinho -------------------------------- */
  var CHAVE = "silvasilva_carrinho_v1";

  function lerCarrinho() {
    try {
      var dados = JSON.parse(localStorage.getItem(CHAVE));
      return Array.isArray(dados) ? dados : [];
    } catch (erro) { return []; }
  }
  function salvarCarrinho(itens) {
    try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (erro) { /* modo privado */ }
    desenharCarrinho();
  }
  function adicionarAoCarrinho(novo) {
    var itens = lerCarrinho();
    var igual = itens.find(function (it) {
      return it.id === novo.id && it.cor === novo.cor && it.tamanho === novo.tamanho;
    });
    if (igual) igual.qtd += novo.qtd;
    else itens.push(novo);
    salvarCarrinho(itens);
    abrirCarrinho();
    mostrarToast("Produto adicionado ao carrinho");
  }

  document.body.insertAdjacentHTML("beforeend",
    '<div class="overlay" data-overlay></div>' +
    '<aside class="carrinho" data-carrinho aria-hidden="true" aria-label="Carrinho de compras">' +
      '<div class="carrinho__cabecalho">' +
        '<div><h2>Seu carrinho</h2><span data-carrinho-info>0 itens</span></div>' +
        '<button class="carrinho__fechar" data-fechar-carrinho aria-label="Fechar carrinho">' +
          '<svg class="icone"><use href="#i-fechar"/></svg></button>' +
      '</div>' +
      '<div class="carrinho__vazio" data-carrinho-vazio>' +
        '<span class="carrinho__vazio-icone"><svg class="icone"><use href="#i-carrinho"/></svg></span>' +
        '<div><strong>Seu carrinho está vazio</strong>' +
        '<p style="font-size:13px;margin-top:4px">Explore o catálogo e adicione seus produtos favoritos.</p></div>' +
        '<a class="btn btn--primario btn--sm" href="catalogo.html">Ver catálogo</a>' +
      '</div>' +
      '<div class="carrinho__itens" data-carrinho-itens></div>' +
      '<div class="carrinho__rodape" data-carrinho-rodape hidden>' +
        '<div class="carrinho__linha"><span>Subtotal</span><strong data-subtotal>R$ 0,00</strong></div>' +
        '<div class="carrinho__linha"><span>Frete</span><span>A combinar</span></div>' +
        '<div class="carrinho__linha carrinho__linha--total"><span>Total</span><strong data-total>R$ 0,00</strong></div>' +
        '<button class="btn btn--whats btn--bloco" data-finalizar>' +
          '<svg class="icone"><use href="#i-whats"/></svg> Finalizar pelo WhatsApp</button>' +
        '<p class="carrinho__obs">Sem pagamento online. Você será direcionado ao WhatsApp da loja com a lista do pedido.</p>' +
      '</div>' +
    '</aside>' +
    '<div class="toast" data-toast role="status" aria-live="polite"></div>'
  );

  var carrinho = $("[data-carrinho]");
  var overlay = $("[data-overlay]");
  var itensEl = $("[data-carrinho-itens]");
  var vazioEl = $("[data-carrinho-vazio]");
  var rodapeEl = $("[data-carrinho-rodape]");
  var contadorEls = $$("[data-contador]");

  function abrirCarrinho() {
    carrinho.classList.add("is-aberto");
    carrinho.setAttribute("aria-hidden", "false");
    overlay.classList.add("is-visivel");
    document.body.style.overflow = "hidden";
  }
  function fecharCarrinho() {
    carrinho.classList.remove("is-aberto");
    carrinho.setAttribute("aria-hidden", "true");
    overlay.classList.remove("is-visivel");
    document.body.style.overflow = "";
  }

  function desenharCarrinho() {
    var itens = lerCarrinho();
    var totalQtd = itens.reduce(function (soma, it) { return soma + it.qtd; }, 0);
    var total = itens.reduce(function (soma, it) { return soma + it.preco * it.qtd; }, 0);

    contadorEls.forEach(function (el) {
      el.textContent = totalQtd;
      el.hidden = totalQtd === 0;
    });

    var info = $("[data-carrinho-info]");
    if (info) info.textContent = totalQtd + (totalQtd === 1 ? " item" : " itens");

    vazioEl.style.display = itens.length ? "none" : "flex";
    rodapeEl.hidden = itens.length === 0;
    itensEl.style.display = itens.length ? "block" : "none";

    itensEl.innerHTML = itens.map(function (it, indice) {
      var arte = /^art-[a-z-]+$/.test(it.arte || "") ? it.arte : "art-colchao";
      var variacao = [it.cor, it.tamanho].filter(Boolean).join(" · ");
      return '<div class="item-carrinho">' +
        '<div class="item-carrinho__arte"><svg class="arte"><use href="#' + arte + '"/></svg></div>' +
        '<div class="item-carrinho__info">' +
          '<div class="item-carrinho__nome">' + escapar(it.nome) + '</div>' +
          (variacao ? '<div class="item-carrinho__var">' + escapar(variacao) + '</div>' : "") +
          '<div class="item-carrinho__preco">' + formatar(it.preco * it.qtd) + '</div>' +
        '</div>' +
        '<div class="item-carrinho__controles">' +
          '<div class="contador">' +
            '<button data-acao="menos" data-indice="' + indice + '" aria-label="Diminuir quantidade">' +
              '<svg class="icone icone--sm"><use href="#i-menos"/></svg></button>' +
            '<span>' + it.qtd + '</span>' +
            '<button data-acao="mais" data-indice="' + indice + '" aria-label="Aumentar quantidade">' +
              '<svg class="icone icone--sm"><use href="#i-mais"/></svg></button>' +
          '</div>' +
          '<button class="item-carrinho__remover" data-acao="remover" data-indice="' + indice + '">Remover</button>' +
        '</div>' +
      '</div>';
    }).join("");

    var subtotal = $("[data-subtotal]");
    var totalEl = $("[data-total]");
    if (subtotal) subtotal.textContent = formatar(total);
    if (totalEl) totalEl.textContent = formatar(total);
  }

  itensEl.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-acao]");
    if (!botao) return;
    var itens = lerCarrinho();
    var indice = Number(botao.dataset.indice);
    if (!itens[indice]) return;

    if (botao.dataset.acao === "mais") itens[indice].qtd += 1;
    if (botao.dataset.acao === "menos") itens[indice].qtd -= 1;
    if (botao.dataset.acao === "remover") itens.splice(indice, 1);
    if (itens[indice] && itens[indice].qtd <= 0) itens.splice(indice, 1);
    salvarCarrinho(itens);
  });

  function montarMensagem(itens) {
    var total = 0;
    var linhas = itens.map(function (it) {
      var subtotal = it.preco * it.qtd;
      total += subtotal;
      var variacao = [it.cor, it.tamanho].filter(Boolean).join(" / ");
      return "• " + it.qtd + "x " + it.nome + (variacao ? " (" + variacao + ")" : "") + " — " + formatar(subtotal);
    });
    return "*Novo pedido — Silva&Silva*\n\n" +
      "Olá! Vim pelo site e gostaria de finalizar este pedido:\n\n" +
      linhas.join("\n") +
      "\n\n*Total: " + formatar(total) + "*\n\n" +
      "Aguardo a confirmação de disponibilidade e entrega. Obrigado!";
  }

  function abrirWhatsApp(mensagem) {
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem), "_blank", "noopener");
  }

  var botaoFinalizar = $("[data-finalizar]");
  if (botaoFinalizar) {
    botaoFinalizar.addEventListener("click", function () {
      var itens = lerCarrinho();
      if (!itens.length) return;
      abrirWhatsApp(montarMensagem(itens));
    });
  }

  var abrirEls = $$("[data-abrir-carrinho]");
  abrirEls.forEach(function (el) { el.addEventListener("click", function (e) { e.preventDefault(); abrirCarrinho(); }); });
  $$("[data-fechar-carrinho]").forEach(function (el) { el.addEventListener("click", fecharCarrinho); });
  overlay.addEventListener("click", fecharCarrinho);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fecharCarrinho();
  });

  /* -------------------------------- Toast --------------------------------- */
  var toast = $("[data-toast]");
  var toastTimer;
  function mostrarToast(mensagem) {
    if (!toast) return;
    toast.innerHTML = '<svg class="icone icone--sm"><use href="#i-check"/></svg><span>' + escapar(mensagem) + "</span>";
    toast.classList.add("is-visivel");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-visivel"); }, 2600);
  }

  /* ------------------------- Adicionar (cards) ---------------------------- */
  document.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-adicionar]");
    if (!botao) return;
    evento.preventDefault();
    adicionarAoCarrinho({
      id: botao.dataset.id,
      nome: botao.dataset.nome,
      preco: Number(botao.dataset.preco),
      cor: botao.dataset.cor || "",
      tamanho: botao.dataset.tamanho || "",
      arte: botao.dataset.arte || "art-colchao",
      qtd: 1
    });
  });

  /* ----------------------------- Favoritos -------------------------------- */
  document.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-favorito]");
    if (!botao) return;
    var ativo = botao.classList.toggle("is-ativo");
    botao.setAttribute("aria-pressed", String(ativo));
  });

  /* --------------------------- Busca do header ---------------------------- */
  $$("[data-form-busca]").forEach(function (form) {
    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var campo = form.querySelector("input");
      var termo = campo ? campo.value.trim() : "";
      window.location.href = "catalogo.html" + (termo ? "?busca=" + encodeURIComponent(termo) : "");
    });
  });

  /* ---------------------------- Página do produto ------------------------- */
  var paginaProduto = $("[data-produto]");
  if (paginaProduto) {
    var botoesTamanho = $$(".tamanho-opcao", paginaProduto);
    var botoesCor = $$(".cor-opcao", paginaProduto);
    var precoAtualEl = $("[data-preco-atual]", paginaProduto);
    var precoAntigoEl = $("[data-preco-antigo]", paginaProduto);
    var descontoEl = $("[data-desconto]", paginaProduto);
    var parcelasEl = $("[data-parcelas]", paginaProduto);
    var estoqueEl = $("[data-estoque]", paginaProduto);
    var estoqueTextoEl = $("[data-estoque-texto]", paginaProduto);
    var corValorEl = $("[data-cor-valor]", paginaProduto);
    var tamanhoValorEl = $("[data-tamanho-valor]", paginaProduto);
    var quantidadeEl = $("[data-quantidade]", paginaProduto);
    var maisEl = $("[data-mais]", paginaProduto);
    var menosEl = $("[data-menos]", paginaProduto);
    var adicionarEl = $("[data-adicionar-produto]", paginaProduto);
    var whatsEl = $("[data-whats-produto]", paginaProduto);
    var quantidade = 1;

    function tamanhoAtivo() {
      return botoesTamanho.find(function (b) { return b.classList.contains("is-ativo"); });
    }
    function corAtiva() {
      return botoesCor.find(function (b) { return b.classList.contains("is-ativo"); });
    }

    function atualizarProduto() {
      var tamanho = tamanhoAtivo();
      var cor = corAtiva();
      if (!tamanho) return;

      var preco = Number(tamanho.dataset.preco);
      var antigo = Math.round(preco / 0.76);
      var desconto = Math.round((1 - preco / antigo) * 100);
      var estoque = Number(tamanho.dataset.estoque);

      precoAtualEl.textContent = formatar(preco);
      if (precoAntigoEl) precoAntigoEl.textContent = formatar(antigo);
      if (descontoEl) descontoEl.textContent = "-" + desconto + "%";
      if (parcelasEl) parcelasEl.innerHTML = "ou <strong>10x de " + formatar(preco / 10) + "</strong> sem juros";
      if (tamanhoValorEl) tamanhoValorEl.textContent = tamanho.dataset.tamanho + " · " + formatar(preco);
      if (corValorEl) corValorEl.textContent = cor ? cor.dataset.cor : "";

      var resumoPix = $("[data-pix-valor]", paginaProduto);
      if (resumoPix) resumoPix.textContent = formatar(preco * 0.95);

      estoqueEl.classList.remove("is-baixo", "is-esgotado");
      if (estoque === 0) {
        estoqueEl.classList.add("is-esgotado");
        estoqueTextoEl.textContent = "Esgotado nesta variação";
      } else if (estoque <= 3) {
        estoqueEl.classList.add("is-baixo");
        estoqueTextoEl.textContent = "Últimas " + estoque + " unidades disponíveis";
      } else {
        estoqueTextoEl.textContent = estoque + " unidades disponíveis em estoque";
      }

      if (quantidade > estoque) quantidade = Math.max(1, estoque);
      if (estoque === 0) quantidade = 1;
      quantidadeEl.textContent = quantidade;
      maisEl.disabled = estoque === 0 || quantidade >= estoque;
      menosEl.disabled = estoque === 0 || quantidade <= 1;
      adicionarEl.disabled = estoque === 0;
    }

    botoesTamanho.forEach(function (botao) {
      botao.addEventListener("click", function () {
        if (botao.disabled) return;
        botoesTamanho.forEach(function (b) { b.classList.remove("is-ativo"); });
        botao.classList.add("is-ativo");
        quantidade = 1;
        atualizarProduto();
      });
    });

    botoesCor.forEach(function (botao) {
      botao.addEventListener("click", function () {
        botoesCor.forEach(function (b) { b.classList.remove("is-ativo"); });
        botao.classList.add("is-ativo");
        atualizarProduto();
      });
    });

    maisEl.addEventListener("click", function () {
      var limite = Number(tamanhoAtivo().dataset.estoque);
      if (quantidade < limite) { quantidade += 1; atualizarProduto(); }
    });
    menosEl.addEventListener("click", function () {
      if (quantidade > 1) { quantidade -= 1; atualizarProduto(); }
    });

    adicionarEl.addEventListener("click", function () {
      var tamanho = tamanhoAtivo();
      var cor = corAtiva();
      if (!tamanho || Number(tamanho.dataset.estoque) === 0) return;
      adicionarAoCarrinho({
        id: paginaProduto.dataset.id,
        nome: paginaProduto.dataset.nome,
        preco: Number(tamanho.dataset.preco),
        cor: cor ? cor.dataset.cor : "",
        tamanho: tamanho.dataset.tamanho,
        arte: paginaProduto.dataset.arte || "art-colchao",
        qtd: quantidade
      });
    });

    whatsEl.addEventListener("click", function () {
      var tamanho = tamanhoAtivo();
      var cor = corAtiva();
      if (!tamanho) return;
      var preco = Number(tamanho.dataset.preco);
      var mensagem = "*Olá! Tenho interesse neste produto:*\n\n" +
        "• " + paginaProduto.dataset.nome +
        "\n• Cor: " + (cor ? cor.dataset.cor : "-") +
        "\n• Tamanho: " + tamanho.dataset.tamanho +
        "\n• Valor: " + formatar(preco) +
        "\n\nPoderia me passar mais informações?";
      abrirWhatsApp(mensagem);
    });

    /* Galeria */
    var principal = $("[data-galeria]", paginaProduto);
    $$(".galeria__mini", paginaProduto).forEach(function (mini) {
      mini.addEventListener("click", function () {
        $$(".galeria__mini", paginaProduto).forEach(function (m) { m.classList.remove("is-ativo"); });
        mini.classList.add("is-ativo");
        var tema = mini.dataset.tema || "1";
        principal.classList.remove("tema-1", "tema-2", "tema-3", "tema-4");
        principal.classList.add("tema-" + tema);
        var arte = mini.dataset.arte;
        if (arte) principal.querySelector("use").setAttribute("href", "#" + arte);
      });
    });

    atualizarProduto();
  }

  /* --------------------------- Filtros do catálogo ------------------------ */
  var grade = $("[data-grade]");
  if (grade) {
    var cartoes = $$("[data-card]", grade);
    cartoes.forEach(function (card, indice) { card.dataset.ordem = String(indice); });

    var estado = {
      categorias: new Set(),
      cores: new Set(),
      tamanhos: new Set(),
      busca: "",
      max: 5000,
      promo: false,
      ordem: "destaque"
    };

    var campoBusca = $("[data-busca-catalogo]");
    var resultadoEl = $("[data-resultado]");
    var vazioCatalogo = $("[data-vazio]");
    var faixa = $("[data-faixa]");
    var faixaValor = $("[data-faixa-valor]");
    var ordenar = $("[data-ordenar]");
    var promoSwitch = $("[data-promo]");

    if (params.get("busca")) {
      estado.busca = normalizar(params.get("busca"));
      if (campoBusca) campoBusca.value = params.get("busca");
    }

    function aplicarFiltros() {
      var visiveis = 0;

      var ordenados = cartoes.slice().sort(function (a, b) {
        if (estado.ordem === "menor") return Number(a.dataset.preco) - Number(b.dataset.preco);
        if (estado.ordem === "maior") return Number(b.dataset.preco) - Number(a.dataset.preco);
        if (estado.ordem === "nome") return a.dataset.nome.localeCompare(b.dataset.nome, "pt-BR");
        return Number(a.dataset.ordem) - Number(b.dataset.ordem);
      });
      ordenados.forEach(function (card) { grade.appendChild(card); });

      cartoes.forEach(function (card) {
        var categorias = (card.dataset.categoria || "").split(" ");
        var cores = (card.dataset.cores || "").split(" ");
        var tamanhos = (card.dataset.tamanhos || "").split(" ");
        var preco = Number(card.dataset.preco);

        var ok = true;
        if (estado.categorias.size && !categorias.some(function (c) { return estado.categorias.has(c); })) ok = false;
        if (estado.cores.size && !cores.some(function (c) { return estado.cores.has(c); })) ok = false;
        if (estado.tamanhos.size && !tamanhos.some(function (t) { return estado.tamanhos.has(t); })) ok = false;
        if (estado.busca && normalizar(card.dataset.nome + " " + categorias.join(" ")).indexOf(estado.busca) === -1) ok = false;
        if (preco > estado.max) ok = false;
        if (estado.promo && card.dataset.promo !== "1") ok = false;

        card.hidden = !ok;
        if (ok) visiveis += 1;
      });

      if (resultadoEl) {
        resultadoEl.innerHTML = "<strong>" + visiveis + "</strong> " + (visiveis === 1 ? "produto encontrado" : "produtos encontrados");
      }
      if (vazioCatalogo) vazioCatalogo.classList.toggle("is-visivel", visiveis === 0);
    }

    $$('input[name="categoria"]').forEach(function (input) {
      input.addEventListener("change", function () {
        if (input.checked) estado.categorias.add(input.value);
        else estado.categorias.delete(input.value);
        aplicarFiltros();
      });
    });
    $$('input[name="cor"]').forEach(function (input) {
      input.addEventListener("change", function () {
        if (input.checked) estado.cores.add(input.value);
        else estado.cores.delete(input.value);
        aplicarFiltros();
      });
    });
    $$('input[name="tamanho"]').forEach(function (input) {
      input.addEventListener("change", function () {
        if (input.checked) estado.tamanhos.add(input.value);
        else estado.tamanhos.delete(input.value);
        aplicarFiltros();
      });
    });

    if (campoBusca) {
      campoBusca.addEventListener("input", function () {
        estado.busca = normalizar(campoBusca.value.trim());
        aplicarFiltros();
      });
    }
    if (faixa) {
      estado.max = Number(faixa.value);
      faixa.addEventListener("input", function () {
        estado.max = Number(faixa.value);
        if (faixaValor) faixaValor.textContent = formatar(estado.max);
        aplicarFiltros();
      });
    }
    if (promoSwitch) {
      promoSwitch.addEventListener("change", function () {
        estado.promo = promoSwitch.checked;
        aplicarFiltros();
      });
    }
    if (ordenar) {
      ordenar.addEventListener("change", function () {
        estado.ordem = ordenar.value;
        aplicarFiltros();
      });
    }

    var limparBotoes = $$("[data-limpar]");
    limparBotoes.forEach(function (limpar) {
      limpar.addEventListener("click", function () {
        estado.categorias.clear();
        estado.cores.clear();
        estado.tamanhos.clear();
        estado.busca = "";
        estado.max = 5000;
        estado.promo = false;
        estado.ordem = "destaque";
        $$('input[name="categoria"], input[name="cor"], input[name="tamanho"]').forEach(function (i) { i.checked = false; });
        if (campoBusca) campoBusca.value = "";
        if (faixa) faixa.value = "5000";
        if (faixaValor) faixaValor.textContent = "R$ 5.000";
        if (promoSwitch) promoSwitch.checked = false;
        if (ordenar) ordenar.value = "destaque";
        aplicarFiltros();
      });
    });

    var abrirFiltros = $("[data-abrir-filtros]");
    var painelFiltros = $("[data-filtros]");
    if (abrirFiltros && painelFiltros) {
      abrirFiltros.addEventListener("click", function () {
        var aberto = painelFiltros.classList.toggle("is-aberto");
        abrirFiltros.setAttribute("aria-expanded", String(aberto));
        if (aberto) painelFiltros.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      var aplicarFiltrosBtn = $("[data-aplicar-filtros]");
      if (aplicarFiltrosBtn) {
        aplicarFiltrosBtn.addEventListener("click", function () {
          painelFiltros.classList.remove("is-aberto");
          abrirFiltros.setAttribute("aria-expanded", "false");
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    }

    aplicarFiltros();
  }

  /* ------------------------- Ano no rodapé + reveal ----------------------- */
  $$("[data-ano]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  if ("IntersectionObserver" in window) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visivel");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.1 });
    $$("[data-revelar]").forEach(function (el) { observador.observe(el); });
  } else {
    $$("[data-revelar]").forEach(function (el) { el.classList.add("is-visivel"); });
  }

  /* Estado inicial do carrinho */
  desenharCarrinho();
})();
