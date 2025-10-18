const textDisplay = document.getElementById('text-display');
const textInput = document.getElementById('text-input');
const startBtn = document.getElementById('start-btn');
const timeSelect = document.getElementById('time-select');
const timeLeftEl = document.getElementById('time-left');
const wpmEl = document.getElementById('wpm');
const accuracyEl = document.getElementById('accuracy');

let timeLeft, timer, totalTime;
let correctChars = 0;
let totalChars = 0;
let isRunning = false;

const texts = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing speed tests are a great way to improve your typing skills.",
  "Practice makes perfect, so keep on typing!",
  "JavaScript is a versatile programming language used for web development.",
  "Stay focused and keep your eyes on the screen while typing.",
  "Accuracy is just as important as speed when it comes to typing.",
  "Consistent practice will lead to better typing performance over time.",
  "Remember to take breaks to avoid fatigue during long typing sessions.",
  "Use all your fingers and maintain a proper posture while typing.",
  "Challenge yourself with different texts to enhance your typing abilities.",
  "Technology is changing the way we communicate every single day.",
  "Artificial intelligence is making tasks easier and faster for humans.",
  "The Internet connects billions of devices around the globe.",
  "Space exploration has always been a dream of humankind.",
  "Reading books helps to improve your imagination and vocabulary.",
  "Good communication is the key to building strong relationships.",
  "The sun rises in the east and sets in the west.",
  "Every failure teaches a lesson that success cannot.",
  "Learning new skills every day keeps the brain active and healthy.",
  "Cloud computing allows access to data anytime and anywhere.",
  "Self-discipline is the secret ingredient to long-term success.",
  "Typing with proper technique can prevent wrist injuries.",
  "Never stop believing in your ability to grow and improve.",
  "The ocean covers more than seventy percent of the Earth's surface.",
  "A positive attitude can turn any challenge into an opportunity.",
  "Most programmers prefer dark mode when writing code.",
  "Virtual reality can create realistic environments for gaming and education.",
  "Listening carefully is just as important as speaking clearly.",
  "Digital security is vital in protecting personal information online.",
  "Rainbows form when sunlight is refracted through water droplets.",
  "A single act of kindness can change someone's entire day.",
  "Healthy habits are built through small, consistent actions.",
  "Failure is not the opposite of success; it's part of success.",
  "Teamwork divides the task and multiplies the success.",
  "Robots can perform repetitive tasks more efficiently than humans.",
  "Electric cars are becoming more popular due to lower emissions.",
  "Creativity is intelligence having fun.",
  "Dream big, work hard, and never give up on your goals.",
  "Coffee is one of the most consumed beverages in the world.",
  "Typing tests help improve both speed and muscle memory.",
  "A curious mind is the foundation of lifelong learning.",
  "Music can affect our mood and help us relax.",
  "The human brain is capable of incredible problem-solving.",
  "Artificial intelligence can analyze massive amounts of data instantly.",
  "Learning how to code can open doors to many career opportunities.",
  "The night sky is filled with countless stars and mysteries.",
  "Every day is a new opportunity to do something amazing.",
  "Patience and persistence are key to mastering any skill.",
  "Typing games make practice fun and engaging for learners.",
  "The future belongs to those who learn more skills and combine them creatively.",
  "Innovation starts with curiosity and courage.",
  "Focus on progress, not perfection, in everything you do.",
  "Science explains the world, but imagination makes it beautiful.",
  "Coding challenges are a fun way to test problem-solving abilities.",
  "Typing fast is useless without accuracy and control.",
  "Small steps every day lead to big results over time.",
  "The Earth revolves around the sun once every 365 days.",
  "Online learning has revolutionized access to education worldwide.",
  "Perseverance is the fuel that keeps dreams alive.",
  "A smile can make someone's day brighter in an instant.",
  "Technology continues to evolve faster than ever before.",
  "Success comes to those who prepare for opportunities.",
  "Practice typing daily and track your speed improvements.",
  "Every great developer once started from zero knowledge.",
  "The keyboard is a tool that transforms ideas into digital form.",
  "Gaming improves reflexes, focus, and hand-eye coordination.",
  "Never underestimate the power of consistent effort.",
  "Typing in different languages can broaden your skills and thinking.",
  "Your mind is a muscle; the more you train it, the stronger it gets.",
  "Learn from yesterday, type better today, and aim higher tomorrow.",
  "A good night's sleep boosts focus and performance the next day.",
  "Artificial intelligence mimics the way humans think and learn.",
  "The Internet of Things connects smart devices seamlessly together.",
  "Great things take time, patience, and persistence.",
  "Typing speed is measured in words per minute, or WPM.",
  "The universe is vast and full of wonders yet to be discovered.",
  "To master typing, you must first master patience and focus.",
  "Always start small but think big in everything you create.",
  "Energy cannot be created or destroyed; it only changes form.",
  "Your fingertips are the keys to the digital world.",
  "Coding and typing share one thing in common: precision matters.",
  "Typing fluency makes digital communication faster and smoother.",
  "Even the slowest progress is better than no progress at all."
];

