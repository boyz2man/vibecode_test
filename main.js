const lottoNumbersDiv = document.getElementById('lotto-numbers');
const generateButton = document.getElementById('generate-button');

function getBallColor(number) {
  if (number <= 10) return '#fbc02d'; // Yellow
  if (number <= 20) return '#1976d2'; // Blue
  if (number <= 30) return '#d32f2f'; // Red
  if (number <= 40) return '#757575'; // Grey
  return '#388e3c'; // Green
}

function generateLottoNumbers() {
  const numbers = [];
  while (numbers.length < 6) {
    const randomNum = Math.floor(Math.random() * 45) + 1;
    if (!numbers.includes(randomNum)) {
      numbers.push(randomNum);
    }
  }
  
  // Sort numbers in ascending order
  numbers.sort((a, b) => a - b);
  
  // Clear previous numbers
  lottoNumbersDiv.innerHTML = '';
  
  // Create and add number balls
  numbers.forEach(num => {
    const ball = document.createElement('div');
    ball.className = 'ball';
    ball.textContent = num;
    ball.style.backgroundColor = getBallColor(num);
    lottoNumbersDiv.appendChild(ball);
  });
}

generateButton.addEventListener('click', generateLottoNumbers);
