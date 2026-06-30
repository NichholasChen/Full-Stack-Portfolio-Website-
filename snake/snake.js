const ROWS = 20;
const COLS = 20;
const board = document.getElementById('game-board');

// Track snake as array of coordinate objects. Index 0 is the head.
let snake = [
  { r: 10, c: 5 },
  { r: 10, c: 4 },
  { r: 10, c: 3 }
];

let food = { r: 5, c: 5 };
let direction = { r: 0, c: 1 };     // Current movement vector (Right)
let nextDirection = { r: 0, c: 1 }; // Prevents crashing via rapid double-taps
let gameInterval;

function renderGrid() {
  board.innerHTML = '';
  
  // Set up 2D memory grid tracking positions
  let gridArray = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  
  // Tag snake slots as 1
  snake.forEach(part => {
    if (part.r >= 0 && part.r < ROWS && part.c >= 0 && part.c < COLS) {
      gridArray[part.r][part.c] = 1;
    }
  });
  
  // Tag food slot as 2
  gridArray[food.r][food.c] = 2;

  // Build out visual DOM tiles
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cellDiv = document.createElement('div');
      cellDiv.classList.add('cell');
      
      if (gridArray[r][c] === 1) {
        cellDiv.classList.add('snake');
      } else if (gridArray[r][c] === 2) {
        cellDiv.classList.add('food');
      }
      
      board.appendChild(cellDiv);
    }
  }
}

function moveSnake() {
  direction = nextDirection;
  
  // Compute next head location
  const head = { 
    r: snake[0].r + direction.r, 
    c: snake[0].c + direction.c 
  };

  // Border hit validation
  if (head.r < 0 || head.r >= ROWS || head.c < 0 || head.c >= COLS) {
    return gameOver();
  }

  // Self-impact validation
  for (let i = 0; i < snake.length; i++) {
    if (snake[i].r === head.r && snake[i].c === head.c) {
      return gameOver();
    }
  }

  // Push head to front of array
  snake.unshift(head);

  // Food pickup evaluation
  if (head.r === food.r && head.c === food.c) {
    generateFood();
  } else {
    // Drop tail end piece to continue normal walking gait
    snake.pop();
  }
}

function generateFood() {
  while (true) {
    let r = Math.floor(Math.random() * ROWS);
    let c = Math.floor(Math.random() * COLS);
    
    // Check if generated coordinate overlaps the existing snake body
    let onSnake = snake.some(part => part.r === r && part.c === c);
    
    if (!onSnake) {
      food = { r, c };
      break;
    }
  }
}

function gameOver() {
  clearInterval(gameInterval);
  alert("Game Over! Try again.");
  
  // Reset all engine state properties back to defaults
  snake = [{ r: 10, c: 5 }, { r: 10, c: 4 }, { r: 10, c: 3 }];
  direction = { r: 0, c: 1 };
  nextDirection = { r: 0, c: 1 };
  
  generateFood();
  startGame();
}

// Arrow control input listener maps
window.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowUp':
      if (direction.r !== 1) nextDirection = { r: -1, c: 0 };
      break;
    case 'ArrowDown':
      if (direction.r !== -1) nextDirection = { r: 1, c: 0 };
      break;
    case 'ArrowLeft':
      if (direction.c !== 1) nextDirection = { r: 0, c: -1 };
      break;
    case 'ArrowRight':
      if (direction.c !== -1) nextDirection = { r: 0, c: 1 };
      break;
  }
});

function gameStep() {
  moveSnake();
  renderGrid();
}

function startGame() {
  gameInterval = setInterval(gameStep, 150); // Runs ticks every 150 milliseconds
}

// Fire up engine instance loops
generateFood();
renderGrid();
startGame();
