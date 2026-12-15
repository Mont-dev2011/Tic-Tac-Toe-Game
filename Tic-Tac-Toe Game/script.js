let currentPlayer = 'X';

const x = '<i class="fa-solid fa-x"></i>';
const o = '<i class="fa-solid fa-o"></i>';

const points = { X: 0, O: 0 };

const squares = [];
for (let i = 1; i <= 9; i++) {
    squares.push(document.querySelector(`.s${i}`));
}

let settings = 
    JSON.parse(sessionStorage.getItem('settings')) || 
    {
        ai: false,
        ai_level: 'normal',
        break_time: 2000,
        theme: 'light dark'
    };

function checkWinner() {
    if (squares.length > 0) {
        // Check rows
        for (let i = 0; i < 9; i += 3) {
            if (squares[i].innerHTML && squares[i].innerHTML === squares[i + 1].innerHTML && squares[i].innerHTML === squares[i + 2].innerHTML) {
                winLine.className = `row-${i}`;
                winLine.style.display = 'block';
                return squares[i].innerHTML;
            }
        }
         
        // Check columns
        for (let i = 0; i < 3; i++) {
            if (squares[i].innerHTML && squares[i].innerHTML === squares[i + 3].innerHTML && squares[i].innerHTML === squares[i + 6].innerHTML) {
                winLine.className = `column-${i}`;
                winLine.style.display = 'block';
                return squares[i].innerHTML;
            }
        }

        // Check diagonals
        if (squares[0].innerHTML && squares[0].innerHTML === squares[4].innerHTML && squares[0].innerHTML === squares[8].innerHTML) {
            winLine.className = `diagonal-0`;
            winLine.style.display = 'block';
            return squares[0].innerHTML;
        }
        if (squares[2].innerHTML && squares[2].innerHTML === squares[4].innerHTML && squares[2].innerHTML === squares[6].innerHTML) {
            winLine.className = `diagonal-1`;
            winLine.style.display = 'block';
            return squares[2].innerHTML;
        }
        
        // Check draw
        if (squares.every(sqr => sqr.innerHTML !== '')) {
            return 'Draw';
        }

        return null;
    }
}

function newRound() {
    squares.forEach(square => square.innerHTML = '');
    winLine.style.display = 'none';
    resultBoard.innerHTML = currentPlayer === 'X' ? x : o;
    winBackdrop.style.display = 'none';
}

function makeMove(square) {
    if (settings.ai) {
        if (square.innerHTML === '') {
            square.innerHTML = currentPlayer === 'X' ? x : o;
            const winner = gameLogic();
            currentPlayer = 'O';
            if (!winner) {
                resultBoard.innerHTML = currentPlayer === 'X' ? x : o;
                winBackdrop.style.display = 'block';

                const aiAgent = new Ai(settings.ai_level);
                aiAgent.start();

                winBackdrop.style.display = 'none';
            } else if (winner === 'Draw') {
                currentPlayer = 'X';
            }
        }
    } else {
        if (square.innerHTML === '') {
            square.innerHTML = currentPlayer === 'X' ? x : o;
            const winner = gameLogic();
            if (!winner) {
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                resultBoard.innerHTML = currentPlayer === 'X' ? x : o;
            }   
        }
    }
}

function gameLogic() {
    const winner = checkWinner();
    if (winner !== 'Draw' && winner !== null) {
        currentPlayer === 'X' ? points.X++ : points.O++;
        xPoints.textContent = points.X;
        oPoints.textContent = points.O;
        resultBoard.innerHTML = `Player ${currentPlayer === 'X' ? x: o} wins!`;
        winBackdrop.style.display = 'block';
        setTimeout(() => {
            if (settings.ai) {
                currentPlayer = 'X';
                newRound();
            } else {
                currentPlayer = winner === x ? 'X' : 'O';
                newRound();
            }
        }, settings.break_time);
    } else if (winner == 'Draw') {
        resultBoard.innerHTML = "It's Draw";
        setTimeout(() => {
            newRound();
        }, settings.break_time);
    }
    return winner || null;
}

