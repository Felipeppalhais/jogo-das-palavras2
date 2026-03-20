function startGame() {
    const status = document.getElementById('game-ui');
    let nome = prompt('Qual é seu nome?');
    if (nome === null || nome.trim() === '') {
        nome = 'Jogador';
    } else {
        nome = nome.trim();
    }
    const palavras = ['casa', 'festa', 'amigo', 'livro', 'sol'];
    const dicas = [
        'Lugar onde moramos',
        'Evento com música e amigos',
        'Pessoa querida que nos acompanha',
        'Objeto com páginas para ler',
        'Astro que ilumina o dia'
    ];

    let pontuacao = 0;
    let tentativas = 0;

    status.textContent = 'Olá ' + nome + '! Jogo iniciado. Aguarde a primeira dica...';
    alert('Bem-vindo ' + nome + '! Você terá 5 tentativas para adivinhar 5 palavras usando dicas.');

    while (tentativas < 5) {
        const indice = tentativas;
        status.textContent = 'Dica ' + (indice + 1) + ': ' + dicas[indice];
        let chute = prompt('Dica: ' + dicas[indice] + ' | Tentativa ' + (tentativas + 1) + ' de 5');

        if (chute === null) {
            status.textContent = 'Jogo interrompido. Sua pontuação final: ' + pontuacao;
            alert('Jogo interrompido. Sua pontuação final: ' + pontuacao);
            return;
        }

        chute = chute.trim().toLowerCase();

        if (chute === '') {
            alert('Você deve digitar alguma palavra. Tente novamente.');
            continue;
        }

        let acertou = false;
        for (let i = 0; i < palavras.length; i++) {
            if (chute === palavras[i]) {
                acertou = true;
                break;
            }
        }

        if (acertou && chute === palavras[indice]) {
            pontuacao += 10;
            tentativas++;
            status.textContent = 'Correto! Pontuação: ' + pontuacao + ' | Próxima dica...';
            alert('Correto! Você ganhou 10 pontos. Pontuação: ' + pontuacao);
        } else {
            tentativas++;
            status.textContent = 'Errado. Resposta: ' + palavras[indice] + '. Pontuação: ' + pontuacao;
            alert('Errado. A resposta certa era: ' + palavras[indice] + '.');
        }
    }

    status.textContent = 'Fim do jogo! Pontuação final: ' + pontuacao + ' de 50';
    alert('Fim do jogo! Sua pontuação final: ' + pontuacao + ' de 50');
}