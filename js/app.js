// Main Application State, Progression, Navigation & Boss Quiz
window.IPASApp = (() => {
  const STORAGE_KEY = 'ipas_magnet_listrik_v1';
  const { levels, zones, badges, quizBank } = window.IPASData;

  const defaultState = {
    name: 'Ilmuwan Cilik',
    avatar: '🧑‍🔬',
    xp: 0,
    stars: { 'zone-1': 0, 'zone-2': 0, 'zone-3': 0, 'zone-4': 0, quiz: 0 },
    partsDone: {},
    badges: [],
    onboarded: false
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function getLevelInfo(xp) {
    let current = levels[0];
    let next = levels[1];
    for (let i = 0; i < levels.length; i++) {
      if (xp >= levels[i].minXp) {
        current = levels[i];
        next = levels[i + 1] || null;
      }
    }
    return { current, next };
  }

  function totalStars() {
    return Object.values(state.stars).reduce((a, b) => a + b, 0);
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    container.appendChild(div);
    setTimeout(() => div.remove(), 3200);
  }

  function updateHUD() {
    const { current, next } = getLevelInfo(state.xp);
    document.getElementById('hud-avatar').textContent = state.avatar;
    document.getElementById('hud-name').textContent = state.name;
    document.getElementById('hud-level').textContent = `Lv.${current.level} ${current.title}`;
    document.getElementById('hud-xp').textContent = state.xp;

    if (next) {
      const span = next.minXp - current.minXp;
      const pct = Math.min(100, Math.round(((state.xp - current.minXp) / span) * 100));
      document.getElementById('hud-next-xp').textContent = `/ ${next.minXp}`;
      document.getElementById('hud-xp-fill').style.width = `${pct}%`;
    } else {
      document.getElementById('hud-next-xp').textContent = 'MAX';
      document.getElementById('hud-xp-fill').style.width = '100%';
    }

    document.getElementById('hud-stars').textContent = `${totalStars()}/15`;
  }

  function unlockBadge(badgeId) {
    if (state.badges.includes(badgeId)) return;
    state.badges.push(badgeId);
    const b = badges.find((x) => x.id === badgeId);
    if (b) showToast(`🏆 Lencana Terbuka: ${b.icon} ${b.name}!`);
    saveState();
  }

  function addXP(amount) {
    const before = getLevelInfo(state.xp).current.level;
    state.xp += amount;
    const after = getLevelInfo(state.xp).current.level;
    if (after > before) {
      window.IPASSound.levelUp();
      showToast(`🎉 Naik Level! Sekarang kamu Lv.${after}!`);
    }
    if (totalStars() >= 12) unlockBadge('energy_professor');
    saveState();
    updateHUD();
  }

  function markPartDone(partKey, starsAwarded) {
    if (!state.partsDone[partKey]) {
      state.partsDone[partKey] = true;
      addXP(40);
    }

    // Calculate stars per zone
    const z1 = (state.partsDone.zone1_sort ? 1 : 0) + (state.partsDone.zone1_poles ? 2 : 0);
    const z2 = (state.partsDone.zone2_static ? 1 : 0) + (state.partsDone.zone2_conductor ? 2 : 0);
    const z3 = state.partsDone.zone3_circuit ? 3 : 0;
    const z4 = state.partsDone.zone4_emag ? 3 : 0;

    state.stars['zone-1'] = Math.max(state.stars['zone-1'], z1);
    state.stars['zone-2'] = Math.max(state.stars['zone-2'], z2);
    state.stars['zone-3'] = Math.max(state.stars['zone-3'], z3);
    state.stars['zone-4'] = Math.max(state.stars['zone-4'], z4);

    if (state.stars['zone-1'] >= 3) unlockBadge('pole_master');
    if (state.stars['zone-2'] >= 3) unlockBadge('conductor_detective');
    if (state.stars['zone-3'] >= 3) unlockBadge('circuit_architect');
    if (state.stars['zone-4'] >= 3) unlockBadge('emag_engineer');
    if (totalStars() >= 12) unlockBadge('energy_professor');

    saveState();
    updateHUD();
    renderMissionMap();
  }

  function navigateTo(viewName) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    if (viewName === 'map') renderMissionMap();
    if (viewName === 'quiz') startQuiz();
    if (viewName.startsWith('zone-')) window.IPASSim.redrawCanvases();
  }

  function switchTab(zoneNum, tabName) {
    window.IPASSound.click();
    const view = document.getElementById(`view-zone-${zoneNum}`);
    view.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    view.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `zone-${zoneNum}-${tabName}`);
    });
    window.IPASSim.redrawCanvases();
  }

  function renderMissionMap() {
    const grid = document.getElementById('mission-grid');
    grid.innerHTML = '';
    const pct = Math.round((totalStars() / 15) * 100);
    document.getElementById('map-progress-pct').textContent = `${pct}%`;

    zones.forEach((z) => {
      const earned = state.stars[z.id] || 0;
      const starStr = '⭐'.repeat(earned) + '☆'.repeat(3 - earned);
      const card = document.createElement('article');
      card.className = `mission-card ${z.id === 'quiz' ? 'boss-card' : ''}`;
      card.innerHTML = `
        <div class="mission-top">
          <span class="mission-icon">${z.icon}</span>
          <span class="mission-stars">${starStr}</span>
        </div>
        <h3>${z.title}</h3>
        <p>${z.desc}</p>
        <div class="mission-meta">
          <span>🎁 ${z.reward}</span>
          <span>${earned}/3 Bintang</span>
        </div>
        <button class="btn-primary">${earned > 0 ? 'Mainkan Lagi ▶' : 'Mulai Misi 🚀'}</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        window.IPASSound.click();
        navigateTo(z.view);
      });
      grid.appendChild(card);
    });
  }

  function renderBadgesModal() {
    const grid = document.getElementById('badge-grid');
    grid.innerHTML = '';
    badges.forEach((b) => {
      const unlocked = state.badges.includes(b.id);
      const card = document.createElement('div');
      card.className = `badge-card ${unlocked ? 'unlocked' : ''}`;
      card.innerHTML = `
        <div class="b-icon">${unlocked ? b.icon : '🔒'}</div>
        <h4>${b.name}</h4>
        <p>${b.desc}</p>
      `;
      grid.appendChild(card);
    });
  }

  /* =====================================================
     BOSS ARENA: KUIS PETIR
  ===================================================== */
  let quizSession = null;

  function startQuiz() {
    const shuffled = [...quizBank].sort(() => Math.random() - 0.5).slice(0, 10);
    quizSession = { questions: shuffled, idx: 0, score: 0, lives: 3, answered: false };
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const container = document.getElementById('quiz-container');
    if (!quizSession) return;

    document.getElementById('quiz-lives').textContent = '❤️'.repeat(quizSession.lives) + '🖤'.repeat(3 - quizSession.lives);
    document.getElementById('quiz-qnum').textContent = `Soal ${Math.min(quizSession.idx + 1, quizSession.questions.length)}/${quizSession.questions.length}`;
    document.getElementById('quiz-score-pill').textContent = `Skor: ${quizSession.score}`;

    if (quizSession.lives <= 0 || quizSession.idx >= quizSession.questions.length) {
      finishQuiz();
      return;
    }

    const qObj = quizSession.questions[quizSession.idx];
    quizSession.answered = false;

    container.innerHTML = `
      <div class="quiz-question">${quizSession.idx + 1}. ${qObj.q}</div>
      <div class="quiz-options" id="quiz-options"></div>
      <div id="quiz-exp-slot"></div>
    `;

    const optsEl = document.getElementById('quiz-options');
    qObj.opts.forEach((optText, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = `${String.fromCharCode(65 + i)}. ${optText}`;
      btn.addEventListener('click', () => answerQuiz(i));
      optsEl.appendChild(btn);
    });
  }

  function answerQuiz(chosenIdx) {
    if (quizSession.answered) return;
    quizSession.answered = true;
    const qObj = quizSession.questions[quizSession.idx];
    const buttons = document.querySelectorAll('#quiz-options .quiz-opt');

    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === qObj.ans) btn.classList.add('correct');
      else if (i === chosenIdx) btn.classList.add('wrong');
    });

    if (chosenIdx === qObj.ans) {
      quizSession.score += 10;
      window.IPASSound.good();
      addXP(20);
    } else {
      quizSession.lives -= 1;
      window.IPASSound.bad();
    }

    document.getElementById('quiz-lives').textContent = '❤️'.repeat(quizSession.lives) + '🖤'.repeat(3 - quizSession.lives);
    document.getElementById('quiz-score-pill').textContent = `Skor: ${quizSession.score}`;

    const expSlot = document.getElementById('quiz-exp-slot');
    expSlot.innerHTML = `
      <div class="quiz-explanation">
        <strong>Pembahasan:</strong> ${qObj.exp}
      </div>
      <div style="margin-top:14px; text-align:right;">
        <button class="btn-primary" id="btn-next-q">${quizSession.idx + 1 >= quizSession.questions.length || quizSession.lives <= 0 ? 'Lihat Hasil Akhir 🏆' : 'Soal Berikutnya ➡'}</button>
      </div>
    `;
    document.getElementById('btn-next-q').addEventListener('click', () => {
      quizSession.idx += 1;
      renderQuizQuestion();
    });
  }

  function finishQuiz() {
    const pct = quizSession.score; // out of 100
    let stars = 1;
    if (pct >= 90) stars = 3;
    else if (pct >= 70) stars = 2;
    else if (pct < 40) stars = 0;

    state.stars.quiz = Math.max(state.stars.quiz, stars);
    if (pct >= 70) {
      unlockBadge('quiz_champion');
      addXP(60);
    }
    if (totalStars() >= 12) unlockBadge('energy_professor');
    saveState();
    updateHUD();

    const container = document.getElementById('quiz-container');
    container.innerHTML = `
      <div style="text-align:center; padding: 12px;">
        <div style="font-size:3.5rem;">${pct >= 70 ? '🏆' : '💪'}</div>
        <h2>${pct >= 70 ? 'Luar Biasa, Petualang Energi!' : 'Terus Berlatih, Ilmuwan Cilik!'}</h2>
        <p style="font-size:1.1rem; margin:10px 0;">Skor Akhir Kuis Petir: <strong>${pct} / 100</strong></p>
        <p style="font-size:1.4rem; margin:10px 0;">${'⭐'.repeat(stars) + '☆'.repeat(3 - stars)}</p>
        <div style="display:flex; gap:12px; justify-content:center; margin-top:20px; flex-wrap:wrap;">
          <button class="btn-secondary" id="btn-retry-quiz">🔄 Ulangi Kuis</button>
          <button class="btn-primary" id="btn-quiz-map">🗺️ Kembali ke Peta Misi</button>
        </div>
      </div>
    `;
    document.getElementById('btn-retry-quiz').addEventListener('click', startQuiz);
    document.getElementById('btn-quiz-map').addEventListener('click', () => navigateTo('map'));
  }

  /* =====================================================
     BOOTSTRAP & EVENT LISTENERS
  ===================================================== */
  function init() {
    updateHUD();
    window.IPASSim.init();

    // Pre-fill welcome form
    document.getElementById('input-player-name').value = state.name === 'Ilmuwan Cilik' ? '' : state.name;
    document.querySelectorAll('.avatar-opt').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.avatar === state.avatar);
      btn.addEventListener('click', () => {
        window.IPASSound.click();
        document.querySelectorAll('.avatar-opt').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.avatar = btn.dataset.avatar;
      });
    });

    document.getElementById('btn-start-adventure').addEventListener('click', () => {
      window.IPASSound.good();
      const rawName = document.getElementById('input-player-name').value.trim();
      state.name = rawName || 'Ilmuwan Cilik';
      state.onboarded = true;
      saveState();
      updateHUD();
      navigateTo('map');
    });

    document.getElementById('btn-home').addEventListener('click', () => {
      window.IPASSound.click();
      navigateTo(state.onboarded ? 'map' : 'welcome');
    });

    document.getElementById('btn-profile').addEventListener('click', () => {
      window.IPASSound.click();
      navigateTo('welcome');
    });

    document.querySelectorAll('[data-nav="map"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.IPASSound.click();
        navigateTo('map');
      });
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.zone, btn.dataset.tab));
    });

    // Modals
    document.getElementById('btn-handbook').addEventListener('click', () => {
      window.IPASSound.click();
      document.getElementById('modal-handbook').classList.add('open');
    });
    document.getElementById('btn-badges').addEventListener('click', () => {
      window.IPASSound.click();
      renderBadgesModal();
      document.getElementById('modal-badges').classList.add('open');
    });
    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.close).classList.remove('open');
      });
    });
    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.classList.remove('open');
      });
    });

    document.getElementById('btn-sound').addEventListener('click', (e) => {
      const on = window.IPASSound.toggle();
      e.target.textContent = on ? '🔊' : '🔇';
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      state = structuredClone(defaultState);
      saveState();
      updateHUD();
      renderBadgesModal();
      document.getElementById('modal-badges').classList.remove('open');
      navigateTo('welcome');
      showToast('Progres berhasil direset.');
    });

    if (state.onboarded) {
      navigateTo('map');
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  return { addXP, markPartDone, switchTab, navigateTo };
})();
