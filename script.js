/* =========================================================
   CONFIGURAÇÕES FÁCEIS DE PERSONALIZAR
   ========================================================= */

// 1. DATA EM QUE NOS CONHECEMOS (formato: "AAAA-MM-DDTHH:MM:SS")
const DATA_EM_QUE_NOS_CONHECEMOS = "2024-12-03T00:00:00";

// 2. FOTOS DO ÁLBUM (todas as fotos enviadas)
const FOTOS_CARROSSEL = [
  "fotos/WhatsApp Image 2026-12-02 at 19.37.04 (1).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.04 (2).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.04.jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.05 (1).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.05 (2).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.05 (3).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.05.jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.06 (1).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.06 (2).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.06 (3).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.06.jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.07 (1).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.07 (2).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.07 (3).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.07 (4).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.07.jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.08 (1).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.08 (2).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.08.jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.19 (1).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.19 (2).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.19.jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.20 (1).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.20 (2).jpeg",
  "fotos/WhatsApp Image 2026-12-02 at 19.37.20.jpeg",
];

// 6 fotos do álbum formam os 6 pares do jogo da memória.
const FOTOS_JOGO = FOTOS_CARROSSEL.slice(0, 6).map((src, index) => ({
  id: index + 1,
  src,
  alt: `Nossa foto ${String(index + 1).padStart(2, "0")}`,
}));

/* =========================================================
   1. CONTADOR DE TEMPO DESDE QUE NOS CONHECEMOS
   ========================================================= */
function iniciarContador() {
  const dataInicio = new Date(DATA_EM_QUE_NOS_CONHECEMOS);
  const elDias = document.getElementById("days");
  const elHoras = document.getElementById("hours");
  const elMinutos = document.getElementById("minutes");
  const elSegundos = document.getElementById("seconds");
  const elDataTexto = document.getElementById("start-date-text");

  if (!Number.isNaN(dataInicio.getTime()) && elDataTexto) {
    const dataFormatada = dataInicio.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    elDataTexto.textContent = `Desde ${dataFormatada} ❤️`;
  }

  function atualizar() {
    const agora = new Date();
    const diferencaMs = Math.max(0, agora.getTime() - dataInicio.getTime());

    const totalSegundos = Math.floor(diferencaMs / 1000);
    const dias = Math.floor(totalSegundos / 86400);
    const horas = Math.floor((totalSegundos % 86400) / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    elDias.textContent = String(dias);
    elHoras.textContent = String(horas).padStart(2, "0");
    elMinutos.textContent = String(minutos).padStart(2, "0");
    elSegundos.textContent = String(segundos).padStart(2, "0");
  }

  atualizar();
  setInterval(atualizar, 1000);
}

/* =========================================================
   2. PLAYER DE MÚSICA ESTILO VINIL + LOOP
   ========================================================= */
function formatarTempo(segundos) {
  if (!Number.isFinite(segundos) || segundos < 0) return "0:00";
  const min = Math.floor(segundos / 60);
  const seg = Math.floor(segundos % 60);
  return `${min}:${String(seg).padStart(2, "0")}`;
}

function iniciarPlayerMusica() {
  const audio = document.getElementById("bg-music");
  const playBtn = document.getElementById("play-pause-btn");
  const seekBar = document.getElementById("music-seek");
  const currentTimeEl = document.getElementById("current-time");
  const durationEl = document.getElementById("duration-time");
  const loopCheckbox = document.getElementById("loop-checkbox");
  const vinylWrapper = document.getElementById("vinyl-wrapper");
  const statusEl = document.getElementById("music-status");

  if (!audio || !playBtn) return;

  audio.loop = loopCheckbox.checked;

  loopCheckbox.addEventListener("change", () => {
    audio.loop = loopCheckbox.checked;
  });

  audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatarTempo(audio.duration);
    statusEl.textContent = "Pronta para tocar • Nossa música";
  });

  audio.addEventListener("error", () => {
    statusEl.textContent = "Adicione um arquivo musica.mp3 na pasta para tocar";
  });

  playBtn.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        playBtn.textContent = "⏸";
        vinylWrapper.classList.add("is-playing");
        statusEl.textContent = "Tocando agora ♫";
      } else {
        audio.pause();
        playBtn.textContent = "▶";
        vinylWrapper.classList.remove("is-playing");
        statusEl.textContent = "Música pausada";
      }
    } catch {
      statusEl.textContent = "Adicione um arquivo musica.mp3 válido na pasta";
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const porcentagem = (audio.currentTime / audio.duration) * 100;
    seekBar.value = String(porcentagem);
    currentTimeEl.textContent = formatarTempo(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    if (!audio.loop) {
      playBtn.textContent = "▶";
      vinylWrapper.classList.remove("is-playing");
      statusEl.textContent = "Música finalizada";
    }
  });

  seekBar.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
  });
}

