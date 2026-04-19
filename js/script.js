const botao_iniciar = document.getElementById("botao-inicial")
const botao_ver_todos = document.getElementById("botao-ver-todos")
const sessao_pokemons = document.getElementById("sessao-pokemons")
const botao_pesquisar = document.getElementById("botao-pesquisar")
const lista_pokemons = document.getElementById("lista-pokemon")


function criarCard(dadosPokemon)
{
    const card = `
        <div class="d-flex justify-content-center">
            <div class="card h-100" style="width: 25rem;"> 
                <img src="${dadosPokemon.sprites.front_default}" class="card-img-top w-50 mx-auto" alt="${dadosPokemon.name}">
                <div class="card-body text-center">
                    <h1 class="card-title text-capitalize display-6">${dadosPokemon.name}</h1>
                    <p class="card-text fs-4">ID: #${dadosPokemon.id}</p>
                    <span class="badge bg-primary p-2 fs-6">${dadosPokemon.types[0].type.name}</span>
                </div>
        </div>
    </div>
    `
    lista_pokemons.innerHTML = card
}

botao_iniciar.addEventListener("click", () => {
    sessao_pokemons.classList.remove("d-none")
    sessao_pokemons.scrollIntoView({
        behavior: "smooth",
        block:"start"
    })
})

botao_pesquisar.addEventListener("click", () => {
    lista_pokemons.innerHTML = ""
    const nome_pokemon = document.getElementById("pesquisar-pokemons")
    const mensagem_erro_pesquisa = document.getElementById("erro-pesquisa")
    if (!nome_pokemon.value)
    {
        mensagem_erro_pesquisa.textContent = "Preencha o campo acima com o nome do pokemon"
        mensagem_erro_pesquisa.classList.remove("d-none")
        return
    }
    else
    {
        mensagem_erro_pesquisa.classList.add("d-none")
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${nome_pokemon.value}`)
        .then(resposta => {
            if (resposta.ok === false){
                mensagem_erro_pesquisa.classList.remove("d-none")
                mensagem_erro_pesquisa.textContent = "Este pokemon não existe"
                return
            }
            return resposta.json()
        })
        .then(dados => criarCard(dados))
        .catch(erro => console.error(erro));
})

