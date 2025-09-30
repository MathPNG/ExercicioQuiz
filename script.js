function desabilitarOptions(nomeQuestao) {
    let options = document.getElementsByName(nomeQuestao);
    options.forEach(option => {
        if (!option.checked) {
            option.disabled = true;
        }
    });
}



function submitQuiz() {
    let respostasCorretas = {
        q1: 'B',
        q2: 'C',
        q3: 'B',
        q4: 'E',
        q5: 'B',
        q6: 'A',
        q7: 'E',
        q8: 'A',
        q9: 'A',
        q10: 'A'
    };

    const form = document.getElementById('quiz-form');
    let score = 0;

    for (key in respostasCorretas) {
        let respostaUsuario = form.elements[key].value;
        if (respostaUsuario === respostasCorretas[key]) {
            score++;
        }
    }

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas!`;

    if (score <= 3) {
        const falha0a3 = document.getElementById('falha0a3');
        falha0a3.play();
    } else if (score >= 4 && score <= 6) {
        const falha4a6 = document.getElementById('falha4a6');
        falha4a6.play();
    } else {
        const ganhou = document.getElementById('ganhou');
        ganhou.play();
    }

    document.getElementById('resetButton').disabled = false;
    document.getElementById('submitQuizId').disabled = true;
}

function resetQuiz() {
    const form = document.getElementById('quiz-form');
    form.reset();
    let options = document.querySelectorAll('input[type="radio"]');
    options.forEach(option => {
        option.disabled = false;
    }); 
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    document.getElementById('resetButton').disabled = true;
    document.getElementById('submitQuizId').disabled = false;
}