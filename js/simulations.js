// Interactive Physics & Gamification Simulations for IPAS Magnet & Listrik
window.IPASSim = (() => {
  const { sortItems, conductorMaterials, circuitMissions, emagMissions } = window.IPASData;

  /* =====================================================
     1A. SORTIR MAGNETIS VS NON-MAGNETIS
  ===================================================== */
  const sortState = { idx: 0, score: 0, combo: 0, locked: false, finished: false };

  function initSortGame() {
    sortState.idx = 0;
    sortState.score = 0;
    sortState.combo = 0;
    sortState.locked = false;
    sortState.finished = false;
    renderSortItem();
  }

  function renderSortItem() {
    const item = sortItems[sortState.idx];
    document.getElementById('sort-progress').textContent = `${sortState.idx + 1}/${sortItems.length}`;
    document.getElementById('sort-score').textContent = sortState.score;
    document.getElementById('sort-combo').textContent = `${sortState.combo}x`;
    document.getElementById('sort-item-emoji').textContent = item.emoji;
    document.getElementById('sort-item-name').textContent = item.name;
    document.getElementById('sort-item-hint').textContent = item.hint;
    document.getElementById('sort-item-stage').classList.remove('pulled');
    const fb = document.getElementById('sort-feedback');
    fb.className = 'feedback-banner';
    fb.textContent = 'Pilih apakah benda ini ditarik magnet atau tidak!';
  }

  function handleSortChoice(isMagnetis) {
    if (sortState.locked || sortState.finished) return;
    sortState.locked = true;
    const item = sortItems[sortState.idx];
    const correct = item.magnetis === isMagnetis;
    const fb = document.getElementById('sort-feedback');

    if (item.magnetis) {
      document.getElementById('sort-item-stage').classList.add('pulled');
    }

    if (correct) {
      sortState.combo += 1;
      sortState.score += 10 + sortState.combo * 2;
      window.IPASSound.good();
      fb.className = 'feedback-banner ok';
      fb.innerHTML = `✅ <strong>Benar!</strong> ${item.reason}`;
      window.IPASApp.addXP(15);
    } else {
      sortState.combo = 0;
      window.IPASSound.bad();
      fb.className = 'feedback-banner err';
      fb.innerHTML = `❌ <strong>Kurang tepat!</strong> ${item.reason}`;
    }

    document.getElementById('sort-score').textContent = sortState.score;
    document.getElementById('sort-combo').textContent = `${sortState.combo}x`;

    setTimeout(() => {
      sortState.idx += 1;
      sortState.locked = false;
      if (sortState.idx >= sortItems.length) {
        sortState.finished = true;
        fb.className = 'feedback-banner ok';
        fb.innerHTML = `🎉 <strong>Lab Sortir Selesai!</strong> Skor akhir: ${sortState.score}. Sekarang lanjut ke <em>Lab Kutub & Medan Magnet</em>!`;
        window.IPASApp.markPartDone('zone1_sort', 1);
      } else {
        renderSortItem();
      }
    }, 1500);
  }

  /* =====================================================
     1B. SIMULATOR KUTUB & MEDAN MAGNET (CANVAS)
  ===================================================== */
  const poleState = {
    leftFlipped: false,  // false = [U | S], true = [S | U]
    rightFlipped: false, // false = [U | S], true = [S | U]
    distance: 180,
    testedCombos: new Set(['S-U'])
  };

  function drawMagnetCanvas() {
    const canvas = document.getElementById('magnet-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cy = h / 2;
    const cx = w / 2;
    const magW = 140;
    const magH = 54;
    const gap = poleState.distance;

    const leftX = cx - gap / 2 - magW;
    const rightX = cx + gap / 2;

    const leftInner = poleState.leftFlipped ? 'U' : 'S';
    const rightInner = poleState.rightFlipped ? 'S' : 'U';
    const attract = leftInner !== rightInner;

    const comboKey = `${leftInner}-${rightInner}`;
    poleState.testedCombos.add(comboKey);
    const missionEl = document.getElementById('pole-mission-status');
    const count = Math.min(3, poleState.testedCombos.size);
    if (missionEl) {
      missionEl.textContent = count >= 3
        ? '✅ Misi Kutub Selesai! (3/3 kombinasi teruji)'
        : `Misi: Coba 3 kombinasi kutub (${count}/3)`;
    }
    if (count >= 3) {
      window.IPASApp.markPartDone('zone1_poles', 2);
    }

    // Draw magnetic field lines
    ctx.save();
    ctx.lineWidth = 2;
    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const offsetY = i * 18;
      ctx.beginPath();
      if (attract) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.moveTo(leftX + magW, cy + i * 5);
        ctx.quadraticCurveTo(cx, cy + offsetY * 1.4, rightX, cy + i * 5);
      } else {
        ctx.strokeStyle = 'rgba(248, 113, 113, 0.55)';
        ctx.moveTo(leftX + magW, cy + i * 5);
        ctx.quadraticCurveTo(cx - 25, cy + offsetY * 2.2, leftX + magW - 35, cy + offsetY * 2.3);
        ctx.moveTo(rightX, cy + i * 5);
        ctx.quadraticCurveTo(cx + 25, cy + offsetY * 2.2, rightX + 35, cy + offsetY * 2.3);
      }
      ctx.stroke();
    }
    ctx.restore();

    function drawBar(x, flipped, label) {
      const leftPole = flipped ? 'S' : 'U';
      const rightPole = flipped ? 'U' : 'S';
      const leftColor = leftPole === 'U' ? '#ef4444' : '#3b82f6';
      const rightColor = rightPole === 'U' ? '#ef4444' : '#3b82f6';

      ctx.fillStyle = leftColor;
      ctx.fillRect(x, cy - magH / 2, magW / 2, magH);
      ctx.fillStyle = rightColor;
      ctx.fillRect(x + magW / 2, cy - magH / 2, magW / 2, magH);

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, cy - magH / 2, magW, magH);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(leftPole, x + magW * 0.25, cy);
      ctx.fillText(rightPole, x + magW * 0.75, cy);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = 'bold 13px Nunito, sans-serif';
      ctx.fillText(label, x + magW / 2, cy + magH / 2 + 20);
    }

    drawBar(leftX, poleState.leftFlipped, 'Magnet A');
    drawBar(rightX, poleState.rightFlipped, 'Magnet B');

    // Force arrows in center
    ctx.fillStyle = attract ? '#4ade80' : '#f87171';
    ctx.font = 'bold 16px Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(attract ? '➡  TARIK-MENARIK  ⬅' : '⬅  TOLAK-MENOLAK  ➡', cx, 36);

    const readout = document.getElementById('pole-readout');
    if (readout) {
      readout.innerHTML = attract
        ? `Interaksi: <strong style="color:#16a34a">Tarik-Menarik!</strong> (Kutub ${leftInner} bertemu Kutub ${rightInner} — tidak senama)`
        : `Interaksi: <strong style="color:#dc2626">Tolak-Menolak!</strong> (Kutub ${leftInner} bertemu Kutub ${rightInner} — kutub senama)`;
    }
  }

  /* =====================================================
     2A. LISTRIK STATIS (BALON & KERTAS)
  ===================================================== */
  const staticState = { charge: 0, attracted: false };

  function updateStaticUI() {
    document.getElementById('static-status').textContent = `Muatan Balon: ${staticState.charge}%`;
    const balloon = document.getElementById('static-balloon');
    const badge = document.getElementById('balloon-charges');
    const scraps = document.querySelectorAll('.scrap');

    if (staticState.charge >= 60) {
      balloon.classList.add('charged');
      badge.textContent = `Bermuatan Negatif (${'-'.repeat(Math.floor(staticState.charge / 20))})`;
    } else if (staticState.charge > 0) {
      balloon.classList.remove('charged');
      badge.textContent = `Muatan lemah (${staticState.charge}%)`;
    } else {
      balloon.classList.remove('charged');
      badge.textContent = 'Netral';
    }

    scraps.forEach((el) => {
      if (staticState.attracted) el.classList.add('lifted');
      else el.classList.remove('lifted');
    });
  }

  function rubBalloon() {
    window.IPASSound.spark();
    staticState.charge = Math.min(100, staticState.charge + 25);
    staticState.attracted = false;
    const fb = document.getElementById('static-feedback');
    fb.className = 'feedback-banner';
    fb.textContent = staticState.charge >= 75
      ? 'Muatan listrik statis sudah penuh! Sekarang klik "Dekatkan Balon ke Kertas!"'
      : 'Terus gosok balon ke kain wol untuk memindahkan elektron!';
    updateStaticUI();
  }

  function attractPaper() {
    const fb = document.getElementById('static-feedback');
    if (staticState.charge < 75) {
      window.IPASSound.bad();
      fb.className = 'feedback-banner err';
      fb.textContent = 'Muatan balon masih kurang kuat (minimal 75%)! Gosok lagi ke kain wol.';
      return;
    }
    staticState.attracted = true;
    updateStaticUI();
    window.IPASSound.good();
    fb.className = 'feedback-banner ok';
    fb.innerHTML = '🎉 <strong>Berhasil!</strong> Elektron pada balon menarik muatan positif di permukaan sobekan kertas!';
    window.IPASApp.markPartDone('zone2_static', 1);
  }

  function resetStatic() {
    staticState.charge = 0;
    staticState.attracted = false;
    document.getElementById('static-feedback').className = 'feedback-banner';
    document.getElementById('static-feedback').textContent = 'Gosok balon ke kain wol untuk memulai percobaan.';
    updateStaticUI();
  }

  /* =====================================================
     2B. LAB KONDUKTOR & ISOLATOR
  ===================================================== */
  const condState = { selected: null, testedIds: new Set(), animPhase: 0, rafId: null };

  function renderMaterialButtons() {
    const container = document.getElementById('material-picker');
    if (!container) return;
    container.innerHTML = '';
    conductorMaterials.forEach((mat) => {
      const btn = document.createElement('button');
      btn.className = `material-btn ${condState.selected?.id === mat.id ? 'active' : ''}`;
      btn.innerHTML = `<span>${mat.emoji}</span><span>${mat.name}</span>`;
      btn.addEventListener('click', () => selectMaterial(mat));
      container.appendChild(btn);
    });
  }

  function selectMaterial(mat) {
    condState.selected = mat;
    const isNew = !condState.testedIds.has(mat.id);
    condState.testedIds.add(mat.id);
    renderMaterialButtons();

    document.getElementById('cond-tested-count').textContent = `${condState.testedIds.size}/${conductorMaterials.length}`;
    const fb = document.getElementById('conductor-feedback');

    if (mat.isConductor) {
      window.IPASSound.good();
      fb.className = 'feedback-banner ok';
      fb.innerHTML = `💡 <strong>KONDUKTOR!</strong> Lampu menyala karena ${mat.note}`;
    } else {
      window.IPASSound.click();
      fb.className = 'feedback-banner err';
      fb.innerHTML = `🚫 <strong>ISOLATOR!</strong> Lampu tetap padam karena ${mat.note}`;
    }

    if (isNew) window.IPASApp.addXP(15);
    if (condState.testedIds.size >= conductorMaterials.length) {
      window.IPASApp.markPartDone('zone2_conductor', 2);
    }
  }

  function drawConductorCanvas() {
    const canvas = document.getElementById('conductor-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const active = condState.selected && condState.selected.isConductor;

    // Wire loop
    ctx.strokeStyle = active ? '#fbbf24' : '#64748b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(90, 60);
    ctx.lineTo(430, 60);
    ctx.lineTo(430, 170);
    ctx.lineTo(310, 170);
    ctx.moveTo(210, 170);
    ctx.lineTo(90, 170);
    ctx.lineTo(90, 60);
    ctx.stroke();

    // Battery on left
    ctx.fillStyle = '#334155';
    ctx.fillRect(65, 92, 50, 44);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(65, 92, 50, 14);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px Nunito';
    ctx.textAlign = 'center';
    ctx.fillText('1.5V', 90, 122);

    // Bulb on top
    ctx.beginPath();
    ctx.arc(260, 60, 22, 0, Math.PI * 2);
    ctx.fillStyle = active ? '#fde047' : '#475569';
    ctx.fill();
    if (active) {
      ctx.shadowColor = '#fde047';
      ctx.shadowBlur = 22;
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('💡', 260, 66);

    // Test slot at bottom
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(210, 148, 100, 44);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.strokeRect(210, 148, 100, 44);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px Nunito';
    if (condState.selected) {
      ctx.fillText(`${condState.selected.emoji} ${condState.selected.name.split(' ')[0]}`, 260, 174);
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('Celah Uji', 260, 174);
    }

    // Animated electrons when conductor
    if (active) {
      condState.animPhase = (condState.animPhase + 0.02) % 1;
      ctx.fillStyle = '#38bdf8';
      for (let i = 0; i < 6; i++) {
        const t = (condState.animPhase + i / 6) % 1;
        let ex, ey;
        if (t < 0.35) {
          ex = 90 + (t / 0.35) * 340;
          ey = 60;
        } else if (t < 0.5) {
          ex = 430;
          ey = 60 + ((t - 0.35) / 0.15) * 110;
        } else if (t < 0.85) {
          ex = 430 - ((t - 0.5) / 0.35) * 340;
          ey = 170;
        } else {
          ex = 90;
          ey = 170 - ((t - 0.85) / 0.15) * 110;
        }
        ctx.beginPath();
        ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  /* =====================================================
     3. SIMULATOR RANGKAIAN SERI & PARALEL
  ===================================================== */
  const circuitState = {
    mode: 'series',
    mainSwitch: true,
    l1Installed: true,
    l2Installed: true,
    batteries: 2,
    missionIdx: 0,
    phase: 0
  };

  function getCircuitOutputs() {
    const { mode, mainSwitch, l1Installed, l2Installed, batteries } = circuitState;
    if (!mainSwitch) return { l1: 0, l2: 0 };
    if (mode === 'series') {
      const lit = l1Installed && l2Installed;
      const brightness = lit ? Math.min(1, batteries * 0.25) : 0; // dimmer in series
      return { l1: brightness, l2: brightness };
    }
    const brightness = Math.min(1, batteries * 0.38); // brighter in parallel
    return {
      l1: l1Installed ? brightness : 0,
      l2: l2Installed ? brightness : 0
    };
  }

  function drawCircuitCanvas() {
    const canvas = document.getElementById('circuit-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const out = getCircuitOutputs();
    const anyFlow = out.l1 > 0 || out.l2 > 0;
    circuitState.phase = (circuitState.phase + 0.025) % 1;

    ctx.lineWidth = 5;
    ctx.strokeStyle = anyFlow ? '#fbbf24' : '#64748b';

    if (circuitState.mode === 'series') {
      // Single loop
      ctx.beginPath();
      ctx.rect(80, 70, 500, 175);
      ctx.stroke();

      drawBulb(ctx, 260, 70, out.l1, circuitState.l1Installed, 'Lampu 1');
      drawBulb(ctx, 440, 70, out.l2, circuitState.l2Installed, 'Lampu 2');
    } else {
      // Parallel branches
      ctx.beginPath();
      // Main left & bottom & right rails
      ctx.moveTo(80, 70);
      ctx.lineTo(540, 70);
      ctx.lineTo(540, 245);
      ctx.lineTo(80, 245);
      ctx.lineTo(80, 70);
      ctx.stroke();

      // Middle branch for L2
      ctx.strokeStyle = out.l2 > 0 ? '#fbbf24' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(190, 155);
      ctx.lineTo(540, 155);
      ctx.stroke();

      drawBulb(ctx, 365, 70, out.l1, circuitState.l1Installed, 'Lampu 1 (Cabang Atas)');
      drawBulb(ctx, 365, 155, out.l2, circuitState.l2Installed, 'Lampu 2 (Cabang Bawah)');
    }

    // Battery stack on left
    ctx.fillStyle = '#334155';
    ctx.fillRect(55, 118, 50, 75);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(55, 118, 50, 18);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px Nunito';
    ctx.textAlign = 'center';
    ctx.fillText(`${(circuitState.batteries * 1.5).toFixed(1)}V`, 80, 164);

    // Main Switch at bottom
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(275, 232, 90, 26);
    ctx.strokeStyle = circuitState.mainSwitch ? '#4ade80' : '#f87171';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(285, 245);
    ctx.lineTo(355, circuitState.mainSwitch ? 245 : 225);
    ctx.stroke();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 12px Nunito';
    ctx.fillText(circuitState.mainSwitch ? 'Sakelar ON' : 'Sakelar OFF', 320, 275);

    // Status legend
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 13px Nunito';
    ctx.textAlign = 'left';
    ctx.fillText(`Mode: ${circuitState.mode === 'series' ? 'SERI (1 Jalur)' : 'PARALEL (Bercabang)'}`, 20, 26);
  }

  function drawBulb(ctx, x, y, brightness, installed, label) {
    ctx.save();
    if (!installed) {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ef4444';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#f87171';
      ctx.font = 'bold 11px Nunito';
      ctx.textAlign = 'center';
      ctx.fillText('Terputus', x, y + 4);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      if (brightness > 0) {
        const alpha = 0.4 + brightness * 0.6;
        ctx.fillStyle = `rgba(253, 224, 71, ${alpha})`;
        ctx.shadowColor = '#fde047';
        ctx.shadowBlur = 28 * brightness;
      } else {
        ctx.fillStyle = '#475569';
      }
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#0f172a';
      ctx.font = '18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💡', x, y + 6);
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 12px Nunito';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y - 30);
    ctx.restore();
  }

  function updateCircuitMissionUI() {
    const m = circuitMissions[circuitState.missionIdx];
    const badge = document.getElementById('circuit-mission-badge');
    const text = document.getElementById('circuit-mission-text');
    if (!m) {
      badge.textContent = 'Semua Selesai! ✅';
      text.innerHTML = 'Hebat! Kamu telah menaklukkan seluruh 3 misi Insinyur Kota Sirkuit!';
    } else {
      badge.textContent = `Misi ${circuitState.missionIdx + 1} / ${circuitMissions.length}`;
      text.innerHTML = m.text;
    }
  }

  function checkCircuitMission() {
    const m = circuitMissions[circuitState.missionIdx];
    const fb = document.getElementById('circuit-feedback');
    if (!m) {
      fb.className = 'feedback-banner ok';
      fb.textContent = 'Semua misi Kota Sirkuit sudah tuntas! Silakan lanjut ke Zona 4.';
      return;
    }
    if (m.check(circuitState)) {
      window.IPASSound.good();
      window.IPASApp.addXP(45);
      circuitState.missionIdx += 1;
      fb.className = 'feedback-banner ok';
      if (circuitState.missionIdx >= circuitMissions.length) {
        fb.textContent = '🎉 Selamat! Semua 3 Misi Insinyur Kota Sirkuit berhasil diselesaikan!';
        window.IPASApp.markPartDone('zone3_circuit', 3);
      } else {
        fb.textContent = '✅ Misi berhasil! Lanjut ke misi berikutnya!';
      }
      updateCircuitMissionUI();
    } else {
      window.IPASSound.bad();
      fb.className = 'feedback-banner err';
      fb.textContent = `Belum tepat! ${m.hint}`;
    }
  }

  /* =====================================================
     4. LAB ELEKTROMAGNET
  ===================================================== */
  const emagState = {
    turns: 10,
    batteries: 1,
    powerOn: true,
    missionIdx: 0
  };

  function calcClipsLifted() {
    if (!emagState.powerOn) return 0;
    return (emagState.turns / 5) * emagState.batteries;
  }

  function drawEmagCanvas() {
    const canvas = document.getElementById('emag-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const lifted = calcClipsLifted();
    const liftedEl = document.getElementById('emag-clips-lifted');
    if (liftedEl) liftedEl.textContent = lifted;

    // Draw battery bank on left
    for (let b = 0; b < emagState.batteries; b++) {
      const bx = 40 + b * 36;
      ctx.fillStyle = '#334155';
      ctx.fillRect(bx, 100, 28, 65);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(bx, 100, 28, 16);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px Nunito';
      ctx.textAlign = 'center';
      ctx.fillText('1.5V', bx + 14, 140);
    }

    // Iron nail in center-right
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(250, 118, 220, 26);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(240, 108, 14, 46); // nail head
    ctx.beginPath();
    ctx.moveTo(470, 118);
    ctx.lineTo(505, 131);
    ctx.lineTo(470, 144);
    ctx.fill();

    // Copper coil wraps
    const visualCoils = Math.min(18, Math.floor(emagState.turns / 2) + 3);
    ctx.strokeStyle = emagState.powerOn ? '#f97316' : '#b45309';
    ctx.lineWidth = 4;
    for (let i = 0; i < visualCoils; i++) {
      const cx = 275 + i * (175 / visualCoils);
      ctx.beginPath();
      ctx.ellipse(cx, 131, 4, 20, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Connecting wires
    ctx.strokeStyle = emagState.powerOn ? '#fbbf24' : '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(54, 100);
    ctx.lineTo(54, 65);
    ctx.lineTo(275, 65);
    ctx.lineTo(275, 111);
    ctx.moveTo(54 + (emagState.batteries - 1) * 36 + 14, 165);
    ctx.lineTo(54 + (emagState.batteries - 1) * 36 + 14, 200);
    ctx.lineTo(445, 200);
    ctx.lineTo(445, 151);
    ctx.stroke();

    // Paper clips at bottom vs lifted near nail tip
    const totalClips = 18;
    ctx.font = '18px sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i < totalClips; i++) {
      const isLifted = i < lifted;
      const x = isLifted ? 450 + (i % 5) * 16 - 20 : 250 + i * 16;
      const y = isLifted ? 168 + Math.floor(i / 5) * 18 : 275;
      ctx.fillText('📎', x, y);
    }

    ctx.fillStyle = emagState.powerOn ? '#4ade80' : '#f87171';
    ctx.font = 'bold 14px Nunito';
    ctx.textAlign = 'left';
    ctx.fillText(
      emagState.powerOn ? `⚡ Medan Magnet Aktif (${emagState.turns} lilitan × ${emagState.batteries} baterai)` : '⭕ Arus Terputus — Sifat Magnet Hilang!',
      20,
      30
    );
  }

  function updateEmagMissionUI() {
    const m = emagMissions[emagState.missionIdx];
    const badge = document.getElementById('emag-mission-badge');
    const text = document.getElementById('emag-mission-text');
    if (!m) {
      badge.textContent = 'Semua Selesai! ✅';
      text.innerHTML = 'Luar biasa! Kamu sudah menguasai pengendalian kekuatan Elektromagnet!';
    } else {
      badge.textContent = `Misi ${emagState.missionIdx + 1} / ${emagMissions.length}`;
      text.innerHTML = m.text;
    }
  }

  function checkEmagMission() {
    const m = emagMissions[emagState.missionIdx];
    const fb = document.getElementById('emag-feedback');
    if (!m) {
      fb.className = 'feedback-banner ok';
      fb.textContent = 'Semua misi Elektromagnet selesai! Saatnya menantang Boss Arena: Kuis Petir!';
      return;
    }
    const lifted = calcClipsLifted();
    if (lifted === m.targetClips) {
      window.IPASSound.good();
      window.IPASApp.addXP(45);
      emagState.missionIdx += 1;
      fb.className = 'feedback-banner ok';
      if (emagState.missionIdx >= emagMissions.length) {
        fb.textContent = '🎉 Sempurna! Seluruh 3 Misi Benteng Elektromagnet telah kamu taklukkan!';
        window.IPASApp.markPartDone('zone4_emag', 3);
      } else {
        fb.textContent = `✅ Tepat ${m.targetClips} klip terangkat! Lanjut ke misi berikutnya!`;
      }
      updateEmagMissionUI();
    } else {
      window.IPASSound.bad();
      fb.className = 'feedback-banner err';
      fb.textContent = `Saat ini terangkat ${lifted} klip (target: ${m.targetClips}). ${m.hint}`;
    }
  }

  /* =====================================================
     INIT ALL SIMULATION LISTENERS & ANIMATION LOOP
  ===================================================== */
  let loopStarted = false;

  function startAnimationLoop() {
    if (loopStarted) return;
    loopStarted = true;
    function tick() {
      drawConductorCanvas();
      drawCircuitCanvas();
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function bindEvents() {
    // Zone 1 sort
    document.getElementById('btn-choose-magnetis').addEventListener('click', () => handleSortChoice(true));
    document.getElementById('btn-choose-nonmagnetis').addEventListener('click', () => handleSortChoice(false));

    // Zone 1 poles
    document.getElementById('btn-flip-left').addEventListener('click', () => {
      window.IPASSound.click();
      poleState.leftFlipped = !poleState.leftFlipped;
      drawMagnetCanvas();
    });
    document.getElementById('btn-flip-right').addEventListener('click', () => {
      window.IPASSound.click();
      poleState.rightFlipped = !poleState.rightFlipped;
      drawMagnetCanvas();
    });
    document.getElementById('slider-magnet-dist').addEventListener('input', (e) => {
      poleState.distance = Number(e.target.value);
      drawMagnetCanvas();
    });

    // Zone 2 static
    document.getElementById('btn-rub-balloon').addEventListener('click', rubBalloon);
    document.getElementById('btn-attract-paper').addEventListener('click', attractPaper);
    document.getElementById('btn-reset-static').addEventListener('click', resetStatic);

    // Zone 3 circuit
    document.getElementById('mode-series').addEventListener('click', () => {
      window.IPASSound.click();
      circuitState.mode = 'series';
      document.getElementById('mode-series').classList.add('active');
      document.getElementById('mode-parallel').classList.remove('active');
    });
    document.getElementById('mode-parallel').addEventListener('click', () => {
      window.IPASSound.click();
      circuitState.mode = 'parallel';
      document.getElementById('mode-parallel').classList.add('active');
      document.getElementById('mode-series').classList.remove('active');
    });
    document.getElementById('sw-main').addEventListener('click', (e) => {
      window.IPASSound.click();
      circuitState.mainSwitch = !circuitState.mainSwitch;
      e.target.textContent = `Sakelar Utama: ${circuitState.mainSwitch ? 'ON' : 'OFF'}`;
      e.target.className = `btn-switch ${circuitState.mainSwitch ? 'on' : 'off'}`;
    });
    document.getElementById('sw-l1').addEventListener('click', (e) => {
      window.IPASSound.click();
      circuitState.l1Installed = !circuitState.l1Installed;
      e.target.textContent = `Lampu 1: ${circuitState.l1Installed ? 'Terpasang' : 'Dilepas'}`;
      e.target.className = `btn-switch ${circuitState.l1Installed ? 'on' : 'off'}`;
    });
    document.getElementById('sw-l2').addEventListener('click', (e) => {
      window.IPASSound.click();
      circuitState.l2Installed = !circuitState.l2Installed;
      e.target.textContent = `Lampu 2: ${circuitState.l2Installed ? 'Terpasang' : 'Dilepas'}`;
      e.target.className = `btn-switch ${circuitState.l2Installed ? 'on' : 'off'}`;
    });
    document.getElementById('slider-circuit-batt').addEventListener('input', (e) => {
      circuitState.batteries = Number(e.target.value);
      document.getElementById('circuit-volt-label').textContent = `${(circuitState.batteries * 1.5).toFixed(1)} V (${circuitState.batteries} Baterai)`;
    });
    document.getElementById('btn-check-circuit').addEventListener('click', checkCircuitMission);

    // Zone 4 electromagnet
    document.getElementById('slider-emag-turns').addEventListener('input', (e) => {
      emagState.turns = Number(e.target.value);
      document.getElementById('emag-turns-val').textContent = `${emagState.turns} lilitan`;
      drawEmagCanvas();
    });
    document.getElementById('slider-emag-batt').addEventListener('input', (e) => {
      emagState.batteries = Number(e.target.value);
      document.getElementById('emag-batt-val').textContent = `${emagState.batteries} baterai (${(emagState.batteries * 1.5).toFixed(1)} V)`;
      drawEmagCanvas();
    });
    document.getElementById('btn-emag-power').addEventListener('click', (e) => {
      window.IPASSound.click();
      emagState.powerOn = !emagState.powerOn;
      e.target.textContent = emagState.powerOn ? '⚡ Arus Listrik: MENYALA' : '⭕ Arus Listrik: MATI';
      e.target.className = `btn-switch ${emagState.powerOn ? 'on' : 'off'}`;
      drawEmagCanvas();
    });
    document.getElementById('btn-check-emag').addEventListener('click', checkEmagMission);
  }

  return {
    init: () => {
      bindEvents();
      initSortGame();
      drawMagnetCanvas();
      renderMaterialButtons();
      updateStaticUI();
      updateCircuitMissionUI();
      drawEmagCanvas();
      updateEmagMissionUI();
      startAnimationLoop();
    },
    redrawCanvases: () => {
      drawMagnetCanvas();
      drawEmagCanvas();
    }
  };
})();
