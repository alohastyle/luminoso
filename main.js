/* ==========================================================
   Terço Luminoso — interações
   1. Menu e navegação
   2. Círculo de velas
   3. Galeria com foto ampliada
   4. Ao vivo e rodapé
   ========================================================== */
(function () {
  "use strict";

  var CONFIG = Object.assign(
    { instagram: "tercoluminosobr", totalVelas: 20, endereco: [] },
    window.TERCO_CONFIG || {}
  );

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. MENU E NAVEGAÇÃO
     --------------------------------------------------------- */
  (function menu() {
    var topo = $("#topo");
    var botao = $(".menu-botao");
    var nav = $("#menu");
    if (!botao || !nav) return;

    function abrir(sim) {
      nav.classList.toggle("aberto", sim);
      botao.setAttribute("aria-expanded", String(sim));
      botao.querySelector(".menu-botao-texto").textContent = sim ? "Fechar" : "Menu";
    }

    botao.addEventListener("click", function () {
      abrir(botao.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) abrir(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("aberto")) { abrir(false); botao.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("aberto") && !e.target.closest(".topo")) abrir(false);
    });

    // Sombra do topo ao rolar
    function aoRolar() { topo.classList.toggle("rolou", window.scrollY > 8); }
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });

    // Marca no menu a seção que está na tela
    var links = $$('.menu a[href^="#"]');
    var secoes = links
      .map(function (a) { return $(a.getAttribute("href")); })
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) {
            if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      secoes.forEach(function (s) { io.observe(s); });
    }
  })();

  /* ---------------------------------------------------------
     2. CÍRCULO DE VELAS
     --------------------------------------------------------- */
  (function velas() {
    var circulo = $("#circulo");
    var raiz = $("#hero-vela");
    if (!circulo || !raiz) return;

    var total = Math.max(6, Math.min(40, parseInt(CONFIG.totalVelas, 10) || 20));
    var contador = $("#velas-acesas");
    var rotuloTotal = $("#velas-total");
    var msg = $("#vela-mensagem");
    var btnTodas = $("#acender-todas");
    var btnApagar = $("#apagar-todas");
    var lista = [];
    var timers = [];

    rotuloTotal.textContent = total;

    // Cria as velas ao longo do círculo, começando pelo topo
    for (var i = 0; i < total; i++) {
      var ang = (i / total) * Math.PI * 2 - Math.PI / 2;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "vela";
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-label", "Vela " + (i + 1) + " de " + total);
      b.style.setProperty("--x", (50 + 42 * Math.cos(ang)).toFixed(2) + "%");
      b.style.setProperty("--y", (50 + 42 * Math.sin(ang)).toFixed(2) + "%");
      b.style.setProperty("--atraso", (-Math.random() * 2).toFixed(2) + "s");
      b.innerHTML = '<span class="zona"></span><span class="chama"></span><span class="copo"></span>';
      circulo.appendChild(b);
      lista.push(b);
    }

    function mensagem(n) {
      if (n === 0) return "Toque nas velas para acendê-las.";
      if (n === total) return "O círculo está completo. Que a luz de Maria nos leve a Jesus.";
      if (n >= Math.ceil(total / 2)) return "Metade do círculo já está iluminada. Continue.";
      if (n >= 3) return "Pense em quem precisa de oração hoje e acenda uma vela por essa pessoa.";
      return "Cada vela acesa é uma intenção entregue a Maria.";
    }

    function atualizar() {
      var n = lista.filter(function (v) { return v.classList.contains("acesa"); }).length;
      contador.textContent = n;
      msg.textContent = mensagem(n);
      raiz.style.setProperty("--glow", (n / total).toFixed(3));
      raiz.dataset.completo = String(n === total);
    }

    function definir(vela, acesa) {
      vela.classList.toggle("acesa", acesa);
      vela.setAttribute("aria-pressed", String(acesa));
    }

    function limparTimers() { timers.forEach(clearTimeout); timers = []; }

    circulo.addEventListener("click", function (e) {
      var v = e.target.closest(".vela");
      if (!v) return;
      limparTimers();
      definir(v, !v.classList.contains("acesa"));
      atualizar();
    });

    btnTodas.addEventListener("click", function () {
      limparTimers();
      lista.forEach(function (v, i) {
        if (v.classList.contains("acesa")) return;
        if (semMovimento) { definir(v, true); return; }
        timers.push(setTimeout(function () { definir(v, true); atualizar(); }, i * 70));
      });
      atualizar();
    });

    btnApagar.addEventListener("click", function () {
      limparTimers();
      lista.forEach(function (v) { definir(v, false); });
      atualizar();
    });

    atualizar();

    // Convite visual: acende uma vela sozinha ao carregar
    if (!semMovimento) {
      setTimeout(function () {
        if (!lista.some(function (v) { return v.classList.contains("acesa"); })) {
          definir(lista[0], true);
          atualizar();
        }
      }, 900);
    }
  })();

  /* ---------------------------------------------------------
     4. GALERIA COM FOTO AMPLIADA
     --------------------------------------------------------- */
  (function galeria() {
    var itens = $$(".galeria-item");
    var dlg = $("#lightbox");
    if (!itens.length || !dlg) return;

    var img = $("#lightbox-img");
    var leg = $("#lightbox-legenda");
    var atual = 0;
    var origem = null;

    var fotos = itens.map(function (b) {
      var im = b.querySelector("img");
      return { src: im.getAttribute("src"), alt: im.getAttribute("alt"), legenda: b.querySelector(".galeria-legenda").textContent };
    });

    function mostrar(i) {
      atual = (i + fotos.length) % fotos.length;
      img.src = fotos[atual].src;
      img.alt = fotos[atual].alt;
      leg.textContent = fotos[atual].legenda + " (" + (atual + 1) + " de " + fotos.length + ")";
    }

    function abrir(i, de) {
      origem = de;
      mostrar(i);
      if (typeof dlg.showModal === "function") dlg.showModal();
      else dlg.setAttribute("open", "");
      document.documentElement.style.overflow = "hidden";
    }

    function fechar() {
      if (typeof dlg.close === "function") dlg.close();
      else dlg.removeAttribute("open");
    }

    dlg.addEventListener("close", function () {
      document.documentElement.style.overflow = "";
      if (origem) origem.focus();
    });

    // delegação: funciona também para as cópias do carrossel
    $("#galeria-lista").addEventListener("click", function (e) {
      var b = e.target.closest(".galeria-item");
      if (b) abrir(parseInt(b.dataset.indice, 10), b);
    });

    $("#lb-fechar").addEventListener("click", fechar);
    $("#lb-ant").addEventListener("click", function () { mostrar(atual - 1); });
    $("#lb-prox").addEventListener("click", function () { mostrar(atual + 1); });

    // Clique fora da foto fecha
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.tagName === "FIGURE") fechar();
    });

    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") mostrar(atual - 1);
      else if (e.key === "ArrowRight") mostrar(atual + 1);
    });

    // Deslizar o dedo para trocar de foto
    var x0 = null;
    dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  })();

  /* Carrossel infinito da galeria */
  (function carrossel() {
    var lista = $("#galeria-lista");
    if (!lista) return;
    var originais = $$("li", lista);
    for (var k = 0; k < 2; k++) {
      originais.forEach(function (li) {
        var cl = li.cloneNode(true);
        cl.setAttribute("aria-hidden", "true");
        cl.querySelector("button").tabIndex = -1;
        cl.querySelector("img").loading = "eager";
        lista.appendChild(cl);
      });
    }
    var btnAnt = $("#gal-ant"), btnProx = $("#gal-prox"), btnPausa = $("#gal-pausa");
    var vel = semMovimento ? 0 : 0.6;     // pixels por quadro
    var pausadoUsuario = semMovimento;
    var pausaTemp = false, visivel = true, extra = 0, pronto = false;

    function setW() { return lista.scrollWidth / 3; }
    function normalizar() {
      var W = setW();
      if (!W) return;
      if (lista.scrollLeft >= 2 * W) lista.scrollLeft -= W;
      else if (lista.scrollLeft < W) lista.scrollLeft += W;
    }
    function iniciar() { if (!pronto && setW()) { lista.scrollLeft = setW(); pronto = true; } }

    function quadro() {
      iniciar();
      if (pronto) {
        var passo = 0;
        if (!pausadoUsuario && !pausaTemp && visivel && !document.hidden) passo += vel;
        if (extra !== 0) {
          var m = Math.max(4, Math.abs(extra) * 0.14);
          var d = Math.sign(extra) * Math.min(Math.abs(extra), m);
          passo += d; extra -= d;
        }
        if (passo) lista.scrollLeft += passo;
        normalizar();
      }
      requestAnimationFrame(quadro);
    }

    function passoItem() { var li = lista.querySelector("li"); return li.getBoundingClientRect().width + 12; }
    btnProx.addEventListener("click", function () { extra += passoItem(); });
    btnAnt.addEventListener("click", function () { extra -= passoItem(); });

    btnPausa.textContent = pausadoUsuario ? "Continuar" : "Pausar";
    btnPausa.setAttribute("aria-pressed", String(pausadoUsuario));
    btnPausa.addEventListener("click", function () {
      pausadoUsuario = !pausadoUsuario;
      btnPausa.textContent = pausadoUsuario ? "Continuar" : "Pausar";
      btnPausa.setAttribute("aria-pressed", String(pausadoUsuario));
    });

    // pausa enquanto o mouse está em cima, há foco no teclado ou o dedo toca
    var timer;
    lista.addEventListener("mouseenter", function () { pausaTemp = true; });
    lista.addEventListener("mouseleave", function () { pausaTemp = false; });
    lista.addEventListener("focusin", function () { pausaTemp = true; });
    lista.addEventListener("focusout", function () { pausaTemp = false; });
    lista.addEventListener("touchstart", function () { clearTimeout(timer); pausaTemp = true; }, { passive: true });
    lista.addEventListener("touchend", function () { timer = setTimeout(function () { pausaTemp = false; }, 2500); }, { passive: true });
    lista.addEventListener("scroll", normalizar, { passive: true });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; }).observe(lista);
    }
    requestAnimationFrame(quadro);
  })();

  /* ---------------------------------------------------------
     5. AO VIVO E RODAPÉ (lidos de config.js)
     --------------------------------------------------------- */
  (function aoVivo() {
    var video = $("#video");
    if (video) {
      var canal = String(CONFIG.youtubeCanalId || "").trim();
      var id = String(CONFIG.youtubeVideoId || "").trim();
      var src = id ? "https://www.youtube.com/embed/" + encodeURIComponent(id)
              : canal ? "https://www.youtube.com/embed/live_stream?channel=" + encodeURIComponent(canal)
              : "";
      if (src) {
        var f = document.createElement("iframe");
        f.src = src;
        f.title = "Transmissão ao vivo do Terço Luminoso";
        f.loading = "lazy";
        f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        f.referrerPolicy = "strict-origin-when-cross-origin";
        video.innerHTML = "";
        video.appendChild(f);
        var yt = $("#live-youtube");
        if (yt) {
          yt.href = id ? "https://www.youtube.com/watch?v=" + encodeURIComponent(id)
                       : "https://www.youtube.com/channel/" + encodeURIComponent(canal) + "/live";
          yt.hidden = false;
        }
      }
    }

    var hor = $("#live-horario");
    if (hor) {
      if (CONFIG.horarioLive) hor.textContent = CONFIG.horarioLive; else hor.hidden = true;
    }

    // Rodapé: Instagram e endereço
    var ig = $("#rodape-instagram");
    if (ig) {
      ig.href = "https://www.instagram.com/" + encodeURIComponent(CONFIG.instagram) + "/";
      $("#rodape-instagram-nome").textContent = "@" + CONFIG.instagram;
    }
    var end = $("#rodape-endereco");
    var mapa = $("#rodape-mapa");
    var linhas = (CONFIG.endereco || []).filter(Boolean);
    if (end) {
      if (linhas.length) {
        end.innerHTML = "";
        linhas.forEach(function (l) { var p = document.createElement("p"); p.textContent = l; end.appendChild(p); });
        if (mapa) {
          mapa.href = CONFIG.linkMapa || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(linhas.join(", "));
          mapa.hidden = false;
        }
      } else {
        end.innerHTML = "<p>Endereço em breve.</p>";
      }
    }
  })();

})();
