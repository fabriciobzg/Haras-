// ===== Haras Vale das Pedras =====
const WHATS_HARAS = "5511993530816";
const WHATS_EQUO = "5511978519997";

// Fotos da galeria (arquivos em img/foto-XX.webp e img/foto-XX-p.webp)
const FOTOS = [
  ["06", "Cavaleira em silhueta correndo na pista ao pôr do sol"],
  ["07", "Cabeça de cavalo em preto e branco"],
  ["09", "Cavaleiro entre árvores levantando poeira"],
  ["12", "Amazona treinando na pista no fim de tarde"],
  ["08", "Cavaleiro vindo em direção à câmera sob uma árvore"],
  ["19", "Crina de cavalo em preto e branco"],
  ["15", "Treino na pista com sol e poeira"],
  ["25", "Cavalo tordilho encilhado"],
  ["33", "Cavaleiro na pista ao entardecer"],
  ["18", "Arreios pendurados nas baias"],
  ["37", "Amazona montada na pista"],
  ["13", "Silhueta de cavaleiro na pista"],
  ["26", "Tratador com feno em preto e branco"],
  ["38", "Amazona galopando com poeira"],
  ["17", "Patas do cavalo na poeira"],
  ["27", "Cavaleiro sorrindo em cavalo tordilho"],
  ["35", "Cavaleira contra a luz do sol"],
  ["22", "Corredor das baias em preto e branco"],
  ["29", "Bota no estribo"],
  ["14", "Paisagem dos morros ao redor do haras"],
  ["36", "Pessoa conduzindo cavalo em preto e branco"],
  ["41", "Preparando o cavalo para montar"],
  ["34", "Cavaleiro na pista em preto e branco"],
  ["32", "Detalhe de bota e calça jeans na sela"],
];

// Topo muda de cor ao rolar
const topo = document.getElementById("topo");
const marcarTopo = () => topo.classList.toggle("rolou", window.scrollY > 40);
marcarTopo();
window.addEventListener("scroll", marcarTopo, { passive: true });

// Menu do celular
const menu = document.getElementById("menu");
const menuBotao = document.getElementById("menuBotao");
const fecharMenu = () => {
  menu.classList.remove("aberto");
  menuBotao.setAttribute("aria-expanded", "false");
  menuBotao.setAttribute("aria-label", "Abrir menu");
};
menuBotao.addEventListener("click", () => {
  const abrir = !menu.classList.contains("aberto");
  menu.classList.toggle("aberto", abrir);
  menuBotao.setAttribute("aria-expanded", String(abrir));
  menuBotao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  if (abrir) topo.classList.add("rolou"); else marcarTopo();
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fecharMenu));

// Galeria (fotos em pé têm tamanho 479x720; as deitadas, 720x479)
const EM_PE = { "08": [500, 720], "19": 1, "25": 1, "18": 1, "37": 1, "27": 1, "22": 1, "29": 1, "36": 1, "41": 1, "32": 1 };
const grade = document.getElementById("galeriaGrade");
FOTOS.forEach(([n, alt], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-label", "Ampliar foto: " + alt);
  const [w, h] = Array.isArray(EM_PE[n]) ? EM_PE[n] : EM_PE[n] ? [479, 720] : [720, 479];
  b.innerHTML = `<img src="img/foto-${n}-p.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy">`;
  b.addEventListener("click", () => abrirLupa(i));
  grade.appendChild(b);
});

const lupa = document.getElementById("lupa");
const lupaImg = document.getElementById("lupaImg");
let atual = 0;
function mostrar(i) {
  atual = (i + FOTOS.length) % FOTOS.length;
  const [n, alt] = FOTOS[atual];
  lupaImg.src = `img/foto-${n}.webp`;
  lupaImg.alt = alt;
}
function abrirLupa(i) { mostrar(i); lupa.showModal(); }
document.getElementById("lupaFechar").addEventListener("click", () => lupa.close());
document.getElementById("lupaAnt").addEventListener("click", () => mostrar(atual - 1));
document.getElementById("lupaProx").addEventListener("click", () => mostrar(atual + 1));
lupa.addEventListener("click", (e) => { if (e.target === lupa) lupa.close(); });
lupa.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") mostrar(atual - 1);
  if (e.key === "ArrowRight") mostrar(atual + 1);
});
// Arrastar o dedo no celular
let toqueX = null;
lupa.addEventListener("touchstart", (e) => { toqueX = e.touches[0].clientX; }, { passive: true });
lupa.addEventListener("touchend", (e) => {
  if (toqueX === null) return;
  const dx = e.changedTouches[0].clientX - toqueX;
  if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
  toqueX = null;
});

// Links dos cartões já escolhem o assunto no formulário
const assunto = document.getElementById("assunto");
document.querySelectorAll("[data-assunto]").forEach((a) =>
  a.addEventListener("click", () => { assunto.value = a.dataset.assunto; })
);

// Formulário: abre o WhatsApp com a mensagem pronta
const form = document.getElementById("form");
const erro = document.getElementById("formErro");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  if (!nome) {
    erro.textContent = "Escreva seu nome para a gente saber com quem está falando.";
    form.nome.focus();
    return;
  }
  erro.textContent = "";
  const tema = form.assunto.value;
  const msg = form.mensagem.value.trim();
  let texto = `Olá! Meu nome é ${nome}. Vim pelo site e tenho interesse em: ${tema}.`;
  if (msg) texto += `\n\n${msg}`;
  const numero = tema === "Equoterapia" ? WHATS_EQUO : WHATS_HARAS;
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});

// Animação suave ao aparecer na tela
const alvos = document.querySelectorAll(".cabeca, .cartao, .sobre__in > *, .equo__in > *, .estrutura__grade figure, .visite__in > *, .contato__in > *, .numeros__in > div");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  alvos.forEach((el) => { el.classList.add("surge"); obs.observe(el); });
}

// Rolagem que "caminha" pelo site ao clicar nos links do menu
const ALTURA_TOPO = 72;
let rolagemAtiva = null;
// destino(): devolve onde parar, recalculado a cada quadro (se uma foto
// carregar no caminho e a página crescer, o fim acompanha)
function rolarAte(destino) {
  const limite = (y) => Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
  const inicio = window.scrollY;
  const distancia = limite(destino()) - inicio;
  if (Math.abs(distancia) < 2) return;
  // Mais longe = um pouco mais demorado, entre 0,8 e 2,2 segundos
  const duracao = Math.min(2200, Math.max(800, 500 + Math.abs(distancia) * 0.32));
  const suavizar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const comeco = performance.now();
  if (rolagemAtiva) cancelAnimationFrame(rolagemAtiva);
  const passo = (agora) => {
    const t = Math.min(1, (agora - comeco) / duracao);
    window.scrollTo(0, inicio + (limite(destino()) - inicio) * suavizar(t));
    rolagemAtiva = t < 1 ? requestAnimationFrame(passo) : null;
  };
  rolagemAtiva = requestAnimationFrame(passo);
}
// Se a pessoa mexer na tela no meio do caminho, para a animação
["wheel", "touchstart", "keydown"].forEach((ev) =>
  window.addEventListener(ev, () => {
    if (rolagemAtiva) { cancelAnimationFrame(rolagemAtiva); rolagemAtiva = null; }
  }, { passive: true })
);
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href");
    const alvo = id === "#inicio" ? document.body : document.querySelector(id);
    if (!alvo) return;
    e.preventDefault();
    rolarAte(() => (id === "#inicio" ? 0 : alvo.getBoundingClientRect().top + window.scrollY - ALTURA_TOPO));
    history.replaceState(null, "", id);
  });
});
