const perguntas = [
    {
        enunciado: "Qual linguagem é usada para criar a estrutura de uma página web?",
        alternativas: ["HTML", "CSS", "JavaScript", "Python"],
        correta: 0
    },
    {
        enunciado: "Qual linguagem é usada para estilizar uma página?",
        alternativas: ["Java", "HTML", "CSS", "PHP"],
        correta: 2
    },
    {
        enunciado: "Qual linguagem deixa a página interativa?",
        alternativas: ["C++", "JavaScript", "SQL", "CSS"],
        correta: 1
    },
    {
        enunciado: "O GitHub é utilizado principalmente para:",
        alternativas: [
            "Editar imagens",
            "Hospedar e versionar código",
            "Criar planilhas",
            "Assistir vídeos"
        ],
        correta: 1
    },
    {
        enunciado: "Qual símbolo é usado para comentários de uma linha no JavaScript?",
        alternativas: ["<!-- -->", "//", "**", "##"],
        correta: 1
    }
];

let perguntaAtual = 0;
let pontuacao = 0;

const pergunta = document.getElementById("pergunta");
const caixaAlternativas = document.getElementById("caixa-alternativas");
const resultado = document.getElementById("resultado");
const reiniciar = document.getElementById("reiniciar");

function mostrarPergunta() {

    if (perguntaAtual >= perguntas.length) {
        mostrarResultado();
        return;
    }

    pergunta.textContent = perguntas[perguntaAtual].enunciado;

    // Remove os botões antigos
    caixaAlternativas.innerHTML = "";

    perguntas[perguntaAtual].alternativas.forEach((alternativa, indice) => {

        const botao = document.createElement("button");
        botao.textContent = alternativa;

        botao.addEventListener("click", () => {

            if (indice === perguntas[perguntaAtual].correta) {
                pontuacao++;
            }

            perguntaAtual++;
            mostrarPergunta();
        });

        caixaAlternativas.appendChild(botao);
    });
}

function mostrarResultado() {

    pergunta.textContent = "🎉 Quiz Finalizado!";
    caixaAlternativas.innerHTML = "";

    let mensagem = "";

    if (pontuacao === perguntas.length) {
        mensagem = "🏆 Excelente! Você acertou tudo!";
    } else if (pontuacao >= 3) {
        mensagem = "👏 Muito bem! Você foi muito bem.";
    } else {
        mensagem = "📚 Continue estudando e tente novamente!";
    }

    resultado.innerHTML = `
        <h2>Resultado</h2>
        <p>Você acertou <strong>${pontuacao}</strong> de <strong>${perguntas.length}</strong> perguntas.</p>
        <p>${mensagem}</p>
    `;
}

reiniciar.addEventListener("click", () => {
    perguntaAtual = 0;
    pontuacao = 0;
    resultado.innerHTML = "";
    mostrarPergunta();
});

mostrarPergunta();
