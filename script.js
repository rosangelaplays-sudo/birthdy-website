// Surprise message + play music
document.getElementById('surpriseBtn').addEventListener('click', function() {
  const surprise = document.getElementById('surprise');
  surprise.innerHTML = "<h2>🎂 Surprise! You're amazing! 🎉</h2>";
  document.getElementById('birthdayMusic').play();
});

// Gift click
document.getElementById('gift').addEventListener('click', function() {
  alert("🎁 You got a virtual gift! You're awesome! 💖");
});

// Create balloons
function createBalloon() {
  const balloonsContainer = document.getElementById('balloons');
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  
  const colors = ['#ff6b81','#feca57','#48dbfb','#1dd1a1','#ff9ff3'];
  balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  balloon.style.left = Math.random() * 100 + 'vw';
  balloon.style.animationDuration = 5 + Math.random() * 5 + 's';
  balloonsContainer.appendChild(balloon);
  
  setTimeout(() => balloon.remove(), 10000);
}

setInterval(createBalloon, 300);

// Create confetti
function createConfetti() {
  const confettiContainer = document.getElementById('confetti');
  const piece = document.createElement('div');
  piece.classList.add('confetti-piece');

  const colors = ['#feca57','#ff6b81','#48dbfb','#1dd1a1','#ff9ff3'];
  piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  piece.style.left = Math.random() * 100 + 'vw';
  piece.style.animationDuration = 3 + Math.random() * 2 + 's';
  confettiContainer.appendChild(piece);

  setTimeout(() => piece.remove(), 5000);
}

setInterval(createConfetti, 200);