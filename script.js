document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================
    // НАВИГАЦИЯ САЙТА
    // ==========================================================
    const buttons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            buttons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));
            button.classList.add('active');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                window.scrollTo({
                    top: document.querySelector('.main').offsetTop - 20,
                    behavior: 'smooth'
                });
            }
        });
    });
    if (buttons.length > 0) buttons[0].classList.add('active');

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s ease';
        });
    });

    console.log('♟ Сайт "Шахматные Легенды" загружен!');
    console.log('Создатель: Абазов Исмаил | TikTok: @KatePRIME07');

    // ==========================================================
    // 🎵 МУЗЫКА C418
    // ==========================================================
    const musicBtn = document.getElementById('music-toggle-btn');
    let ytPlayer = null;
    let isMusicPlaying = false;
    let currentTrackIndex = 0;

    const c418Playlist = [
        { id: 'UkiZo3WvB5Q', title: 'Sweden' },
        { id: 'h2M5Dk9M-Ps', title: 'Subwoofer Lullaby' },
        { id: 'Ci17cFLzJFw', title: 'Wet Hands' },
        { id: '5yeTz8C5RS8', title: 'Mice on Venus' },
        { id: '3S5xu2ZYHfY', title: 'Haggstrom' },
        { id: 'gIvQ0GRJmXg', title: 'Minecraft' },
        { id: '3FJZW4JQ5sE', title: 'Clark' }
    ];

    window.onYouTubeIframeAPIReady = function() {
        ytPlayer = new YT.Player('music-player-container', {
            height: '1', width: '1',
            playerVars: {
                autoplay: 0, controls: 0, disablekb: 1,
                fs: 0, modestbranding: 1, rel: 0, showinfo: 0
            },
            events: {
                'onReady': (e) => { e.target.setVolume(40); },
                'onStateChange': (e) => {
                    if (e.data === YT.PlayerState.ENDED) nextTrack();
                },
                'onError': () => nextTrack()
            }
        });
    };

    function loadTrack(index) {
        if (!ytPlayer || !ytPlayer.loadVideoById) return;
        currentTrackIndex = index % c418Playlist.length;
        ytPlayer.loadVideoById(c418Playlist[currentTrackIndex].id);
        ytPlayer.setVolume(40);
    }
    function nextTrack() { loadTrack(currentTrackIndex + 1); }

    musicBtn.addEventListener('click', () => {
        if (!ytPlayer || !ytPlayer.getPlayerState) {
            alert('🎵 Плеер ещё загружается, подождите...');
            return;
        }
        const state = ytPlayer.getPlayerState();
        if (!isMusicPlaying) {
            if (state === -1 || state === 0 || state === 2 || state === 5) loadTrack(currentTrackIndex);
            else ytPlayer.playVideo();
            isMusicPlaying = true;
            musicBtn.classList.add('playing');
            musicBtn.textContent = '🎶';
        } else {
            ytPlayer.pauseVideo();
            isMusicPlaying = false;
            musicBtn.classList.remove('playing');
            musicBtn.textContent = '🎵';
        }
    });

    // ==========================================================
    // 🎮 ПОДБОР СОПЕРНИКА ОНЛАЙН (СИМУЛЯЦИЯ)
    // ==========================================================
    const onlineBtn = document.getElementById('online-btn');
    const onlineModal = document.getElementById('online-modal');
    const onlineClose = document.getElementById('online-close');
    const searchScreen = document.getElementById('search-screen');
    const foundScreen = document.getElementById('found-screen');
    const playerNickEl = document.getElementById('player-nick');
    const playerEloEl = document.getElementById('player-elo');
    const onlineCountEl = document.getElementById('online-count');
    const cancelSearchBtn = document.getElementById('cancel-search');
    const enemyNameEl = document.getElementById('enemy-name');
    const enemyRatingEl = document.getElementById('enemy-rating');
    const countdownEl = document.getElementById('countdown');

    // База "онлайн-игроков" для симуляции
    const fakePlayers = [
        { nick: 'DragonSlayer_99', elo: 1450, country: '🇷🇺' },
        { nick: 'ChessMaster228', elo: 1680, country: '🇺🇦' },
        { nick: 'QueenGambit_Fan', elo: 1320, country: '🇺🇸' },
        { nick: 'KnightRider', elo: 1550, country: '🇩🇪' },
        { nick: 'Pawn_Star', elo: 1200, country: '🇵🇱' },
        { nick: 'Bishop_Killer', elo: 1750, country: '🇫🇷' },
        { nick: 'RookMaster', elo: 1400, country: '🇧🇷' },
        { nick: 'CheckMate_Pro', elo: 1890, country: '🇮🇳' },
        { nick: 'Silent_Assassin', elo: 1600, country: '🇯🇵' },
        { nick: 'GrandMaster_X', elo: 2100, country: '🇳🇴' },
        { nick: 'Kasparov_Fan', elo: 1520, country: '🇦🇲' },
        { nick: 'Carlsen_Clone', elo: 1980, country: '🇨🇳' },
        { nick: 'TacticWizard', elo: 1700, country: '🇬🇧' },
        { nick: 'EndgameLord', elo: 1850, country: '🇪🇸' },
        { nick: 'BlitzKing', elo: 1650, country: '🇦🇿' }
    ];

    let searchInterval = null;
    let countInterval = null;
    let currentOpponent = null;

    function openOnlineModal() {
        onlineModal.classList.remove('hidden');
        setTimeout(() => onlineModal.classList.add('visible'), 10);
        startSearch();
    }

    function closeOnlineModal() {
        onlineModal.classList.remove('visible');
        setTimeout(() => onlineModal.classList.add('hidden'), 300);
        stopSearch();
    }

    function startSearch() {
        searchScreen.classList.add('active');
        foundScreen.classList.remove('active');

        // Быстрая смена ников и рейтингов
        let tickCount = 0;
        searchInterval = setInterval(() => {
            const p = fakePlayers[Math.floor(Math.random() * fakePlayers.length)];
            playerNickEl.textContent = p.country + ' ' + p.nick;
            playerEloEl.textContent = '⚡ ' + p.elo + ' Elo';
            tickCount++;

            // Через ~4 секунды "находим" соперника
            if (tickCount >= 12) {
                stopSearch();
                foundOpponent();
            }
        }, 300);

        // Динамическое изменение счётчика онлайн
        countInterval = setInterval(() => {
            const base = 2800 + Math.floor(Math.random() * 200);
            onlineCountEl.textContent = base.toLocaleString('ru-RU');
        }, 1500);
    }

    function stopSearch() {
        if (searchInterval) { clearInterval(searchInterval); searchInterval = null; }
        if (countInterval) { clearInterval(countInterval); countInterval = null; }
    }

    function foundOpponent() {
        // Выбираем случайного соперника
        currentOpponent = fakePlayers[Math.floor(Math.random() * fakePlayers.length)];
        enemyNameEl.textContent = currentOpponent.country + ' ' + currentOpponent.nick;
        enemyRatingEl.textContent = '⚡ ' + currentOpponent.elo + ' Elo';

        searchScreen.classList.remove('active');
        foundScreen.classList.add('active');

        // Обратный отсчёт
        let count = 3;
        countdownEl.textContent = `Матч начнётся через ${count}...`;
        const cdInterval = setInterval(() => {
            count--;
            if (count > 0) {
                countdownEl.textContent = `Матч начнётся через ${count}...`;
            } else {
                clearInterval(cdInterval);
                countdownEl.textContent = '🎯 НАЧАЛИ!';
                setTimeout(() => {
                    closeOnlineModal();
                    startOnlineGame();
                }, 600);
            }
        }, 1000);
    }

    function startOnlineGame() {
        // Открываем шахматную доску в режиме игры против бота
        const chessModal = document.getElementById('chess-modal');
        const chessTitle = document.getElementById('chess-title');
        chessModal.classList.remove('hidden');
        setTimeout(() => chessModal.classList.add('visible'), 10);
        
        chessTitle.textContent = `⚔️ Вы vs ${currentOpponent.nick}`;
        initBoard();
        gameMode = 'online';
        opponentElo = currentOpponent.elo;
        gameInfo.innerHTML = `<b>Противник:</b> ${currentOpponent.nick} (${currentOpponent.elo} Elo)<br>Вы играете белыми ♔`;
    }

    onlineBtn.addEventListener('click', openOnlineModal);
    onlineClose.addEventListener('click', closeOnlineModal);
    cancelSearchBtn.addEventListener('click', closeOnlineModal);
    onlineModal.addEventListener('click', (e) => {
        if (e.target === onlineModal) closeOnlineModal();
    });

    // ==========================================================
    // ♟ МИНИ-ШАХМАТЫ (с ИИ для онлайн-режима)
    // ==========================================================
    const toggleBtn = document.getElementById('chess-toggle-btn');
    const modal = document.getElementById('chess-modal');
    const closeBtn = document.getElementById('close-modal');
    const boardEl = document.getElementById('chess-board');
    const turnIndicator = document.getElementById('turn-indicator');
    const gameInfo = document.getElementById('game-info');
    const btnFullscreen = document.getElementById('btn-fullscreen');
    const btnReset = document.getElementById('btn-reset');
    const gameSelect = document.getElementById('famous-games-select');

    let boardState = [];
    let selectedSquare = null;
    let currentTurn = 'w';
    let lastMove = null;
    let isViewingGame = false;
    let gameMode = 'local'; // 'local' | 'online'
    let opponentElo = 1500;
    let aiThinking = false;

    const pieces = {
        w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
        b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
    };

    const initialBoard = [
        ['br','bn','bb','bq','bk','bb','bn','br'],
        ['bp','bp','bp','bp','bp','bp','bp','bp'],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['wp','wp','wp','wp','wp','wp','wp','wp'],
        ['wr','wn','wb','wq','wk','wb','wn','wr']
    ];

    const famousGames = {
        'immortal': {
            name: 'Бессмертная партия',
            players: 'Андерсен — Кизерицкий',
            year: '1851',
            result: '1-0',
            description: 'Андерсен пожертвовал обоих слонов, ладью и ферзя.',
            finalBoard: [
                ['','','','','','','',''],
                ['bp','bp','','','','bp','bk',''],
                ['','','bp','','','bB','',''],
                ['','','','','wp','','',''],
                ['','','','','','','',''],
                ['','','','','','','',''],
                ['wp','wp','','','bq','wp','wp','wp'],
                ['','','','','wk','','','']
            ],
            turn: 'b'
        },
        'opera': {
            name: 'Оперная партия',
            players: 'Морфи — Герцог Карл',
            year: '1858',
            result: '1-0',
            description: 'Морфи пожертвовал почти все фигуры ради мата.',
            finalBoard: [
                ['','','','r','','','bk',''],
                ['bp','bp','','','','bp','bp','bp'],
                ['','','','','','','',''],
                ['','','','','','','',''],
                ['','','','','','','',''],
                ['','','','','','','',''],
                ['wp','wp','','','','wp','wp','wp'],
                ['','','','','wk','','','']
            ],
            turn: 'b'
        },
        'kasparov': {
            name: 'Партия века',
            players: 'Каспаров — Топалов',
            year: '1999',
            result: '1-0',
            description: 'Жертва ферзя и серия жертв.',
            finalBoard: [
                ['','','','','','bk','',''],
                ['bp','bp','','','','bp','bp','bp'],
                ['','','','','','','',''],
                ['','','','','wp','','',''],
                ['','','','','','','',''],
                ['','','','','','','',''],
                ['wp','wp','','','','wp','wp','wp'],
                ['','','','','wk','','','']
            ],
            turn: 'w'
        }
    };

    function initBoard() {
        boardState = JSON.parse(JSON.stringify(initialBoard));
        currentTurn = 'w';
        selectedSquare = null;
        lastMove = null;
        isViewingGame = false;
        aiThinking = false;
        renderBoard();
        updateTurnIndicator();
    }

    function renderBoard() {
        boardEl.innerHTML = '';
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const square = document.createElement('div');
                square.classList.add('square');
                square.classList.add((r + c) % 2 === 0 ? 'white-square' : 'black-square');
                square.dataset.row = r;
                square.dataset.col = c;

                if (lastMove) {
                    if ((lastMove.fromR === r && lastMove.fromC === c) ||
                        (lastMove.toR === r && lastMove.toC === c)) {
                        square.classList.add('last-move');
                    }
                }

                const pieceCode = boardState[r][c];
                if (pieceCode) {
                    const color = pieceCode[0];
                    const type = pieceCode[1];
                    const span = document.createElement('span');
                    span.classList.add('piece');
                    span.classList.add(color === 'w' ? 'white-piece' : 'black-piece');
                    span.textContent = pieces[color][type];
                    square.appendChild(span);
                }

                square.addEventListener('click', () => handleSquareClick(r, c));
                boardEl.appendChild(square);
            }
        }

        if (selectedSquare) highlightValidMoves(selectedSquare[0], selectedSquare[1]);
    }

    function highlightValidMoves(r, c) {
        const validMoves = getValidMoves(r, c);
        validMoves.forEach(([tr, tc]) => {
            const idx = tr * 8 + tc;
            const sq = boardEl.children[idx];
            if (boardState[tr][tc]) sq.classList.add('valid-capture');
            else sq.classList.add('valid-move');
        });
    }

    function handleSquareClick(r, c) {
        if (isViewingGame) return;
        // В онлайн-режиме игрок играет только белыми
        if (gameMode === 'online' && currentTurn !== 'w') return;
        if (aiThinking) return;

        const clickedPiece = boardState[r][c];

        if (selectedSquare) {
            const [selR, selC] = selectedSquare;
            if (selR === r && selC === c) {
                selectedSquare = null;
                renderBoard();
                return;
            }

            const validMoves = getValidMoves(selR, selC);
            const isValid = validMoves.some(([tr, tc]) => tr === r && tc === c);

            if (isValid) {
                movePiece(selR, selC, r, c);
                selectedSquare = null;
                switchTurn();
                // Если онлайн-режим и ход чёрных — запускаем ИИ
                if (gameMode === 'online' && currentTurn === 'b') {
                    setTimeout(makeAIMove, 700);
                }
            } else if (clickedPiece && clickedPiece[0] === currentTurn) {
                selectedSquare = [r, c];
                renderBoard();
            } else {
                selectedSquare = null;
                renderBoard();
            }
        } else {
            if (clickedPiece && clickedPiece[0] === currentTurn) {
                selectedSquare = [r, c];
                renderBoard();
            }
        }
    }

    function movePiece(fromR, fromC, toR, toC) {
        boardState[toR][toC] = boardState[fromR][fromC];
        boardState[fromR][fromC] = '';
        lastMove = { fromR, fromC, toR, toC };

        const piece = boardState[toR][toC];
        if (piece === 'wp' && toR === 0) boardState[toR][toC] = 'wq';
        if (piece === 'bp' && toR === 7) boardState[toR][toC] = 'bq';

        renderBoard();
    }

    function switchTurn() {
        currentTurn = currentTurn === 'w' ? 'b' : 'w';
        updateTurnIndicator();
    }

    function updateTurnIndicator() {
        if (currentTurn === 'w') {
            turnIndicator.textContent = 'Ход: Белые ♔';
            turnIndicator.style.background = '#f0d9b5';
            turnIndicator.style.color = '#1a1a1a';
        } else {
            turnIndicator.textContent = aiThinking ? '🤔 Соперник думает...' : 'Ход: Чёрные ♚';
            turnIndicator.style.background = '#b58863';
            turnIndicator.style.color = '#fff';
        }
    }

    function getValidMoves(r, c) {
        const piece = boardState[r][c];
        if (!piece) return [];
        const color = piece[0];
        const type = piece[1];
        const moves = [];

        if (type === 'p') {
            const dir = color === 'w' ? -1 : 1;
            const startRow = color === 'w' ? 6 : 1;
            if (r + dir >= 0 && r + dir <= 7 && !boardState[r + dir][c]) {
                moves.push([r + dir, c]);
                if (r === startRow && !boardState[r + 2 * dir][c]) {
                    moves.push([r + 2 * dir, c]);
                }
            }
            for (const dc of [-1, 1]) {
                const tr = r + dir, tc = c + dc;
                if (tr >= 0 && tr <= 7 && tc >= 0 && tc <= 7) {
                    const target = boardState[tr][tc];
                    if (target && target[0] !== color) moves.push([tr, tc]);
                }
            }
        }

        if (type === 'n') {
            const deltas = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
            deltas.forEach(([dr, dc]) => {
                const tr = r + dr, tc = c + dc;
                if (tr >= 0 && tr <= 7 && tc >= 0 && tc <= 7) {
                    const target = boardState[tr][tc];
                    if (!target || target[0] !== color) moves.push([tr, tc]);
                }
            });
        }

        if (type === 'b' || type === 'q') {
            [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([dr, dc]) => {
                let tr = r + dr, tc = c + dc;
                while (tr >= 0 && tr <= 7 && tc >= 0 && tc <= 7) {
                    const target = boardState[tr][tc];
                    if (!target) moves.push([tr, tc]);
                    else {
                        if (target[0] !== color) moves.push([tr, tc]);
                        break;
                    }
                    tr += dr; tc += dc;
                }
            });
        }

        if (type === 'r' || type === 'q') {
            [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => {
                let tr = r + dr, tc = c + dc;
                while (tr >= 0 && tr <= 7 && tc >= 0 && tc <= 7) {
                    const target = boardState[tr][tc];
                    if (!target) moves.push([tr, tc]);
                    else {
                        if (target[0] !== color) moves.push([tr, tc]);
                        break;
                    }
                    tr += dr; tc += dc;
                }
            });
        }

        if (type === 'k') {
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    if (dr === 0 && dc === 0) continue;
                    const tr = r + dr, tc = c + dc;
                    if (tr >= 0 && tr <= 7 && tc >= 0 && tc <= 7) {
                        const target = boardState[tr][tc];
                        if (!target || target[0] !== color) moves.push([tr, tc]);
                    }
                }
            }
        }

        return moves;
    }

    // ==========================================================
    // 🤖 ИИ ПРОТИВНИКА (умнее случайности)
    // ==========================================================
    const pieceValues = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };

    function makeAIMove() {
        aiThinking = true;
        updateTurnIndicator();

        // Собираем все ходы чёрных
        const allMoves = [];
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const piece = boardState[r][c];
                if (piece && piece[0] === 'b') {
                    const moves = getValidMoves(r, c);
                    moves.forEach(([tr, tc]) => {
                        allMoves.push({ fromR: r, fromC: c, toR: tr, toC: tc });
                    });
                }
            }
        }

        if (allMoves.length === 0) {
            aiThinking = false;
            gameInfo.innerHTML = '🏆 Вы победили! Соперник не может сделать ход.';
            return;
        }

        // Оцениваем ходы: приоритет взятий + случайность зависит от Elo
        const scored = allMoves.map(m => {
            let score = Math.random() * 2; // базовая случайность
            const target = boardState[m.toR][m.toC];
            if (target) {
                score += pieceValues[target[1]] * 10; // взятие ценной фигуры
            }
            // Центральный бонус — стремление к центру
            const centerDist = Math.abs(m.toR - 3.5) + Math.abs(m.toC - 3.5);
            score += (7 - centerDist) * 0.3;
            return { move: m, score };
        });

        scored.sort((a, b) => b.score - a.score);

        // Чем выше Elo — тем чаще выбирает лучший ход
        const topN = Math.max(1, Math.floor(15 - opponentElo / 200));
        const pool = scored.slice(0, topN);
        const chosen = pool[Math.floor(Math.random() * pool.length)].move;

        setTimeout(() => {
            movePiece(chosen.fromR, chosen.fromC, chosen.toR, chosen.toC);
            aiThinking = false;
            switchTurn();
        }, 800);
    }

    // ==========================================================
    // УПРАВЛЕНИЕ ШАХМАТНЫМ ОКНОМ
    // ==========================================================
    toggleBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.add('visible'), 10);
        gameMode = 'local';
        const chessTitle = document.getElementById('chess-title');
        chessTitle.textContent = '♟ Мини-Шахматы';
        initBoard();
        gameInfo.textContent = '';
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('visible');
        setTimeout(() => modal.classList.add('hidden'), 300);
        modal.classList.remove('fullscreen');
        btnFullscreen.textContent = '⛶ Увеличить';
        gameMode = 'local';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeBtn.click();
    });

    btnFullscreen.addEventListener('click', () => {
        modal.classList.toggle('fullscreen');
        btnFullscreen.textContent = modal.classList.contains('fullscreen') ? '⛶ Свернуть' : '⛶ Увеличить';
    });

    btnReset.addEventListener('click', () => {
        gameMode = 'local';
        const chessTitle = document.getElementById('chess-title');
        chessTitle.textContent = '♟ Мини-Шахматы';
        initBoard();
        gameSelect.value = '';
        gameInfo.textContent = '';
    });

    gameSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (!val || !famousGames[val]) {
            isViewingGame = false;
            gameInfo.textContent = '';
            return;
        }
        const game = famousGames[val];
        boardState = JSON.parse(JSON.stringify(game.finalBoard));
        currentTurn = game.turn;
        selectedSquare = null;
        lastMove = null;
        isViewingGame = true;
        gameMode = 'local';
        renderBoard();
        updateTurnIndicator();
        gameInfo.innerHTML = `<b>${game.name}</b><br>${game.players} • ${game.year}<br>${game.result}<br><i>${game.description}</i>`;
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (onlineModal.classList.contains('visible')) closeOnlineModal();
            else if (modal.classList.contains('visible')) closeBtn.click();
        }
    });
});