// Load a random text to type
function loadText() {
  const randomText = texts[Math.floor(Math.random() * texts.length)];
  textDisplay.innerHTML = '';
  randomText.split("").forEach(char => {
    const span = document.createElement("span");
    span.textContent = char;
    textDisplay.appendChild(span);
  });
  textInput.value = '';
}

// Start test
startBtn.addEventListener('click', () => {
  if (isRunning) return;

  isRunning = true;
  totalTime = parseInt(timeSelect.value);
  timeLeft = totalTime;
  timeLeftEl.textContent = timeLeft;
  textInput.disabled = false;
  textInput.focus();

  correctChars = 0;
  totalChars = 0;
  wpmEl.textContent = 0;
  accuracyEl.textContent = "0%";
  loadText();

  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;
    if (timeLeft <= 0) finishTest();
  }, 1000);
});

// Typing logic
textInput.addEventListener('input', () => {
  if (!isRunning) return;

  const input = textInput.value.split('');
  const spans = textDisplay.querySelectorAll('span');

  let correctCount = 0;
  let finishedCorrectly = true;

  // Compare each typed character
  spans.forEach((span, index) => {
    const char = input[index];
    if (char == null) {
      span.classList.remove('correct', 'incorrect');
      finishedCorrectly = false;
    } else if (char === span.textContent) {
      span.classList.add('correct');
      span.classList.remove('incorrect');
      correctCount++;
    } else {
      span.classList.add('incorrect');
      span.classList.remove('correct');
      finishedCorrectly = false;
    }
  });

  // Update totals
  correctChars = correctCount;
  totalChars = input.length;

  // Live accuracy update
  if (totalChars > 0) {
    const accuracy = Math.round((correctChars / totalChars) * 100);
    accuracyEl.textContent = accuracy + "%";
  }

  // Live WPM update
  const elapsedTime = totalTime - timeLeft;
  if (elapsedTime > 0) {
    const words = correctChars / 5;
    const wpm = Math.round(words / (elapsedTime / 60)) || 0;
    wpmEl.textContent = wpm;
  }

  // If finished correctly → load new text
  if (finishedCorrectly && input.length === spans.length && timeLeft > 0) {
    correctChars += spans.length;
    loadText();
    textInput.value = '';
  }
});

// Finish test
function finishTest() {
  clearInterval(timer);
  textInput.disabled = true;
  isRunning = false;

  const words = correctChars / 5;
  const wpm = Math.round(words / (totalTime / 60));
  const accuracy = Math.round((correctChars / (totalChars || 1)) * 100);

  wpmEl.textContent = wpm || 0;
  accuracyEl.textContent = accuracy + "%";
}
