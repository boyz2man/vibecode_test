const lottoNumbersDiv = document.getElementById('lotto-numbers');
const generateButton = document.getElementById('generate-button');
const lightBtn = document.getElementById('light-mode');
const darkBtn = document.getElementById('dark-mode');
const systemBtn = document.getElementById('system-mode');

// --- Theme Logic ---

function setTheme(theme) {
  const root = document.documentElement;
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (theme === 'system') {
    root.setAttribute('data-theme', systemDark ? 'dark' : 'light');
    localStorage.setItem('theme-preference', 'system');
  } else {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme-preference', theme);
  }
  
  updateActiveButton(theme);
}

function updateActiveButton(theme) {
  [lightBtn, darkBtn, systemBtn].forEach(btn => btn.classList.remove('active'));
  if (theme === 'light') lightBtn.classList.add('active');
  else if (theme === 'dark') darkBtn.classList.add('active');
  else systemBtn.classList.add('active');
}

lightBtn.addEventListener('click', () => setTheme('light'));
darkBtn.addEventListener('click', () => setTheme('dark'));
systemBtn.addEventListener('click', () => setTheme('system'));

// Listen for system changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (localStorage.getItem('theme-preference') === 'system') {
    setTheme('system');
  }
});

// Initialize theme
const savedTheme = localStorage.getItem('theme-preference') || 'system';
setTheme(savedTheme);

// --- Lotto Logic ---

function getBallColor(number) {
  if (number <= 10) return '#fbc02d';
  if (number <= 20) return '#1976d2';
  if (number <= 30) return '#d32f2f';
  if (number <= 40) return '#757575';
  return '#388e3c';
}

function generateLottoNumbers() {
  const numbers = [];
  while (numbers.length < 6) {
    const randomNum = Math.floor(Math.random() * 45) + 1;
    if (!numbers.includes(randomNum)) {
      numbers.push(randomNum);
    }
  }
  numbers.sort((a, b) => a - b);
  lottoNumbersDiv.innerHTML = '';
  numbers.forEach(num => {
    const ball = document.createElement('div');
    ball.className = 'ball';
    ball.textContent = num;
    ball.style.backgroundColor = getBallColor(num);
    lottoNumbersDiv.appendChild(ball);
  });
}

generateButton.addEventListener('click', generateLottoNumbers);