/* =========================================================
   3. PARTÍCULAS ROMÂNTICAS NO CABEÇALHO
   ========================================================= */
function iniciarParticulasHero() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let largura = 0;
  let altura = 0;

  function redimensionar() {
    largura = canvas.width = canvas.offsetWidth;
    altura = canvas.height = canvas.offsetHeight;
  }

  redimensionar();
  window.addEventListener("resize", redimensionar);

  const particulas = Array.from({ length: 28 }, () => ({
    x: Math.random() * largura,
    y: Math.random() * altura,
    tamanho: 3 + Math.random() * 6,
    velY: 0.25 + Math.random() * 0.55,
    velX: (Math.random() - 0.5) * 0.35,
    opacidade: 0.18 + Math.random() * 0.45,
    ehCoracao: Math.random() > 0.55,
  }));

  function desenharCoracao(x, y, tamanho, opacidade) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(255, 224, 234, ${opacidade})`;
    ctx.beginPath();
    const s = tamanho * 0.65;
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.8, -s * 1.6, 0, -s * 0.6);
    ctx.bezierCurveTo(s * 0.8, -s * 1.6, s * 1.4, -s * 0.4, 0, s);
    ctx.fill();
    ctx.restore();
  }

  function animar() {
    ctx.clearRect(0, 0, largura, altura);

    particulas.forEach((p) => {
      p.y -= p.velY;
      p.x += p.velX;

      if (p.y < -20) {
        p.y = altura + 20;
        p.x = Math.random() * largura;
      }
      if (p.x < -20) p.x = largura + 20;
      if (p.x > largura + 20) p.x = -20;

      if (p.ehCoracao) {
        desenharCoracao(p.x, p.y, p.tamanho, p.opacidade);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.tamanho * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 235, 242, ${p.opacidade})`;
        ctx.fill();
      }
    });

    requestAnimationFrame(animar);
  }

  animar();
}

/* =========================================================
   4. EFEITO DE CONFETES AO COMPLETAR O JOGO
   ========================================================= */
function dispararConfetes() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const cores = ["#d45d82", "#6e1836", "#d4a373", "#f3c4d3", "#ffffff"];
  const pecas = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 200,
    w: 6 + Math.random() * 6,
    h: 8 + Math.random() * 8,
    cor: cores[Math.floor(Math.random() * cores.length)],
    velY: 2.5 + Math.random() * 3.5,
    velX: (Math.random() - 0.5) * 3,
    rotacao: Math.random() * Math.PI * 2,
    velRot: (Math.random() - 0.5) * 0.15,
  }));

  let frames = 0;
  function animarConfetes() {
    frames += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pecas.forEach((p) => {
      p.y += p.velY;
      p.x += p.velX;
      p.rotacao += p.velRot;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotacao);
      ctx.fillStyle = p.cor;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (frames < 190) {
      requestAnimationFrame(animarConfetes);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animarConfetes();
}

/* =========================================================
   5. SCROLL REVEAL, BARRA DE PROGRESSO E LIGHTBOX
   ========================================================= */
function iniciarScrollEfeitos() {
  const progressBar = document.getElementById("scroll-progress");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  });

  const elementos = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elementos.forEach((el) => observer.observe(el));
}

function iniciarLightbox() {
  const modal = document.getElementById("photo-lightbox");
  const modalImg = document.getElementById("lightbox-img");
  const modalCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  if (!modal) return;

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      modalImg.src = btn.dataset.lightbox;
      modalImg.alt = btn.dataset.caption || "Foto ampliada";
      modalCaption.textContent = btn.dataset.caption || "";
      modal.hidden = false;
    });
  });

  function fechar() {
    modal.hidden = true;
    modalImg.src = "";
  }

  closeBtn.addEventListener("click", fechar);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) fechar();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) fechar();
  });
}

