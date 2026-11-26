// ===== Lista de fotos da galeria =====
const fotos = [
  { arquivo: "lix1.jpg", legenda: "Lixeira e cartaz instalados em uma das unidades" },
  { arquivo: "selfie-lixeira.jpg", legenda: "Dia da instalação – 05/10" },
  { arquivo: "lix3.jpg", legenda: "Lixeira ao lado do balcão" },
  { arquivo: "lix4.jpg", legenda: "Ponto de coleta perto da porta" },
  { arquivo: "saco.jpg", legenda: "Cabelo recolhido em uma das coletas" },
  { arquivo: "sacos.jpg", legenda: "Todo o cabelo junto antes da entrega" },
  { arquivo: "banner.jpg", legenda: "Banner com a história da Horta Girassol" },
  { arquivo: "tunel.jpg", legenda: "Estufa com hortaliças" },
  { arquivo: "horta1.jpg", legenda: "Canteiros da horta" },
  { arquivo:  "espiral.jpg", legenda: "Canteiro em espiral"},
  
  
];

// Monta a galeria na tela
const listaFotos = document.getElementById("listaFotos");

fotos.forEach(function (foto) {
  const coluna = document.createElement("div");
  coluna.className = "col-6 col-md-4";

  const img = document.createElement("img");
  img.src = "img/" + foto.arquivo;
  img.alt = foto.legenda;
  img.className = "foto-galeria shadow-sm";
  img.loading = "lazy";

  // ao clicar, abre a foto grande no modal
  img.addEventListener("click", function () {
    abrirFoto(foto);
  });

  coluna.appendChild(img);
  listaFotos.appendChild(coluna);
});

// ===== Modal da foto =====
const modal = new bootstrap.Modal(document.getElementById("modalFoto"));

function abrirFoto(foto) {
  document.getElementById("imgModal").src = "img/" + foto.arquivo;
  document.getElementById("imgModal").alt = foto.legenda;
  document.getElementById("legendaFoto").textContent = foto.legenda;
  modal.show();
}

// ===== Contadores (animam quando aparecem na tela) =====
const contadores = document.querySelectorAll(".contador");

function animarContador(elemento) {
  const valorFinal = Number(elemento.dataset.valor);
  let atual = 0;
  const passo = Math.max(1, Math.ceil(valorFinal / 30));

  const intervalo = setInterval(function () {
    atual += passo;
    if (atual >= valorFinal) {
      atual = valorFinal;
      clearInterval(intervalo);
    }
    elemento.textContent = atual;
  }, 40);
}

const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      animarContador(entrada.target);
      observador.unobserve(entrada.target);
    }
  });
});

contadores.forEach(function (c) {
  observador.observe(c);
});

// ===== Sombra no menu quando rola a página =====
window.addEventListener("scroll", function () {
  document.getElementById("menu").classList.toggle("rolou", window.scrollY > 50);
});

// ===== Fecha o menu no celular ao clicar num link =====
document.querySelectorAll("#navLinks .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    const menuAberto = document.getElementById("navLinks");
    if (menuAberto.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menuAberto).hide();
    }
  });
});

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
