// ── HAMBURGER MENU ──
const navbar = document.querySelector('.navbar');
const linksDiv = document.querySelector('.links');

// Cria botão hamburger
const hamburger = document.createElement('button');
hamburger.className = 'hamburger';
hamburger.setAttribute('aria-label', 'Menu');
hamburger.innerHTML = '<span></span><span></span><span></span>';
navbar.appendChild(hamburger);

// Cria menu mobile
const mobileNav = document.createElement('nav');
mobileNav.className = 'mobile-nav';

const navLinks = linksDiv.querySelectorAll('a');
navLinks.forEach(link => {
  const clone = link.cloneNode(true);
  clone.addEventListener('click', () => closeMobileNav());
  mobileNav.appendChild(clone);
});

document.body.appendChild(mobileNav);

function closeMobileNav() {
  mobileNav.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// ── ANIMAÇÃO DE SCROLL ──
const elementos = document.querySelectorAll(
  ".service-card, .features div, .sobre-text, .sobre-box, .numbers, .contato"
);

function animarScroll() {
  elementos.forEach((el) => {
    const topo = el.getBoundingClientRect().top;
    if (topo < window.innerHeight - 80) {
      el.classList.add("ativo");
    }
  });
}

window.addEventListener("scroll", animarScroll);
window.addEventListener("load", animarScroll);
animarScroll();

// ── WHATSAPP ──
function enviarWhatsApp(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const servico = document.getElementById("servico").value;
  const horario = document.getElementById("horario").value;

  const mensagem = `Olá, meu nome é ${nome}. Gostaria de agendar: ${servico}. Melhor horário: ${horario}`;

  const numero = "5596991234567";
  const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank");
}