let isSettingMenuAppear = false;
const settings_menu = document.createElement('div');
settings_menu.className = "settings-menu";
function showSettings() {
    isSettingMenuAppear = true;
    backdrop.style.display = 'block';
    settings_menu.innerHTML = `
        <button id="xmark"> <i class="fas fa-xmark"></i> </button>
        <h3>Settings</h3>
        <ul>
            <li> Play with Ai <input type="checkbox" id='aiCheckbox'> <label for='aiCheckbox'></label> </li>
            <label>
                Hard level
                <select id="hardlevel">
                    <option value="easy">Easy 😊 </option>
                    <option value="normal" selected>Normal 😐</option>
                    <option value="hard">Hard 😤</option>
                    <option value="impossible">Impossible 💀</option>
                </select>
            </label>
            <hr />
            <li>
                Rounds break time
                <select id="break_time">
                    <option value="1000">1s</option>
                    <option value="1500">1.5s</option>
                    <option value="2000" selected>2s</option>
                    <option value="3000">3s</option>
                    <option value="5000">5s</option>
                </select>
            </li>
            <hr/>
            <li>
                App theme
                <select id="theme">
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="light dark" selected>System</option>
                </select>
            </li>
            <hr />
            <li> Reset game <button onclick="resetGame()"> <i class="fa-solid fa-arrows-rotate"></i> </button> </li>
        </ul>
        <button id="apply"> Apply </button>
    `;
    document.body.appendChild(settings_menu);
    renderValuesInSettings();
    xmark.onclick = () => hideSettings();
    apply.onclick = () => applySettings(aiCheckbox.checked, hardlevel.value, break_time.value, theme.value);
}

function hideSettings() {
    settings_menu.style.animation = 'none';
    backdrop.style.animation = 'none';
    void settings_menu.offsetHeight;
    settings_menu.style.animation = 'settingsAnimation 0.3s ease-in-out reverse forwards';
    backdrop.style.animation = 'winLineAnimation 0.3s ease-in-out reverse forwards';
    setTimeout(() => {
        settings_menu.remove();
        settings_menu.style.animationDirection = '';
        backdrop.style.animationDirection = '';
        backdrop.style.display = 'none';
    }, 300);
}

function resetGame() {
    squares.forEach(square => square.innerHTML = '');
    winLine.style.display = 'none';
    currentPlayer = 'X';
    resultBoard.innerHTML = `<span class="fa-x">X</span> <span class="fa-o">O</span> Game`;
    winBackdrop.style.display = 'none';
    points.X = 0;
    points.O = 0;
    xPoints.textContent = points.X;
    oPoints.textContent = points.O;
    hideSettings();
}

function renderValuesInSettings() {
    aiCheckbox.checked = settings.ai;
    hardlevel.value = settings.ai_level;
    break_time.value = settings.break_time;
    theme.value = settings.theme;
}

function applySettings(ai, ai_level, break_time, theme) {
    const isSettingsChanged = 
        settings.ai !== ai ||
        settings.ai_level !== ai_level ||
        settings.break_time !== break_time ||
        settings.theme !== theme;

    settings.ai = ai;
    settings.ai_level = ai_level;
    settings.break_time = break_time;
    settings.theme = theme;
    document.documentElement.style.colorScheme = settings.theme;
    document.documentElement.className = settings.theme;
    sessionStorage.setItem("settings", JSON.stringify(settings));

    if (isSettingsChanged) {
        resetGame();
        hideSettings();
    }
}

window.onload = () => applySettings(settings.ai, settings.ai_level, settings.break_time, settings.theme);

