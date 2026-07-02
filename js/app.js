// SOCIAL CONNECTION EXPERIMENT - MAIN APP INTERACTION SCRIPT
const questionsDatabase = window.questionsDatabase;

// APP STATE
const appState = {
    currentScreen: 'landing',
    selectedRound: null,
    mode: null, // 'random' or 'grid'
    askedIds: new Set(),
    randomDrawPool: [],
    currentRandomIndex: -1,
    currentFullscreenIndex: -1,
    gridFilter: 'all',
    gridSearchQuery: ''
};

// ROUND CONFIGURATIONS
const roundConfig = {
    1: {
        name: "Round 1: Casual",
        badgeClass: "bg-primary-container text-on-primary-container border-on-primary-container/20",
        badgeText: "Round 1 • Icebreaker",
        icon: "waving_hand",
        color: "#6f5d00",
        accentClass: "text-primary border-primary",
        btnColorClass: "bg-primary-container text-on-primary-container hover:bg-primary-fixed",
        accentLightBg: "bg-primary-container/5"
    },
    2: {
        name: "Round 2: Reflective",
        badgeClass: "bg-tertiary-container text-on-tertiary-container border-on-tertiary-container/20",
        badgeText: "Round 2 • Reflective",
        icon: "psychology",
        color: "#386852",
        accentClass: "text-tertiary border-tertiary",
        btnColorClass: "bg-tertiary-container text-on-tertiary-container hover:bg-tertiary-container/85",
        accentLightBg: "bg-tertiary-container/10"
    },
    3: {
        name: "Round 3: Vulnerability",
        badgeClass: "bg-secondary-container text-on-secondary border-secondary/20",
        badgeText: "Round 3 • Deep Vulnerability",
        icon: "favorite",
        color: "#b7102a",
        accentClass: "text-secondary border-secondary",
        btnColorClass: "bg-secondary-container text-on-secondary hover:bg-secondary",
        accentLightBg: "bg-secondary/5"
    }
};

// INITIALIZE APP ON LOAD
window.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    updateDashboardProgress();
    goToScreen('landing');
});

// PROGRESS PERSISTENCE (LOCAL STORAGE)
function saveProgress() {
    localStorage.setItem('naji_ikka_asked_ids', JSON.stringify(Array.from(appState.askedIds)));
    updateDashboardProgress();
}

function loadProgress() {
    try {
        const saved = localStorage.getItem('naji_ikka_asked_ids');
        if (saved) {
            const ids = JSON.parse(saved);
            appState.askedIds = new Set(ids);
        }
    } catch (e) {
        console.error("Failed to load progress from localStorage", e);
        appState.askedIds = new Set();
    }
}

function confirmReset() {
    if (confirm("Are you sure you want to reset all answered questions? This will start your social experiment session from scratch.")) {
        appState.askedIds.clear();
        saveProgress();
        
        if (appState.currentScreen === 'random') {
            setupRandomRound();
        } else if (appState.currentScreen === 'grid') {
            renderQuestionsGrid();
        }
        
        showToast("Session progress reset successfully!");
    }
}

// NAVIGATION & SCREEN CONTROLLERS
function goToScreen(screenName) {
    const screens = ['landing', 'dashboard', 'random', 'grid'];
    screens.forEach(s => {
        const element = document.getElementById(`screen-${s}`);
        if (element) {
            element.classList.add('hidden');
            element.classList.remove('opacity-100', 'translate-y-0');
            element.classList.add('opacity-0', 'translate-y-4');
        }
    });

    const activeElement = document.getElementById(`screen-${screenName}`);
    if (activeElement) {
        activeElement.classList.remove('hidden');
        setTimeout(() => {
            activeElement.classList.remove('opacity-0', 'translate-y-4');
            activeElement.classList.add('opacity-100', 'translate-y-0');
        }, 50);
    }

    appState.currentScreen = screenName;

    const header = document.getElementById('app-header');
    const mobileNav = document.getElementById('mobile-bottom-nav');
    if (screenName === 'landing') {
        header.classList.add('hidden');
        mobileNav.classList.add('hidden');
    } else {
        header.classList.remove('hidden');
        mobileNav.classList.remove('hidden');
    }

    updateNavigationHighlights();
}

