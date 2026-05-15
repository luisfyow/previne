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