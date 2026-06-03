const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const viewButtons = document.querySelectorAll("[data-view-button]");
const startLesson = document.querySelector("#startLesson");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const addMistake = document.querySelector("#addMistake");
const mistakeList = document.querySelector("#mistakeList");
const mistakeCount = document.querySelector("#mistakeCount");
const masteredCount = document.querySelector("#masteredCount");
const streakCount = document.querySelector("#streakCount");

let mistakes = 2;
let answeredCorrectly = false;

function showView(viewName) {
  views.forEach((view) => {
    view.classList.toggle("active", view.id === viewName);
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.view === viewName);
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => showView(item.dataset.view));
});

viewButtons.forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.viewButton));
});

startLesson.addEventListener("click", () => showView("practice"));

answers.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  answers.querySelectorAll("button").forEach((item) => {
    item.classList.remove("correct", "wrong");
  });

  const isCorrect = button.dataset.answer === "60";
  button.classList.add(isCorrect ? "correct" : "wrong");
  answeredCorrectly = isCorrect;

  if (isCorrect) {
    feedback.textContent = "答对了。底是 12 米，高是 5 米，12 × 5 = 60，所以面积是 60 平方米。";
    masteredCount.textContent = "5 个";
    streakCount.textContent = "7 天";
  } else {
    feedback.textContent = "先别急着看答案。请检查你有没有把斜边当成高，面积要用底乘垂直的高。";
  }
});

addMistake.addEventListener("click", () => {
  mistakes += 1;
  mistakeCount.textContent = `${mistakes} 题`;

  const item = document.createElement("article");
  item.innerHTML = `
    <strong>平行四边形面积应用题</strong>
    <p>${answeredCorrectly ? "已会做，建议再讲一遍解题过程。" : "需要确认底和垂直的高，再代入面积公式。"}</p>
    <span>同类题再练 1 道</span>
  `;
  mistakeList.prepend(item);

  feedback.textContent = "已加入错题本。可以到“错题诊所”按错因复习。";
});