function updateNavigationHighlights() {
    const dDash = document.getElementById('nav-btn-dashboard');
    const dRand = document.getElementById('nav-btn-random');
    const dGrid = document.getElementById('nav-btn-grid');
    
    const mDash = document.getElementById('mobile-nav-dashboard');
    const mRand = document.getElementById('mobile-nav-random');
    const mGrid = document.getElementById('mobile-nav-grid');

    [dDash, dRand, dGrid].forEach(btn => {
        if (btn) btn.className = "font-label-md text-label-md px-4 py-1.5 rounded-full transition-all";
    });
    [mDash, mRand, mGrid].forEach(btn => {
        if (btn) {
            btn.classList.remove('text-primary', 'text-tertiary', 'text-secondary', 'font-bold');
            btn.classList.add('text-on-surface-variant');
        }
    });

    if (appState.selectedRound) {
        const conf = roundConfig[appState.selectedRound];
        
        [dRand, dGrid].forEach(btn => {
            if (btn) {
                btn.removeAttribute('disabled');
                btn.classList.remove('opacity-50', 'cursor-not-allowed');
            }
        });
        [mRand, mGrid].forEach(btn => {
            if (btn) {
                btn.removeAttribute('disabled');
                btn.classList.remove('text-on-surface-variant/40', 'cursor-not-allowed');
            }
        });
        
        if (appState.currentScreen === 'dashboard') {
            dDash.classList.add('bg-primary-container', 'text-on-primary-container', 'font-semibold');
            mDash.classList.add('text-primary', 'font-bold');
        } else if (appState.currentScreen === 'random') {
            dRand.classList.add('bg-primary-container', 'text-on-primary-container', 'font-semibold');
            mRand.classList.add('text-primary', 'font-bold');
        } else if (appState.currentScreen === 'grid') {
            dGrid.classList.add('bg-primary-container', 'text-on-primary-container', 'font-semibold');
            mGrid.classList.add('text-primary', 'font-bold');
        }
    } else {
        [dRand, dGrid].forEach(btn => {
            if (btn) {
                btn.setAttribute('disabled', 'true');
                btn.classList.add('opacity-50', 'cursor-not-allowed');
            }
        });
        [mRand, mGrid].forEach(btn => {
            if (btn) {
                btn.setAttribute('disabled', 'true');
                btn.classList.add('text-on-surface-variant/40', 'cursor-not-allowed');
            }
        });
        
        dDash.classList.add('bg-primary-container', 'text-on-primary-container', 'font-semibold');
        mDash.classList.add('text-primary', 'font-bold');
    }
}

// TRIGGER CHOICE OVERLAY
function triggerRoundSelection(roundNumber) {
    appState.selectedRound = roundNumber;
    const config = roundConfig[roundNumber];

    const titleEl = document.getElementById('modal-round-title');
    const iconEl = document.getElementById('modal-round-icon');
    const iconBox = document.getElementById('modal-round-icon-box');

    titleEl.textContent = config.name;
    iconEl.textContent = config.icon;
    iconBox.style.backgroundColor = config.color;

    const overlay = document.getElementById('choice-overlay');
    const modal = document.getElementById('choice-modal-container');
    
    overlay.classList.remove('hidden');
    setTimeout(() => {
        overlay.classList.remove('opacity-0');
        modal.classList.remove('translate-y-full', 'sm:scale-95');
        modal.classList.add('translate-y-0', 'sm:scale-100');
    }, 10);
}

function closeChoiceOverlay() {
    const overlay = document.getElementById('choice-overlay');
    const modal = document.getElementById('choice-modal-container');
    
    modal.classList.remove('translate-y-0', 'sm:scale-100');
    modal.classList.add('translate-y-full', 'sm:scale-95');
    overlay.classList.add('opacity-0');
    
    setTimeout(() => {
        overlay.classList.add('hidden');
    }, 300);
}

function closeChoiceOverlayOnOuterClick(event) {
    if (event.target.id === 'choice-overlay') {
        closeChoiceOverlay();
    }
}

// LAUNCH MODES
function launchMode(modeName) {
    closeChoiceOverlay();
    appState.mode = modeName;
    updateNavigationHighlights();

    if (modeName === 'random') {
        setupRandomRound();
        goToScreen('random');
    } else if (modeName === 'grid') {
        setupGridRound();
        goToScreen('grid');
    }
}

function enterModeFromNav(modeName) {
    if (!appState.selectedRound) return;
    appState.mode = modeName;
    
    if (modeName === 'random') {
        setupRandomRound();
        goToScreen('random');
    } else if (modeName === 'grid') {
        setupGridRound();
        goToScreen('grid');
    }
}

