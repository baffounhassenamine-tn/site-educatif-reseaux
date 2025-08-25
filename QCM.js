const questions = [
            {
                question: "Qu'est-ce qu'un réseau informatique ?",
                answers: ["Un ensemble d'ordinateurs isolés", "Un ensemble d'équipements interconnectés", "Un logiciel de gestion de fichiers", "Une connexion entre téléviseurs"],
                correct: 1
            },
            {
                question: "Quel type de réseau couvre une ville entière ?",
                answers: ["LAN", "MAN", "WAN", "PAN"],
                correct: 1
            },
            {
                question: "Quel appareil est utilisé pour segmenter un réseau ?",
                answers: ["Hub", "Switch", "Routeur", "Firewall"],
                correct: 2
            },
            {
                question: "Quelle est la fonction principale d'une adresse IP ?",
                answers: ["Identifier un utilisateur", "Identifier un appareil sur un réseau", "Stocker des mots de passe", "Accélérer la connexion"],
                correct: 1
            }
        ];

        let score = 0;

        function loadQuiz() {
            score = 0;
            document.getElementById("score").innerText = "";
            document.getElementById("answers").innerHTML = "";
            const quizDiv = document.getElementById("quiz");
            quizDiv.innerHTML = "";

            questions.forEach((q, index) => {
                let questionBlock = document.createElement("div");
                questionBlock.classList.add("question-block");
                questionBlock.innerHTML = `<div class='question'>${index + 1}. ${q.question}</div>`;

                q.answers.forEach((answer, i) => {
                    let answerBtn = document.createElement("button");
                    answerBtn.classList.add("answer");
                    answerBtn.innerText = answer;
                    answerBtn.onclick = function() {
                        checkAnswer(answerBtn, i, q.correct, index);
                    };
                    questionBlock.appendChild(answerBtn);
                });
                quizDiv.appendChild(questionBlock);
            });
        }

        function checkAnswer(button, selected, correct, index) {
            if (selected === correct) {
                button.classList.add("correct");
                score += 5;
            } else {
                button.classList.add("wrong");
            }
            disableButtons(button.parentNode);
            updateScore();
        }

        function disableButtons(questionBlock) {
            let buttons = questionBlock.getElementsByClassName("answer");
            for (let btn of buttons) {
                btn.disabled = true;
            }
        }

        function updateScore() {
            document.getElementById("score").innerText = `Score: ${score}/20 - ${score >= 10 ? 'Réussi ✅' : 'Échoué ❌'}`;
            if (score === 20) {
                document.getElementById("answers").innerHTML = "<h3>Réponses correctes :</h3>" + questions.map(q => `<p>${q.question} - <strong>${q.answers[q.correct]}</strong></p>`).join(" ");
            }
        }

        function resetQuiz() {
            loadQuiz();
        }

        loadQuiz();