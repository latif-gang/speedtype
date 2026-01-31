// Word list for typing test
const WORDS = [
    'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
    'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
    'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
    'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
    'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
    'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
    'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
    'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
    'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
    'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
    'programming', 'computer', 'technology', 'internet', 'software', 'hardware', 'keyboard',
    'mouse', 'screen', 'monitor', 'typing', 'speed', 'test', 'accuracy', 'fast',
    'efficient', 'practice', 'improve', 'skill', 'challenge', 'record', 'victory',
    'success', 'achievement', 'excellence', 'performance', 'velocity', 'acceleration'
];

// Game state
let gameState = {
    isRunning: false,
    words: [],
    currentWordIndex: 0,
    input: '',
    startTime: null,
    timeLeft: 60,
    totalTime: 60,
    correctChars: 0,
    totalChars: 0,
    correctWords: 0,
    totalWords: 0
};

// DOM Elements
const wordsContainer = document.getElementById('words');
const inputField = document.getElementById('input');
const timerDisplay = document.getElementById('timer');
const timerCircle = document.getElementById('timerCircle');
const resetBtn = document.getElementById('resetBtn');
const restartBtn = document.getElementById('restartBtn');
const timeSelect = document.getElementById('timeSelect');
const resultsPanel = document.getElementById('resultsPanel');
const headerWpm = document.getElementById('headerWpm');
const headerAcc = document.getElementById('headerAcc');

// Initialize game
function init() {
    gameState = {
        isRunning: false,
        words: [],
        currentWordIndex: 0,
        input: '',
        startTime: null,
        timeLeft: 60,
        totalTime: 60,
        correctChars: 0,
        totalChars: 0,
        correctWords: 0,
        totalWords: 0
    };
    
    resultsPanel.style.display = 'none';
    inputField.value = '';
    inputField.disabled = false;
    generateWords();
    renderWords();
    updateTimer();
    updateStats();
    inputField.focus();
}

// Generate random words
function generateWords() {
    gameState.words = [];
    for (let i = 0; i < 100; i++) {
        gameState.words.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
    }
}

// Render words on screen
function renderWords() {
    wordsContainer.innerHTML = '';
    
    gameState.words.forEach((word, index) => {
        const wordEl = document.createElement('span');
        wordEl.className = 'word';
        
        if (index === gameState.currentWordIndex) {
            wordEl.classList.add('current');
        } else if (index < gameState.currentWordIndex) {
            wordEl.classList.add('correct');
        }
        
        // Check if word is being typed
        if (index === gameState.currentWordIndex) {
            let html = '';
            for (let i = 0; i < word.length; i++) {
                const char = word[i];
                const inputChar = gameState.input[i];
                
                let charClass = 'char';
                
                if (inputChar === undefined) {
                    // Not typed yet
                } else if (inputChar === char) {
                    charClass += ' correct';
                } else {
                    charClass += ' incorrect';
                }
                
                html += `<span class="${charClass}">${char}</span>`;
            }
            
            // Extra characters
            for (let i = word.length; i < gameState.input.length; i++) {
                html += `<span class="char extra">${gameState.input[i]}</span>`;
            }
            
            wordEl.innerHTML = html;
        } else {
            wordEl.textContent = word;
        }
        
        wordsContainer.appendChild(wordEl);
    });
}

// Update timer
function updateTimer() {
    timerDisplay.textContent = gameState.timeLeft;
    
    // Update circle progress
    const progress = gameState.timeLeft / gameState.totalTime;
    const circumference = 2 * Math.PI * 45;
    timerCircle.style.strokeDashoffset = circumference * (1 - progress);
    
    if (gameState.timeLeft <= 10) {
        timerDisplay.style.color = '#ff0080';
        timerCircle.style.stroke = '#ff0080';
    }
}

// Update stats
function updateStats() {
    const wpm = gameState.correctChars > 0 ? Math.round((gameState.correctChars / 5) / ((gameState.totalTime - gameState.timeLeft) / 60) || 0) : 0;
    const accuracy = gameState.totalChars > 0 ? Math.round((gameState.correctChars / gameState.totalChars) * 100) : 100;
    
    headerWpm.textContent = wpm;
    headerAcc.textContent = accuracy + '%';
}

// Input event handler
inputField.addEventListener('input', (e) => {
    if (!gameState.isRunning && gameState.timeLeft === gameState.totalTime) {
        startGame();
    }
    
    const input = e.target.value;
    const currentWord = gameState.words[gameState.currentWordIndex];
    
    // Check if space is pressed (word completed)
    if (input.endsWith(' ')) {
        const typedWord = input.trim();
        gameState.input = '';
        
        // Calculate accuracy for this word
        gameState.totalChars += typedWord.length;
        
        if (typedWord === currentWord) {
            gameState.correctChars += typedWord.length;
            gameState.correctWords++;
        } else {
            // Count correct characters
            for (let i = 0; i < typedWord.length && i < currentWord.length; i++) {
                if (typedWord[i] === currentWord[i]) {
                    gameState.correctChars++;
                }
            }
        }
        
        gameState.currentWordIndex++;
        
        // If we've typed all words, generate more
        if (gameState.currentWordIndex >= gameState.words.length) {
            generateWords();
            gameState.currentWordIndex = 0;
        }
        
        inputField.value = '';
        renderWords();
        updateStats();
    } else {
        gameState.input = input;
        renderWords();
    }
});

// Start game
function startGame() {
    gameState.isRunning = true;
    gameState.startTime = Date.now();
    timerDisplay.style.color = '#00d4ff';
    timerCircle.style.stroke = 'url(#timerGradient)';
    inputField.disabled = false;
    
    // Timer countdown
    const timerInterval = setInterval(() => {
        gameState.timeLeft--;
        updateTimer();
        updateStats();
        
        if (gameState.timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame();
        }
    }, 1000);
}

// End game
function endGame() {
    gameState.isRunning = false;
    inputField.disabled = true;
    inputField.blur();
    
    const wpm = Math.round((gameState.correctChars / 5) / (gameState.totalTime / 60));
    const accuracy = Math.round((gameState.correctChars / gameState.totalChars) * 100) || 0;
    
    // Show results
    showResults(wpm, accuracy);
}

// Show results panel
function showResults(wpm, accuracy) {
    document.getElementById('finalWpm').textContent = wpm;
    document.getElementById('finalAcc').textContent = accuracy + '%';
    document.getElementById('finalChars').textContent = gameState.correctChars;
    document.getElementById('finalTime').textContent = gameState.totalTime + 's';
    
    resultsPanel.style.display = 'block';
}

// Reset game
function resetGame() {
    gameState.timeLeft = gameState.totalTime;
    init();
}

// Event listeners
resetBtn.addEventListener('click', resetGame);
restartBtn.addEventListener('click', resetGame);

// Time select change
timeSelect.addEventListener('change', (e) => {
    gameState.totalTime = parseInt(e.target.value);
    gameState.timeLeft = gameState.totalTime;
    gameState.isRunning = false;
    init();
});

// Add SVG gradient
function addGradient() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.innerHTML = `
        <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#00d4ff;stop-opacity:1" />
                <stop offset="50%" style="stop-color:#0099ff;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#6600ff;stop-opacity:1" />
            </linearGradient>
        </defs>
    `;
    document.body.appendChild(svg);
}

// Prevent default copy/paste in input
inputField.addEventListener('paste', (e) => {
    e.preventDefault();
});

inputField.addEventListener('copy', (e) => {
    e.preventDefault();
});

// Initialize on load
window.addEventListener('load', () => {
    addGradient();
    init();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        resetGame();
    }
});
