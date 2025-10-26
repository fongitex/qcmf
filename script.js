// Données des questions pour la partie 1 (niveau facile)
const questions = [
    {
        question: "Le dahir du <strong>12 janvier 1955</strong> concerne :",
        options: [
            "Les appareils à vapeur",
            "Les appareils à pression de gaz",
            "Les ascenseurs hydrauliques",
            "Les machines-outils"
        ],
        correctAnswer: 1
    },
    {
        question: "La pression d'épreuve des extincteurs auto-générateurs de pression est :",
        options: [
            "10 hectopièzes",
            "12 hectopièzes",
            "15 hectopièzes",
            "18 hectopièzes"
        ],
        correctAnswer: 2
    },
    {
        question: "La pression d'épreuve des extincteurs à générateur auxiliaire de pression est :",
        options: [
            "10 hectopièzes",
            "15 hectopièzes",
            "18 hectopièzes",
            "20 hectopièzes"
        ],
        correctAnswer: 2
    },
    {
        question: "Tout appareil à pression de gaz doit comporter :",
        options: [
            "Une plaque en cuivre décorative",
            "Une chambre d'expansion du gaz",
            "Une valve de décompression amovible",
            "Une peinture anticorrosion"
        ],
        correctAnswer: 1
    },
    {
        question: "L'organe de sûreté d'un appareil doit empêcher la pression de dépasser :",
        options: [
            "5 % au-dessus de la pression de service",
            "10 % au-dessus de la pression de service",
            "15 % au-dessus de la pression de service",
            "20 % au-dessus de la pression de service"
        ],
        correctAnswer: 1
    },
    {
        question: "La pression maximum en service ne doit pas dépasser :",
        options: [
            "La pression d'épreuve",
            "Les 3/4 de la pression d'épreuve",
            "Les 2/3 de la pression d'épreuve",
            "La moitié de la pression d'épreuve"
        ],
        correctAnswer: 2
    },
    {
        question: "Pour les appareils mobiles contenant du gaz de distillation solide, la pression de service est limitée à :",
        options: [
            "3/4 de la pression d'épreuve",
            "2/3 de la pression d'épreuve",
            "La moitié de la pression d'épreuve",
            "Le tiers de la pression d'épreuve"
        ],
        correctAnswer: 2
    },
    {
        question: "Le délai maximum entre deux vérifications intérieures d'un appareil fixe est de :",
        options: [
            "1 an",
            "2 ans",
            "3 ans",
            "5 ans"
        ],
        correctAnswer: 2
    },
    {
        question: "Les matériaux des appareils à gaz doivent être :",
        options: [
            "Peints en rouge",
            "Non fragiles à température ordinaire",
            "Conducteurs électriques",
            "Légers et flexibles"
        ],
        correctAnswer: 1
    },
    {
        question: "Les appareils contenant de l'acétylène ne doivent pas comporter de pièces :",
        options: [
            "En aluminium",
            "En cuivre",
            "En laiton",
            "En bronze"
        ],
        correctAnswer: 1
    },
    {
        question: "Le propriétaire d'un appareil est tenu d'assurer :",
        options: [
            "L'entretien et les réparations nécessaires",
            "L'exploitation du gaz",
            "Le transport du matériel",
            "La vidange annuelle"
        ],
        correctAnswer: 0
    },
    {
        question: "Le symbole 'PE' sur une plaque d'appareil indique :",
        options: [
            "Pression d'emploi",
            "Pression d'épreuve",
            "Pression d'entrée",
            "Pression d'équilibre"
        ],
        correctAnswer: 1
    },
    {
        question: "Les récipients de butane 12 kg subissent leur <strong>1re réépreuve</strong> à :",
        options: [
            "5 ans",
            "10 ans",
            "15 ans",
            "20 ans"
        ],
        correctAnswer: 1
    },
    {
        question: "Les bouteilles de 3 kg sont réformées après :",
        options: [
            "25 ans",
            "30 ans",
            "35 ans",
            "40 ans"
        ],
        correctAnswer: 1
    },
    {
        question: "Les marques d'identité d'un appareil doivent être :",
        options: [
            "Amovibles",
            "Lisibles et apparentes",
            "Gravées sur du plastique",
            "Cachées par peinture"
        ],
        correctAnswer: 1
    },
    {
        question: "L'abréviation 'S' sur la plaque d'un appareil signifie :",
        options: [
            "Soupape",
            "Sécurité",
            "Pression maximum en service",
            "Section du réservoir"
        ],
        correctAnswer: 2
    },
    {
        question: "Un manomètre doit être placé de manière à :",
        options: [
            "Indiquer la plus faible pression",
            "Indiquer la plus haute pression du groupe",
            "Être caché pour éviter les chocs",
            "Être utilisé seulement à l'épreuve"
        ],
        correctAnswer: 1
    },
    {
        question: "Les organes de sûreté doivent être :",
        options: [
            "Réglables librement",
            "Non sujets à dérèglement",
            "Peints en rouge",
            "Montés après l'épreuve"
        ],
        correctAnswer: 1
    },
    {
        question: "La pression d'épreuve pour les récipients d'acétylène dissous dans l'acétone est au minimum de :",
        options: [
            "15 hectopièzes",
            "45 hectopièzes",
            "60 hectopièzes",
            "100 hectopièzes"
        ],
        correctAnswer: 2
    },
    {
        question: "La matière poreuse du récipient d'acétylène doit être examinée au moins :",
        options: [
            "Tous les 6 mois",
            "Tous les ans",
            "Tous les 3 ans",
            "Tous les 5 ans"
        ],
        correctAnswer: 1
    },
    {
        question: "La génération d'acétylène n'est autorisée que si la pression max en service est au plus :",
        options: [
            "1 hectopièze",
            "1,5 hectopièze",
            "2 hectopièzes",
            "5 hectopièzes"
        ],
        correctAnswer: 1
    },
    {
        question: "Les générateurs d'acétylène de la deuxième catégorie sont :",
        options: [
            "Sans joint hydraulique",
            "À joint hydraulique limitant la pression",
            "Avec soupape réglable",
            "À condensation interne"
        ],
        correctAnswer: 1
    },
    {
        question: "La soudure à bords fondus est réglementée par l'arrêté du :",
        options: [
            "22 juillet 1953",
            "13 janvier 1955",
            "17 décembre 1953",
            "11 avril 1957"
        ],
        correctAnswer: 2
    },
    {
        question: "Une soudure non vérifiable sur ses deux faces a une résistance de :",
        options: [
            "10/10",
            "7/10",
            "6/10",
            "4/10 du métal plein"
        ],
        correctAnswer: 3
    },
    {
        question: "Le minimum de volume libre pour le gaz liquéfié dans un récipient est :",
        options: [
            "1 %",
            "2 %",
            "3 %",
            "5 %"
        ],
        correctAnswer: 2
    },
    {
        question: "Les organes de sécurité doivent être vérifiables :",
        options: [
            "Une fois par mois",
            "Sans démontage",
            "Seulement à l'arrêt",
            "En laboratoire uniquement"
        ],
        correctAnswer: 1
    },
    {
        question: "La soupape d'un extincteur doit limiter la pression intérieure à :",
        options: [
            "La moitié de la pression d'épreuve",
            "Les deux tiers de la pression d'épreuve",
            "La pression d'épreuve",
            "80 % de la pression d'épreuve"
        ],
        correctAnswer: 1
    },
    {
        question: "Les inscriptions 'G.D.V.' signifient :",
        options: [
            "Gaz dangereux volatile",
            "Gaz distillation de vapeurs",
            "Gaz de distillation de combustibles solides",
            "Groupe de détection de vapeur"
        ],
        correctAnswer: 2
    },
    {
        question: "Le délai de renouvellement d'épreuve normal est de :",
        options: [
            "3 ans",
            "5 ans",
            "7 ans",
            "10 ans"
        ],
        correctAnswer: 1
    },
    {
        question: "Le local d'un générateur d'acétylène doit être :",
        options: [
            "Peint en blanc",
            "Équipé d'étagères métalliques",
            "Construit en matériaux légers et incombustibles",
            "Climatisé"
        ],
        correctAnswer: 2
    }
];

