// Estado do jogo
let gameState = {
    currentQuestionIndex: 0,
    score: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    questions: [],
    gameStarted: false,
    gamePaused: false,
    settings: {
        musicVolume: 50,
        sfxVolume: 70,
        musicEnabled: true,
        sfxEnabled: true,
        bloodEffects: true,
        screenShake: true
    }
};

// Elementos DOM
const screens = {
    loading: document.getElementById('loading-screen'),
    mainMenu: document.getElementById('main-menu'),
    settings: document.getElementById('settings-screen'),
    credits: document.getElementById('credits-screen'),
    game: document.getElementById('game-screen'),
    pause: document.getElementById('pause-screen'),
    result: document.getElementById('result-screen')
};

const audio = {
    background: document.getElementById('background-music'),
    correct: document.getElementById('correct-sound'),
    wrong: document.getElementById('wrong-sound')
};

const effects = {
    blood: document.getElementById('blood-effect'),
    success: document.getElementById('success-effect')
};

// Inicialização do jogo
document.addEventListener('DOMContentLoaded', function() {
    initializeGame();
    setupEventListeners();
    loadGameData();
    showLoadingScreen();
});

function initializeGame() {
    // Configurar áudio
    audio.background.volume = gameState.settings.musicVolume / 100;
    audio.correct.volume = gameState.settings.sfxVolume / 100;
    audio.wrong.volume = gameState.settings.sfxVolume / 100;
    
    // Embaralhar perguntas
    gameState.questions = getShuffledQuestions();
    
    console.log('Jogo inicializado com', gameState.questions.length, 'perguntas');
}

function setupEventListeners() {
    // Menu principal
    document.getElementById('start-game').addEventListener('click', startNewGame);
    document.getElementById('continue-game').addEventListener('click', continueGame);
    document.getElementById('settings-btn').addEventListener('click', () => showScreen('settings'));
    document.getElementById('credits-btn').addEventListener('click', () => showScreen('credits'));
    
    // Configurações
    document.getElementById('back-to-menu').addEventListener('click', () => showScreen('mainMenu'));
    document.getElementById('music-volume').addEventListener('input', updateMusicVolume);
    document.getElementById('sfx-volume').addEventListener('input', updateSfxVolume);
    document.getElementById('music-toggle').addEventListener('click', toggleMusic);
    document.getElementById('sfx-toggle').addEventListener('click', toggleSfx);
    document.getElementById('blood-toggle').addEventListener('click', toggleBloodEffects);
    document.getElementById('shake-toggle').addEventListener('click', toggleScreenShake);
    
    // Créditos
    document.getElementById('back-to-menu-credits').addEventListener('click', () => showScreen('mainMenu'));
    
    // Jogo
    document.getElementById('pause-game').addEventListener('click', pauseGame);
    document.getElementById('save-progress').addEventListener('click', saveProgress);
    
    // Pausa
    document.getElementById('resume-game').addEventListener('click', resumeGame);
    document.getElementById('restart-game').addEventListener('click', restartGame);
    document.getElementById('quit-game').addEventListener('click', quitGame);
    
    // Resultado
    document.getElementById('play-again').addEventListener('click', startNewGame);
    document.getElementById('back-to-main').addEventListener('click', () => showScreen('mainMenu'));
}

function showLoadingScreen() {
    showScreen('loading');
    
    // Simular carregamento
    setTimeout(() => {
        showScreen('mainMenu');
        if (gameState.settings.musicEnabled) {
            playBackgroundMusic();
        }
    }, 3000);
}

function showScreen(screenName) {
    // Esconder todas as telas
    Object.values(screens).forEach(screen => screen.classList.add('hidden'));
    
    // Mostrar tela específica
    if (screens[screenName]) {
        screens[screenName].classList.remove('hidden');
    }
}

function startNewGame() {
    gameState.currentQuestionIndex = 0;
    gameState.score = 0;
    gameState.correctAnswers = 0;
    gameState.wrongAnswers = 0;
    gameState.gameStarted = true;
    gameState.gamePaused = false;
    
    // Embaralhar perguntas novamente
    gameState.questions = getShuffledQuestions();
    
    showScreen('game');
    displayQuestion();
    updateGameUI();
}

function continueGame() {
    if (gameState.gameStarted) {
        showScreen('game');
        displayQuestion();
        updateGameUI();
    }
}

function displayQuestion() {
    const question = gameState.questions[gameState.currentQuestionIndex];
    if (!question) {
        endGame();
        return;
    }
    
    // Atualizar texto da pergunta
    document.getElementById('question-text').textContent = question.question;
    
    // Criar botões de resposta
    const answersContainer = document.getElementById('answers-container');
    answersContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });
    
    updateGameUI();
}

