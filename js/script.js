const botao_iniciar = document.getElementById("botao-inicial")
const botao_ver_todos = document.getElementById("botao-ver-todos")
const sessao_pokemons = document.getElementById("sessao-pokemons")
const botao_pesquisar = document.getElementById("botao-pesquisar")
const lista_pokemons = document.getElementById("lista-pokemon")

function criarCard(dadosPokemon) {
    const card = `
        <div class="card h-100" style="width: 25%;"> 
            <img src="${dadosPokemon.sprites.front_default}" class="card-img-top w-50 mx-auto" alt="${dadosPokemon.name}">
            <div class="card-body text-center">
                <h1 class="card-title text-capitalize display-6">${dadosPokemon.name}</h1>
                <p class="card-text fs-4">ID: #${dadosPokemon.id}</p> 
                <div class="mt-3">
                    <a href="detalhes.html?id=${dadosPokemon.id}" class="botao-principal p-2 w-100 text-center text-decoration-none text-dark">
                        Ver detalhes
                    </a>
                </div>
            </div>
        </div>
    `
    lista_pokemons.innerHTML += card
}

async function selecionarPokemon(id) {
    try {
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const dados = await resposta.json();
        criarCard(dados);
    } catch (erro) {
        console.error("Erro ao buscar Pokémon:", erro);
    }
}

botao_iniciar.addEventListener("click", () => {
    sessao_pokemons.classList.remove("d-none")
    sessao_pokemons.scrollIntoView({
        behavior: "smooth",
        block: "start"
    })
})

botao_pesquisar.addEventListener("click", async () => {
    lista_pokemons.innerHTML = ""
    const nome_pokemon = document.getElementById("pesquisar-pokemons")
    const mensagem_erro_pesquisa = document.getElementById("erro-pesquisa")

    if (!nome_pokemon.value) {
        mensagem_erro_pesquisa.textContent = "Preencha o campo acima com o nome do pokemon"
        mensagem_erro_pesquisa.classList.remove("d-none")
        return
    }

    try {
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome_pokemon.value.toLowerCase()}`);
        
        if (!resposta.ok) {
            mensagem_erro_pesquisa.classList.remove("d-none");
            mensagem_erro_pesquisa.textContent = "Este pokemon não existe";
            return;
        }

        mensagem_erro_pesquisa.classList.add("d-none");
        const dados = await resposta.json();
        criarCard(dados);
    } catch (erro) {
        console.error(erro);
    }
})

botao_ver_todos.addEventListener("click", async () => {
    lista_pokemons.innerHTML = ""

    try {
        const resposta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=30");
        const dados = await resposta.json();

        // O loop 'for' clássico funciona perfeitamente com await para garantir a ordem
        for (let i = 0; i < dados.results.length; i++) {
            // Usamos o ID real baseado na ordem (i + 1)
            await selecionarPokemon(i + 1);
        }
    } catch (erro) {
        console.error("Erro ao listar todos:", erro);
    }
})