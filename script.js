const container = document.getElementById("cards-container");
const searchInput = document.getElementById("search");
const statusFilter = document.getElementById("statusFilter");
const loadMoreBtn = document.getElementById("loadMore");
const loginBtn = document.getElementById("loginBtn");

let pagina = 1;

// Buscar personagens
async function buscarPersonagens(reset = false) {

  if (reset) {
    pagina = 1;
    container.innerHTML = "";
  }

  const nome = searchInput.value;
  const status = statusFilter.value;

  let url = `https://rickandmortyapi.com/api/character?page=${pagina}`;

  if (nome) {
    url += `&name=${nome}`;
  }

  if (status) {
    url += `&status=${status}`;
  }

  try {

    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error();
    }

    const dados = await resposta.json();

    criarCards(dados.results);

  } catch {

    container.innerHTML = `
      <h2 style="text-align:center;">
        Personagem não encontrado
      </h2>
    `;
  }
}

// Criar cards
function criarCards(personagens) {

  personagens.forEach(personagem => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <img src="${personagem.image}">
      <h2>${personagem.name}</h2>
      <p>Status: ${personagem.status}</p>
      <p>Espécie: ${personagem.species}</p>
    `;

    container.appendChild(card);
  });
}

// Buscar
searchInput.addEventListener("input", () => {
  buscarPersonagens(true);
});

// Filtro
statusFilter.addEventListener("change", () => {
  buscarPersonagens(true);
});

// Paginação
loadMoreBtn.addEventListener("click", () => {
  pagina++;
  buscarPersonagens();
});

// LOGIN
loginBtn.addEventListener("click", () => {

  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const msg = document.getElementById("login-msg");

  if (user === "" || pass === "") {

    msg.textContent = "Preencha os campos";
    msg.style.color = "orange";
    return;
  }

  if (pass.length < 5) {

    msg.textContent = "Senha precisa ter 5 caracteres";
    msg.style.color = "red";
    return;
  }

  msg.textContent = `Bem-vindo ${user}`;
  msg.style.color = "lightgreen";

  document.getElementById("login-box").style.display = "none";
});

// Inicial
buscarPersonagens();