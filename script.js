const track = document.querySelector('.carousel-track');
const indicators = document.querySelector('.indicators');
const cards = document.querySelectorAll('.card');
let index = 0;

// Criar indicadores
cards.forEach((_, i) => {
  const dot = document.createElement('div');
  if(i===0) dot.classList.add('active');
  indicators.appendChild(dot);
  dot.addEventListener('click', () => moveToSlide(i));
});

function moveToSlide(i){
  track.style.transform = `translateX(-${i*320}px)`;
  indicators.querySelectorAll('div').forEach(dot => dot.classList.remove('active'));
  indicators.children[i].classList.add('active');
  index = i;
}

// Autoplay
setInterval(() => {
  index = (index+1) % cards.length;
  moveToSlide(index);
}, 4000);

// Função de compra
document.querySelectorAll('.comprar').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Compra finalizada! Obrigado por escolher nossa Loja Esportiva.');
    // Futuramente: integrar com carrinho/checkout real
  });
});