function switchModeShortcut(modeName) {
    appState.mode = modeName;
    if (modeName === 'random') {
        setupRandomRound();
        goToScreen('random');
    } else if (modeName === 'grid') {
        setupGridRound();
        goToScreen('grid');
    }
}

// PROGRESS CALCULATION FOR DASHBOARD
function updateDashboardProgress() {
    const totalR1 = questionsDatabase.filter(q => q.round === 1);
    const totalR2 = questionsDatabase.filter(q => q.round === 2);
    const totalR3 = questionsDatabase.filter(q => q.round === 3);

    const askedR1 = totalR1.filter(q => appState.askedIds.has(q.id)).length;
    const askedR2 = totalR2.filter(q => appState.askedIds.has(q.id)).length;
    const askedR3 = totalR3.filter(q => appState.askedIds.has(q.id)).length;

    document.getElementById('progress-badge-1').textContent = `${askedR1}/${totalR1.length}`;
    document.getElementById('progress-badge-2').textContent = `${askedR2}/${totalR2.length}`;
    document.getElementById('progress-badge-3').textContent = `${askedR3}/${totalR3.length}`;

    const totalAsked = appState.askedIds.size;
    const totalQuestions = questionsDatabase.length;
    document.getElementById('global-stats-text').textContent = `${totalAsked} of ${totalQuestions} cards marked as Asked & Answered`;
    
    const progressPercent = Math.min(100, Math.round((totalAsked / totalQuestions) * 100));
    document.getElementById('global-progress-bar').style.width = `${progressPercent}%`;

    document.getElementById('profile-prog-1').textContent = `${askedR1} / ${totalR1.length}`;
    document.getElementById('profile-prog-2').textContent = `${askedR2} / ${totalR2.length}`;
    document.getElementById('profile-prog-3').textContent = `${askedR3} / ${totalR3.length}`;
}

// ==========================================
// SCREEN 3: RANDOM PRESENTATION LOGIC
// ==========================================
function setupRandomRound() {
    const roundNum = appState.selectedRound;
    const config = roundConfig[roundNum];
    
    const badge = document.getElementById('random-round-badge');
    badge.className = `px-4 py-1.5 rounded-full text-xs font-label-md ${config.badgeClass}`;
    badge.textContent = config.badgeText;

    const roundQuestions = questionsDatabase.filter(q => q.round === roundNum);
    appState.randomDrawPool = roundQuestions.filter(q => !appState.askedIds.has(q.id));
    
    if (appState.randomDrawPool.length === 0) {
        appState.randomDrawPool = [...roundQuestions];
    }

    shuffleArray(appState.randomDrawPool);
    appState.currentRandomIndex = 0;

    updateRandomProgressBar(roundQuestions);
    displayCurrentRandomQuestion();
}

function updateRandomProgressBar(roundQuestions) {
    const totalCount = roundQuestions.length;
    const answeredCount = roundQuestions.filter(q => appState.askedIds.has(q.id)).length;
    const percent = Math.round((answeredCount / totalCount) * 100);
    
    document.getElementById('random-progress-bar').style.width = `${percent}%`;
    document.getElementById('random-progress-label').textContent = `${answeredCount} / ${totalCount} Cards Answered`;

    const bar = document.getElementById('random-progress-bar');
    bar.style.backgroundColor = roundConfig[appState.selectedRound].color;
}

function displayCurrentRandomQuestion() {
    const box = document.getElementById('random-card-box');
    const qText = document.getElementById('random-question-text');
    const askedToggle = document.getElementById('random-asked-toggle');
    
    if (appState.randomDrawPool.length === 0) {
        qText.innerHTML = `<span class="italic text-on-surface-variant text-xl">All cards in this round have been answered! Reset progress or continue browsing.</span>`;
        askedToggle.checked = false;
        askedToggle.disabled = true;
        return;
    }

    askedToggle.disabled = false;
    const question = appState.randomDrawPool[appState.currentRandomIndex];
    
    box.classList.add('opacity-0', 'scale-95');
    
    setTimeout(() => {
        qText.textContent = question.text;
        askedToggle.checked = appState.askedIds.has(question.id);
        
        const config = roundConfig[appState.selectedRound];
        document.getElementById('random-card-bg').style.backgroundColor = config.color;

        box.classList.remove('opacity-0', 'scale-95');
    }, 200);
}

