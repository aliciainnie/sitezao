let pontos = 0;
let perguntaAtual = 1;

function verificarResposta(resposta) {

    if ((perguntaAtual == 1 && resposta == 1) || (perguntaAtual == 2 && resposta == 2) || (perguntaAtual == 3 && resposta == 1) || (perguntaAtual == 4 && resposta == 1) || (perguntaAtual == 5 && resposta == 2)) {

        pontos = pontos + 1;

        document.querySelector("#resultado").innerHTML = "Resposta correta!";
    }
    else {
        document.querySelector("#resultado").innerHTML = "Resposta errada!";
    }

    document.querySelector("#opcao1").disabled = true;
    document.querySelector("#opcao2").disabled = true;
    document.querySelector("#opcao3").disabled = true;

    document.querySelector("#proxima").disabled = false;
}

function mostrarResultado() {
    document.querySelector("#pontuacaoFinal").innerHTML = "Você recebeu " + pontos + " ponto(s)!";
}
function proximaPergunta() {

    perguntaAtual = perguntaAtual + 1;
    if (perguntaAtual == 6) {

    document.querySelector("#pergunta").innerHTML = "Quiz finalizado!";
    document.querySelector("#resultado").innerHTML = "Para jogar novamente, atualize a página!";
   
    document.querySelector("#opcao1").style.display = "none";
    document.querySelector("#opcao2").style.display = "none";
    document.querySelector("#opcao3").style.display = "none";
    document.querySelector("#proxima").style.display = "none";

    document.querySelector("#pontuacaoFinal").innerHTML = "Você acertou " + pontos + " de 5 perguntas!";

}

    if (perguntaAtual == 2) {

        document.querySelector("#pergunta").innerHTML = "2. Qual é o Stand de Jotaro Kujo?";

        document.querySelector("#opcao1").innerHTML = "Crazy Diamond";
        document.querySelector("#opcao2").innerHTML = "Star Platinum";
        document.querySelector("#opcao3").innerHTML = "Gold Experience";

    }

    else if (perguntaAtual == 3) {

        document.querySelector("#pergunta").innerHTML = "3. Qual é o nome da técnica de respiração utilizada por Joseph Joestar?";

        document.querySelector("#opcao1").innerHTML = "Hamon";
        document.querySelector("#opcao2").innerHTML = "Spin";
        document.querySelector("#opcao3").innerHTML = "Stand";

    }
    else if (perguntaAtual == 4) {

    document.querySelector("#pergunta").innerHTML = "4. Qual é a habilidade principal do Gold Experience?";

    document.querySelector("#opcao1").innerHTML = "Criar vida a partir de objetos inanimados";
    document.querySelector("#opcao2").innerHTML = "Parar o tempo";
    document.querySelector("#opcao3").innerHTML = "Copiar habilidades de outros Stands";
    }
   
    else if (perguntaAtual == 5) {

    document.querySelector("#pergunta").innerHTML = "5. Em Steel Ball Run, qual é o nome do cavalo de Johnny Joestar?";

    document.querySelector("#opcao1").innerHTML = "Silver Bullet";
    document.querySelector("#opcao2").innerHTML = "Slow Dancer";
    document.querySelector("#opcao3").innerHTML = "Valkyrie";

    }


    document.querySelector("#opcao1").disabled = false;
    document.querySelector("#opcao2").disabled = false;
    document.querySelector("#opcao3").disabled = false;
    document.querySelector("#proxima").disabled = true;

    document.querySelector("#resultado").innerHTML = "";

    
}