/* =========================================================
   6. JOGO DA MEMÓRIA COM FOTOS
   ========================================================= */
function criarFallbackImagem(numero) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#fbeaf0"/>
      <text x="100" y="92" text-anchor="middle" font-size="42">❤️</text>
      <text x="100" y="132" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#6e1836">Foto ${numero}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function iniciarJogoDaMemoria() {
  const grid = document.getElementById("memory-grid");
  const attemptsEl = document.getElementById("attempts-count");
  const pairsEl = document.getElementById("pairs-count");
  const progressFill = document.getElementById("game-progress-fill");
  const restartBtn = document.getElementById("restart-game-btn");
  const surpriseEl = document.getElementById("surprise-message");

  let cartasViradas = [];
  let paresEncontrados = 0;
  let tentativas = 0;
  let tabuleiroBloqueado = false;

  function atualizarProgresso() {
    pairsEl.textContent = String(paresEncontrados);
    const pct = (paresEncontrados / FOTOS_JOGO.length) * 100;
    progressFill.style.width = `${pct}%`;
  }

  function montarTabuleiro() {
    cartasViradas = [];
    paresEncontrados = 0;
    tentativas = 0;
    tabuleiroBloqueado = false;

    attemptsEl.textContent = "0";
    atualizarProgresso();
    surpriseEl.hidden = true;
    grid.innerHTML = "";

    const baralho = embaralhar([...FOTOS_JOGO, ...FOTOS_JOGO]);

    baralho.forEach((foto) => {
      const cardBtn = document.createElement("button");
      cardBtn.type = "button";
      cardBtn.className = "memory-card";
      cardBtn.dataset.id = String(foto.id);
      cardBtn.setAttribute("aria-label", "Carta virada para baixo");

      const inner = document.createElement("div");
      inner.className = "card-inner";

      const front = document.createElement("div");
      front.className = "card-face card-front";
      front.innerHTML = `<span aria-hidden="true">❤️</span><span class="card-front-hint">Virar</span>`;

      const back = document.createElement("div");
      back.className = "card-face card-back";

      const img = document.createElement("img");
      img.src = foto.src;
      img.alt = foto.alt;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.src = criarFallbackImagem(foto.id);
      });

      back.appendChild(img);
      inner.appendChild(front);
      inner.appendChild(back);
      cardBtn.appendChild(inner);

      cardBtn.addEventListener("click", () => virarCarta(cardBtn, foto.alt));
      grid.appendChild(cardBtn);
    });
  }

  function virarCarta(cardBtn, altTexto) {
    if (
      tabuleiroBloqueado ||
      cardBtn.classList.contains("is-flipped") ||
      cardBtn.classList.contains("is-matched")
    ) {
      return;
    }

    cardBtn.classList.add("is-flipped");
    cardBtn.setAttribute("aria-label", altTexto);
    cartasViradas.push(cardBtn);

    if (cartasViradas.length === 2) {
      tentativas += 1;
      attemptsEl.textContent = String(tentativas);
      verificarPar();
    }
  }

  function verificarPar() {
    const [primeira, segunda] = cartasViradas;
    const ehPar = primeira.dataset.id === segunda.dataset.id;

    if (ehPar) {
      primeira.classList.add("is-matched");
      segunda.classList.add("is-matched");
      cartasViradas = [];
      paresEncontrados += 1;
      atualizarProgresso();

      if (paresEncontrados === FOTOS_JOGO.length) {
        setTimeout(() => {
          surpriseEl.hidden = false;
          dispararConfetes();
          surpriseEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 450);
      }
      return;
    }

    tabuleiroBloqueado = true;
    setTimeout(() => {
      primeira.classList.remove("is-flipped");
      segunda.classList.remove("is-flipped");
      primeira.setAttribute("aria-label", "Carta virada para baixo");
      segunda.setAttribute("aria-label", "Carta virada para baixo");
      cartasViradas = [];
      tabuleiroBloqueado = false;
    }, 850);
  }

  restartBtn.addEventListener("click", montarTabuleiro);
  montarTabuleiro();
}

/* =========================================================
   7. CARROSSEL DE FOTOS INTERATIVO
   ========================================================= */
