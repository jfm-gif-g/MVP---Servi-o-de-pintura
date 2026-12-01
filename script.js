const servicos = [
  {
    id: "residencial",
    nome: "Pintura Residencial",
    preco: 28,
    descricao: "Pintura interna de salas, quartos e tetos com proteção de móveis.",
    imagem: "imagens/pintura-residencial.svg"
  },
  {
    id: "fachada",
    nome: "Pintura de Fachada",
    preco: 38,
    descricao: "Pintura externa resistente ao sol e à chuva para casas e muros.",
    imagem: "imagens/pintura-fachada.svg"
  },
  {
    id: "textura",
    nome: "Textura e Cimento Queimado",
    preco: 55,
    descricao: "Acabamentos decorativos modernos para paredes de destaque.",
    imagem: "imagens/textura-decorativa.svg"
  },
  {
    id: "comercial",
    nome: "Pintura Comercial",
    preco: 32,
    descricao: "Pintura rápida para lojas e escritórios sem cheiro forte.",
    imagem: "imagens/pintura-comercial.svg"
  }
];

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

const selectServico = document.getElementById("servico");
const inputMetragem = document.getElementById("metragem");
const valorEstimadoEl = document.getElementById("valor-estimado");
const detalheEstimativaEl = document.getElementById("detalhe-estimativa");

function atualizarEstimativa() {
  const servico = servicos.find((s) => s.id === selectServico.value) || servicos[0];
  const metragem = Math.max(10, Number(inputMetragem.value) || 0);
  const total = metragem * servico.preco;

  valorEstimadoEl.textContent = formatarPreco(total);
  detalheEstimativaEl.textContent = `${metragem} m² • ${servico.nome}`;
}

function mostrarServicos() {
  const lista = document.getElementById("lista-servicos");

  servicos.forEach(function (servico) {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <img src="${servico.imagem}" alt="${servico.nome}">
      <div class="card-conteudo">
        <h3>${servico.nome}</h3>
        <p class="card-desc">${servico.descricao}</p>
        <p class="preco">A partir de ${formatarPreco(servico.preco)} / m²</p>
        <button type="button">Solicitar orçamento</button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", function () {
      selectServico.value = servico.id;
      atualizarEstimativa();
      document.getElementById("orcamento").scrollIntoView({ behavior: "smooth" });
    });

    lista.appendChild(card);

    const option = document.createElement("option");
    option.value = servico.id;
    option.textContent = `${servico.nome} (${formatarPreco(servico.preco)}/m²)`;
    selectServico.appendChild(option);
  });
}

selectServico.addEventListener("change", atualizarEstimativa);
inputMetragem.addEventListener("input", atualizarEstimativa);

document.getElementById("form-orcamento").addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const servico = servicos.find((s) => s.id === selectServico.value);
  const metragem = inputMetragem.value;
  const confirmacao = document.getElementById("confirmacao");

  confirmacao.hidden = false;
  confirmacao.innerHTML = `
    <strong>Pedido recebido, ${nome}!</strong><br>
    Serviço: ${servico.nome} (${metragem} m² • estimativa ${valorEstimadoEl.textContent}).<br>
    Entraremos em contato pelo WhatsApp em breve!
  `;
});

mostrarServicos();
atualizarEstimativa();
