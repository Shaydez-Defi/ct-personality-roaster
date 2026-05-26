let currentQuestion = Number(localStorage.getItem('currentQuestion')) || 0;
let answers = JSON.parse(localStorage.getItem('answers')) || [];

const questions = [
  {
    question: "When the market dips you:",
    options: [
      { text: "Buy more, fill up my bags", value: "a" },
      { text: "jeet so hard, Panic sell everything 😭", value: "b" },
      { text: "Pretend it's not happening, diamond hands type shii 🙈", value: "c" },
      { text: "I don't have a portfolio so I watch and laugh", value: "d" }
    ]
  },
  {
    question: "Your crypto strategy:",
    options: [
      { text: "DYOR and plan long term", value: "a" },
      { text: "Follow washed KOLs", value: "b" },
      { text: "Vibes and FOMO only", value: "c" },
      { text: "Buy the top and sell the bottom every time", value: "d" }
    ]
  },
  {
    question: "You check your portfolio:",
    options: [
      { text: "Every hour on the hour like a retard", value: "a" },
      { text: "Once a day like a normal person", value: "b" },
      { text: "Too scared to look", value: "c" },
      { text: "What portfolio?", value: "d" }
    ]
  },
  {
    question: "Your favourite type of crypto:",
    options: [
      { text: "BTC — I am not like them", value: "a" },
      { text: "ETH — I'm sophisticated", value: "b" },
      { text: "Random altcoins — I chose pain", value: "c" },
      { text: "Memecoins — I'm a retarded investor", value: "d" }
    ]
  },
  {
    question: "Last time you took profit:",
    options: [
      { text: "Recently, I'm disciplined, I jeet appropriately", value: "a" },
      { text: "Never — diamond hands hehe", value: "b" },
      { text: "What's profit?", value: "c" },
      { text: "I was busy screenshotting so I took loss instead", value: "d" }
    ]
  }
];

const personalities = {
  diamond: {
    emoji: "💎",
    title: "The Diamond Hand Maxi",
    description: "Holds everything, never sells, probably down bad but won't admit it.",
    roast: "your portfolio is down 80% and you're still tweeting kek, have fun staying poor you retard"
  },
  bagholder: {
    emoji: "🎒",
    title: "The Perpetual Bagholder",
    description: "Always buys the top and holds through the crash but somehow still here.",
    roast: "you have a gift. a terrible, expensive gift.\nyou can smell the top of every market and buy it with full conviction every single time, you need therapy"
  },
  degen: {
    emoji: "🎰",
    title: "The Degen",
    description: "Memecoins, gooning, FOMO and no strategy whatsoever. loves the chaos (retardmaxxing).",
    roast: "you call gambling investment.\nyour financial strategy is gambling and praying to the memecoin gods for multiple X\nno thoughts. just retardmaxxing"
  },
  tourist: {
    emoji: "👀",
    title: "The Normie Tourist",
    description: "No portfolio, just watches CT drama from the sidelines. boring newbie.",
    roast: "you've been 'about to buy crypto' since 2010\nbut you watch from the sidelines and call everyone else stupid while missing every pump\ntake risks today, poor normie"
  },
  fake: {
    emoji: "📊",
    title: "The Fake Disciplined",
    description: "Claims to DYOR but follows washed KOLs secretly and screenshots gains only.",
    roast: "you said DYOR but your tabs are just CT influencer threads and price predictions\nyou only screenshot the green candles\nwe see you and we know you"
  },
  cooked: {
    emoji: "💀",
    title: "The Certified Cooked",
    description: "Panic sells bottoms, buys tops, screenshots instead of selling. fully cooked.",
    roast: "you sold the bottom, bought the top, and screenshotted instead of taking profit\nyou are the reason CT has trust issues\ndefinition of cooked is you"
  }
};

const getPersonality = (answers) => {
  const counts = { a: 0, b: 0, c: 0, d: 0 };
  answers.forEach(ans => counts[ans]++);

  const top = Object.keys(counts).sort((x, y) => counts[y] - counts[x])[0];

  if (top === "a") return personalities.diamond;
  if (top === "b") return personalities.bagholder;
  if (top === "c") return personalities.degen;
  if (top === "d") {
    if (answers[0] === "d" && answers[2] === "d") return personalities.tourist;
    return personalities.cooked;
  }
  return personalities.cooked;
};

const updateProgress = () => {
  document.getElementById('question-number').innerText = 
  `${currentQuestion + 1} / ${questions.length}`;
};

const renderQuestion = () => {
  const q = questions[currentQuestion];
  document.getElementById('question-text').innerText = q.question;

  const container = document.getElementById('options-container');
  container.innerHTML = q.options.map(opt => `
    <button class="option-btn" data-value="${opt.value}">
      ${opt.text}
    </button>
  `).join('');

  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      answers.push(btn.dataset.value);
      currentQuestion++;
      localStorage.setItem('currentQuestion', currentQuestion);
      localStorage.setItem('answers', JSON.stringify(answers));

      if (currentQuestion < questions.length) {
        updateProgress();
        renderQuestion();
      } else {
        showResult();
      }
    });
  });

  updateProgress();
};

const showResult = () => {
  document.getElementById('quiz-screen').classList.add('hidden');
  document.getElementById('result-screen').classList.remove('hidden');

  const personality = getPersonality(answers);

  document.getElementById('result-emoji').innerText = personality.emoji;
  document.getElementById('result-title').innerText = personality.title;
  document.getElementById('result-description').innerText = personality.description;
  document.getElementById('result-roast').innerText = personality.roast;
};

// download as jpeg
document.getElementById('download-btn').addEventListener('click', () => {
  const card = document.getElementById('result-card');
  
  // hide buttons before screenshot
  const downloadBtn = document.getElementById('download-btn');
  const restartBtn = document.getElementById('restart-btn');
  downloadBtn.style.display = 'none';
  restartBtn.style.display = 'none';

  html2canvas(card, {
    backgroundColor: '#0d0d0d',
    scale: 2,
    useCORS: true
  }).then(canvas => {
    // show buttons again
    downloadBtn.style.display = 'block';
    restartBtn.style.display = 'block';

    const link = document.createElement('a');
    link.download = 'my-ct-personality.jpeg';
    link.href = canvas.toDataURL('image/jpeg', 0.95);
    link.click();
  });
});


document.getElementById('restart-btn').addEventListener('click', () => {
  currentQuestion = 0;
  answers = [];
  localStorage.removeItem('currentQuestion');
  localStorage.removeItem('answers');
  document.getElementById('result-screen').classList.add('hidden');
  document.getElementById('intro-screen').classList.remove('hidden');
});

document.getElementById('start-btn').addEventListener('click', () => {
  document.getElementById('intro-screen').classList.add('hidden');
  document.getElementById('quiz-screen').classList.remove('hidden');
  renderQuestion();
});

// resume on page load
if (currentQuestion > 0 && currentQuestion < questions.length) {
  document.getElementById('intro-screen').classList.add('hidden');
  document.getElementById('quiz-screen').classList.remove('hidden');
  renderQuestion();
} else if (currentQuestion >= questions.length && answers.length === questions.length) {
  document.getElementById('intro-screen').classList.add('hidden');
  showResult();
}