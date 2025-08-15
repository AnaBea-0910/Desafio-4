const jogos = [
    {
        id: 1,
        titulo: "Celeste",
        genero: "aventura",
        preco: "R$ 29,90",
        imagem: "https://placehold.co/400x200/8e44ad/ffffff?text=Celeste",
        descricao: "Um jogo de plataforma desafiador e emocionante."
    },
    {
        id: 2,
        titulo: "Hollow Knight",
        genero: "acao",
        preco: "R$ 37,99",
        imagem: "https://placehold.co/400x200/2c3e50/ffffff?text=Hollow+Knight",
        descricao: "Explore um mundo subterrâneo misterioso."
    },
    {
        id: 3,
        titulo: "Stardew Valley",
        genero: "rpg",
        preco: "R$ 24,99",
        imagem: "https://placehold.co/400x200/27ae60/ffffff?text=Stardew+Valley",
        descricao: "Cultive, explore e faça amigos em uma vila encantadora."
    },
    {
        id: 4,
        titulo: "Limbo",
        genero: "puzzle",
        preco: "R$ 19,90",
        imagem: "https://placehold.co/400x200/34495e/ffffff?text=Limbo",
        descricao: "Uma aventura sombria e misteriosa em preto e branco."
    },
    {
        id: 5,
        titulo: "Fez",
        genero: "puzzle",
        preco: "R$ 22,00",
        imagem: "https://placehold.co/400x200/f39c12/ffffff?text=Fez",
        descricao: "Gire o mundo e descubra novos caminhos."
    },
    {
        id: 6,
        titulo: "Dead Cells",
        genero: "acao",
        preco: "R$ 45,00",
        imagem: "https://placehold.co/400x200/c0392b/ffffff?text=Dead+Cells",
        descricao: "Combates rápidos e desafiadores em um rogue-lite viciante."
    },
    {
        id: 7,
        titulo: "Journey",
        genero: "aventura",
        preco: "R$ 29,99",
        imagem: "https://placehold.co/400x200/d35400/ffffff?text=Journey",
        descricao: "Uma jornada emocional e visualmente deslumbrante."
    },
    {
        id: 8,
        titulo: "Undertale",
        genero: "rpg",
        preco: "R$ 19,90",
        imagem: "https://placehold.co/400x200/7f8c8d/ffffff?text=Undertale",
        descricao: "Um RPG único onde suas escolhas realmente importam."
    }
];

const galeria = document.getElementById("galeria-de-jogos");
const filtros = document.querySelectorAll(".filtro");
const buscaInput = document.getElementById("busca");

let generoAtual = "todos";
let termoBusca = "";

function renderizarJogos(jogosFiltrados) {
    galeria.innerHTML = "";
    if (jogosFiltrados.length === 0) {
        galeria.innerHTML = "<p>Nenhum jogo encontrado.</p>";
        return;
    }

    jogosFiltrados.forEach(jogo => {
        galeria.innerHTML += `
            <div class="card-jogo">
                <img src="${jogo.imagem}" alt="${jogo.titulo}">
                <div class="info">
                    <h3>${jogo.titulo}</h3>
                    <p><strong>Gênero:</strong> ${jogo.genero}</p>
                    <p><strong>Preço:</strong> ${jogo.preco}</p>
                    <p>${jogo.descricao}</p>
                </div>
            </div>
        `;
    });
}

function aplicarFiltros() {
    let filtrados = jogos;

    if (generoAtual !== "todos") {
        filtrados = filtrados.filter(j => j.genero === generoAtual);
    }

    if (termoBusca.trim() !== "") {
        const termo = termoBusca.toLowerCase();
        filtrados = filtrados.filter(j => 
            j.titulo.toLowerCase().includes(termo) ||
            j.genero.toLowerCase().includes(termo)
        );
    }

    renderizarJogos(filtrados);
}

filtros.forEach(botao => {
    botao.addEventListener("click", () => {
        filtros.forEach(btn => btn.classList.remove("ativo"));
        botao.classList.add("ativo");

        generoAtual = botao.dataset.genero;
        aplicarFiltros();
    });
});

buscaInput.addEventListener("input", (e) => {
    termoBusca = e.target.value;
    aplicarFiltros();
});

// Inicializa com todos
