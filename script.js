let restaurante = "chama_ai_padrao";
let carrinho = JSON.parse(localStorage.getItem("carrinho_" + restaurante)) || [];

const precos = {
  "X-Burger": 20,
  "Pizza Calabresa": 35,
  "Refrigerante": 6
};

function salvarCarrinho() {
  localStorage.setItem("carrinho_" + restaurante, JSON.stringify(carrinho));
}

function abrirTela(tela) {
  document.getElementById("home").style.display = "none";
  document.getElementById("cardapio").style.display = "none";
  document.getElementById("carrinho").style.display = "none";

  document.getElementById(tela).style.display = "block";

  if (tela === "carrinho") atualizarCarrinho();
}

function adicionarCarrinho(item) {
  carrinho.push(item);
  salvarCarrinho();
  alert(item + " adicionado!");
}

function removerItem(index) {
  carrinho.splice(index, 1);
  salvarCarrinho();
  atualizarCarrinho();
}

function atualizarCarrinho() {
  let lista = document.getElementById("listaCarrinho");
  let total = 0;

  lista.innerHTML = "";

  carrinho.forEach((item, index) => {
    total += precos[item];

    lista.innerHTML += `
      <li>
        ${item} - R$ ${precos[item]}
        <button onclick="removerItem(${index})">❌</button>
      </li>
    `;
  });

  document.getElementById("total").innerText = "Total: R$ " + total;
}

window.onload = () => {
  abrirTela("home");
};
