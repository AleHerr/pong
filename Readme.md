# Pong Game (Canvas + JavaScript)

A simple single-player Pong game built with **vanilla JavaScript** and **HTML5 Canvas**.  
The project focuses on clean architecture, separation of concerns, and unit-testable game logic.

The game starts only after pressing the **START** button.  
When the player loses, the game stops and must be restarted manually.

---

## 1. Application Description

This application is a classic Pong-style game where:

- The ball starts at the **top of the canvas**
- The paddle is controlled using the mouse
- The ball bounces off walls and the paddle
- The game ends when the ball reaches the bottom edge
- The **START** button is visible only when the game is not running

The codebase is modular and split into separate files responsible for:
- ball logic
- paddle movement
- collision detection
- rendering
- start-button helpers

Unit tests are implemented using **Vitest** and focus on pure game logic rather than rendering.

---

## 2. Installation

Clone the repository:

```bash
git clone <repository-url>
cd <project-directory>
```

Install dependencies:

```bash
pnpm install
```

You may also use `npm` or `yarn` if preferred.

---

## 3. Running the Application

Start the development server (for example using Vite):

```bash
npm dev
```

Open your browser and navigate to:

```
http://localhost:5173
```

Press **START** to begin the game.

---

## 4. Running Tests

Run all unit tests with Vitest:

```bash
pnpm test
```

The test suite covers:
- ball movement and wall collisions
- paddle collision detection
- paddle movement boundaries
- start-buton helper functions

---

## Technologies Used

- JavaScript (ES Modules)
- HTML5 Canvas
- CSS
- Vitest (unit testing)

---

## Possible Improvements

- Score system and high score tracking
- Pause / resume functionality
- Sound effects
- Migration to TypeScript