function selectAnswer(selectedIndex) {
    const question = gameState.questions[gameState.currentQuestionIndex];
    const isCorrect = selectedIndex === question.correct;
    
    // Desabilitar todos os botões
    const answerButtons = document.querySelectorAll('.answer-btn');
    answerButtons.forEach(btn => btn.disabled = true);
    
    // Destacar resposta correta e incorreta
    answerButtons[question.correct].classList.add('correct');
    if (!isCorrect) {
        answerButtons[selectedIndex].classList.add('wrong');
    }
    
    // Atualizar estatísticas
    if (isCorrect) {
        gameState.correctAnswers++;
        gameState.score += 10;
        playCorrectSound();
        showSuccessEffect();
    } else {
        gameState.wrongAnswers++;
        playWrongSound();
        showBloodEffect();
        if (gameState.settings.screenShake) {
            shakeScreen();
        }
    }
    
    // Avançar para próxima pergunta após delay
    setTimeout(() => {
        gameState.currentQuestionIndex++;
        if (gameState.currentQuestionIndex < gameState.questions.length) {
            displayQuestion();
        } else {
            endGame();
        }
    }, 2000);
}

function updateGameUI() {
    document.getElementById('question-number').textContent = gameState.currentQuestionIndex + 1;
    document.getElementById('total-questions').textContent = gameState.questions.length;
    document.getElementById('current-score').textContent = gameState.score;
    document.getElementById('correct-count').textContent = gameState.correctAnswers;
    document.getElementById('wrong-count').textContent = gameState.wrongAnswers;
    
    // Atualizar barra de progresso
    const progress = ((gameState.currentQuestionIndex) / gameState.questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
}

function pauseGame() {
    gameState.gamePaused = true;
    updatePauseScreen();
    showScreen('pause');
}

function resumeGame() {
    gameState.gamePaused = false;
    showScreen('game');
}

function restartGame() {
    startNewGame();
}

function quitGame() {
    gameState.gameStarted = false;
    gameState.gamePaused = false;
    showScreen('mainMenu');
}

function updatePauseScreen() {
    document.getElementById('pause-question').textContent = gameState.currentQuestionIndex + 1;
    document.getElementById('pause-score').textContent = gameState.score;
    document.getElementById('pause-correct').textContent = gameState.correctAnswers;
    document.getElementById('pause-wrong').textContent = gameState.wrongAnswers;
}

function endGame() {
    gameState.gameStarted = false;
    
    // Calcular estatísticas finais
    const totalAnswered = gameState.correctAnswers + gameState.wrongAnswers;
    const accuracy = totalAnswered > 0 ? Math.round((gameState.correctAnswers / totalAnswered) * 100) : 0;
    
    // Verificar novo recorde
    const bestScore = parseInt(localStorage.getItem('twd-quiz-best-score') || '0');
    const isNewRecord = gameState.score > bestScore;
    
    if (isNewRecord) {
        localStorage.setItem('twd-quiz-best-score', gameState.score.toString());
        document.getElementById('new-record').classList.remove('hidden');
    } else {
        document.getElementById('new-record').classList.add('hidden');
    }
    
    // Atualizar estatísticas totais
    const totalCorrect = parseInt(localStorage.getItem('twd-quiz-total-correct') || '0');
    localStorage.setItem('twd-quiz-total-correct', (totalCorrect + gameState.correctAnswers).toString());
    
    // Atualizar tela de resultado
    document.getElementById('result-title').textContent = accuracy >= 70 ? 'SOBREVIVEU!' : 'INFECTADO!';
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('result-answered').textContent = totalAnswered;
    document.getElementById('result-correct').textContent = gameState.correctAnswers;
    document.getElementById('result-wrong').textContent = gameState.wrongAnswers;
    document.getElementById('result-accuracy').textContent = accuracy + '%';
    
    showScreen('result');
    updateMainMenuStats();
}

function saveProgress() {
    const saveData = {
        currentQuestionIndex: gameState.currentQuestionIndex,
        score: gameState.score,
        correctAnswers: gameState.correctAnswers,
        wrongAnswers: gameState.wrongAnswers,
        questions: gameState.questions,
        timestamp: Date.now()
    };
    
    localStorage.setItem('twd-quiz-save', JSON.stringify(saveData));
    
    // Mostrar feedback visual
    const saveBtn = document.getElementById('save-progress');
    const originalText = saveBtn.textContent;
    saveBtn.textContent = '✓ Salvo!';
    saveBtn.style.background = '#22aa22';
    
    setTimeout(() => {
        saveBtn.textContent = originalText;
        saveBtn.style.background = '';
    }, 2000);
}

function loadGameData() {
    const saveData = localStorage.getItem('twd-quiz-save');
    if (saveData) {
        try {
            const data = JSON.parse(saveData);
            // Verificar se o save não é muito antigo (24 horas)
            if (Date.now() - data.timestamp < 24 * 60 * 60 * 1000) {
                document.getElementById('continue-game').classList.remove('hidden');
                
                // Restaurar estado do jogo
                gameState.currentQuestionIndex = data.currentQuestionIndex;
                gameState.score = data.score;
                gameState.correctAnswers = data.correctAnswers;
                gameState.wrongAnswers = data.wrongAnswers;
                gameState.questions = data.questions;
                gameState.gameStarted = true;
            }
        } catch (e) {
            console.error('Erro ao carregar save:', e);
        }
    }
    
    updateMainMenuStats();
}

function updateMainMenuStats() {
    const bestScore = localStorage.getItem('twd-quiz-best-score') || '0';
    const totalCorrect = localStorage.getItem('twd-quiz-total-correct') || '0';
    
    document.getElementById('best-score').textContent = bestScore;
    document.getElementById('total-correct').textContent = totalCorrect;
}

// Funções de áudio
function playBackgroundMusic() {
    if (gameState.settings.musicEnabled) {
        audio.background.play().catch(e => console.log('Erro ao tocar música:', e));
    }
}

function playCorrectSound() {
    if (gameState.settings.sfxEnabled) {
        audio.correct.currentTime = 0;
        audio.correct.play().catch(e => console.log('Erro ao tocar som de acerto:', e));
    }
}

function playWrongSound() {
    if (gameState.settings.sfxEnabled) {
        audio.wrong.currentTime = 0;
        audio.wrong.play().catch(e => console.log('Erro ao tocar som de erro:', e));
    }
}

// Funções de configurações
function updateMusicVolume() {
    const volume = document.getElementById('music-volume').value;
    gameState.settings.musicVolume = volume;
    audio.background.volume = volume / 100;
    document.getElementById('music-value').textContent = volume + '%';
}

function updateSfxVolume() {
    const volume = document.getElementById('sfx-volume').value;
    gameState.settings.sfxVolume = volume;
    audio.correct.volume = volume / 100;
    audio.wrong.volume = volume / 100;
    document.getElementById('sfx-value').textContent = volume + '%';
}

function toggleMusic() {
    gameState.settings.musicEnabled = !gameState.settings.musicEnabled;
    const btn = document.getElementById('music-toggle');
    
    if (gameState.settings.musicEnabled) {
        btn.textContent = '🔊';
        btn.classList.add('active');
        playBackgroundMusic();
    } else {
        btn.textContent = '🔇';
        btn.classList.remove('active');
        audio.background.pause();
    }
}

function toggleSfx() {
    gameState.settings.sfxEnabled = !gameState.settings.sfxEnabled;
    const btn = document.getElementById('sfx-toggle');
    
    if (gameState.settings.sfxEnabled) {
        btn.textContent = '🔊';
        btn.classList.add('active');
    } else {
        btn.textContent = '🔇';
        btn.classList.remove('active');
    }
}

function toggleBloodEffects() {
    gameState.settings.bloodEffects = !gameState.settings.bloodEffects;
    const btn = document.getElementById('blood-toggle');
    
    if (gameState.settings.bloodEffects) {
        btn.textContent = 'LIGADO';
        btn.classList.add('active');
    } else {
        btn.textContent = 'DESLIGADO';
        btn.classList.remove('active');
    }
}

function toggleScreenShake() {
    gameState.settings.screenShake = !gameState.settings.screenShake;
    const btn = document.getElementById('shake-toggle');
    
    if (gameState.settings.screenShake) {
        btn.textContent = 'LIGADO';
        btn.classList.add('active');
    } else {
        btn.textContent = 'DESLIGADO';
        btn.classList.remove('active');
    }
}

// Efeitos visuais
function showBloodEffect() {
    if (gameState.settings.bloodEffects) {
        effects.blood.classList.remove('hidden');
        setTimeout(() => {
            effects.blood.classList.add('hidden');
        }, 800);
    }
}

function showSuccessEffect() {
    effects.success.classList.remove('hidden');
    setTimeout(() => {
        effects.success.classList.add('hidden');
    }, 600);
}

function shakeScreen() {
    document.body.classList.add('screen-shake');
    setTimeout(() => {
        document.body.classList.remove('screen-shake');
    }, 500);
}

// Atalhos de teclado
document.addEventListener('keydown', function(e) {
    if (gameState.gameStarted && !gameState.gamePaused) {
        // Teclas 1-4 para selecionar respostas
        if (e.key >= '1' && e.key <= '4') {
            const answerButtons = document.querySelectorAll('.answer-btn');
            const index = parseInt(e.key) - 1;
            if (answerButtons[index] && !answerButtons[index].disabled) {
                answerButtons[index].click();
            }
        }
        // Tecla ESC para pausar
        else if (e.key === 'Escape') {
            pauseGame();
        }
        // Tecla S para salvar
        else if (e.key === 's' || e.key === 'S') {
            saveProgress();
        }
    }
    // Tecla ESC no menu de pausa para voltar ao jogo
    else if (gameState.gamePaused && e.key === 'Escape') {
        resumeGame();
    }
});

// Prevenir reload acidental durante o jogo
window.addEventListener('beforeunload', function(e) {
    if (gameState.gameStarted && !gameState.gamePaused) {
        e.preventDefault();
        e.returnValue = '';
        return '';
    }
});

console.log('The Walking Dead Quiz carregado com sucesso!');