class Ai {
    constructor(level) {
        this.level = level;
    }
    start () {
        if (currentPlayer == 'O') {
            const ai_levels = { easy: 0.50, normal: 0.75, hard: 0.90, impossible: 1 };
            const isFocused = Math.random() <= ai_levels[this.level];
            isFocused ? this.findBestMove() : this.findRandomMove();
            const winner = gameLogic();
            if (!winner) {
                currentPlayer = 'X';
                resultBoard.innerHTML = currentPlayer === 'X' ? x : o;
            } else if (winner === 'Draw') {
                currentPlayer = 'X';
            }
        }
    }

    findRandomMove () {
        const emptySquares = squares.filter(sqr => sqr.innerHTML === "");
        let randomIndex = Math.floor(Math.random() * emptySquares.length);
        if (emptySquares[randomIndex]) {
            emptySquares[randomIndex].innerHTML = currentPlayer === 'X' ? x : o;
        }
    }

    /*
        ---------- Ai engine logic with (Minimax) algorithm ----------
    */

     getSilentBoard() {
        const silentBoard = squares.map((sqr, index) => {
            return {
                index: index,
                value: sqr.innerHTML === x ? 'X' : sqr.innerHTML === o ? 'O' : ''
            }
        });
        return silentBoard;
    }


    findBestMove() {
        let bestScore = -Infinity;
        let bestMoveIndex = null;
        let bestMovesIndexs = [];

        const silentBoard = this.getSilentBoard();

        for (let i = 0; i < silentBoard.length; i++) {
            if (silentBoard[i].value === '') {
                silentBoard[i].value = 'O';
                const score = this.minimax(silentBoard, 0, false, silentBoard[i]); 
                silentBoard[i].value = '';
                if (score === bestScore) {
                    bestMovesIndexs.push(silentBoard[i].index);
                } else if (score > bestScore) {
                    bestMovesIndexs = [silentBoard[i].index];
                    bestScore = score;
                    bestMoveIndex = silentBoard[i].index;
                }    
            }        
        }

        if (bestMovesIndexs.length > 1) {
            const randomIndex = Math.floor(Math.random() * bestMovesIndexs.length);
            squares[bestMovesIndexs[randomIndex]].innerHTML = o;
        } else {
            if (bestMoveIndex !== null) {
                squares[bestMoveIndex].innerHTML = o;
            }
        }
    }

    minimax(board, depth, isMaximizing, lastSqr) {
        const result = this.evaluate(board, lastSqr);
        if (result === 10) return 10 - depth;
        if (result === -10) return -10 + depth;
        if (result === 0) return 0;

        if (isMaximizing) {
            let bestScore = -Infinity;
            for (let i = 0; i < board.length; i++) {
                const sqr = board[i];
                if (sqr.value === '') {
                    sqr.value = 'O'
                    let score = this.minimax(board, depth + 1, false, sqr);
                    board[i].value = '';
                    bestScore = Math.max(score, bestScore);
                }
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < board.length; i++) {
                const sqr = board[i];
                if (sqr.value === '') {
                    sqr.value = 'X'
                    let score = this.minimax(board, depth + 1, true, sqr);
                    board[i].value = '';
                    bestScore = Math.min(score, bestScore);
                }
            }
            return bestScore;
        }
    }

    evaluate(board, targetSqr) {
        // evaluate cols
        for (let i = 0; i < 3; i++) {
            if (board[i].value && board[i].value === board[i + 3].value && board[i].value === board[i + 6].value) {
                return targetSqr.value === 'O' ? 10 : -10;
            }
        }
        // evaluate rows
        for (let i = 0; i < board.length; i += 3) {
            if (board[i].value && board[i].value === board[i + 1].value && board[i].value === board[i + 2].value) {
                return targetSqr.value === 'O' ? 10 : -10;
            }
        }
        // evaluate diagonals
        if (board[0].value && board[0].value === board[4].value && board[4].value === board[8].value) {
            return targetSqr.value === 'O' ? 10 : -10;
        } else if (board[2].value && board[2].value === board[4].value && board[4].value === board[6].value) {
            return targetSqr.value === 'O' ? 10 : -10;
        }
        return board.some(sqr => sqr.value === '') ? null : 0;
    }
}