const apiDog = "https://dog.ceo/api/breeds/image/random";
const apiCat = "https://api.thecatapi.com/v1/images/search";

let petsCadastrados = [];

const nomesPets = [
  "Rex", "Luna", "Thor", "Mel", "Bob", "Nina", "Fred", "Maya",
  "Simba", "Belinha", "Charlie", "Lola", "Marley", "Amora",
  "Max", "Milu", "Fofinha", "Spike"
];

function gerarNome() {
  return nomesPets[Math.floor(Math.random() * nomesPets.length)];
}

function salvarLocal() {
  localStorage.setItem("pets", JSON.stringify(petsCadastrados));
}

function carregarLocal() {
  const dados = localStorage.getItem("pets");
  if (dados) {
    petsCadastrados = JSON.parse(dados);
  }
}

async function mostrarPets() {
  const container = document.getElementById("pets");
  if (!container) return;
  container.innerHTML = "";

  for (let i = 0; i < 8; i++) {
    let imgUrl = "";

    if (Math.random() > 0.5) {
      const res = await fetch(apiDog);
      const data = await res.json();
      imgUrl = data.message;
    } else {
      const res = await fetch(apiCat);
      const data = await res.json();
      imgUrl = data[0].url;
    }

    const nome = gerarNome();
    const div = document.createElement("div");
    div.className = "pet";
    div.innerHTML = `
      <img src="${imgUrl}" alt="Pet">
      <p>${nome}</p>
    `;
    container.appendChild(div);
  }

  petsCadastrados.forEach(pet => {
    const div = document.createElement("div");
    div.className = "pet";
    div.innerHTML = `
      <p>ID: ${pet.id}</p>
      <p>Nome: ${pet.nome}</p>
      <p>Dono: ${pet.dono}</p>
    `;
    container.appendChild(div);
  });
}

carregarLocal();
mostrarPets();

if (document.getElementById("formPet")) {
  document.getElementById("formPet").addEventListener("submit", e => {
    e.preventDefault();
    const nome = document.getElementById("nome").value;
    const dono = document.getElementById("dono").value;
    const id = petsCadastrados.length ? petsCadastrados[petsCadastrados.length - 1].id + 1 : 1;

    petsCadastrados.push({ id, nome, dono });
    salvarLocal();
    document.getElementById("msgCadastro").innerText = `Pet ${nome} cadastrado com sucesso! (ID: ${id})`;
    e.target.reset();
    mostrarPets();
  });
}

function deletarPet() {
  const id = parseInt(document.getElementById("petId").value);
  const index = petsCadastrados.findIndex(p => p.id === id);
  if (index !== -1) {
    const pet = petsCadastrados.splice(index, 1)[0];
    salvarLocal();
    document.getElementById("msgDelete").innerText = `Pet ${pet.nome} deletado com sucesso!`;
    mostrarPets();
  } else {
    document.getElementById("msgDelete").innerText = "ID não encontrado.";
  }
}
