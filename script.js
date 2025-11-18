// Seleciona os elementos do menu
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

// Adiciona um evento de "clique" no ícone do hamburger
hamburger.addEventListener("click", () => {
    // Alterna a classe 'active' que criamos no CSS
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

// Fecha o menu quando clicar num link (para não ficar aberto na frente do conteúdo)
document.querySelectorAll(".nav-links li a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
}));