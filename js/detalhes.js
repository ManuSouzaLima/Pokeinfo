const parametros = new URLSearchParams(window.location.search)
const imagem_pokemon = document.getElementById("imagem-pokemon")
const detalhes_pokemon = document.getElementById("detalhes-pokemon")
const id = parametros.get("id")

async function selecionarPokemon(id) {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const dados = await resposta.json();
    return dados;
}

async function pegarEspecie(id) {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
    const dados = await resposta.json();
    return dados;
}

function pegarHabilidadePrincipal(dados) {
    return dados.abilities[0].ability.name;
}

function pegarTipo(dados) {
    return dados.types[0].type.name;
}

function pegarAltura(dados) {
    return (dados.height / 10).toFixed(1);
}

function pegarPeso(dados) {
    return (dados.weight / 10).toFixed(1);
}

function pegarDescricao(dadosEspecie) {
    return dadosEspecie.flavor_text_entries[0].flavor_text;
}

async function carregarPagina() {
    const dados = await selecionarPokemon(id)
    const dadosEspecie = await pegarEspecie(id)

    const habilidade = pegarHabilidadePrincipal(dados)
    const descricao = pegarDescricao(dadosEspecie)
    const altura = pegarAltura(dados)
    const peso = pegarPeso(dados)
    const tipo = pegarTipo(dados)

    imagem_pokemon.innerHTML = `    
        <img src="${dados.sprites.front_default}">
        <a></a> 
    `
    detalhes_pokemon.innerHTML = `
        <div class="d-flex flex-column">
            <h1>Informações do Pokemon</h1>
            <div>
                <span class="badge w-25 bg-primary p-2 fs-5">${tipo}</span>
            </div>
            <hr>
            <div style="border:solid 2px white" class="p-3"> 
                <h3 class="text-light">Id: ${dados.id}</h3>    
                <h3 class="text-light">Nome: ${dados.name}</h3>
                <h3 class="text-light">Altura: ${altura} m</h3>
                <h3 class="text-light">Peso: ${peso} kg</h3>
                <h3 class="text-light">Habilidade: ${habilidade}</h3>   
                <h3 class="text-light">Descrição: ${descricao}</h3>
            </div>
        </div>
    `
}
carregarPagina()