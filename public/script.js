const produtos = [

  {
    nome: "Notebook",
    preco: 3500,
    categoria: "Tecnologia"
  },

  {
    nome: "Mouse",
    preco: 120,
    categoria: "Tecnologia"
  },

  {
    nome: "Camiseta",
    preco: 80,
    categoria: "Roupas"
  },

  {
    nome: "Tênis",
    preco: 250,
    categoria: "Roupas"
  }

];

// PEGAR ELEMENTOS DO DOM
const areaProdutos =
  document.getElementById("produtos");

const busca =
  document.querySelector("#busca");

const detalhes =
  document.querySelector("#detalhes");


// FUNÇÃO PARA MOSTRAR PRODUTOS
function renderizarProdutos(lista) {

  areaProdutos.innerHTML = "";

  lista.forEach(produto => {

    const card =
      document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <h3>${produto.nome}</h3>

      <p>R$ ${produto.preco}</p>

      <button class="btnDetalhes">
        Ver detalhes
      </button>
    `;

    // BOTÃO DETALHES
    card.querySelector(".btnDetalhes")
      .addEventListener("click", () => {

        detalhes.innerHTML = `
          <h2>${produto.nome}</h2>

          <p>Preço: R$ ${produto.preco}</p>

          <p>Categoria:
          ${produto.categoria}</p>
        `;
      });

    areaProdutos.appendChild(card);
  });

  // querySelectorAll obrigatório
  const cards =
    document.querySelectorAll(".card");

  console.log(cards);
}


// FILTRO
function filtrarProdutos() {

  const texto =
    busca.value.toLowerCase();

  const filtrados =
    produtos.filter(produto => {

      return produto.nome
        .toLowerCase()
        .includes(texto);
    });

  renderizarProdutos(filtrados);
}


// EVENTO DA BUSCA
busca.addEventListener(
  "input",
  filtrarProdutos
);


// BOTÃO RESETAR
document
  .getElementById("resetar")
  .addEventListener("click", () => {

    busca.value = "";

    renderizarProdutos(produtos);
  });


// INICIAR
renderizarProdutos(produtos);