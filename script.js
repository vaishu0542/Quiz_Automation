// State Variables
let currentCategory = null;
let currentDifficulty = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // { qIndex, isCorrect, timeTaken, selectedOptionIndex }
let timerInterval;
let timeLeft;
let timeLimit = 30; // default
const fullDashArray = 226; // 2 * pi * r (r=36)

// DOM Elements
const setupSection = document.getElementById('setup-section');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');
const categoryGrid = document.getElementById('category-grid');
const difficultyCards = document.querySelectorAll('.difficulty-card');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');

// Quiz DOM
const qCurrent = document.getElementById('q-current');
const qTotal = document.getElementById('q-total');
const qText = document.getElementById('question-text');
const optionsList = document.getElementById('options-list');
const timerText = document.getElementById('time-left');
const timerProgress = document.getElementById('timer-progress');
const progressBar = document.getElementById('quiz-progress-bar');
const catBadge = document.getElementById('current-category-badge');
const diffBadge = document.getElementById('current-difficulty-badge');

// Results DOM (New Layout)
const resultSubtitle = document.getElementById('result-subtitle');
// These might be null if index.html isn't updated, but we will handle logic
const scorePercentage = document.getElementById('score-percentage');
const motivationText = document.getElementById('motivation-text');
const breakdownList = document.getElementById('question-breakdown-list');
const performanceRing = document.getElementById('performance-ring');
const restartBtn = document.getElementById('restart-btn');

// Initialization
function init() {
    renderCategories();
    setupEventListeners();
}

function renderCategories() {
    categoryGrid.innerHTML = '';
    categories.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'card category-card';
        card.dataset.id = cat.id;
        card.innerHTML = `
            <div class="emoji-icon" style="background: ${cat.color}20; width: 60px; height: 60px; display: flex; align-items: center; justify-content: center; border-radius: 50%; padding: 10px;">${cat.icon}</div>
            <h3 style="margin-top: 15px;">${cat.name}</h3>
            <p>5 questions per difficulty</p>
        `;
        card.addEventListener('click', () => selectCategory(card, cat.id, cat.name));
        categoryGrid.appendChild(card);
    });
}

function setupEventListeners() {
    // Difficulty Selection
    difficultyCards.forEach(card => {
        card.addEventListener('click', () => {
            difficultyCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            currentDifficulty = card.dataset.difficulty;
            updateStartButton();
        });
    });

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', handleNextQuestion);
    restartBtn.addEventListener('click', resetQuiz);
}

function selectCategory(cardElement, id, name) {
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
    cardElement.classList.add('selected');
    currentCategory = { id, name };
    updateStartButton();
}

function updateStartButton() {
    if (currentCategory && currentDifficulty) {
        startBtn.disabled = false;
    } else {
        startBtn.disabled = true;
    }
}

function getTimeLimit(diff) {
    if (diff === 'easy') return 30;
    if (diff === 'medium') return 20;
    if (diff === 'hard') return 15;
    return 30;
}

// --- QUIZ LOGIC ---

