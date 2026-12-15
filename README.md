# 🎮 XO Game — Unbeatable Minimax AI Engine

Challenge an unbeatable **Minimax AI** in this modern, responsive **Tic-Tac-Toe** web game! Built from scratch with Vanilla JavaScript, featuring 4 dynamic difficulty levels, customizable round timers, Light/Dark/System themes, and a local PvP mode.

---

## ✨ Key Features

* **🧠 Unbeatable Minimax AI:** Powered by a recursive game-tree search algorithm (`Minimax`) with depth-aware scoring (`10 - depth`) to prioritize faster wins and delay losses.
* **🎚️ 4 Dynamic Difficulty Levels:** Uses probabilistic accuracy scaling to simulate human-like decision-making across different modes:
  * **Easy 😊 (50% accuracy):** Casual play with mostly randomized moves.
  * **Normal 😐 (75% accuracy):** A balanced blend of strategic and random moves.
  * **Hard 😤 (90% accuracy):** High strategic awareness with rare openings.
  * **Impossible 💀 (100% accuracy):** Mathematically optimal play—the best a human player can achieve is a draw.
* **🎲 Non-Repetitive AI Behavior:** Evaluates all equally optimal moves and randomly chooses among them so the AI varies its openings instead of repeating the exact same pattern.
* **👥 Local PvP Mode:** Seamlessly toggle off the AI to play head-to-head against a friend on the same device.
* **🎨 Adaptive Themes & Smooth UI:** Supports **Light**, **Dark**, and **System** color schemes with smooth CSS keyframe animations and contextual settings menus.
* **⏱️ Customizable Round Timers:** Adjust break durations between rounds (`1s` to `5s`) and track live scores for both `X` and `O`.
* **💾 Session State Management:** Preserves user settings during the active browsing session using `sessionStorage`, starting fresh whenever a new tab is opened.

---

## 🏗️ Engineering & Architecture

* **Separation of Concerns (State vs. DOM):** The AI engine creates a lightweight virtual snapshot of the board (`getSilentBoard()`) in memory, running thousands of recursive simulations without touching or lagging the DOM.
* **Object-Oriented & Modular Design:** Encapsulated inside an ES6 `Ai` class using ES Modules to keep game logic, UI rendering, and AI calculations cleanly separated.
* **Input Guarding:** Implements a UI backdrop lock during AI thinking delays (`500ms`) and round transitions to prevent accidental double-clicks or race conditions.

---

## 🛠️ Tech Stack

* **Structure:** HTML5
* **Styling:** CSS3 (Custom Properties, Keyframe Animations, `color-scheme`)
* **Logic:** JavaScript (ES6+, ES Modules, OOP, Recursion)
* **Icons:** Font Awesome
* **Storage:** Web Storage API (`sessionStorage`)

---

## 🚀 Getting Started

To run this project locally, you need a local development server because the project uses **ES Modules** (`type="module"`):

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```
2. **Navigate to the project directory:**
   ```bash
   cd Tic-Tac-Toe-Game
   ```
3. **Run with a local server:**
   * Open the folder in **VS Code** and click **"Go Live"** using the **Live Server** extension.
   * Or run via Python: `python -m http.server 5500`

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
