const questions = [
    {
        question: "¿Quién fue el primer emperador de la antigua Roma?",
        options: ["Julio César", "Augusto", "Nerón", "Marco Aurelio"],
        correct: 1
    },
    {
        question: "¿En qué año se produjo la caída del Imperio Romano de Occidente?",
        options: ["476 d.C.", "1453 d.C.", "395 d.C.", "100 d.C."],
        correct: 0
    },
    {
        question: "¿Qué civilización antigua construyó la ciudadela de Machu Picchu?",
        options: ["Mayas", "Aztecas", "Incas", "Olmecas"],
        correct: 2
    },
    {
        question: "¿Quién fue la primera mujer en ganar un Premio Nobel?",
        options: ["Marie Curie", "Rosalind Franklin", "Ada Lovelace", "Amelia Earhart"],
        correct: 0
    },
    {
        question: "¿Qué evento histórico comenzó con el asalto a la Bastilla en 1789?",
        options: ["La Independencia de EE.UU.", "La Revolución Francesa", "La Revolución Industrial", "La Guerra de los Cien Años"],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score');
const progressBar = document.getElementById('progress-bar');
const questionContainer = document.getElementById('question-container');
const resultScreen = document.getElementById('result-screen');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const finalScoreVal = document.getElementById('final-score-val');
const restartBtn = document.getElementById('restart-btn');

function startTrivia() {
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.innerText = score;
    resultScreen.classList.add('hidden');
    questionContainer.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestionIndex];
    questionText.innerText = q.question;
    optionsContainer.innerHTML = '';
    
    // Actualizar barra de progreso
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    q.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(button);
    });
}

function selectOption(selectedIndex) {
    const q = questions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    
    // Deshabilitar todos los botones después de elegir
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === q.correct) {
        buttons[selectedIndex].classList.add('correct');
        score++;
        scoreDisplay.innerText = score;
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[q.correct].classList.add('correct');
    }

    currentQuestionIndex++;

    setTimeout(() => {
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    progressBar.style.width = '100%';
    questionContainer.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    finalScoreVal.innerText = score;
    
    if (score === questions.length) {
        resultTitle.innerText = "¡Excelencia Histórica!";
        resultMessage.innerText = "¡Felicidades! Has acertado todas las preguntas. Eres un verdadero historiador.";
    } else if (score >= 3) {
        resultTitle.innerText = "¡Buen Trabajo!";
        resultMessage.innerText = "Tienes buenos conocimientos, pero siempre hay más por aprender.";
    } else {
        resultTitle.innerText = "Sigue Estudiando";
        resultMessage.innerText = "La historia es fascinante. ¡Inténtalo de nuevo para mejorar tu puntaje!";
    }
}

restartBtn.addEventListener('click', startTrivia);

// Iniciar el juego
startTrivia();
