let questions = [
  {
    question: "What is my favorite color? 💖",
    options: ["Red", "Blue", "Black", "Pink"],
    answer: "Blue",
    rightMsg: "Correct! I love you so much bava 😘💖",
    wrongMsg: "Chi first question aa wrong ahh bava 😜"
  },

  {
    question: "Who loves the most? 😘",
    options: ["Shrav", "Me"],
    answer: "Shrav",
    rightMsg: "Always me 😍",
    wrongMsg: "Ni chempa pagulthadi 😝"
  },

  {
    question: "If I need to spend one day with you where will I go?",
    options: ["Room", "Movie", "Temple", "Bar"],
    answer: "Bar",
    rightMsg: "Wow! You know me so well 😘💗",
    wrongMsg: "Pakka inkoka wrong answer cheppina nenu feel avtha 😤"
  },

  {
    question: "Who do I love the most?",
    options: ["Mom", "Dad", "Friends", "You"],
    answer: "You",
    rightMsg: "Obviously YOU 😍💋",
    wrongMsg: "Wrong 😏 It's YOU only"
  },

  {
    question: "My favorite food?",
    options: ["Biryani", "Pizza", "Burger", "Shawarma"],
    answer: "Shawarma",
    rightMsg: "Nothing can taste better than you 😋💖",
    wrongMsg: "Kastame ila aythe 😅"
  },

  {
    question: "When did we first talk properly?",
    options: ["Oct", "Feb", "Jan", "Nov"],
    answer: "Oct",
    rightMsg: "Life long ilane gurthu pettkovali 😘👑",
    wrongMsg: "Idhi kuda gurthu leda bava 😢"
  },

  {
    question: "What do I like more?",
    options: ["Movies", "Songs", "Sleep", "Books"],
    answer: "Songs",
    rightMsg: "Correct 😍",
    wrongMsg: "Wrong 😜 You > Everything"
  },

  {
    question: "My dream place?",
    options: ["Goa", "Paris", "Vrindavan", "Home"],
    answer: "Vrindavan",
    rightMsg: "In 5 years veldam 😘🌴",
    wrongMsg: "Nope 😝 answers reveal avvadhu"
  },

  {
    question: "What makes me angry?",
    options: ["Late replies", "Lies", "Rude talk", "Silence"],
    answer: "Lies",
    rightMsg: "You understand me 😌💖",
    wrongMsg: "Hmm 😏 Learn more about me"
  },

  {
    question: "Do you love me?",
    options: ["Yes", "Yes", "Yes", "Yes"],
    answer: "Yes",
    rightMsg: "Awww 🥹💞 I knew it",
    wrongMsg: "Not possible 😂"
  }
];

let current = 0;

function startQuiz() {
  current = 0;
  showQuestion();
}

function showQuestion() {
  let q = questions[current];

  let html = `<h2>${q.question}</h2>`;

  q.options.forEach(option => {
    html += `
      <button onclick="checkAnswer('${option}')">
        ${option}
      </button><br><br>
    `;
  });

  document.body.innerHTML = html;
}

function checkAnswer(selected) {
  let q = questions[current];

  if (selected === q.answer) {
    alert(q.rightMsg);
  } else {
    alert(q.wrongMsg);
  }

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showValentine();
  }
}

function showValentine() {
  document.body.innerHTML = `
    <h1>Will you be my Valentine? 💌🥺</h1>

    <button onclick="yes()">Yes 😍</button>
    <button onclick="no()">No 😝</button>
  `;
}

function yes() {
  document.body.innerHTML = `
    <h1>I Love You So Much Praveen ❤️😭</h1>

    <p>
    BABY BAVA 💖,<br><br>

    NUVVU NA LIFE LO OCHINAPATTI NUNCHI  
    YOU MADE MY LIFE BEAUTIFUL 💫<br><br>

    NITHO NENU CHALA HAPPY GA UNNA RA 💕<br><br>

    BAVA I LOVE YOU SO SO SO MUCH ❤️<br><br>

    I MISS YOU BAVA 😘<br><br>

    - YOUR SHRAVZZ 💍💖
    </p>
  `;
}

function no() {
  alert("Not allowed 😏 You are already mine 💖😂");
}