function nextRandomQuestion() {
    if (appState.randomDrawPool.length === 0) return;

    appState.currentRandomIndex++;
    
    if (appState.currentRandomIndex >= appState.randomDrawPool.length) {
        const roundQuestions = questionsDatabase.filter(q => q.round === appState.selectedRound);
        const unasked = roundQuestions.filter(q => !appState.askedIds.has(q.id));
        
        if (unasked.length > 0) {
            appState.randomDrawPool = unasked;
        } else {
            appState.randomDrawPool = [...roundQuestions];
        }
        
        shuffleArray(appState.randomDrawPool);
        appState.currentRandomIndex = 0;
    }

    displayCurrentRandomQuestion();
}

function toggleAskedFromRandom() {
    if (appState.randomDrawPool.length === 0) return;
    
    const question = appState.randomDrawPool[appState.currentRandomIndex];
    const isChecked = document.getElementById('random-asked-toggle').checked;

    if (isChecked) {
        appState.askedIds.add(question.id);
        showToast("Card marked as Answered!");
        checkRoundCompletion();
    } else {
        appState.askedIds.delete(question.id);
    }

    saveProgress();
    
    const roundQuestions = questionsDatabase.filter(q => q.round === appState.selectedRound);
    updateRandomProgressBar(roundQuestions);
}

// ==========================================
// SCREEN 4: GRID LIST MODE LOGIC
// ==========================================
function setupGridRound() {
    const roundNum = appState.selectedRound;
    const config = roundConfig[roundNum];
    
    document.getElementById('grid-round-title').textContent = config.name;
    applyGridFilter('all');
    document.getElementById('grid-search-input').value = "";
    appState.gridSearchQuery = "";
    
    renderQuestionsGrid();
}

