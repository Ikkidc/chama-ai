const produtos = {
    "X-Burger": 20,
    "Pizza Calabresa": 35,
    "Refrigerante": 6
  };
  
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  
  function abrirTela(tela) {
    document.getElementById("home").style.display = "none";
    document.getElementById("cardapio").style.display = "none";
    document.getElementById("carrinho").style.display = "none";
  
    document.getElementById(tela).style.display = "block";
  
    if (tela === "carrinho") atualizarCarrinho();
  }
  
  function adicionarCarrinho(nome) {
    let item = carrinho.find(i => i.nome === nome);
  
    if (item) item.qtd++;
    else carrinho.push({ nome, qtd: 1 });
  
    salvarCarrinho();
    alert(nome + " adicionado!");
  }
  
  function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }
  
  function atualizarCarrinho() {
    let lista = document.getElementById("listaCarrinho");
    lista.innerHTML = "";
  
    let total = 0;
  
    carrinho.forEach(item => {
      let preco = produtos[item.nome];
      let subtotal = preco * item.qtd;
      total += subtotal;
  
      let li = document.createElement("li");
      li.innerHTML = `${item.nome} x${item.qtd} - R$ ${subtotal}`;
  
      lista.appendChild(li);
    });
  
    document.getElementById("total").innerText = "Total: R$ " + total;
  }
  