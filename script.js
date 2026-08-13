let carrinho = [];
let total = 0;

function adicionarCarrinho(produto, preco) {
  carrinho.push({produto, preco});
  total += preco;
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  lista.innerHTML = "";
  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.produto} - R$ ${item.preco.toFixed(2)}`;
    lista.appendChild(li);
  });
  document.getElementById("total").textContent = `Total: R$ ${total.toFixed(2)}`;
}

function finalizarCompra() {
  const mensagem = carrinho.map(item => `${item.produto} - R$ ${item.preco.toFixed(2)}`).join("\n");
  const texto = `Pedido:\n${mensagem}\nTotal: R$ ${total.toFixed(2)}\nEntrega: Endereço informado pelo cliente.`;
  const url = `https://wa.me/5585984041477?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}
