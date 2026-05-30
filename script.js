// Canvas and Context
const canvas = document.getElementById('pongCanvas');
const ctx = canvas.getContext('2d');

// Game Objects
const paddleHeight = 80;
const paddleWidth = 10;
const ballSize = 6;
const paddleSpeed = 6;
const ballSpeed = 5;

// Player Paddle (Left)
const player = {
    x: 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0,
    score: 0
};

// Computer Paddle (Right)
const computer = {
    x: canvas.width - paddleWidth - 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0,
    score: 0
};

// Ball
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    dx: ballSpeed,
    dy: ballSpeed,
    radius: ballSize
};

// Game State
let gameRunning = false;
let keys = {};

// Input Handling
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;

    if (e.key === ' ') {
        e.preventDefault();
        gameRunning = !gameRunning;
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Mouse Control
document.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseY = e.clientY - rect.top;
    
    // Center the paddle on mouse position
    let targetY = mouseY - paddleHeight / 2;
    
    // Boundary checking
    if (targetY < 0) targetY = 0;
    if (targetY + paddleHeight > canvas.height) targetY = canvas.height - paddleHeight;
    
    player.y = targetY;
});

// Update Player Paddle Position (Arrow Keys)
function updatePlayerPaddle() {
    if (keys['ArrowUp'] && player.y > 0) {
        player.y -= paddleSpeed;
    }
    if (keys['ArrowDown'] && player.y < canvas.height - paddleHeight) {
        player.y += paddleSpeed;
    }
}

// Update Computer Paddle (AI)
function updateComputerPaddle() {
    const computerCenter = computer.y + paddleHeight / 2;
    const ballCenter = ball.y;
    const difficulty = 4; // Computer reaction speed

    if (computerCenter < ballCenter - 35) {
        if (computer.y < canvas.height - paddleHeight) {
            computer.y += difficulty;
        }
    } else if (computerCenter > ballCenter + 35) {
        if (computer.y > 0) {
            computer.y -= difficulty;
        }
    }
}

// Update Ball Position
function updateBall() {
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Top and Bottom Wall Collision
    if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
        ball.dy = -ball.dy;
        ball.y = ball.y - ball.radius < 0 ? ball.radius : canvas.height - ball.radius;
    }

    // Left and Right Wall Collision (Score)
    if (ball.x - ball.radius < 0) {
        computer.score++;
        resetBall();
    } else if (ball.x + ball.radius > canvas.width) {
        player.score++;
        resetBall();
    }

    // Paddle Collision (Player)
    if (
        ball.x - ball.radius < player.x + player.width &&
        ball.y > player.y &&
        ball.y < player.y + player.height
    ) {
        ball.dx = Math.abs(ball.dx);
        ball.x = player.x + player.width + ball.radius;

        // Add angle based on where ball hits paddle
        const deltaY = (ball.y - (player.y + player.height / 2)) / (player.height / 2);
        ball.dy += deltaY * 2;
    }

    // Paddle Collision (Computer)
    if (
        ball.x + ball.radius > computer.x &&
        ball.y > computer.y &&
        ball.y < computer.y + computer.height
    ) {
        ball.dx = -Math.abs(ball.dx);
        ball.x = computer.x - ball.radius;

        // Add angle based on where ball hits paddle
        const deltaY = (ball.y - (computer.y + computer.height / 2)) / (computer.height / 2);
        ball.dy += deltaY * 2;
    }

    // Limit ball speed
    const maxSpeed = ballSpeed + 3;
    if (Math.abs(ball.dy) > maxSpeed) {
        ball.dy = ball.dy > 0 ? maxSpeed : -maxSpeed;
    }
}

// Reset Ball to Center
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = (Math.random() > 0.5 ? 1 : -1) * ballSpeed;
    ball.dy = (Math.random() > 0.5 ? 1 : -1) * ballSpeed;
}

// Draw Functions
function drawPaddle(paddle, color) {
    ctx.fillStyle = color;
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
    
    // Paddle glow effect
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.strokeRect(paddle.x - 2, paddle.y - 2, paddle.width + 4, paddle.height + 4);
}

function drawBall() {
    ctx.fillStyle = '#00ff88';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Ball glow
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius + 3, 0, Math.PI * 2);
    ctx.stroke();
}

function drawCenter() {
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.3)';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);
}

function drawScore() {
    ctx.fillStyle = '#00ff88';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    
    ctx.fillText(player.score, canvas.width / 4, 30);
    ctx.fillText(computer.score, (3 * canvas.width) / 4, 30);
}

function drawGameStatus() {
    if (!gameRunning) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff88';
        ctx.font = 'bold 32px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('PRESS SPACE TO START', canvas.width / 2, canvas.height / 2 - 20);
        
        ctx.font = '16px Arial';
        ctx.fillText('Use Mouse or Arrow Keys to Move', canvas.width / 2, canvas.height / 2 + 20);
    }
}

// Update Function
function update() {
    if (gameRunning) {
        updatePlayerPaddle();
        updateComputerPaddle();
        updateBall();
    }
}

// Draw Function
function draw() {
    // Clear canvas
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw elements
    drawCenter();
    drawPaddle(player, '#00ff88');
    drawPaddle(computer, '#ff006e');
    drawBall();
    drawScore();
    drawGameStatus();
}

// Update Score Display
function updateScoreDisplay() {
    document.getElementById('playerScore').textContent = player.score;
    document.getElementById('computerScore').textContent = computer.score;
}

// Game Loop
function gameLoop() {
    update();
    draw();
    updateScoreDisplay();
    requestAnimationFrame(gameLoop);
}

// Start the game loop
gameLoop();