// Générer les questions dans le formulaire
const form = document.getElementById('qcm-form');

questions.forEach((q, index) => {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-container';
    questionDiv.id = `question-${index}`;
    
    const questionNumber = document.createElement('div');
    questionNumber.className = 'question-number';
    questionNumber.textContent = `Question ${index + 1}:`;
    
    const questionText = document.createElement('div');
    questionText.className = 'question-text';
    questionText.innerHTML = q.question;
    
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    
    q.options.forEach((option, optionIndex) => {
        const optionLabel = document.createElement('label');
        optionLabel.className = 'option';
        
        const optionInput = document.createElement('input');
        optionInput.type = 'radio';
        optionInput.name = `q${index}`;
        optionInput.value = optionIndex;
        optionInput.addEventListener('change', updateProgress);
        
        optionLabel.appendChild(optionInput);
        optionLabel.appendChild(document.createTextNode(`${String.fromCharCode(65 + optionIndex)}. ${option}`));
        
        optionsDiv.appendChild(optionLabel);
    });
    
    questionDiv.appendChild(questionNumber);
    questionDiv.appendChild(questionText);
    questionDiv.appendChild(optionsDiv);
    
    form.appendChild(questionDiv);
});

// Mettre à jour la barre de progression
function updateProgress() {
    const totalQuestions = questions.length;
    let answered = 0;
    
    for (let i = 0; i < totalQuestions; i++) {
        if (document.querySelector(`input[name="q${i}"]:checked`)) {
            answered++;
        }
    }
    
    const progress = (answered / totalQuestions) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

// Gestion de la soumission du formulaire
document.getElementById('submit-btn').addEventListener('click', function() {
    let score = 0;
    const results = [];
    
    questions.forEach((q, index) => {
        const selectedOption = document.querySelector(`input[name="q${index}"]:checked`);
        const isCorrect = selectedOption && parseInt(selectedOption.value) === q.correctAnswer;
        
        if (isCorrect) {
            score++;
        }
        
        results.push({
            question: q.question,
            userAnswer: selectedOption ? parseInt(selectedOption.value) : null,
            correctAnswer: q.correctAnswer,
            isCorrect: isCorrect
        });
    });
    
    // Afficher les résultats
    displayResults(score, results);
});

// Gestion du bouton de réinitialisation
document.getElementById('reset-btn').addEventListener('click', function() {
    // Réinitialiser toutes les sélections
    const allInputs = document.querySelectorAll('input[type="radio"]');
    allInputs.forEach(input => {
        input.checked = false;
    });
    
    // Masquer les résultats
    document.getElementById('results').style.display = 'none';
    
    // Réinitialiser la barre de progression
    document.getElementById('progress-bar').style.width = '0%';
    
    // Faire défiler vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Fonction pour afficher les résultats
function displayResults(score, results) {
    const scoreValue = document.getElementById('score-value');
    const feedbackDiv = document.getElementById('feedback');
    const resultsDiv = document.getElementById('results');
    
    scoreValue.textContent = `${score}/${questions.length}`;
    
    // Vider le contenu précédent
    feedbackDiv.innerHTML = '';
    
    // Ajouter chaque résultat
    results.forEach((result, index) => {
        const resultDiv = document.createElement('div');
        resultDiv.className = `question-result ${result.isCorrect ? 'correct' : 'incorrect'}`;
        
        const questionHeader = document.createElement('div');
        questionHeader.className = 'question-number';
        questionHeader.textContent = `Question ${index + 1}:`;
        
        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.innerHTML = result.question;
        
        const userAnswer = document.createElement('div');
        userAnswer.className = result.isCorrect ? 'correct-answer' : 'incorrect-answer';
        
        if (result.userAnswer === null) {
            userAnswer.textContent = "Vous n'avez pas répondu à cette question.";
        } else {
            const userOption = String.fromCharCode(65 + result.userAnswer);
            const correctOption = String.fromCharCode(65 + result.correctAnswer);
            
            userAnswer.innerHTML = result.isCorrect 
                ? `✓ Votre réponse (${userOption}) est correcte.` 
                : `✗ Votre réponse (${userOption}) est incorrecte. La bonne réponse est (${correctOption}).`;
        }
        
        resultDiv.appendChild(questionHeader);
        resultDiv.appendChild(questionText);
        resultDiv.appendChild(userAnswer);
        
        feedbackDiv.appendChild(resultDiv);
    });
    
    // Afficher les résultats
    resultsDiv.style.display = 'block';
    
    // Faire défiler jusqu'aux résultats
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

// Animation d'entrée pour les questions
document.addEventListener('DOMContentLoaded', function() {
    const questions = document.querySelectorAll('.question-container');
    questions.forEach((question, index) => {
        setTimeout(() => {
            question.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            question.classList.add('visible');
        }, index * 100);
    });
});