function gerarSlidesCarrossel() {
  const track = document.getElementById("carousel-track");
  if (!track) return;

  FOTOS_CARROSSEL.forEach((src, index) => {
    const slide = document.createElement("figure");
    slide.className = "carousel-slide";

    const img = document.createElement("img");
    img.src = src;
    img.alt = `Foto nossa ${String(index + 1).padStart(2, "0")}`;
    img.loading = index === 0 ? "eager" : "lazy";
    img.decoding = "async";

    const caption = document.createElement("figcaption");
    caption.className = "carousel-caption";

    const tag = document.createElement("span");
    tag.className = "caption-tag";
    tag.textContent = `Memória ${String(index + 1).padStart(2, "0")}`;

    const title = document.createElement("h3");
    title.textContent = "Um momento nosso";

    caption.append(tag, title);
    slide.append(img, caption);
    track.appendChild(slide);
  });
}

function iniciarCarrossel() {
  const track = document.getElementById("carousel-track");
  const viewport = document.getElementById("carousel-viewport");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const dotsContainer = document.getElementById("carousel-dots");
  const counterEl = document.getElementById("carousel-counter");
  const autoplayBtn = document.getElementById("carousel-autoplay-btn");

  if (!track || !viewport) return;

  const slides = Array.from(track.querySelectorAll(".carousel-slide"));
  const total = slides.length;
  if (total === 0) return;

  let indiceAtual = 0;
  let autoplayAtivo = true;
  let timer = null;
  let toqueInicioX = 0;

  // Cria os pontos indicadores
  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Ir para a foto ${idx + 1}`);
    dot.addEventListener("click", () => {
      irPara(idx);
      reiniciarAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll(".carousel-dot"));

  function atualizarUI() {
    track.style.transform = `translateX(-${indiceAtual * 100}%)`;
    counterEl.textContent = `${indiceAtual + 1} / ${total}`;

    dots.forEach((dot, idx) => {
      const ativo = idx === indiceAtual;
      dot.classList.toggle("is-active", ativo);
      dot.setAttribute("aria-selected", String(ativo));
    });
  }

  function irPara(novoIndice) {
    indiceAtual = (novoIndice + total) % total;
    atualizarUI();
  }

  function iniciarTimer() {
    pararTimer();
    if (autoplayAtivo) {
      timer = setInterval(() => irPara(indiceAtual + 1), 4500);
    }
  }

  function pararTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function reiniciarAutoplay() {
    if (autoplayAtivo) iniciarTimer();
  }

  prevBtn.addEventListener("click", () => {
    irPara(indiceAtual - 1);
    reiniciarAutoplay();
  });

  nextBtn.addEventListener("click", () => {
    irPara(indiceAtual + 1);
    reiniciarAutoplay();
  });

  autoplayBtn.addEventListener("click", () => {
    autoplayAtivo = !autoplayAtivo;
    autoplayBtn.textContent = autoplayAtivo ? "⏸ Pausar" : "▶ Automático";
    autoplayBtn.setAttribute(
      "aria-label",
      autoplayAtivo ? "Pausar apresentação automática" : "Ativar apresentação automática"
    );
    if (autoplayAtivo) {
      iniciarTimer();
    } else {
      pararTimer();
    }
  });

  // Pausa ao passar o mouse
  viewport.addEventListener("mouseenter", pararTimer);
  viewport.addEventListener("mouseleave", reiniciarAutoplay);

  // Navegação por teclado
  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      irPara(indiceAtual - 1);
      reiniciarAutoplay();
    } else if (e.key === "ArrowRight") {
      irPara(indiceAtual + 1);
      reiniciarAutoplay();
    }
  });

  // Suporte a deslize (swipe) no celular
  viewport.addEventListener("touchstart", (e) => {
    toqueInicioX = e.changedTouches[0].clientX;
  }, { passive: true });

  viewport.addEventListener("touchend", (e) => {
    const deltaX = e.changedTouches[0].clientX - toqueInicioX;
    if (Math.abs(deltaX) > 40) {
      irPara(deltaX < 0 ? indiceAtual + 1 : indiceAtual - 1);
      reiniciarAutoplay();
    }
  }, { passive: true });

  atualizarUI();
  iniciarTimer();
}

/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  iniciarContador();
  iniciarPlayerMusica();
  iniciarParticulasHero();
  iniciarScrollEfeitos();
  iniciarLightbox();
  iniciarJogoDaMemoria();
  gerarSlidesCarrossel();
  iniciarCarrossel();
});