function startQuiz() {
    currentQuestions = getQuestions(currentCategory.id, currentDifficulty);
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];

    timeLimit = getTimeLimit(currentDifficulty);
    catBadge.innerText = currentCategory.name;
    diffBadge.innerText = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);

    setupSection.classList.replace('active-section', 'hidden-section');
    quizSection.classList.replace('hidden-section', 'active-section');

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timerInterval);
    const q = currentQuestions[currentQuestionIndex];

    qCurrent.innerText = currentQuestionIndex + 1;
    qTotal.innerText = currentQuestions.length;
    qText.innerText = q.q;

    const progress = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;

    optionsList.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('div');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <div style="display:flex; align-items:center;">
                <span class="opt-prefix">${String.fromCharCode(65 + idx)}</span>
                <span>${opt}</span>
            </div>
            <i class='bx bx-check-circle' style="opacity:0; color:var(--primary-color);"></i>
        `;
        btn.addEventListener('click', () => selectOption(idx, btn));
        optionsList.appendChild(btn);
    });

    nextBtn.style.display = 'none';
    startTimer();
}

let selectedOptionIndex = null;
let questionStartTime = 0;

function startTimer() {
    timeLeft = timeLimit;
    questionStartTime = Date.now();
    updateTimerUI();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeUp();
        }
    }, 1000);
}

function updateTimerUI() {
    timerText.innerText = timeLeft < 10 ? `0${timeLeft}` : timeLeft;
    const fraction = timeLeft / timeLimit;
    const offset = fullDashArray - (fraction * fullDashArray);
    timerProgress.style.strokeDashoffset = offset;
}

function selectOption(index, btnElement) {
    if (selectedOptionIndex !== null) return;

    clearInterval(timerInterval);
    selectedOptionIndex = index;

    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    btnElement.classList.add('selected');
    btnElement.querySelector('.bx-check-circle').style.opacity = '1';

    nextBtn.style.display = 'inline-flex';
}

function timeUp() {
    if (selectedOptionIndex === null) {
        selectedOptionIndex = -1;
    }
    handleNextQuestion();
}

function handleNextQuestion() {
    const timeSpent = Math.min((Date.now() - questionStartTime) / 1000, timeLimit);
    const correctIndex = currentQuestions[currentQuestionIndex].a;
    // Ensure selectedOptionIndex is an integer (it might be null or -1)
    const isCorrect = (selectedOptionIndex === correctIndex);

    if (isCorrect) score++;

    userAnswers.push({
        q: currentQuestionIndex,
        isCorrect: isCorrect,
        timeSpent: timeSpent,
        selectedOptionIndex: selectedOptionIndex
    });

    selectedOptionIndex = null;

    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// --- RESULTS ---

const statCorrect = document.getElementById('stat-correct');
const statWrong = document.getElementById('stat-wrong');
const statTime = document.getElementById('stat-time');
const statAccuracy = document.getElementById('stat-accuracy');

function showResults() {
    quizSection.classList.replace('active-section', 'hidden-section');
    resultSection.classList.replace('hidden-section', 'active-section');

    const totalQ = currentQuestions.length;
    const correctCount = score;
    const wrongCount = totalQ - score;
    const percentage = Math.round((correctCount / totalQ) * 100);

    // Calculate Time Stats
    const totalTime = userAnswers.reduce((acc, curr) => acc + curr.timeSpent, 0);
    const avgTime = totalQ > 0 ? Math.round(totalTime / totalQ) : 0;

    // 1. Populate Stats Cards
    if (statCorrect) statCorrect.innerText = correctCount;
    if (statWrong) statWrong.innerText = wrongCount;
    if (statTime) statTime.innerText = `${avgTime}s`;
    if (statAccuracy) statAccuracy.innerText = `${percentage}%`;

    // 2. Performance Ring Logic
    if (performanceRing) {
        const circumference = 2 * Math.PI * 15.9155;
        const offset = circumference - (percentage / 100) * circumference;
        performanceRing.style.strokeDasharray = `${circumference} ${circumference}`;
        performanceRing.style.strokeDashoffset = offset;
        performanceRing.style.stroke = percentage >= 50 ? '#2ecc71' : '#e74c3c';
    }
    if (scorePercentage) scorePercentage.innerText = `${percentage}%`;
    if (motivationText) motivationText.innerText = percentage >= 80 ? "Amazing Job!" : (percentage >= 50 ? "Good Effort!" : "Keep Learning!");

    // 3. Render Charts & Breakdown
    renderNewCharts(correctCount, wrongCount);
    renderBreakdown();
}

function renderNewCharts(correct, wrong) {
    const ctxDistEl = document.getElementById('distributionChart');
    if (ctxDistEl) {
        const ctxDist = ctxDistEl.getContext('2d');
        if (window.distChart instanceof Chart) window.distChart.destroy();

        window.distChart = new Chart(ctxDist, {
            type: 'doughnut',
            data: {
                labels: ['Correct', 'Incorrect'],
                datasets: [{
                    data: [correct, wrong],
                    backgroundColor: ['#2ecc71', '#e74c3c'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: { position: 'right' }
                }
            }
        });
    }

    const ctxTimeEl = document.getElementById('timeBarChart');
    if (ctxTimeEl) {
        const ctxTime = ctxTimeEl.getContext('2d');
        if (window.timeChart instanceof Chart) window.timeChart.destroy();

        const labels = userAnswers.map((_, i) => `Q${i + 1}`);
        const timeData = userAnswers.map(a => a.timeSpent);
        const barColors = userAnswers.map(a => a.isCorrect ? '#2ecc71' : '#e74c3c');

        window.timeChart = new Chart(ctxTime, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Seconds',
                    data: timeData,
                    backgroundColor: barColors,
                    borderRadius: 4,
                    barPercentage: 0.6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: { display: true, text: 'Seconds' },
                        grid: { borderDash: [5, 5] }
                    },
                    x: {
                        grid: { display: false }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                return `${context.raw}s (${userAnswers[context.dataIndex].isCorrect ? 'Correct' : 'Incorrect'})`;
                            }
                        }
                    }
                }
            }
        });
    }
}

function renderBreakdown() {
    if (!breakdownList) return;
    breakdownList.innerHTML = '';

    currentQuestions.forEach((q, index) => {
        const userAnswer = userAnswers.find(ua => ua.q === index);
        const isCorrect = userAnswer ? userAnswer.isCorrect : false;
        const timeSpent = userAnswer ? Math.round(userAnswer.timeSpent) : 0;

        let correctOptionText = q.options[q.a];
        let detailHtml = '';

        if (isCorrect) {
            detailHtml = `<span class="success">Correct Answer: ${correctOptionText}</span>`;
        } else {
            if (userAnswer && userAnswer.selectedOptionIndex !== undefined && userAnswer.selectedOptionIndex !== -1 && userAnswer.selectedOptionIndex !== null) {
                const selectedText = q.options[userAnswer.selectedOptionIndex];
                detailHtml = `<span class="danger">Selected: ${selectedText}</span> <span style="color:#ccc">|</span> <span class="success">Correct: ${correctOptionText}</span>`;
            } else {
                detailHtml = `<span class="danger">No answer (Time out)</span> <span style="color:#ccc">|</span> <span class="success">Correct: ${correctOptionText}</span>`;
            }
        }

        const item = document.createElement('div');
        item.className = `breakdown-item ${isCorrect ? 'correct' : 'incorrect'}`;
        item.innerHTML = `
            <div class="breakdown-icon">
                <i class='bx ${isCorrect ? 'bx-check' : 'bx-x'}'></i>
            </div>
            <div class="breakdown-content">
                <div class="breakdown-q-title">Q${index + 1}: ${q.q}</div>
                <div class="breakdown-detail">${detailHtml}</div>
            </div>
            <div class="breakdown-time">
                <i class='bx bx-time'></i> ${timeSpent}s
            </div>
        `;
        breakdownList.appendChild(item);
    });
}

function resetQuiz() {
    resultSection.classList.replace('active-section', 'hidden-section');
    setupSection.classList.replace('hidden-section', 'active-section');
    currentCategory = null;
    currentDifficulty = null;
    document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
    startBtn.disabled = true;
}

// Start App
init();
