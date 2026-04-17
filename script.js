
const player = document.getElementById('player');
const target = document.getElementById('target');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');

let startTime = null;
let trialCount = 0;
let times = [];
let lives = 3;

function setupTrial() {
    const W = parseInt(document.getElementById('width-select').value);
    const D = parseInt(document.getElementById('dist-select').value);

    
    target.style.width = `${W}px`;
    target.style.height = `${W * 0.6}px`; 

    
    const angle = 45 * (Math.PI / 180); 
    const offsetX = Math.cos(angle) * D;
    const offsetY = Math.sin(angle) * D;

    const playerRect = player.getBoundingClientRect();
    const canvasRect = document.getElementById('canvas').getBoundingClientRect();

    
    target.style.left = (player.offsetLeft + offsetX) + "px";
    target.style.top = (player.offsetTop - offsetY) + "px";
    
    target.style.display = 'none'; // Keep hidden until player is clicked
    player.style.backgroundColor = '#fff';
}


startBtn.addEventListener('click', () => {
    trialCount = 0;
    times = [];
    lives = 3;
    updateStats();
    setupTrial();
});


player.addEventListener('click', () => {
    startTime = performance.now();
    player.style.backgroundColor = '#d1e7dd'; 
    target.style.display = 'flex'; 
});


target.addEventListener('click', (e) => {
    if (startTime) {
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        times.push(duration);
        trialCount++;
        
        document.getElementById('last-time').innerText = duration.toFixed(0);
        updateStats();
        
        startTime = null;
        setupTrial(); 
    }
    e.stopPropagation(); 
});


document.getElementById('canvas').addEventListener('click', (e) => {
    if (startTime && e.target.id === 'canvas') {
        lives--;
        updateStats();
        if (lives <= 0) {
            alert("Game Over! Try resetting.");
            resetGame();
        }
    }
});

function updateStats() {
    document.getElementById('trial-count').innerText = trialCount;
    document.getElementById('lives').innerText = "● ".repeat(lives);
    
    if (times.length > 0) {
        const avg = times.reduce((a, b) => a + b) / times.length;
        document.getElementById('avg-time').innerText = avg.toFixed(0);
    }
}

function resetGame() {
    location.reload();
}

resetBtn.addEventListener('click', resetGame);

setupTrial();