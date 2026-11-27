const servicos = [
  {
    nome: "Pintura Residencial",
    preco: 28,
    descricao: "Pintura interna de salas, quartos e tetos com proteção de móveis.",
    imagem: "imagens/pintura-residencial.svg"
  },
  {
    nome: "Pintura de Fachada",
    preco: 38,
    descricao: "Pintura externa resistente ao sol e à chuva para casas e muros.",
    imagem: "imagens/pintura-fachada.svg"
  },
  {
    nome: "Textura e Cimento Queimado",
    preco: 55,
    descricao: "Acabamentos decorativos modernos para paredes de destaque.",
    imagem: "imagens/textura-decorativa.svg"
  },
  {
    nome: "Pintura Comercial",
    preco: 32,
    descricao: "Pintura rápida para lojas e escritórios sem cheiro forte.",
    imagem: "imagens/pintura-comercial.svg"
  }
];

// Cria um card reutilizável para cada serviço
function criarCard(servico) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = servico.imagem;
  imagem.alt = servico.nome;

  const nome = document.createElement("h3");
  nome.textContent = servico.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent =
    servico.preco.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    }) + " / m²";

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function () {
    alert(
      "Serviço: " + servico.nome +
      "\nValor base: " + servico.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) + " / m²" +
      "\nDetalhes: " + servico.descricao
    );
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarServicos() {
  const lista = document.getElementById("lista-servicos");

  servicos.forEach(function (servico) {
    const card = criarCard(servico);
    lista.appendChild(card);
  });
}

mostrarServicos();
