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
const practiceTabs = document.querySelector("#practiceTabs");
const practiceTopicTag = document.querySelector("#practiceTopicTag");
const questionTitle = document.querySelector("#questionTitle");
const hintList = document.querySelector("#hintList");
const topicCards = document.querySelectorAll("[data-topic-card]");

const practiceBank = {
  decimal: {
    name: "小数乘法",
    mistakeType: "小数点位置错误",
    question: "一份肠粉 6.5 元，买 4 份一共多少元？",
    options: ["24 元", "26 元", "260 元"],
    correct: "26 元",
    success: "答对了。6.5 × 4 = 26，购物题要注意金额的小数点。",
    warning: "想一想：先算 65 × 4，再把小数点移回来。",
    hints: ["先忽略小数点，计算 65 × 4。", "6.5 是一位小数，结果也要回到一位小数。", "65 × 4 = 260，所以 6.5 × 4 = 26。"],
  },
  area: {
    name: "平行四边形面积",
    mistakeType: "高和斜边混淆",
    question: "学校花圃的底是 12 米，高是 5 米，面积是多少平方米？",
    options: ["48 平方米", "60 平方米", "72 平方米"],
    correct: "60 平方米",
    success: "答对了。底是 12 米，高是 5 米，12 × 5 = 60，所以面积是 60 平方米。",
    warning: "先别急着看答案。请检查你有没有把斜边当成高，面积要用底乘垂直的高。",
    hints: ["先找到底和垂直的高。", "平行四边形面积 = 底 × 高。", "12 × 5 = 60。"],
  },
  line: {
    name: "折线统计图",
    mistakeType: "没有读出变化趋势",
    question: "珠江水位周三是 1.8 米，周四是 2.1 米，水位上升了多少米？",
    options: ["0.2 米", "0.3 米", "0.4 米"],
    correct: "0.3 米",
    success: "答对了。2.1 - 1.8 = 0.3，折线向上说明水位上升。",
    warning: "看清楚是周四减周三，求变化量要用后一天的数据减前一天。",
    hints: ["先找周三和周四两个点。", "求上升多少，用 2.1 - 1.8。", "小数减法要把小数点对齐。"],
  },
  equation: {
    name: "简易方程",
    mistakeType: "方程两边没有同时变化",
    question: "馒头的笔记本有 x 页，又写了 8 页后共有 23 页，x 是多少？",
    options: ["15 页", "16 页", "31 页"],
    correct: "15 页",
    success: "答对了。x + 8 = 23，两边同时减 8，x = 15。",
    warning: "把等号想成天平。要让 x 单独留下来，两边都要减去 8。",
    hints: ["根据题意列出 x + 8 = 23。", "两边同时减去 8。", "23 - 8 = 15，所以 x = 15。"],
  },
  volume: {
    name: "长方体体积",
    mistakeType: "体积单位混淆",
    question: "一个积木盒长 6 厘米、宽 4 厘米、高 3 厘米，体积是多少立方厘米？",
    options: ["24 立方厘米", "72 立方厘米", "18 立方厘米"],
    correct: "72 立方厘米",
    success: "答对了。长方体体积 = 长 × 宽 × 高，6 × 4 × 3 = 72。",
    warning: "体积要乘三个方向的长度，不是只算底面的面积。",
    hints: ["先算底面积 6 × 4 = 24。", "再乘高 3。", "24 × 3 = 72，单位是立方厘米。"],
  },
  possibility: {
    name: "可能性",
    mistakeType: "没有比较数量多少",
    question: "袋子里有 5 张绿色卡、2 张蓝色卡，随机抽一张，哪种颜色更可能被抽到？",
    options: ["绿色", "蓝色", "一样可能"],
    correct: "绿色",
    success: "答对了。绿色卡有 5 张，比蓝色卡多，所以抽到绿色的可能性更大。",
    warning: "比较可能性时，先看每种结果的数量多少。",
    hints: ["先数绿色卡和蓝色卡的数量。", "数量越多，被抽到的可能性越大。", "5 张绿色卡比 2 张蓝色卡多。"],
  },
};

let mistakes = 3;
let answeredCorrectly = false;
let activeTopic = "area";

function showView(viewName) {
  views.forEach((view) => {
    view.classList.toggle("active", view.id === viewName);
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.view === viewName);
  });
}

function renderPractice(topicKey) {
  const topic = practiceBank[topicKey];
  activeTopic = topicKey;
  answeredCorrectly = false;
  practiceTopicTag.textContent = topic.name;
  questionTitle.textContent = topic.question;
  feedback.textContent = "先选择一个答案，系统会给你提示。";

  answers.innerHTML = topic.options
    .map((option) => `<button type="button" data-answer="${option}">${option}</button>`)
    .join("");

  hintList.innerHTML = topic.hints.map((hint) => `<li>${hint}</li>`).join("");

  practiceTabs.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.topic === topicKey);
  });
}

function renderPracticeTabs() {
  practiceTabs.innerHTML = Object.entries(practiceBank)
    .map(([key, topic]) => `<button type="button" data-topic="${key}">${topic.name}</button>`)
    .join("");
}

navItems.forEach((item) => {
  item.addEventListener("click", () => showView(item.dataset.view));
});

viewButtons.forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.viewButton));
});

topicCards.forEach((card) => {
  card.addEventListener("click", () => {
    const topic = card.dataset.topicCard;
    if (!practiceBank[topic]) return;
    renderPractice(topic);
    showView("practice");
  });
});

startLesson.addEventListener("click", () => showView("practice"));

practiceTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  renderPractice(button.dataset.topic);
});

answers.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  answers.querySelectorAll("button").forEach((item) => {
    item.classList.remove("correct", "wrong");
  });

  const topic = practiceBank[activeTopic];
  const isCorrect = button.dataset.answer === topic.correct;
  button.classList.add(isCorrect ? "correct" : "wrong");
  answeredCorrectly = isCorrect;

  if (isCorrect) {
    feedback.textContent = topic.success;
    masteredCount.textContent = "7 个";
    streakCount.textContent = "7 天";
  } else {
    feedback.textContent = topic.warning;
  }
});

addMistake.addEventListener("click", () => {
  const topic = practiceBank[activeTopic];
  mistakes += 1;
  mistakeCount.textContent = `${mistakes} 题`;

  const item = document.createElement("article");
  item.innerHTML = `
    <strong>${topic.mistakeType}</strong>
    <p>${answeredCorrectly ? "已经做对，可以试着把解题过程讲给馒头听。" : topic.warning}</p>
    <span>${topic.name} · 同类题再练 1 道</span>
  `;
  mistakeList.prepend(item);

  feedback.textContent = "已加入错题本。可以到“错题诊所”按错因复习。";
});

renderPracticeTabs();
renderPractice(activeTopic);
