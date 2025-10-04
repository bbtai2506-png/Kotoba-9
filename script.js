let usedQuestions = [];
let currentQuestion = null;

// Lấy phần tử
const hiraDiv = document.getElementById("hira");
const kanjiHanDiv = document.getElementById("kanji-han");
const answersDiv = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn"); // ✅ sửa id khớp với html

// Hàm hiển thị câu hỏi mới
function loadQuestion() {
  if (usedQuestions.length === vocabulary.length) {
    usedQuestions = [];
  }

  let question;
  do {
    question = vocabulary[Math.floor(Math.random() * vocabulary.length)];
  } while (usedQuestions.includes(question));

  currentQuestion = question;
  usedQuestions.push(question);

  // Hiển thị câu hỏi
  hiraDiv.innerHTML = `<div style="font-size: 48px; margin-bottom: 10px;">${question.hira}</div>`;
  kanjiHanDiv.innerHTML = `<div style="font-size: 28px; color: yellow;">[${question.kanji} - ${question.han}]</div>`;

  // Tạo đáp án
  let answers = [question.vi];
  while (answers.length < 4) {
    let rand = vocabulary[Math.floor(Math.random() * vocabulary.length)].vi;
    if (!answers.includes(rand)) {
      answers.push(rand);
    }
  }

  // Xáo trộn
  answers = answers.sort(() => Math.random() - 0.5);

  // Render
  answersDiv.innerHTML = "";
  answers.forEach(ans => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.className = "answer-btn";
    btn.onclick = () => {
      if (ans === question.vi) {
        btn.style.backgroundColor = "green";
      } else {
        btn.style.backgroundColor = "red";
      }
    };
    answersDiv.appendChild(btn);
  });
}

// Nút "Câu tiếp theo"
nextBtn.addEventListener("click", () => {
  loadQuestion();
});

// Phím Space
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    loadQuestion();
  }
});

// Khởi động
loadQuestion();
