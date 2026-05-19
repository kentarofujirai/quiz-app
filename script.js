const questions = [
  {
    question: '日本の国鳥として正式に定められている鳥はどれですか？',
    options: ['ツル', 'キジ', 'タカ', 'スズメ'],
    answer: 1,
    explanation: '正解は「キジ」です。キジは1947年に日本の国鳥に定められました。1000円札の裏面にも描かれています。',
  },
  {
    question: '世界で最も面積が大きい国はどこですか？',
    options: ['中国', 'アメリカ', 'カナダ', 'ロシア'],
    answer: 3,
    explanation: '正解は「ロシア」です。面積は約1,710万km²で、日本の約45倍の広さがあります。',
  },
  {
    question: '水の化学式として正しいものはどれですか？',
    options: ['CO₂', 'NaCl', 'H₂O', 'O₂'],
    answer: 2,
    explanation: '正解は「H₂O」です。水素（H）原子2つと酸素（O）原子1つが結合した化合物です。',
  },
  {
    question: '日本の都道府県の数はいくつですか？',
    options: ['45', '46', '48', '47'],
    answer: 3,
    explanation: '正解は「47」です。1都（東京都）・1道（北海道）・2府（大阪府・京都府）・43県の合計47です。',
  },
  {
    question: '万有引力の法則を発見した科学者は誰ですか？',
    options: ['アインシュタイン', 'ガリレオ', 'ニュートン', 'コペルニクス'],
    answer: 2,
    explanation: '正解は「ニュートン」です。アイザック・ニュートンが17世紀に発見・発表した法則で、リンゴが落ちるのを見て着想を得たという逸話が有名です。',
  },
];

const resultMessages = [
  '残念...次は全問正解を目指しましょう！',
  'あと少し！復習してもう一度挑戦しましょう。',
  '半分正解です。知識を深めてリベンジ！',
  'よくできました！あと少しで満点です。',
  'あと1問！素晴らしい出来です！',
  '全問正解！お見事です！',
];

let currentIndex = 0;
let score = 0;

const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsList = document.getElementById('options-list');
const feedback = document.getElementById('feedback');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackText = document.getElementById('feedback-text');
const nextBtn = document.getElementById('next-btn');
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');
const scoreNum = document.getElementById('score-num');
const resultMessage = document.getElementById('result-message');
const retryBtn = document.getElementById('retry-btn');

function showQuestion() {
  const q = questions[currentIndex];

  progressText.textContent = `${currentIndex + 1} / ${questions.length} 問`;
  progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  questionText.textContent = q.question;

  optionsList.innerHTML = '';
  q.options.forEach((option, i) => {
    const li = document.createElement('li');
    li.className = 'options__item';

    const btn = document.createElement('button');
    btn.textContent = option;
    btn.addEventListener('click', () => handleAnswer(i));

    li.appendChild(btn);
    optionsList.appendChild(li);
  });

  feedback.className = 'feedback hidden';
  nextBtn.classList.add('hidden');

  const isLast = currentIndex === questions.length - 1;
  nextBtn.textContent = isLast ? '結果を見る' : '次の問題へ';
}

function handleAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const buttons = optionsList.querySelectorAll('button');

  buttons.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === q.answer) {
    score++;
    buttons[selectedIndex].classList.add('correct');
    feedback.className = 'feedback correct';
    feedbackIcon.textContent = '⭕';
    feedbackText.textContent = q.explanation;
  } else {
    buttons[selectedIndex].classList.add('incorrect');
    buttons[q.answer].classList.add('correct');
    feedback.className = 'feedback incorrect';
    feedbackIcon.textContent = '❌';
    feedbackText.textContent = q.explanation;
  }

  nextBtn.classList.remove('hidden');
}

function showResult() {
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scoreNum.textContent = score;
  resultMessage.textContent = resultMessages[score];
}

function resetQuiz() {
  currentIndex = 0;
  score = 0;
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  showQuestion();
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResult();
  } else {
    showQuestion();
  }
});

retryBtn.addEventListener('click', resetQuiz);

showQuestion();