function renderQuestionsGrid() {
    const container = document.getElementById('questions-grid-container');
    const emptyState = document.getElementById('grid-empty-state');
    container.innerHTML = "";

    const roundNum = appState.selectedRound;
    const config = roundConfig[roundNum];

    let list = questionsDatabase.filter(q => q.round === roundNum);

    if (appState.gridFilter === 'unanswered') {
        list = list.filter(q => !appState.askedIds.has(q.id));
    } else if (appState.gridFilter === 'answered') {
        list = list.filter(q => appState.askedIds.has(q.id));
    }

    if (appState.gridSearchQuery.trim() !== "") {
        const query = appState.gridSearchQuery.toLowerCase();
        list = list.filter(q => q.text.toLowerCase().includes(query));
    }

    if (list.length === 0) {
        container.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    container.classList.remove('hidden');
    emptyState.classList.add('hidden');

    list.forEach((question) => {
        const card = document.createElement('article');
        const isAsked = appState.askedIds.has(question.id);
        
        card.className = `rounded-xl p-6 border transition-all duration-300 cursor-pointer flex flex-col h-full group relative overflow-hidden ${
            isAsked 
            ? 'bg-surface-container border-outline-variant/40 opacity-60 shadow-sm' 
            : 'bg-surface-container-lowest border-outline-variant shadow-sm hover:shadow-md hover:-translate-y-0.5'
        }`;

        card.innerHTML = `
            <div class="absolute top-0 right-0 w-24 h-24 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" style="background-color: ${config.color}08"></div>
            
            <div class="flex justify-between items-start mb-4">
                <button onclick="toggleAskedFromGrid(event, ${question.id})" class="w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                    isAsked 
                    ? 'bg-tertiary border-tertiary text-white shadow-sm' 
                    : 'border-outline-variant text-outline hover:text-primary hover:border-primary'
                }">
                    <span class="material-symbols-outlined text-[18px] ${isAsked ? 'filled-icon' : ''}">check</span>
                </button>
                <span class="material-symbols-outlined text-outline/40 text-[20px] group-hover:text-primary transition-colors">fullscreen</span>
            </div>

            <h3 onclick="openFullscreenQuestion(${question.id})" class="font-headline-md text-lg text-on-surface mb-6 flex-grow leading-snug text-left select-none ${
                isAsked ? 'line-through text-on-surface-variant/70 font-normal' : 'font-semibold'
            }">
                ${question.text}
            </h3>

            <div class="flex items-center justify-between mt-auto pt-4 border-t border-surface-variant/40 text-xs text-on-surface-variant font-label-md select-none">
                <span class="opacity-75">Card #${question.id}</span>
                <span class="flex items-center gap-1">
                    <span class="material-symbols-outlined text-[14px]">visibility</span>
                    ${isAsked ? 'Asked' : 'Unasked'}
                </span>
            </div>
        `;

        container.appendChild(card);
    });
}

function toggleAskedFromGrid(event, questionId) {
    event.stopPropagation();
    
    if (appState.askedIds.has(questionId)) {
        appState.askedIds.delete(questionId);
    } else {
        appState.askedIds.add(questionId);
        showToast("Card marked as Answered!");
        checkRoundCompletion();
    }

    saveProgress();
    renderQuestionsGrid();
}

function applyGridFilter(filterType) {
    appState.gridFilter = filterType;
    
    const allBtn = document.getElementById('filter-btn-all');
    const unansBtn = document.getElementById('filter-btn-unanswered');
    const ansBtn = document.getElementById('filter-btn-answered');

    [allBtn, unansBtn, ansBtn].forEach(btn => {
        if (btn) btn.className = "font-label-md text-xs bg-surface-container-lowest border border-outline-variant text-on-surface px-4 py-2 rounded-full hover:bg-surface-variant transition-all";
    });

    const activeBtn = document.getElementById(`filter-btn-${filterType}`);
    if (activeBtn) {
        activeBtn.className = "font-label-md text-xs bg-primary text-on-primary px-4 py-2 rounded-full shadow-sm hover:bg-surface-tint transition-all";
    }

    renderQuestionsGrid();
}

function applyGridSearch(query) {
    appState.gridSearchQuery = query;
    renderQuestionsGrid();
}

function clearGridFilters() {
    document.getElementById('grid-search-input').value = "";
    appState.gridSearchQuery = "";
    applyGridFilter('all');
}

// ==========================================
// SCREEN 4: FULLSCREEN QUESTION OVERLAY
// ==========================================
function openFullscreenQuestion(questionId) {
    const roundQuestions = questionsDatabase.filter(q => q.round === appState.selectedRound);
    appState.currentFullscreenIndex = roundQuestions.findIndex(q => q.id === questionId);

    displayFullscreenQuestion();

    const overlay = document.getElementById('fullscreen-question-overlay');
    overlay.classList.remove('hidden');
    setTimeout(() => {
        overlay.classList.remove('opacity-0');
    }, 10);
}

function displayFullscreenQuestion() {
    const roundQuestions = questionsDatabase.filter(q => q.round === appState.selectedRound);
    const question = roundQuestions[appState.currentFullscreenIndex];
    const config = roundConfig[appState.selectedRound];

    document.getElementById('fullscreen-question-text').textContent = question.text;
    document.getElementById('fullscreen-progress-label').textContent = `Card ${appState.currentFullscreenIndex + 1} / ${roundQuestions.length}`;
    
    const badge = document.getElementById('fullscreen-round-badge');
    badge.className = `px-4 py-1.5 rounded-full text-xs font-label-md ${config.badgeClass}`;
    badge.textContent = config.badgeText;

    const isAsked = appState.askedIds.has(question.id);
    const askedBtn = document.getElementById('fullscreen-asked-btn');
    
    if (isAsked) {
        askedBtn.className = "w-12 h-12 rounded-full bg-tertiary text-white flex items-center justify-center shadow-md transition-all";
    } else {
        askedBtn.className = "w-12 h-12 rounded-full border border-outline-variant text-outline flex items-center justify-center hover:bg-surface-variant/30 transition-all";
    }
}

function closeFullscreenQuestion() {
    const overlay = document.getElementById('fullscreen-question-overlay');
    overlay.classList.add('opacity-0');
    setTimeout(() => {
        overlay.classList.add('hidden');
        renderQuestionsGrid();
    }, 300);
}

function toggleFullscreenQuestionAsked() {
    const roundQuestions = questionsDatabase.filter(q => q.round === appState.selectedRound);
    const question = roundQuestions[appState.currentFullscreenIndex];

    if (appState.askedIds.has(question.id)) {
        appState.askedIds.delete(question.id);
    } else {
        appState.askedIds.add(question.id);
        showToast("Card marked as Answered!");
        checkRoundCompletion();
    }

    saveProgress();
    displayFullscreenQuestion();
}

function navigateFullscreen(direction) {
    const roundQuestions = questionsDatabase.filter(q => q.round === appState.selectedRound);
    
    appState.currentFullscreenIndex += direction;
    
    if (appState.currentFullscreenIndex < 0) {
        appState.currentFullscreenIndex = roundQuestions.length - 1;
    } else if (appState.currentFullscreenIndex >= roundQuestions.length) {
        appState.currentFullscreenIndex = 0;
    }

    const textEl = document.getElementById('fullscreen-question-text');
    textEl.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
        displayFullscreenQuestion();
        textEl.classList.remove('opacity-0', 'scale-95');
    }, 150);
}

