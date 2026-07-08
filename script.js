let userName = "";
let currentQuestion = 0;
let selectedWand = "";

let scores = {
  dark: 0,
  healer: 0,
  dragon: 0,
  prophecy: 0,
  defense: 0,
  chaos: 0
};

const wands = [
  "🔥 Anka Kuşu Tüylü Asa",
  "🌑 Obsidyen Çekirdekli Asa",
  "🌙 Ay Taşı İşlemeli Asa",
  "🐉 Ejderha Kalpli Asa"
];

const creatures = [
  "🐉 Mini Ejderha",
  "🦉 Gece Baykuşu",
  "🐺 Gölge Kurdu",
  "🦊 Ruh Tilkisi",
  "🦄 Tekboynuz",
  "🐍 Gümüş Yılan"
];

const fortunes = [
  "Bugün sezgilerin fazla güçlü. İnsanların yalanını yüzünden anlayacaksın.",
  "Bugün kahve içmeden büyü yapma, sonuçları tehlikeli olabilir.",
  "Yakında biri senden yardım isteyecek ama önce sana trip atacak.",
  "Bugün şanslısın ama karanlık koridorlara tek başına girme.",
  "Bir profesör seni izliyor olabilir. Ya da sadece çok paranoyaksın."
];

const councilComments = [
  "Profesörler senden biraz korkuyor.",
  "Kütüphane görevlisi seni yasaklı raflardan uzak tutmaya çalışıyor.",
  "Ejderhalar seni görünce alkışladı.",
  "Okul müdürü seni kabul etti ama güvenlik görevlilerine haber verdi.",
  "Büyücü konseyi senin dosyana kırmızı mühür bastı."
];

const questions = [
  {
    q: "Gece ormanda garip bir ses duydun. Ne yaparsın?",
    a: [
      ["Sesin geldiği yere giderim", "dragon"],
      ["Önce büyüyle kontrol ederim", "prophecy"],
      ["Arkadaşımı önden yollarım", "chaos"],
      ["Kendimi korumaya alırım", "defense"]
    ]
  },
  {
    q: "İlk hangi büyüyü öğrenmek isterdin?",
    a: [
      ["Zihin okuma", "prophecy"],
      ["Ejderha çağırma", "dragon"],
      ["Yasak lanetler", "dark"],
      ["İyileştirme büyüsü", "healer"]
    ]
  },
  {
    q: "Okuldaki lakabın ne olurdu?",
    a: [
      ["Tehlikeli ama çekici", "dark"],
      ["Herkesi kurtaran kişi", "healer"],
      ["Delinin teki", "chaos"],
      ["Sessiz ama her şeyi bilen", "prophecy"]
    ]
  },
  {
    q: "Bir düşmanın seni tehdit etti. Tepkin?",
    a: [
      ["Önce konuşurum", "healer"],
      ["Kalkan büyüsü yaparım", "defense"],
      ["Direkt lanetlerim", "dark"],
      ["Yanlışlıkla okulu yakarım", "chaos"]
    ]
  },
  {
    q: "Büyülü hayvan seç:",
    a: [
      ["Ejderha", "dragon"],
      ["Baykuş", "prophecy"],
      ["Kara kedi", "dark"],
      ["Tekboynuz", "healer"]
    ]
  },
  {
    q: "Sınavdan kalırsan ne yaparsın?",
    a: [
      ["Hocayı ikna ederim", "prophecy"],
      ["Tekrar çalışırım", "defense"],
      ["Sınav kağıdını büyülerim", "chaos"],
      ["Hocaya küçük bir lanet yollarım", "dark"]
    ]
  }
];

const results = {
  dark: {
    title: "🖤 Kara Büyüler Bölümü",
    department: "Kara Büyüler",
    rank: "Gölgeyle Konuşan Çaylak",
    text: "Gözlerinde biraz fazla intikam var ama akademi potansiyelini görmezden gelemedi."
  },
  healer: {
    title: "💚 Şifa ve İksir Bölümü",
    department: "Şifa ve İksir",
    rank: "Kalbi Pamuk, İksiri Sert",
    text: "Tatlı görünüyorsun ama iksir masasına yaklaşırken herkes iki kere düşünüyor."
  },
  dragon: {
    title: "🐉 Ejderha Terbiyeciliği",
    department: "Ejderha Terbiyeciliği",
    rank: "Alevle Flört Eden Çaylak",
    text: "Hayatta kalma içgüdün biraz şüpheli ama özgüvenin ejderha seviyesinde."
  },
  prophecy: {
    title: "🔮 Kehanet ve Zihin Okuma",
    department: "Kehanet ve Zihin Okuma",
    rank: "Sessiz Felaket",
    text: "Konuşmadan bile insanları yargılayabiliyorsun. Bu akademi için değerli bir yetenek."
  },
  defense: {
    title: "🛡️ Büyülü Savunma Bölümü",
    department: "Büyülü Savunma",
    rank: "Kalkanlı Bela",
    text: "Takımı korur, düşmanı korkutur, kantinde de sıra beklemezsin."
  },
  chaos: {
    title: "💥 Kaos ve Lanetler Bölümü",
    department: "Kaos ve Lanetler",
    rank: "Yürüyen Afet",
    text: "Açık konuşalım, seni okula almak biraz riskli ama çok eğlenceli olacak."
  }
};

