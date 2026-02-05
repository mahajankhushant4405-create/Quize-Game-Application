const questions = [
  { type: "single", q: "What planet is known as the Red Planet?", o: ["Venus", "Mars", "Jupiter"], a: ["Mars"] },
  { type: "single", q: "What gas do plants absorb?", o: ["Oxygen", "Carbon Dioxide", "Nitrogen"], a: ["Carbon Dioxide"] },
  { type: "multi", q: "Which are states of matter?", o: ["Solid", "Liquid", "Energy", "Gas"], a: ["Solid", "Liquid", "Gas"] },
  { type: "fill", q: "H₂O is the chemical formula for ____.", a: ["Water"] },
  { type: "single", q: "Speed of light is approximately?", o: ["300,000 km/s", "150,000 km/s", "1,000 km/s"], a: ["300,000 km/s"] },
  { type: "multi", q: "Which are renewable energy sources?", o: ["Solar", "Coal", "Wind", "Oil"], a: ["Solar", "Wind"] },
  { type: "single", q: "Which organ pumps blood?", o: ["Lungs", "Brain", "Heart"], a: ["Heart"] },
  { type: "fill", q: "The symbol for Sodium is ____.", a: ["Na"] },
  { type: "single", q: "Earth revolves around the ____.", o: ["Moon", "Sun", "Mars"], a: ["Sun"] },
  { type: "multi", q: "Which are planets?", o: ["Earth", "Moon", "Mars", "Sun"], a: ["Earth", "Mars"] }
];

// Shuffle questions
questions.sort(() => Math.random() - 0.5);

let index = 0;
let score = 0;

const area = document.getElementById("question-area");
const progress = document.getElementById("progress");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
  area.innerHTML = "";
  const q = questions[index];
  progress.textContent = `Question ${index + 1} of ${questions.length}`;

  const p = document.createElement("p");
  p.textContent = q.q;
  area.appendChild(p);

  if (q.type === "fill") {
    const input = document.createElement("input");
    input.type = "text";
    input.id = "fill";
    area.appendChild(input);
  } else {
    q.o.forEach(opt => {
      const label = document.createElement("label");
      label.className = "option";

      const input = document.createElement("input");
      input.type = q.type === "single" ? "radio" : "checkbox";
      input.name = "answer";
      input.value = opt;

      label.appendChild(input);
      label.append(" " + opt);
      area.appendChild(label);
    });
  }
}

function checkAnswer() {
  const q = questions[index];
  let user = [];

  if (q.type === "fill") {
    const val = document.getElementById("fill").value.trim();
    if (val) user.push(val);
  } else {
    document.querySelectorAll("input[name='answer']:checked")
      .forEach(i => user.push(i.value));
  }

  if (JSON.stringify(user.sort()) === JSON.stringify(q.a.sort())) {
    score++;
  }
}

nextBtn.onclick = () => {
  checkAnswer();
  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-container").innerHTML = `
      <div class="result">
        🧪 Quiz Completed!<br><br>
        Score: ${score} / ${questions.length}
      </div>
    `;
  }
};

loadQuestion();