// ==========================================
// PROFILE OVERLAY
// ==========================================
function openProfileInfo() {
    const modal = document.getElementById('profile-modal');
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
    }, 10);
}

// Global scope bindings for window elements
window.goToScreen = goToScreen;
window.confirmReset = confirmReset;
window.openProfileInfo = openProfileInfo;
window.enterModeFromNav = enterModeFromNav;
window.triggerRoundSelection = triggerRoundSelection;
window.closeChoiceOverlay = closeChoiceOverlay;
window.closeChoiceOverlayOnOuterClick = closeChoiceOverlayOnOuterClick;
window.launchMode = launchMode;
window.nextRandomQuestion = nextRandomQuestion;
window.toggleAskedFromRandom = toggleAskedFromRandom;
window.applyGridFilter = applyGridFilter;
window.applyGridSearch = applyGridSearch;
window.switchModeShortcut = switchModeShortcut;
window.clearGridFilters = clearGridFilters;
window.openFullscreenQuestion = openFullscreenQuestion;
window.toggleAskedFromGrid = toggleAskedFromGrid;
window.closeFullscreenQuestion = closeFullscreenQuestion;
window.toggleFullscreenQuestionAsked = toggleFullscreenQuestionAsked;
window.navigateFullscreen = navigateFullscreen;
window.closeProfileInfo = function() {
    const modal = document.getElementById('profile-modal');
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
};
window.closeProfileModalOnOuterClick = function(event) {
    if (event.target.id === 'profile-modal') {
        window.closeProfileInfo();
    }
};

// ==========================================
// CONFETTI CELEBRATION UTILITIES
// ==========================================
function checkRoundCompletion() {
    const roundQuestions = questionsDatabase.filter(q => q.round === appState.selectedRound);
    const answeredInRound = roundQuestions.filter(q => appState.askedIds.has(q.id)).length;
    
    if (answeredInRound === roundQuestions.length) {
        fireConfetti();
        setTimeout(() => {
            alert(`🎉 Incredible! You have answered all 12 questions in ${roundConfig[appState.selectedRound].name}!`);
        }, 300);
    }
}

let confettiActive = false;
let confettiAnimationId = null;
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function fireConfetti() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    particles = [];
    const colors = ['#f9d423', '#386852', '#b7102a', '#baeed3', '#ffb3b1', '#ffe16a'];
    
    for (let i = 0; i < 120; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height - 20,
            r: Math.random() * 6 + 4,
            d: Math.random() * canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 5,
            tiltAngleIncremental: Math.random() * 0.07 + 0.02,
            tiltAngle: 0,
            speed: Math.random() * 3 + 2
        });
    }

    if (!confettiActive) {
        confettiActive = true;
        animateConfetti();
    }

    setTimeout(() => {
        confettiActive = false;
        window.removeEventListener('resize', resizeCanvas);
    }, 4000);
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = 0;
    particles.forEach((p, idx) => {
        p.tiltAngle += p.tiltAngleIncremental;
        p.y += p.speed;
        p.x += Math.sin(p.tiltAngle) * 0.5;
        p.tilt = Math.sin(p.tiltAngle - idx/3) * 15;

        if (p.y < canvas.height + 20) {
            activeParticles++;
            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r/2, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r/2);
            ctx.stroke();
        }
    });

    if (confettiActive && activeParticles > 0) {
        confettiAnimationId = requestAnimationFrame(animateConfetti);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(confettiAnimationId);
        confettiActive = false;
    }
}

// ==========================================
// TOAST NOTIFICATIONS & HELPER FUNCTIONS
// ==========================================
function showToast(message) {
    const oldToast = document.querySelector('.app-toast');
    if (oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.className = "app-toast fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-on-background text-background px-5 py-3 rounded-full text-xs font-label-md shadow-lg z-50 flex items-center gap-2 border border-outline-variant/20 transition-opacity duration-300 opacity-0 pointer-events-none";
    toast.innerHTML = `
        <span class="material-symbols-outlined text-[16px] text-primary-fixed filled-icon">verified</span>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.remove('opacity-0'), 50);
    
    setTimeout(() => {
        toast.classList.add('opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
