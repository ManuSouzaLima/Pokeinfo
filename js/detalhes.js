const parametros = new URLSearchParams(window.location.search)
const imagem_pokemon = document.getElementById("imagem-pokemon")
const detalhes_pokemon = document.getElementById("detalhes-pokemon")
const id = parametros.get("id")

async function selecionarPokemon(id) {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const dados = await resposta.json();
    console.log(dados.name)
    return dados   
}

async function carregarPagina() {
    const dados = await selecionarPokemon(id)
    imagem_pokemon.innerHTML = `    
        <img style="width:90vh" src="${dados.sprites.front_default}">
        <a></a>
    `
    detalhes_pokemon.innerHTML = `
        <div class="d-flex flex-column">
            <h1 class="text-light">Nome: ${dados.name}</h1>
            <div>
                <span class="badge w-25 bg-primary p-2 fs-6">${dados.types[0].type.name}</span>
            </div>
            <h1 class="text-light">id: ${dados.id}</h1>
            <h1 class="text-light">tamanho: ${dados.weight} cm</h1>
        </div>
    `
}

carregarPagina()




