// Coloque aqui o seu número no formato internacional
const numeroWhatsApp = "5585984041477"; // exemplo: +55 (Brasil) + DDD + número

document.querySelectorAll('.comprar').forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Encontrar o card do produto clicado
    const card = e.target.closest('.card');
    const nomeProduto = card.querySelector('h3').innerText;
    const precoProduto = card.querySelector('p').innerText;

    // Mensagem personalizada
    const mensagem = encodeURIComponent(
      `Olá! Quero finalizar a compra do produto: ${nomeProduto} - ${precoProduto}`
    );

    // Abrir WhatsApp com número e mensagem
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensagem}`, "_blank");
  });
});
