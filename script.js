const questions = [
    {
      question: "What is phishing?",
      answers: [
        "A hacking tool",
        "A fake email to steal information",
        "A type of antivirus"
      ],
      correct: 1
    },
    {
      question: "Which password is strongest?",
      answers: [
        "123456",
        "password",
        "T!m#92$kL"
      ],
      correct: 2
    },
    {
      question: "What should you do with suspicious links?",
      answers: [
        "Click them",
        "Ignore or delete them",
        "Forward them"
      ],
      correct: 1
    }
  ];
  
  let current = 0;
  let score = 0;
  let answered = false;
  
  function loadQuestion() {
    answered = false;
  
    const q = questions[current];
    document.getElementById("question").textContent = q.question;
  
    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";
  
    q.answers.forEach((answer, index) => {
      const btn = document.createElement("button");
      btn.textContent = answer;
  
      btn.onclick = () => {
        if (answered) return;
        answered = true;
  
        if (index === q.correct) {
          btn.classList.add("correct");
          score++;
        } else {
          btn.classList.add("wrong");
        }
  
        // highlight correct answer
        Array.from(answersDiv.children).forEach((child, i) => {
          if (i === q.correct) {
            child.classList.add("correct");
          }
          child.disabled = true;
        });
      };
  
      answersDiv.appendChild(btn);
    });
  }
  
  function nextQuestion() {
    if (!answered) return; // force user to answer first
  
    current++;
  
    if (current < questions.length) {
      loadQuestion();
    } else {
      showResults();
    }
  }
  
  function showResults() {
    document.getElementById("question").textContent = "Quiz Completed 🎉";
    document.getElementById("answers").innerHTML = "";
  
    document.getElementById("score").textContent =
      `Your Score: ${score} / ${questions.length}`;
  }
  
  loadQuestion();
