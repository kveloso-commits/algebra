document.addEventListener('DOMContentLoaded', () => {
    const questionEl = document.getElementById('question');
    const answerInput = document.getElementById('answer-input');
    const checkButton = document.getElementById('check-button');
    const newExerciseButton = document.getElementById('new-exercise-button');
    const feedbackMessage = document.getElementById('feedback-message');

    let correctAnswer;

    // Função para gerar um número aleatório
    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Função para gerar um novo exercício
    function generateNewExercise() {
        const a = getRandomInt(1, 10); // Coeficiente 'a'
        const b = getRandomInt(1, 20); // Termo 'b'
        const c = getRandomInt(1, 50); // Termo 'c'

        // A equação é ax + b = c
        // A resposta correta é x = (c - b) / a
        correctAnswer = (c - b) / a;

        // Monta a pergunta
        questionEl.textContent = `Resolva a equação: ${a}x + ${b} = ${c}`;
        
        // Limpa o campo de resposta e a mensagem de feedback
        answerInput.value = '';
        feedbackMessage.textContent = '';
    }

    // Função para verificar a resposta
    function checkAnswer() {
        const userAnswer = parseFloat(answerInput.value);

        // Verifica se a resposta do usuário é um número
        if (isNaN(userAnswer)) {
            feedbackMessage.textContent = 'Por favor, digite um número.';
            feedbackMessage.style.color = 'orange';
            return;
        }

        // Compara a resposta do usuário com a resposta correta
        // Usamos um pequeno desvio para evitar erros de ponto flutuante
        if (Math.abs(userAnswer - correctAnswer) < 0.001) {
            feedbackMessage.textContent = 'Correto! 🎉';
            feedbackMessage.style.color = 'green';
        } else {
            feedbackMessage.textContent = 'Errado. Tente novamente ou gere um novo exercício.';
            feedbackMessage.style.color = 'red';
        }
    }

    // Adiciona "ouvintes de evento" aos botões
    checkButton.addEventListener('click', checkAnswer);
    newExerciseButton.addEventListener('click', generateNewExercise);

    // Gera o primeiro exercício quando a página carrega
    generateNewExercise();
});