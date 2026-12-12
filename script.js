/* =========================
   1. BACKGROUND BALLOONS
   ========================= */
const bgBalloons = document.getElementById("bgBalloons");
const balloonColors = ["#ff8fa3", "#ffd166", "#cdb4db", "#a8dadc", "#f4a261"];

for (let i = 0; i < 14; i++) {
  const b = document.createElement("div");
  b.className = "bg-balloon";
  b.style.left = `${Math.random() * 100}%`;
  b.style.background = balloonColors[i % balloonColors.length];
  b.style.animationDuration = `${12 + Math.random() * 12}s`;
  b.style.animationDelay = `${Math.random() * 10}s`;
  bgBalloons.appendChild(b);
}

/* =========================
   2. HERO TYPING EFFECT
   ========================= */
const phrases = [
  "Wishing you endless joy, laughter, and magic today ✨",
  "Another year older, wiser, and even more awesome 🎂",
  "Scroll down for your birthday surprises! 🎁"
];

const typingText = document.getElementById("typingText");
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;

function typeLoop() {
  const current = phrases[phraseIdx];
  typingText.textContent = current.substring(0, charIdx);

  if (!isDeleting && charIdx < current.length) {
    charIdx++;
    setTimeout(typeLoop, 55);
  } else if (isDeleting && charIdx > 0) {
    charIdx--;
    setTimeout(typeLoop, 28);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) phraseIdx = (phraseIdx + 1) % phrases.length;
    setTimeout(typeLoop, isDeleting ? 1600 : 400);
  }
}
typeLoop();

/* =========================
   3. CONFETTI LAUNCHER
   ========================= */
function fireConfetti() {
  if (typeof confetti !== "function") return;
  confetti({
    particleCount: 95,
    spread: 75,
    origin: { y: 0.65 }
  });
}

document.getElementById("confettiBtn").addEventListener("click", fireConfetti);

/* =========================
   4. VIRTUAL BIRTHDAY CAKE
   ========================= */
const candles = document.querySelectorAll(".candle");
const cakeStatus = document.getElementById("cakeStatus");
const relightBtn = document.getElementById("relightBtn");

function checkCandles() {
  const remaining = [...candles].filter((c) => c.dataset.lit === "true").length;
  if (remaining === 0) {
    cakeStatus.textContent = "🎉 All candles blown out! May your wish come true!";
    fireConfetti();
  } else {
    cakeStatus.textContent = `${remaining} candle${remaining > 1 ? "s" : ""} left to blow out!`;
  }
}

candles.forEach((candle) => {
  candle.addEventListener("click", () => {
    if (candle.dataset.lit === "true") {
      candle.dataset.lit = "false";
      checkCandles();
    }
  });
});

relightBtn.addEventListener("click", () => {
  candles.forEach((c) => (c.dataset.lit = "true"));
  cakeStatus.textContent = "Tap or click each flame to blow out the candles!";
});

/* =========================
   5. DIGITAL ENVELOPE
   ========================= */
const envelope = document.getElementById("envelope");
const openLetterBtn = document.getElementById("openLetterBtn");

openLetterBtn.addEventListener("click", () => {
  envelope.classList.add("open");
  fireConfetti();
});

/* =========================
   6. POP THE BALLOONS GAME
   ========================= */
const balloonMessages = [
  "You make every ordinary day feel special 🌟",
  "Here's to late-night laughs and great coffee ☕",
  "Never stop chasing the things that excite you 🚀",
  "You're the kind of friend everyone wishes they had 💛",
  "May this year bring your biggest win yet 🏆",
  "Happy Birthday! Cake calories don't count today 🍰"
];

const balloonGrid = document.getElementById("balloonGameGrid");
const poppedMessageBox = document.getElementById("poppedMessageBox");
const resetBalloonsBtn = document.getElementById("resetBalloonsBtn");
document.getElementById("balloonTotal").textContent = balloonMessages.length;

