# 🎮 Pong Game

A classic Pong game implementation using vanilla HTML, CSS, and JavaScript. Play against an AI opponent in this retro-style arcade game with modern neon aesthetics.

## 📋 Project Overview

This project recreates the iconic Pong arcade game with the following features:

- **Player vs AI Gameplay**: Control the left paddle (green) against a computer-controlled right paddle (pink)
- **Two Control Methods**: Use your mouse or arrow keys to move the paddle
- **Real-time Scoring**: Dynamic scoreboard tracking both player and computer scores
- **Physics Engine**: Realistic ball physics with collision detection for paddles and walls
- **AI Opponent**: Intelligent computer paddle with adjustable difficulty level
- **Modern UI**: Neon-style graphics with glowing effects and smooth animations
- **Responsive Design**: Works seamlessly on different screen sizes

## 🎯 Game Features

### Core Mechanics

✅ **Ball Physics**
- Bounces off top and bottom walls
- Bounces off player and computer paddles
- Ball angle changes based on paddle contact point
- Speed increases gradually during rallies (capped at max speed)
- Resets to center after scoring

✅ **Player Control**
- **Mouse Movement**: Move paddle by moving your mouse up/down
- **Arrow Keys**: Use Up/Down arrow keys for precise control
- Paddle is constrained within canvas boundaries
- Real-time responsive input handling

✅ **AI Opponent**
- Calculates optimal paddle position to intercept the ball
- Adjustable difficulty level (currently set to 4)
- Realistic reaction speed and movement patterns
- Makes strategic positioning decisions

✅ **Scoring System**
- Player scores when ball passes computer paddle (right side)
- Computer scores when ball passes player paddle (left side)
- Real-time score updates on the display
- Scores persist throughout the game session

✅ **Game State Management**
- Press SPACE to start/pause the game
- Game starts in paused state
- Clear on-screen instructions
- Visual feedback when game is paused

## 🚀 How to Use

### Quick Start

1. Clone or download this repository
2. Open `index.html` in your web browser
3. The game will load with a start screen

### Playing the Game

1. **Press SPACE** to start the game
2. **Move your mouse** or **use Arrow Keys (Up/Down)** to control the left paddle
3. **Prevent the ball** from passing your paddle
4. **Try to score** by getting the ball past the computer paddle
5. **Press SPACE again** to pause at any time

## 🎮 Controls

| Control | Action |
|---------|--------|
| Mouse Movement | Move left paddle up/down |
| Arrow Up/Down | Move left paddle up/down |
| SPACE Bar | Start/Pause game |

## 📁 File Structure

```
pong-game/
├── index.html      # HTML structure and layout
├── style.css       # Styling and visual design
├── script.js       # Game logic and physics engine
└── README.md       # Project documentation
```

## 🏗️ Technical Architecture

### HTML (`index.html`)
- Canvas element (800x400) for game rendering
- Scoreboard display for both players
- Control instructions
- Responsive container layout

### CSS (`style.css`)
- Modern gradient background
- Neon glow effects for paddles and ball
- Responsive design with media queries
- Dark theme with green neon accents
- Flexbox layout for centering

### JavaScript (`script.js`)

#### Game Objects
- **Player Paddle**: Left-side paddle controlled by player
- **Computer Paddle**: Right-side paddle with AI logic
- **Ball**: Moving sphere with physics calculations

#### Key Functions

**Input Handling**
- `keydown/keyup` listeners for arrow keys and spacebar
- `mousemove` listener for paddle positioning
- Boundary checking to keep paddle within canvas

**Game Logic**
- `updatePlayerPaddle()`: Updates player paddle position
- `updateComputerPaddle()`: AI logic for computer paddle
- `updateBall()`: Ball movement and collision detection
- `resetBall()`: Resets ball to center after scoring

**Rendering**
- `drawPaddle()`: Renders paddles with glow effect
- `drawBall()`: Renders ball with glow
- `drawScore()`: Displays current scores
- `drawCenter()`: Draws center dividing line
- `drawGameStatus()`: Shows start/pause overlay

**Physics & Collisions**
- Wall collision (top/bottom)
- Paddle collision with angle calculation
- Ball speed limiting
- Scoring detection

#### Game Loop
- Uses `requestAnimationFrame()` for smooth 60 FPS gameplay
- Continuous cycle: Update → Draw → Display

## 🎨 Design Features

- **Color Scheme**:
  - Dark navy background (#0a0e27)
  - Neon green for player paddle (#00ff88)
  - Hot pink for computer paddle (#ff006e)
  - Purple gradient background

- **Visual Effects**:
  - Glow effects on paddles and ball
  - Text shadow for score display
  - Dashed center line
  - Smooth animations with requestAnimationFrame

## 🔧 Customization

You can easily modify game parameters in `script.js`:

```javascript
const paddleHeight = 80;      // Paddle size
const paddleWidth = 10;       // Paddle width
const ballSize = 6;           // Ball radius
const paddleSpeed = 6;        // Player paddle speed
const ballSpeed = 5;          // Initial ball speed
const difficulty = 4;         // AI difficulty (higher = harder)
```

## 💡 Gameplay Tips

1. **Anticipate Ball Movement**: Try to predict where the ball will go
2. **Use Paddle Edges**: Hitting the ball at paddle edges creates more extreme angles
3. **Control Ball Angle**: Strategic paddle positioning can change the ball's trajectory
4. **Practice Patience**: The AI will get progressively harder as rallies continue
5. **Focus on Defense**: Preventing computer scores is as important as scoring yourself

## 🎓 Learning Concepts

This project demonstrates:

- Canvas API for drawing graphics
- Game loop implementation
- Collision detection algorithms
- Physics simulation (velocity, direction, bouncing)
- AI opponent logic
- Event handling (keyboard and mouse)
- State management
- Responsive design principles
- Animation with requestAnimationFrame

## 🚀 Future Enhancements

Potential improvements:

- [ ] Sound effects (paddle hit, wall bounce, score)
- [ ] Difficulty levels selector
- [ ] Power-ups (speed boost, slow, larger paddle)
- [ ] Two-player mode (both players control paddles)
- [ ] Mobile touch controls
- [ ] Score history and statistics
- [ ] Leaderboard system
- [ ] Background music
- [ ] Ball trail effects
- [ ] Particle effects on collisions

## 📦 Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Any modern browser with HTML5 Canvas support

## 📄 License

This project is open source and available for personal and educational use.

## 🎉 Enjoy the Game!

Have fun playing Pong! Challenge yourself to beat the AI opponent and improve your high score.

---

**Made with ❤️ using HTML, CSS, and JavaScript**