const sortingTexts = [
  "Hmm...",
  "İlginç...",
  "Çok ilginç...",
  "Sende garip bir enerji var...",
  "Konsey kararını verdi!"
];

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function show(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function openLetter() {
  show("nameScreen");
}

function goToWand() {
  userName = document.getElementById("nameInput").value.trim();

  if (!userName) {
    alert("Önce adını yaz büyücü adayı 😄");
    return;
  }

  const wandOptions = document.getElementById("wandOptions");
  wandOptions.innerHTML = "";

  wands.forEach(wand => {
    const button = document.createElement("button");
    button.className = "choice";
    button.innerText = wand;
    button.onclick = () => {
      selectedWand = wand;
      show("gameScreen");
      showQuestion();
    };
    wandOptions.appendChild(button);
  });

  show("wandScreen");
}

function showQuestion() {
  const question = questions[currentQuestion];
  document.getElementById("questionText").innerText = question.q;
  document.getElementById("progressBar").style.width = `${(currentQuestion / questions.length) * 100}%`;

  const options = document.getElementById("options");
  options.innerHTML = "";

  question.a.forEach(answer => {
    const button = document.createElement("button");
    button.className = "option";
    button.innerText = answer[0];
    button.onclick = () => selectAnswer(answer[1]);
    options.appendChild(button);
  });
}

function selectAnswer(type) {
  scores[type]++;
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    document.getElementById("progressBar").style.width = "100%";
    showSorting();
  }
}

function showSorting() {
  show("sortingScreen");

  let index = 0;
  const text = document.getElementById("sortingText");

  const interval = setInterval(() => {
    text.innerText = sortingTexts[index];
    index++;

    if (index >= sortingTexts.length) {
      clearInterval(interval);
      setTimeout(showResult, 700);
    }
  }, 900);
}

function showResult() {
  show("resultScreen");

  const topType = Object.keys(scores).reduce((a, b) => scores[a] >= scores[b] ? a : b);
  const result = results[topType];
  const highestScore = scores[topType];

let admissionStatus = "";

if (highestScore <= 1) {
  admissionStatus = "❌ Akademiden Reddedildin";
} else if (highestScore === 2) {
  admissionStatus = "⏳ Yedek Listeye Alındın";
} else {
  admissionStatus = "✅ Akademiye Kabul Edildin";
}

  const magic = Math.floor(Math.random() * 21) + 78;
  const dark = Math.floor(Math.random() * 55) + 25;
  const wisdom = Math.floor(Math.random() * 25) + 70;

  document.getElementById("resultTitle").innerText = result.title;
  document.getElementById("resultText").innerText =
  `${userName}, sonuç açıklandı: ${admissionStatus}. ${result.text}`;

  document.getElementById("finalName").innerText = userName;
  document.getElementById("finalDepartment").innerText = result.department;
  document.getElementById("finalRank").innerText = result.rank;
  document.getElementById("finalWand").innerText = selectedWand;
  document.getElementById("finalCreature").innerText = randomItem(creatures);

  document.getElementById("magicPower").innerText = `%${magic}`;
  document.getElementById("darkPower").innerText = `%${dark}`;
  document.getElementById("wisdomPower").innerText = `%${wisdom}`;

  setTimeout(() => {
    document.getElementById("magicBar").style.width = `${magic}%`;
    document.getElementById("darkBar").style.width = `${dark}%`;
    document.getElementById("wisdomBar").style.width = `${wisdom}%`;
  }, 200);

  document.getElementById("rarity").innerText = magic > 93 ? "★★★★★ Efsanevi" : "★★★★☆ Çok Nadir";
  document.getElementById("fortuneText").innerText = randomItem(fortunes);
  document.getElementById("councilText").innerText = randomItem(councilComments);
}

function copyResult() {
  const text = `🧙 Magic Academy Sonucum

Ad: ${document.getElementById("finalName").innerText}
Bölüm: ${document.getElementById("finalDepartment").innerText}
Ünvan: ${document.getElementById("finalRank").innerText}
Asa: ${document.getElementById("finalWand").innerText}
Yaratık: ${document.getElementById("finalCreature").innerText}`;

  navigator.clipboard.writeText(text)
    .then(() => alert("Sonuç kopyalandı 😄"))
    .catch(() => alert("Kopyalanamadı, ekran görüntüsü alabilirsin."));
}
let gameScore = 0;
let gameTime = 10;
let gameInterval;

function startMiniGame() {
  gameScore = 0;
  gameTime = 10;

  document.getElementById("gameScore").innerText = gameScore;
  document.getElementById("gameTime").innerText = gameTime;

  const orbArea = document.getElementById("orbArea");
  orbArea.innerHTML = "";

  createOrbs();

  gameInterval = setInterval(() => {
    gameTime--;
    document.getElementById("gameTime").innerText = gameTime;

    if (gameTime <= 0) {
      clearInterval(gameInterval);
      finishMiniGame();
    }
  }, 1000);
}

function createOrbs() {
  const orbArea = document.getElementById("orbArea");
  orbArea.innerHTML = "";

  for (let i = 0; i < 12; i++) {
    const orb = document.createElement("button");
    const isDark = Math.random() < 0.3;

    orb.className = isDark ? "orb dark-orb" : "orb light-orb";
    orb.innerText = isDark ? "🌑" : "🔮";

    orb.onclick = () => {
      gameScore += isDark ? -2 : 1;
      document.getElementById("gameScore").innerText = gameScore;
      orb.disabled = true;
      orb.style.opacity = "0.3";
    };

    orbArea.appendChild(orb);
  }

  setTimeout(() => {
    if (gameTime > 0) createOrbs();
  }, 1600);
}

function finishMiniGame() {
  alert("Ruh Enerjisi Testi bitti! Skorun: " + gameScore);
  show("quizScreen");
  showQuestion();
}