function buildBalloonGame() {
  balloonGrid.innerHTML = "";
  let poppedCount = 0;

  balloonMessages.forEach((msg, index) => {
    const btn = document.createElement("button");
    btn.className = "game-balloon";
    btn.style.background = balloonColors[index % balloonColors.length];
    btn.style.animationDelay = `${index * 0.25}s`;
    btn.textContent = "🎈";
    btn.setAttribute("aria-label", `Pop balloon ${index + 1}`);

    btn.addEventListener("click", () => {
      if (btn.classList.contains("popped")) return;
      btn.classList.add("popped");
      poppedCount++;
      poppedMessageBox.textContent = msg;

      if (poppedCount === balloonMessages.length) {
        poppedMessageBox.textContent = `🎉 You popped them all! "${msg}"`;
        fireConfetti();
      }
    });

    balloonGrid.appendChild(btn);
  });
}

buildBalloonGame();
resetBalloonsBtn.addEventListener("click", () => {
  buildBalloonGame();
  poppedMessageBox.textContent = "Pop a balloon above to see what's inside 🎈";
});

/* =========================
   7. POLAROID LIGHTBOX
   ========================= */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".polaroid").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    const caption = card.querySelector(".polaroid-caption").textContent;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* =========================
   8. 3D FLIP-CARD WISHES WALL
   ========================= */
const wishesData = [
  {
    emoji: "😄",
    title: "Best Laughs",
    message: "Nobody can turn a boring afternoon into a comedy show faster than you.",
    from: "— Bestie"
  },
  {
    emoji: "🌟",
    title: "Always Supportive",
    message: "Thank you for always showing up and cheering the loudest when it matters.",
    from: "— Squad"
  },
  {
    emoji: "🎶",
    title: "Top-Tier Taste",
    message: "Your playlists and recommendations never miss. Keep being effortlessly cool!",
    from: "— Music Buddy"
  },
  {
    emoji: "🎂",
    title: "Birthday Wish",
    message: "Wishing you peace, good health, and a hundred reasons to smile this year.",
    from: "— Everyone"
  }
];

const wishesGrid = document.getElementById("wishesGrid");
wishesData.forEach((item) => {
  const card = document.createElement("div");
  card.className = "flip-card";
  card.innerHTML = `
    <div class="flip-card-inner">
      <div class="flip-front">
        <div class="card-emoji">${item.emoji}</div>
        <h3>${item.title}</h3>
        <span>Tap to flip</span>
      </div>
      <div class="flip-back">
        <p>${item.message}</p>
        <small>${item.from}</small>
      </div>
    </div>
  `;
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  wishesGrid.appendChild(card);
});

/* =========================
   9. MUSIC TOGGLE (WEB AUDIO)
   ========================= */
// Plays a soft synthesized "Happy Birthday" melody with zero external MP3 needed.
// To use your own MP3 instead, add <audio id="bgAudio" src="song.mp3" loop></audio> in HTML
// and toggle bgAudio.play() / bgAudio.pause() here.
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

let audioCtx = null;
let isPlaying = false;
let melodyTimer = null;
let noteIndex = 0;

// Frequency (Hz) and duration (ms) for "Happy Birthday"
const melody = [
  [261.63, 300], [261.63, 200], [293.66, 500], [261.63, 500], [349.23, 500], [329.63, 900],
  [261.63, 300], [261.63, 200], [293.66, 500], [261.63, 500], [392.00, 500], [349.23, 900],
  [261.63, 300], [261.63, 200], [523.25, 500], [440.00, 500], [349.23, 500], [329.63, 500], [293.66, 800],
  [466.16, 300], [466.16, 200], [440.00, 500], [349.23, 500], [392.00, 500], [349.23, 1000]
];

function playNextNote() {
  if (!isPlaying) return;
  const [freq, duration] = melody[noteIndex];
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration / 1000);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration / 1000);

  noteIndex = (noteIndex + 1) % melody.length;
  melodyTimer = setTimeout(playNextNote, duration + 40);
}

musicToggle.addEventListener("click", () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  isPlaying = !isPlaying;
  musicToggle.classList.toggle("playing", isPlaying);
  musicIcon.textContent = isPlaying ? "⏸️" : "🎵";
  musicLabel.textContent = isPlaying ? "Pause Music" : "Play Music";

  if (isPlaying) {
    playNextNote();
  } else {
    clearTimeout(melodyTimer);
  }
});