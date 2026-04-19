const botao_iniciar = document.getElementById("botao-inicial")
const sessao_pokemons = document.getElementById("sessao-pokemons")

botao_iniciar.addEventListener("click", () => {
    sessao_pokemons.classList.remove("d-none")
    sessao_pokemons.scrollIntoView({
        behavior: "smooth",
        block:"start"
    })
})

