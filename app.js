(function () {
  const STORAGE_KEY = 'mysli_i_shalosti_v2_modular';
  const ONBOARD_DAY_KEY = 'mysli_i_shalosti_v2_onboard_day';
  const ONBOARD_NIGHT_KEY = 'mysli_i_shalosti_v2_onboard_night';
  const DAY_MS = 24 * 60 * 60 * 1000;

  const S = window.APP_STICKERS;
  const BASE_DAY_CATEGORIES = S.BASE_DAY_CATEGORIES;
  const NEW_YEAR_DAY_CATEGORY = S.NEW_YEAR_DAY_CATEGORY;
  const BRUTAL_DAY_CATEGORY = S.BRUTAL_DAY_CATEGORY;
  const LAWN_DAY_CATEGORY = S.LAWN_DAY_CATEGORY;
  const GIRLS_DAY_CATEGORY = S.GIRLS_DAY_CATEGORY;
  const ALL_DAY_STICKERS = S.ALL_DAY_STICKERS;
  const NIGHT_STICKERS = S.NIGHT_STICKERS;
  const DAY_STICKER_MAP = S.DAY_STICKER_MAP;
  const NIGHT_STICKER_MAP = S.NIGHT_STICKER_MAP;

  const canvas = document.getElementById('mistCanvas');
  const ctx = canvas.getContext('2d');
  const stickerOverlay = document.getElementById('stickerOverlay');

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function generateAppIcons() {
    try {
      const ic = document.createElement('canvas');
      ic.width = 180;
      ic.height = 180;
      const ictx = ic.getContext('2d');
      const bg = ictx.createRadialGradient(90, 68, 12, 90, 90, 125);
      bg.addColorStop(0, '#f7f9fc');
      bg.addColorStop(0.6, '#dfe7f2');
      bg.addColorStop(1, '#c5d3e6');
      ictx.fillStyle = bg;
      ictx.fillRect(0, 0, 180, 180);

      ictx.fillStyle = '#ffffff';
      ictx.strokeStyle = 'rgba(130,152,184,0.45)';
      ictx.lineWidth = 3;
      ictx.beginPath();
      ictx.arc(90, 94, 46, 0, Math.PI * 2);
      ictx.fill();
      ictx.stroke();

      ictx.strokeStyle = '#6aa374';
      ictx.lineWidth = 4;
      ictx.lineCap = 'round';
      ictx.beginPath();
      ictx.moveTo(90, 92);
      ictx.lineTo(90, 68);
      ictx.stroke();

      ictx.fillStyle = '#8fd19e';
      ictx.beginPath();
      ictx.ellipse(79, 73, 10, 5.5, -0.45, 0, Math.PI * 2);
      ictx.ellipse(101, 69, 10, 5.5, 0.45, 0, Math.PI * 2);
      ictx.fill();

      ictx.fillStyle = '#475569';
      ictx.beginPath();
      ictx.arc(75, 107, 3.6, 0, Math.PI * 2);
      ictx.arc(105, 107, 3.6, 0, Math.PI * 2);
      ictx.fill();

      ictx.fillStyle = 'rgba(244, 154, 178, 0.65)';
      ictx.beginPath();
      ictx.ellipse(66, 113, 5, 3, 0, 0, Math.PI * 2);
      ictx.ellipse(114, 113, 5, 3, 0, 0, Math.PI * 2);
      ictx.fill();

      const dataUrl = ic.toDataURL('image/png');
      const fav = document.getElementById('dynamicFavicon');
      const appIc = document.getElementById('dynamicAppleIcon');
      if (fav) fav.href = dataUrl;
      if (appIc) appIc.href = dataUrl;
    } catch (e) {}
  }

  const HORN_STYLES = ['curved', 'straight', 'tiny'];
  const HORN_TINTS = ['#e3a1cc', '#f2b885', '#c8a6f2', '#99d1f5', '#f59bb5', '#ffe08c'];

  const NY_SPECIAL_IMPS = [
    { type: 'reindeer', label: 'Оленёнок', tint: '#e8a87c', stickerId: 'n_star' },
    { type: 'ushanka', label: 'Ушанка', tint: '#92ccf5', stickerId: 'n_candle' },
    { type: 'tinsel', label: 'Мишура', tint: '#8ee0b5', stickerId: 'n_spark' },
    { type: 'candycane', label: 'Леденцовый бесёнок', tint: '#f5849b', stickerId: 'n_sweet' },
    { type: 'popper', label: 'Хлопушка', tint: '#ffe07d', stickerId: 'n_crown' }
  ];

  const BRUTAL_SPECIAL_IMPS = [
    { type: 'boss_suit', label: 'Босс в костюме', tint: '#e06d53', stickerId: 'n_chart' },
    { type: 'rocker_hair', label: 'Рокер с хаером', tint: '#f28b50', stickerId: 'n_guitar' },
    { type: 'shades_agent', label: 'Агент в очках', tint: '#8fa8c8', stickerId: 'n_shades' },
    { type: 'driver_pro', label: 'Ночной гонщик', tint: '#e0a97b', stickerId: 'n_bolt' }
  ];

  const GIRLS_SPECIAL_IMPS = [
    { type: 'sakura_queen', label: 'Принцесса сакуры', tint: '#ff8ec4', stickerId: 'n_kiss' },
    { type: 'tiara_fairy', label: 'Фея с тиарой', tint: '#ffd666', stickerId: 'n_diamond_pink' },
    { type: 'velvet_bow', label: 'Бархатный бантик', tint: '#ff699f', stickerId: 'n_rose' },
    { type: 'glam_cat', label: 'Гламурный котёнок', tint: '#e6a8ff', stickerId: 'n_heart' }
  ];

  const LAWN_SPECIAL_IMPS = [
    { type: 'lawn_shroom', label: 'Светящийся грибок', tint: '#7ee0a8', stickerId: 'n_mushroom_glow' },
    { type: 'lawn_firefly', label: 'Ночной светлячок', tint: '#ffe66d', stickerId: 'n_firefly_imp' },
    { type: 'lawn_owl', label: 'Лунная совушка', tint: '#b99ae6', stickerId: 'n_owl_imp' },
    { type: 'lawn_moth', label: 'Ночной мотылёк', tint: '#8fd3f5', stickerId: 'n_moth_imp' }
  ];

  function defaultState() {
    const now = Date.now();
    return {
      mode: 'day',
      soundEnabled: true,
      shop: {
        nyClaimed: false,
        nyActive: false,
        brutalClaimed: false,
        brutalActive: false,
        lawnClaimed: false,
        lawnActive: false,
        girlsClaimed: false,
        girlsActive: false
      },
      day: {
        activeSpaceId: 'space_1',
        theme: 'morning',
        spaces: [
          {
            id: 'space_1',
            name: 'Пространство 1',
            thoughts: [
              {
                id: 'th_hint_1',
                stickerId: 'd_sprout',
                emoji: '',
                title: 'Погладь меня 🤍',
                note: 'Поводи пальцем по кружочку — я зажмурюсь и замурлычу. А если уйти на денёк, у меня вырастут милые усики!',
                createdAt: now,
                lastInteractedAt: now,
                children: []
              },
              {
                id: 'th_hint_2',
                stickerId: 'd_compass',
                emoji: '',
                title: 'Миры внутри мыслей',
                note: 'Нажми на меня и выбери «Войти в мир», или просто перетащи одну мысль прямо внутрь другой!',
                createdAt: now,
                lastInteractedAt: now,
                children: []
              },
              {
                id: 'th_hint_3',
                stickerId: 'd_sparkle',
                emoji: '',
                title: 'Магазин и Ночь 🌙',
                note: 'В настройках открыты бесплатные для теста паки: «Газон» с живыми зверьками, «For Girls Only», «Новый год» и «Tiny Brutal Pack».',
                createdAt: now,
                lastInteractedAt: now,
                children: []
              }
            ]
          }
        ]
      },
      night: {
        activeWorldId: 'nworld_1',
        theme: 'midnight',
        worlds: [
          {
            id: 'nworld_1',
            habit: 'тревожусь',
            imps: []
          }
        ],
        historyLog: []
      }
    };
  }

  function loadState() {
    const def = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;

      return {
        mode: parsed.mode === 'night' ? 'night' : 'day',
        soundEnabled: parsed.soundEnabled !== false,
        shop: {
          nyClaimed: !!(parsed.shop && parsed.shop.nyClaimed),
          nyActive: !!(parsed.shop && parsed.shop.nyActive),
          brutalClaimed: !!(parsed.shop && parsed.shop.brutalClaimed),
          brutalActive: !!(parsed.shop && parsed.shop.brutalActive),
          lawnClaimed: !!(parsed.shop && parsed.shop.lawnClaimed),
          lawnActive: !!(parsed.shop && parsed.shop.lawnActive),
          girlsClaimed: !!(parsed.shop && parsed.shop.girlsClaimed),
          girlsActive: !!(parsed.shop && parsed.shop.girlsActive)
        },
        day: {
          activeSpaceId: parsed.day?.activeSpaceId || def.day.activeSpaceId,
          theme: parsed.day?.theme || 'morning',
          spaces: Array.isArray(parsed.day?.spaces) && parsed.day.spaces.length ? parsed.day.spaces : def.day.spaces
        },
        night: {
          activeWorldId: parsed.night?.activeWorldId || def.night.activeWorldId,
          theme: parsed.night?.theme || 'midnight',
          worlds: Array.isArray(parsed.night?.worlds) && parsed.night.worlds.length ? parsed.night.worlds : def.night.worlds,
          historyLog: Array.isArray(parsed.night?.historyLog) ? parsed.night.historyLog : []
        }
      };
    } catch (e) {
      return def;
    }
  }

  let state = loadState();
  let dayPath = [];

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function isNewYearActive() { return !!(state.shop && state.shop.nyClaimed && state.shop.nyActive); }
  function isBrutalActive() { return !!(state.shop && state.shop.brutalClaimed && state.shop.brutalActive); }
  function isLawnActive() { return !!(state.shop && state.shop.lawnClaimed && state.shop.lawnActive); }
  function isGirlsActive() { return !!(state.shop && state.shop.girlsClaimed && state.shop.girlsActive); }

  function getAvailableDayCategories() {
    const list = [...BASE_DAY_CATEGORIES];
    if (isGirlsActive()) list.unshift(GIRLS_DAY_CATEGORY);
    if (isLawnActive()) list.unshift(LAWN_DAY_CATEGORY);
    if (isBrutalActive()) list.unshift(BRUTAL_DAY_CATEGORY);
    if (isNewYearActive()) list.unshift(NEW_YEAR_DAY_CATEGORY);
    return list;
  }

  function getThoughtAgeStage(th) {
    if (!th) return 0;
    const ref = th.lastInteractedAt || th.createdAt || Date.now();
    const diff = Date.now() - ref;
    if (diff >= DAY_MS * 2) return 2;
    if (diff >= DAY_MS) return 1;
    return 0;
  }

  function touchThought(th) {
    if (!th) return;
    th.lastInteractedAt = Date.now();
    const c = creatures.find((item) => item.id === th.id);
    if (c) c.ageStage = 0;
  }

  function renderAnyIconToElement(el, item) {
    if (!el) return;
    if (item.emoji && item.emoji.trim()) {
      el.innerHTML = `<span class="creature-emoji">${item.emoji.trim()}</span>`;
      return;
    }
    const svg = DAY_STICKER_MAP.get(item.stickerId) || NIGHT_STICKER_MAP.get(item.stickerId) || ALL_DAY_STICKERS[0].svg;
    el.innerHTML = svg;
  }

  // АСМР-звук
  let audioCtx = null;
  function playAsmrSound(kind) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      if (kind === 'spawn') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(560, now + 0.16);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.065, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.34);
      } else if (kind === 'purr') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(260, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.035, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
      } else if (kind === 'dissolve') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.28);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.055, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.36);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(610, now + 0.09);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.045, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.18);
      }
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch (e) {}
  }

  let toastTimer = null;
  let lastDeletedBackup = null;
  function showToast(msg, withUndo = false) {
    const el = document.getElementById('toastPill');
    el.innerHTML = '';
    const span = document.createElement('span');
    span.textContent = msg;
    el.appendChild(span);

    if (withUndo && lastDeletedBackup) {
      const undoBtn = document.createElement('button');
      undoBtn.type = 'button';
      undoBtn.className = 'toast-undo-btn';
      undoBtn.textContent = 'Отменить';
      undoBtn.addEventListener('click', () => {
        restoreLastDeleted();
        el.classList.remove('show');
      });
      el.appendChild(undoBtn);
    }

    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
      lastDeletedBackup = null;
    }, withUndo ? 4500 : 2300);
  }

  function restoreLastDeleted() {
    if (!lastDeletedBackup) return;
    const backup = lastDeletedBackup;
    lastDeletedBackup = null;
    if (backup.mode === 'day') {
      const sp = state.day.spaces.find((s) => s.id === backup.spaceId) || getActiveDaySpace();
      let targetList = sp.thoughts;
      for (const pid of backup.path) {
        const found = targetList.find((item) => item.id === pid);
        if (found) {
          if (!Array.isArray(found.children)) found.children = [];
          targetList = found.children;
        }
      }
      targetList.push(backup.item);
    } else {
      const w = state.night.worlds.find((item) => item.id === backup.worldId) || getActiveNightWorld();
      w.imps.push(backup.item);
      if (backup.historyItem) state.night.historyLog.push(backup.historyItem);
    }
    saveState();
    playAsmrSound('spawn');
    renderTopHeader();
    syncCreaturesWithState(backup.item.id);
    showToast('Возвращено в туман ✦');
  }

  function getActiveDaySpace() {
    let sp = state.day.spaces.find((s) => s.id === state.day.activeSpaceId);
    if (!sp) {
      sp = state.day.spaces[0];
      state.day.activeSpaceId = sp.id;
    }
    if (!Array.isArray(sp.thoughts)) sp.thoughts = [];
    return sp;
  }

  function findThoughtById(list, id) {
    for (const item of list) {
      if (item.id === id) return item;
      if (Array.isArray(item.children)) {
        const found = findThoughtById(item.children, id);
        if (found) return found;
      }
    }
    return null;
  }

  function removeThoughtById(list, id) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        list.splice(i, 1);
        return true;
      }
      if (Array.isArray(list[i].children) && removeThoughtById(list[i].children, id)) {
        return true;
      }
    }
    return false;
  }

  function getCurrentDayThoughtList() {
    const sp = getActiveDaySpace();
    let list = sp.thoughts;
    const validPath = [];
    for (const id of dayPath) {
      const found = list.find((item) => item.id === id);
      if (found) {
        if (!Array.isArray(found.children)) found.children = [];
        list = found.children;
        validPath.push(id);
      } else {
        break;
      }
    }
    dayPath = validPath;
    return list;
  }

  function getActiveNightWorld() {
    let w = state.night.worlds.find((item) => item.id === state.night.activeWorldId);
    if (!w) {
      w = state.night.worlds[0];
      state.night.activeWorldId = w.id;
    }
    if (!Array.isArray(w.imps)) w.imps = [];
    return w;
  }

  function getLocalDateKey(ts = Date.now()) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function formatBirthTime(ts = Date.now()) {
    const d = new Date(ts);
    return `Появилась в ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function makeRandomImpData() {
    const candidates = [];
    if (isNewYearActive()) {
      NY_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));
    }
    if (isBrutalActive()) {
      BRUTAL_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));
    }
    if (isGirlsActive()) {
      GIRLS_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));
    }
    if (isLawnActive()) {
      LAWN_SPECIAL_IMPS.forEach((s) => candidates.push({ variant: s.type, label: s.label, tint: s.tint, stickerId: s.stickerId }));
    }

    if (candidates.length > 0 && Math.random() < 0.65) {
      const spec = candidates[Math.floor(Math.random() * candidates.length)];
      return {
        id: `imp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        stickerId: spec.stickerId,
        hornStyle: 'curved',
        tint: spec.tint,
        packVariant: spec.variant,
        packLabel: spec.label,
        createdAt: Date.now()
      };
    }

    const st = NIGHT_STICKERS[Math.floor(Math.random() * NIGHT_STICKERS.length)];
    const hornStyle = HORN_STYLES[Math.floor(Math.random() * HORN_STYLES.length)];
    const tint = HORN_TINTS[Math.floor(Math.random() * HORN_TINTS.length)];
    return {
      id: `imp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      stickerId: st.id,
      hornStyle,
      tint,
      createdAt: Date.now()
    };
  }

  // Симуляция холста, живого газона и существ
  let creatures = [];
  let particles = [];
  let ripples = [];
  let dustMotes = [];
  let mistBlobs = [];
  let dropTargetId = null;

  // Экосистема живого газона (растущие цветы и грибы + чиби-птички и мини-зверьки)
  let lawnFlora = [];
  let lawnCritters = [];
  let lawnSpawnTimer = 2.0;

  function initAtmosphere() {
    dustMotes = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.1,
      speed: 0.14 + Math.random() * 0.25,
      drift: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2
    }));
    mistBlobs = Array.from({ length: 6 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 150 + Math.random() * 140,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.12
    }));
  }

  function resetLawnEcosystem() {
    lawnFlora = [];
    lawnCritters = [];
    lawnSpawnTimer = 1.6;
    if (isLawnActive()) {
      for (let i = 0; i < 4; i++) spawnLawnFlora(true);
      if (state.mode === 'night') {
        spawnLawnCritter('owl');
        spawnLawnCritter('firefly_critter');
      } else {
        spawnLawnCritter('bird');
        spawnLawnCritter('bunny');
      }
    }
  }

  function spawnLawnFlora(instant = false) {
    if (lawnFlora.length >= 16) {
      lawnFlora.shift();
    }
    const isNight = state.mode === 'night';
    const kinds = isNight
      ? ['glow_shroom', 'moon_fern', 'night_violet', 'blue_crystal_moss']
      : ['daisy', 'tulip', 'chanterelle', 'clover'];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    const petalColors = isNight
      ? ['#b99ae6', '#7ee0a8', '#8fd3f5', '#f2b8d8']
      : ['#ff9ec9', '#ffd966', '#9cd3f5', '#ffffff'];
    lawnFlora.push({
      x: 42 + Math.random() * Math.max(120, width - 84),
      y: 130 + Math.random() * Math.max(160, height - 250),
      kind,
      isNightFlora: isNight,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      growth: instant ? 1 : 0.05,
      swayPhase: Math.random() * Math.PI * 2
    });
  }

  function spawnLawnCritter(forcedType) {
    if (lawnCritters.length >= 5) return;
    const isNight = state.mode === 'night';
    const types = isNight
      ? ['owl', 'bat_critter', 'firefly_critter', 'moth_critter']
      : ['bird', 'bunny', 'hedgehog', 'ladybug'];
    const type = forcedType || types[Math.floor(Math.random() * types.length)];
    const fromLeft = Math.random() < 0.5;
    const isFlying = ['bird', 'owl', 'bat_critter', 'firefly_critter', 'moth_critter'].includes(type);
    lawnCritters.push({
      type,
      isNightCritter: isNight,
      x: fromLeft ? -24 : width + 24,
      y: isFlying ? (135 + Math.random() * (height * 0.42)) : (height * 0.48 + Math.random() * (height * 0.32)),
      vx: (fromLeft ? 1 : -1) * (isFlying ? 1.45 : 0.9),
      vy: 0,
      facing: fromLeft ? 1 : -1,
      phase: Math.random() * Math.PI * 2,
      hopOffset: 0,
      life: 16 + Math.random() * 8
    });
  }

  function createCreature(data, spawnAtCenter) {
    const cx = spawnAtCenter
      ? width * 0.5 + (Math.random() - 0.5) * 32
      : width * 0.5 + (Math.random() - 0.5) * (width * 0.46);
    const cy = spawnAtCenter
      ? height * 0.5 + (Math.random() - 0.5) * 32
      : height * 0.5 + (Math.random() - 0.5) * (height * 0.34);

    const domEl = document.createElement('div');
    domEl.className = 'creature-icon-wrap';
    renderAnyIconToElement(domEl, data);
    stickerOverlay.appendChild(domEl);

    const c = {
      id: data.id,
      stickerId: data.stickerId,
      emoji: data.emoji || '',
      hornStyle: data.hornStyle || 'curved',
      tint: data.tint || '#e3a1cc',
      packVariant: data.packVariant || data.nyVariant || null,
      packLabel: data.packLabel || data.nyLabel || null,
      hasChildren: Array.isArray(data.children) && data.children.length > 0,
      ageStage: state.mode === 'day' ? getThoughtAgeStage(data) : 0,
      domEl,
      x: Math.max(66, Math.min(width - 66, cx)),
      y: Math.max(120, Math.min(height - 130, cy)),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: 34,
      phase: Math.random() * Math.PI * 2,
      legPhase: Math.random() * Math.PI * 2,
      tailPhase: Math.random() * Math.PI * 2,
      blinkTimer: 2.2 + Math.random() * 3.5,
      isBlinking: false,
      facing: Math.random() < 0.5 ? 1 : -1,
      behavior: 'float',
      behaviorTimer: 2 + Math.random() * 4,
      actionElapsed: 0,
      auxTimer: 0,
      hopOffset: 0,
      hopVelocity: 0,
      spinAngle: 0,
      squashX: spawnAtCenter ? 0.45 : 1,
      squashY: spawnAtCenter ? 0.45 : 1,
      purrTimer: 0,
      partnerId: null,
      isDragging: false
    };

    if (spawnAtCenter) spawnSmokePuff(c.x, c.y, 6);
    return c;
  }

  function syncCreaturesWithState(newestId) {
    const list = state.mode === 'day' ? getCurrentDayThoughtList() : getActiveNightWorld().imps;
    const activeIds = new Set(list.map((item) => item.id));

    for (let i = creatures.length - 1; i >= 0; i--) {
      if (!activeIds.has(creatures[i].id)) {
        if (creatures[i].domEl) creatures[i].domEl.remove();
        creatures.splice(i, 1);
      }
    }

    const existingMap = new Map(creatures.map((c) => [c.id, c]));
    creatures = list.map((item) => {
      const prev = existingMap.get(item.id);
      if (prev) {
        prev.stickerId = item.stickerId;
        prev.emoji = item.emoji || '';
        prev.packVariant = item.packVariant || item.nyVariant || null;
        prev.packLabel = item.packLabel || item.nyLabel || null;
        prev.hasChildren = Array.isArray(item.children) && item.children.length > 0;
        prev.ageStage = state.mode === 'day' ? getThoughtAgeStage(item) : 0;
        renderAnyIconToElement(prev.domEl, item);
        return prev;
      }
      return createCreature(item, item.id === newestId);
    });
  }

  // Базовые и новые универсальные анимации (включая сердечки, флирт, сакуру, обнимашки, корону и медитацию)
  const DAY_BEHAVIORS = [
    'walk', 'flutter', 'hop', 'sit', 'nap_side', 'sleep_zzz',
    'spin', 'wave', 'peek_boo', 'stretch', 'dance', 'bubbles',
    'sneeze', 'look_around', 'jelly', 'umbrella',
    'read_book', 'tea_sip', 'catch_star', 'yawn',
    'somersault', 'self_hug', 'whistle', 'roll'
  ];

  const NIGHT_BEHAVIORS = [
    'walk', 'tail_wag', 'wink_grin', 'flutter',
    'hop', 'smoke_ring', 'spin', 'peek_boo',
    'stretch', 'sleep_zzz', 'tongue_tease', 'juggle_sparks',
    'dance', 'look_around', 'purr_blush', 'roll'
  ];

  const NEW_YEAR_BEHAVIORS = [
    'ny_candycane', 'ny_sparkler', 'ny_sledding', 'ny_snowball',
    'ny_fireworks', 'ny_jingle', 'ny_mandarin', 'ny_snowflake_waltz',
    'ny_cocoa', 'ny_garland'
  ];

  const BRUTAL_BEHAVIORS = [
    'br_shades', 'br_rockon', 'br_headbang', 'br_driving',
    'br_reports', 'br_tie_adjust', 'br_espresso', 'br_stonks',
    'br_boss_nod', 'br_turbo'
  ];

  const GIRLS_BEHAVIORS = [
    'hearts_shower', 'flirt_wink', 'sakura_vortex', 'group_hug',
    'crown', 'meditate', 'gr_kiss_blow', 'gr_twirl_ribbon'
  ];

  function startGroupHug(a, b) {
    a.behavior = 'group_hug';
    b.behavior = 'group_hug';
    a.partnerId = b.id;
    b.partnerId = a.id;
    a.actionElapsed = 0;
    b.actionElapsed = 0;
    a.behaviorTimer = 4.6;
    b.behaviorTimer = 4.6;
    a.facing = b.x >= a.x ? 1 : -1;
    b.facing = a.x >= b.x ? 1 : -1;
    spawnHeartParticle((a.x + b.x) * 0.5, Math.min(a.y, b.y) - 24, 15);
  }

  function startFlirtPair(a, b) {
    a.behavior = 'flirt_wink';
    b.behavior = 'flirt_wink';
    a.partnerId = b.id;
    b.partnerId = a.id;
    a.actionElapsed = 0;
    b.actionElapsed = 0;
    a.behaviorTimer = 4.0;
    b.behaviorTimer = 4.0;
    a.facing = b.x >= a.x ? 1 : -1;
    b.facing = a.x >= b.x ? 1 : -1;
    spawnHeartParticle(a.x, a.y - 26, 9);
  }

  function setBehavior(c, type, customDuration) {
    if (type === 'group_hug') {
      const neighbor = creatures.find((o) => o.id !== c.id && !o.isDragging && Math.hypot(o.x - c.x, o.y - c.y) < 260);
      if (neighbor) {
        startGroupHug(c, neighbor);
        return;
      }
      type = 'self_hug';
    }
    if (type === 'flirt_wink') {
      const neighbor = creatures.find((o) => o.id !== c.id && !o.isDragging && Math.hypot(o.x - c.x, o.y - c.y) < 260);
      if (neighbor) {
        startFlirtPair(c, neighbor);
        return;
      }
    }

    c.behavior = type;
    c.partnerId = null;
    c.actionElapsed = 0;
    c.spinAngle = 0;

    if (type === 'float') {
      c.behaviorTimer = customDuration || (4.0 + Math.random() * 4.0);
      c.hopOffset = 0;
    } else if (type === 'walk' || type === 'ny_sledding' || type === 'br_driving' || type === 'br_turbo') {
      c.behaviorTimer = customDuration || 4.8;
      c.facing = c.x < width * 0.5 ? 1 : -1;
      c.auxTimer = 0.2;
    } else if (type === 'flutter') {
      c.behaviorTimer = customDuration || 4.4;
      c.vy = -0.55;
    } else if (type === 'hop') {
      c.behaviorTimer = customDuration || 2.8;
      c.hopVelocity = -4.0;
      c.squashX = 1.18;
      c.squashY = 0.82;
    } else if (type === 'sleep_zzz') {
      c.behaviorTimer = customDuration || 5.6;
      c.auxTimer = 0.35;
    } else if (type === 'spin' || type === 'somersault' || type === 'ny_snowflake_waltz' || type === 'gr_twirl_ribbon') {
      c.behaviorTimer = customDuration || 3.6;
      c.auxTimer = 0.16;
    } else if (type === 'bubbles' || type === 'smoke_ring') {
      c.behaviorTimer = customDuration || 4.5;
      c.auxTimer = 0.25;
    } else if (type === 'hearts_shower') {
      c.behaviorTimer = customDuration || 3.8;
      c.auxTimer = 0.12;
      c.bigHeartSpawned = false;
    } else if (type === 'sakura_vortex') {
      c.behaviorTimer = customDuration || 4.4;
      c.auxTimer = 0.08;
    } else if (type === 'ny_sparkler' || type === 'ny_fireworks' || type === 'br_headbang' || type === 'br_reports' || type === 'br_stonks') {
      c.behaviorTimer = customDuration || 4.4;
      c.auxTimer = 0.15;
    } else if (type === 'ny_snowball') {
      c.behaviorTimer = customDuration || 4.0;
      c.auxTimer = 0.3;
    } else if (type === 'dance' || type === 'whistle' || type === 'ny_jingle' || type === 'ny_candycane' || type === 'br_rockon') {
      c.behaviorTimer = customDuration || 4.4;
      c.auxTimer = 0.32;
    } else if (type === 'roll') {
      c.behaviorTimer = customDuration || 3.8;
      c.facing = c.x < width * 0.5 ? 1 : -1;
    } else {
      c.behaviorTimer = customDuration || 4.2;
    }
  }

  function pickNextBehavior(c) {
    if (c.behavior !== 'float') {
      if (c.behavior === 'hearts_shower' && !c.bigHeartSpawned) {
        c.bigHeartSpawned = true;
        spawnHeartParticle(c.x, c.y - 26, 22);
      }
      setBehavior(c, 'float', 4.0 + Math.random() * 4.0);
      return;
    }
    const extraPool = [];
    if (isNewYearActive()) extraPool.push(...NEW_YEAR_BEHAVIORS);
    if (isBrutalActive()) extraPool.push(...BRUTAL_BEHAVIORS);
    if (isGirlsActive()) extraPool.push(...GIRLS_BEHAVIORS);

    if (extraPool.length > 0 && Math.random() < 0.52) {
      setBehavior(c, extraPool[Math.floor(Math.random() * extraPool.length)]);
      return;
    }
    const pool = state.mode === 'day' ? DAY_BEHAVIORS : NIGHT_BEHAVIORS;
    setBehavior(c, pool[Math.floor(Math.random() * pool.length)]);
  }

  // Генераторы частиц
  function spawnSmokePuff(x, y, count = 4, color = null) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.3 + Math.random() * 0.9;
      particles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.35,
        r: 4 + Math.random() * 6,
        alpha: 0.72,
        color,
        type: 'smoke'
      });
    }
  }

  function spawnSparkle(x, y, count = 3, color = '#ffd97d') {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.5 + Math.random() * 1.4;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.4,
        r: 2.5 + Math.random() * 2,
        alpha: 0.95,
        color,
        type: 'sparkle'
      });
    }
  }

  function spawnHeartParticle(x, y, size = 9) {
    particles.push({
      x: x + (Math.random() - 0.5) * 26,
      y,
      vx: (Math.random() - 0.5) * 0.85,
      vy: -0.95 - Math.random() * 0.65,
      r: size,
      alpha: 0.98,
      phase: Math.random() * Math.PI * 2,
      type: 'heart'
    });
  }

  function spawnSakuraPetal(cx, cy) {
    const ang = Math.random() * Math.PI * 2;
    const rad = 18 + Math.random() * 28;
    particles.push({
      cx, cy,
      angle: ang,
      orbitR: rad,
      x: cx + Math.cos(ang) * rad,
      y: cy + Math.sin(ang) * rad,
      vy: -0.45 - Math.random() * 0.35,
      rot: Math.random() * Math.PI * 2,
      r: 4.5 + Math.random() * 2.5,
      alpha: 0.92,
      type: 'sakura'
    });
  }

  function spawnBubble(x, y, isRing) {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -0.7 - Math.random() * 0.45,
      r: isRing ? 5 : 4 + Math.random() * 4,
      alpha: 0.85,
      phase: Math.random() * Math.PI * 2,
      type: isRing ? 'ring' : 'bubble'
    });
  }

  function spawnNote(x, y, symbol = '♪', color = null) {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 0.65,
      vy: -0.75 - Math.random() * 0.35,
      symbol,
      color,
      alpha: 0.92,
      phase: Math.random() * Math.PI * 2,
      type: 'note'
    });
  }

  function spawnZzz(x, y) {
    particles.push({
      x, y,
      vx: 0.28,
      vy: -0.55,
      symbol: 'z',
      alpha: 0.85,
      phase: Math.random() * Math.PI * 2,
      type: 'note'
    });
  }

  function spawnReportSheet(x, y) {
    particles.push({
      x: x + (Math.random() - 0.5) * 24,
      y: y - 24,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -1.6 - Math.random() * 0.7,
      gravity: 0.06,
      rot: (Math.random() - 0.5) * 0.6,
      vrot: (Math.random() - 0.5) * 0.08,
      alpha: 0.95,
      type: 'sheet'
    });
  }

  function spawnSnowball(x, y, facing) {
    particles.push({
      x: x + facing * 18,
      y: y - 4,
      vx: facing * 3.1,
      vy: -2.6,
      gravity: 0.14,
      r: 4.5,
      alpha: 0.95,
      type: 'snowball'
    });
  }

  function spawnFireworkBurst(x, y) {
    const colors = ['#ff7a93', '#ffd966', '#7ad7f0', '#b892ff', '#8ef0b2'];
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI * 2) / 12 + Math.random() * 0.25;
      const spd = 1.3 + Math.random() * 1.9;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.8,
        alpha: 0.98,
        color: colors[i % colors.length],
        type: 'sparkle'
      });
    }
  }

  function updateSimulation(dt) {
    for (const b of mistBlobs) {
      b.x += b.vx;
      b.y += b.vy;
      if (b.x < -b.r) b.x = width + b.r;
      if (b.x > width + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = height + b.r;
      if (b.y > height + b.r) b.y = -b.r;
    }

    for (const d of dustMotes) {
      d.phase += dt * 1.4;
      d.y -= d.speed;
      d.x += d.drift + Math.sin(d.phase) * 0.12;
      if (d.y < -10) {
        d.y = height + 10;
        d.x = Math.random() * width;
      }
    }

    // Обновление живого газона (рост цветов и грибов + прогулки зверьков и птичек)
    if (isLawnActive()) {
      lawnSpawnTimer -= dt;
      if (lawnSpawnTimer <= 0) {
        if (Math.random() < 0.65) spawnLawnFlora(false);
        else spawnLawnCritter();
        lawnSpawnTimer = 4.2 + Math.random() * 3.5;
      }
      for (const fl of lawnFlora) {
        fl.swayPhase += dt * 1.8;
        if (fl.growth < 1) fl.growth = Math.min(1, fl.growth + dt * 0.35);
      }
      for (let i = lawnCritters.length - 1; i >= 0; i--) {
        const cr = lawnCritters[i];
        cr.phase += dt * 8;
        cr.life -= dt;
        cr.x += cr.vx;
        if (['bird', 'owl', 'bat_critter', 'moth_critter'].includes(cr.type)) {
          cr.y += Math.sin(cr.phase * 0.6) * 0.68;
        } else if (cr.type === 'firefly_critter') {
          cr.y += Math.sin(cr.phase * 0.9) * 0.95;
        } else if (cr.type === 'bunny') {
          cr.hopOffset = -Math.abs(Math.sin(cr.phase * 0.8)) * 8;
        }
        if (cr.life <= 0 || cr.x < -60 || cr.x > width + 60) {
          lawnCritters.splice(i, 1);
        }
      }
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += dt * 95;
      rp.alpha -= dt * 0.72;
      if (rp.alpha <= 0) ripples.splice(i, 1);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      if (p.phase !== undefined) p.phase += dt * 3;
      if (p.type === 'sakura') {
        p.angle += dt * 3.4;
        p.orbitR += dt * 5.5;
        p.cy += p.vy;
        p.rot += dt * 3;
        p.x = p.cx + Math.cos(p.angle) * p.orbitR;
        p.y = p.cy + Math.sin(p.angle) * (p.orbitR * 0.55);
        p.alpha -= dt * 0.34;
      } else {
        if (p.gravity) p.vy += p.gravity;
        if (p.vrot) p.rot += p.vrot;
        p.x += (p.vx || 0) + ((p.type === 'note' || p.type === 'heart') ? Math.sin(p.phase || 0) * 0.32 : 0);
        p.y += (p.vy || 0);
        p.alpha -= dt * (p.type === 'ring' ? 0.34 : p.type === 'heart' ? 0.38 : 0.48);
        if (p.type === 'smoke') p.r += dt * 7;
        if (p.type === 'ring') p.r += dt * 8.5;
      }
      if (p.alpha <= 0) particles.splice(i, 1);
    }

    const topSafe = 118;
    const bottomSafe = height - 118;

    for (const c of creatures) {
      c.phase += dt * 2.1;
      c.tailPhase += dt * (c.behavior === 'tail_wag' ? 13 : 4.2);
      c.squashX += (1 - c.squashX) * Math.min(1, dt * 10);
      c.squashY += (1 - c.squashY) * Math.min(1, dt * 10);

      c.blinkTimer -= dt;
      if (c.blinkTimer <= 0) {
        if (!c.isBlinking) {
          c.isBlinking = true;
          c.blinkTimer = 0.14;
        } else {
          c.isBlinking = false;
          c.blinkTimer = 2.6 + Math.random() * 3.8;
        }
      }

      if (c.purrTimer > 0) {
        c.purrTimer -= dt;
        if (Math.random() < dt * 3.5) {
          spawnHeartParticle(c.x, c.y - 26, 8);
        }
      }

      if (c.isDragging) continue;

      c.behaviorTimer -= dt;
      c.actionElapsed += dt;
      if (c.behaviorTimer <= 0) pickNextBehavior(c);

      if (c.behavior === 'float') {
        c.vx += Math.cos(c.phase * 0.7) * 0.008;
        c.vy += Math.sin(c.phase * 0.5) * 0.008;
        c.vx *= 0.985;
        c.vy *= 0.985;
        c.x += c.vx;
        c.y += c.vy;
        c.spinAngle *= 0.9;
      } else if (c.behavior === 'walk') {
        c.legPhase += dt * 11;
        c.x += c.facing * 0.7;
        c.y += Math.sin(c.legPhase) * 0.34;
        if (c.x > width - 68) c.facing = -1;
        if (c.x < 68) c.facing = 1;
      } else if (c.behavior === 'group_hug') {
        const partner = creatures.find((o) => o.id === c.partnerId);
        if (!partner) {
          setBehavior(c, 'float');
        } else {
          const tx = partner.x - c.facing * 54;
          const ty = partner.y;
          c.x += (tx - c.x) * 0.06;
          c.y += (ty - c.y) * 0.06;
          c.facing = partner.x >= c.x ? 1 : -1;
          c.spinAngle = c.facing * 0.14;
          if (Math.random() < dt * 1.4 && c.id < partner.id) {
            spawnHeartParticle((c.x + partner.x) * 0.5, Math.min(c.y, partner.y) - 24, 11);
          }
        }
      } else if (c.behavior === 'flirt_wink') {
        const partner = creatures.find((o) => o.id === c.partnerId);
        if (partner) c.facing = partner.x >= c.x ? 1 : -1;
        c.spinAngle = Math.sin(c.actionElapsed * 5) * 0.14;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnHeartParticle(c.x + c.facing * 14, c.y - 22, 8);
          c.auxTimer = 0.85;
        }
      } else if (c.behavior === 'hearts_shower') {
        c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 5)) * 4;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnHeartParticle(c.x, c.y - 24, 8 + Math.random() * 4);
          c.auxTimer = 0.22;
        }
        if (c.behaviorTimer < 0.45 && !c.bigHeartSpawned) {
          c.bigHeartSpawned = true;
          spawnHeartParticle(c.x, c.y - 28, 22);
        }
      } else if (c.behavior === 'sakura_vortex') {
        c.spinAngle = Math.sin(c.actionElapsed * 3.5) * 0.18;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSakuraPetal(c.x, c.y);
          c.auxTimer = 0.12;
        }
      } else if (c.behavior === 'br_driving' || c.behavior === 'br_turbo') {
        const spd = c.behavior === 'br_turbo' ? 1.85 : 1.25;
        c.x += c.facing * spd;
        c.y += Math.sin(c.actionElapsed * 14) * 0.4;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSmokePuff(c.x - c.facing * 24, c.y + c.radius - 2, 1);
          c.auxTimer = 0.18;
        }
        if (c.x > width - 68) c.facing = -1;
        if (c.x < 68) c.facing = 1;
      } else if (c.behavior === 'br_headbang' || c.behavior === 'br_rockon') {
        c.spinAngle = Math.sin(c.actionElapsed * 13) * 0.26;
        c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 13)) * 5;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnNote(c.x + (Math.random() - 0.5) * 26, c.y - 26, Math.random() < 0.5 ? '🤘' : '⚡', '#e06d53');
          c.auxTimer = 0.65;
        }
      } else if (c.behavior === 'br_reports') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnReportSheet(c.x, c.y);
          c.auxTimer = 0.65;
        }
      } else if (c.behavior === 'br_stonks') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnNote(c.x + (Math.random() - 0.5) * 26, c.y - 24, '↗', '#2f9e66');
          c.auxTimer = 0.45;
        }
      } else if (c.behavior === 'ny_sledding') {
        c.x += c.facing * 1.65;
        c.y += Math.sin(c.actionElapsed * 3.2) * 0.85;
        c.spinAngle = Math.sin(c.actionElapsed * 3.2) * 0.14 * c.facing;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSmokePuff(c.x - c.facing * 18, c.y + c.radius + 4, 2, 'rgba(235, 245, 255, 0.85)');
          c.auxTimer = 0.22;
        }
        if (c.x > width - 68) c.facing = -1;
        if (c.x < 68) c.facing = 1;
      } else if (c.behavior === 'ny_sparkler') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x + c.facing * 26, c.y - 16 + Math.sin(c.actionElapsed * 8) * 5, 2, Math.random() < 0.5 ? '#ffe07d' : '#ff9eb5');
          c.auxTimer = 0.14;
        }
      } else if (c.behavior === 'ny_fireworks') {
        c.hopOffset = Math.sin(c.actionElapsed * 4) * -4;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnFireworkBurst(c.x + (Math.random() - 0.5) * 44, c.y - 44 - Math.random() * 24);
          c.auxTimer = 1.25;
        }
      } else if (c.behavior === 'ny_snowball') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSnowball(c.x, c.y, c.facing);
          c.squashX = 1.14;
          c.squashY = 0.88;
          c.auxTimer = 1.15;
        }
      } else if (c.behavior === 'ny_candycane' || c.behavior === 'ny_jingle') {
        c.spinAngle = Math.sin(c.actionElapsed * 6) * 0.18;
        c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 6)) * 5;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnNote(c.x + (Math.random() - 0.5) * 24, c.y - 24, c.behavior === 'ny_jingle' ? '🔔' : '❄');
          c.auxTimer = 1.1;
        }
      } else if (c.behavior === 'ny_snowflake_waltz' || c.behavior === 'gr_twirl_ribbon') {
        c.spinAngle += dt * 4.2;
        c.x += Math.cos(c.actionElapsed * 2.2) * 0.7;
        c.y += Math.sin(c.actionElapsed * 2.2) * 0.55;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x, c.y, 1, c.behavior === 'gr_twirl_ribbon' ? '#ff8ec4' : '#bfe3ff');
          c.auxTimer = 0.25;
        }
      } else if (c.behavior === 'flutter') {
        c.y += Math.sin(c.actionElapsed * 7) * 0.85 - 0.12;
        c.x += Math.cos(c.actionElapsed * 3) * 0.45;
      } else if (c.behavior === 'hop') {
        c.hopVelocity += 0.24;
        c.hopOffset += c.hopVelocity;
        if (c.hopOffset >= 0) {
          c.hopOffset = 0;
          c.hopVelocity = -3.8;
          c.squashX = 1.18;
          c.squashY = 0.84;
        }
      } else if (c.behavior === 'sleep_zzz') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnZzz(c.x + 14, c.y - 24);
          c.auxTimer = 1.15;
        }
      } else if (c.behavior === 'spin' || c.behavior === 'somersault') {
        c.spinAngle += dt * 5.2;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnSparkle(c.x, c.y, 1, c.tint);
          c.auxTimer = 0.35;
        }
      } else if (c.behavior === 'roll') {
        c.spinAngle += dt * 4.4 * c.facing;
        c.x += c.facing * 1.15;
        if (c.x > width - 68) c.facing = -1;
        if (c.x < 68) c.facing = 1;
      } else if (c.behavior === 'bubbles' || c.behavior === 'smoke_ring') {
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          spawnBubble(c.x + c.facing * 20, c.y - 4, c.behavior === 'smoke_ring');
          c.auxTimer = 0.9;
        }
      } else if (c.behavior === 'dance' || c.behavior === 'whistle' || c.behavior === 'gr_kiss_blow') {
        c.hopOffset = -Math.abs(Math.sin(c.actionElapsed * 7)) * 5;
        c.spinAngle = Math.sin(c.actionElapsed * 7) * 0.14;
        c.auxTimer -= dt;
        if (c.auxTimer <= 0) {
          if (c.behavior === 'gr_kiss_blow') spawnHeartParticle(c.x + c.facing * 16, c.y - 18, 11);
          else spawnNote(c.x + (Math.random() - 0.5) * 20, c.y - 24, Math.random() < 0.5 ? '♪' : '♫');
          c.auxTimer = 0.95;
        }
      } else if (c.behavior === 'stretch') {
        const st = Math.sin(c.actionElapsed * 2.5);
        c.squashX = 1 - st * 0.12;
        c.squashY = 1 + st * 0.16;
      } else if (c.behavior === 'jelly') {
        const jw = Math.sin(c.actionElapsed * 9) * Math.exp(-c.actionElapsed * 0.4);
        c.squashX = 1 + jw * 0.18;
        c.squashY = 1 - jw * 0.18;
      } else {
        c.x += Math.cos(c.phase) * 0.15;
        c.y += Math.sin(c.phase * 0.8) * 0.15;
      }

      if (c.x < 62) { c.x = 62; c.vx = Math.abs(c.vx); }
      if (c.x > width - 62) { c.x = width - 62; c.vx = -Math.abs(c.vx); }
      if (c.y < topSafe) { c.y = topSafe; c.vy = Math.abs(c.vy); }
      if (c.y > bottomSafe) { c.y = bottomSafe; c.vy = -Math.abs(c.vy); }
    }

    for (let i = 0; i < creatures.length; i++) {
      for (let j = i + 1; j < creatures.length; j++) {
        const a = creatures[i];
        const b = creatures[j];
        if (a.behavior === 'group_hug' && a.partnerId === b.id) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minDist = 78;
        if (dist > 0.1 && dist < minDist) {
          const push = (minDist - dist) * 0.018;
          const nx = dx / dist;
          const ny = dy / dist;
          if (!a.isDragging) { a.x -= nx * push; a.y -= ny * push; }
          if (!b.isDragging) { b.x += nx * push; b.y += ny * push; }
        }
      }
    }
  }

  function renderLawnEcosystem(isNight) {
    if (!isLawnActive()) return;

    // Нежные травинки на фоне
    ctx.save();
    ctx.strokeStyle = isNight ? 'rgba(110, 210, 155, 0.25)' : 'rgba(85, 155, 95, 0.28)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (let g = 0; g < 18; g++) {
      const gx = (g * 97 + 30) % Math.max(200, width);
      const gy = 140 + ((g * 131) % Math.max(200, height - 240));
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx - 4, gy - 9, gx - 7, gy - 14);
      ctx.moveTo(gx + 3, gy);
      ctx.quadraticCurveTo(gx + 6, gy - 8, gx + 9, gy - 13);
      ctx.stroke();
    }
    ctx.restore();

    // Растущие цветы, грибы и ночная растительность
    for (const fl of lawnFlora) {
      ctx.save();
      const sway = Math.sin(fl.swayPhase) * 2.5;
      ctx.translate(fl.x + sway, fl.y);
      ctx.scale(fl.growth, fl.growth);

      if (fl.kind === 'glow_shroom') {
        ctx.fillStyle = 'rgba(126, 224, 168, 0.24)';
        ctx.beginPath();
        ctx.arc(0, -6, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d9e2f5';
        ctx.beginPath();
        ctx.roundRect(-2.8, -6, 5.6, 10, 2);
        ctx.fill();
        ctx.fillStyle = fl.color;
        ctx.beginPath();
        ctx.arc(0, -6, 8.5, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-3, -9, 1.3, 0, Math.PI * 2);
        ctx.arc(3, -8, 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (fl.kind === 'moon_fern') {
        ctx.strokeStyle = '#7ee0a8';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 5);
        ctx.quadraticCurveTo(-4, -5, 3, -14);
        ctx.moveTo(-1, -1); ctx.lineTo(-7, -4);
        ctx.moveTo(0, -6); ctx.lineTo(-6, -9);
        ctx.moveTo(0, -3); ctx.lineTo(6, -6);
        ctx.moveTo(1, -8); ctx.lineTo(7, -11);
        ctx.stroke();
      } else if (fl.kind === 'blue_crystal_moss') {
        ctx.fillStyle = 'rgba(143, 211, 245, 0.24)';
        ctx.beginPath();
        ctx.arc(0, -4, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8fd3f5';
        ctx.beginPath();
        ctx.polygon ? null : null;
        ctx.moveTo(-5, 4); ctx.lineTo(-3, -8); ctx.lineTo(0, 4);
        ctx.moveTo(0, 4); ctx.lineTo(3, -11); ctx.lineTo(6, 4);
        ctx.fill();
      } else if (fl.kind === 'chanterelle') {
        ctx.fillStyle = '#ffbe55';
        ctx.beginPath();
        ctx.moveTo(-8, -8);
        ctx.quadraticCurveTo(0, -3, 8, -8);
        ctx.lineTo(3, -1);
        ctx.lineTo(2, 6);
        ctx.lineTo(-2, 6);
        ctx.lineTo(-3, -1);
        ctx.closePath();
        ctx.fill();
      } else if (fl.kind === 'tulip') {
        ctx.strokeStyle = '#5ea368';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 5); ctx.lineTo(0, -6);
        ctx.stroke();
        ctx.fillStyle = fl.color;
        ctx.beginPath();
        ctx.arc(0, -8, 5, 0, Math.PI);
        ctx.lineTo(-5, -13); ctx.lineTo(-2, -10); ctx.lineTo(0, -14); ctx.lineTo(2, -10); ctx.lineTo(5, -13);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.strokeStyle = isNight ? '#68c992' : '#5ea368';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.lineTo(0, -8);
        ctx.stroke();

        ctx.fillStyle = fl.color;
        for (let p = 0; p < 5; p++) {
          const ang = (p * Math.PI * 2) / 5;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * 4.2, -9 + Math.sin(ang) * 4.2, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = fl.kind === 'night_violet' ? '#b99ae6' : '#ffd966';
        ctx.beginPath();
        ctx.arc(0, -9, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Дневные и ночные чиби-обитатели газона
    for (const cr of lawnCritters) {
      ctx.save();
      ctx.translate(cr.x, cr.y + cr.hopOffset);
      ctx.scale(cr.facing, 1);

      if (cr.type === 'owl') {
        const wing = Math.sin(cr.phase * 2) * 4;
        ctx.fillStyle = '#9a74ba';
        ctx.beginPath();
        ctx.ellipse(0, 0, 9.5, 10.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#7c589c';
        ctx.beginPath();
        ctx.ellipse(-2, wing * 0.25, 5, 3.5, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(4, -3, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(4.8, -3, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd966';
        ctx.beginPath();
        ctx.moveTo(8, -1); ctx.lineTo(12, 0.5); ctx.lineTo(8, 2);
        ctx.fill();
      } else if (cr.type === 'bat_critter') {
        const wing = Math.sin(cr.phase * 3) * 6;
        ctx.fillStyle = '#6b5b95';
        ctx.beginPath();
        ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-2, -1); ctx.quadraticCurveTo(-11, -10 + wing, -16, -2 + wing); ctx.quadraticCurveTo(-9, 3, -2, 2);
        ctx.fill();
        ctx.fillStyle = '#ffd97d';
        ctx.beginPath();
        ctx.arc(3.5, -1.5, 1.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (cr.type === 'firefly_critter') {
        ctx.fillStyle = 'rgba(255, 230, 109, 0.32)';
        ctx.beginPath();
        ctx.arc(-3, 2, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffe66d';
        ctx.beginPath();
        ctx.ellipse(-2, 1, 6, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(4.5, -1, 3.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (cr.type === 'moth_critter') {
        const flap = Math.sin(cr.phase * 2.6) * 3.5;
        ctx.fillStyle = '#8fd3f5';
        ctx.beginPath();
        ctx.ellipse(-2, -3 + flap * 0.3, 7, 4.5, -0.35, 0, Math.PI * 2);
        ctx.ellipse(-2, 3 - flap * 0.3, 6, 3.8, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.ellipse(2, 0, 5.5, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (cr.type === 'bird') {
        const wing = Math.sin(cr.phase * 2.2) * 5;
        ctx.fillStyle = '#7ac7f0';
        ctx.beginPath();
        ctx.ellipse(0, 0, 10, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(-2, -1 + wing * 0.3, 5, 3, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffbe55';
        ctx.beginPath();
        ctx.moveTo(9, -1); ctx.lineTo(14, 0.5); ctx.lineTo(9, 2);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(4.5, -2, 1.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (cr.type === 'bunny') {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(-3, -12, 2.5, 6.5, -0.15, 0, Math.PI * 2);
        ctx.ellipse(2, -12, 2.5, 6.5, 0.15, 0, Math.PI * 2);
        ctx.arc(0, -2, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(3.5, -3, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff8ec4';
        ctx.beginPath();
        ctx.arc(7.5, -1.5, 1.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (cr.type === 'hedgehog') {
        ctx.fillStyle = '#7d563b';
        ctx.beginPath();
        ctx.arc(0, 2, 9.5, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#f2d2b6';
        ctx.beginPath();
        ctx.moveTo(4, 2); ctx.lineTo(13, 0); ctx.lineTo(9, 3);
        ctx.fill();
      } else {
        ctx.fillStyle = '#f26b7a';
        ctx.beginPath();
        ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(6.5, 0, 3.2, 0, Math.PI * 2);
        ctx.arc(-2, -2, 1.3, 0, Math.PI * 2);
        ctx.arc(1, 2.5, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function renderScene() {
    ctx.clearRect(0, 0, width, height);
    const isNight = state.mode === 'night';
    const theme = isNight ? state.night.theme : state.day.theme;

    let mistRGB = '255, 255, 255';
    if (!isNight) {
      if (theme === 'golden') mistRGB = '255, 248, 232';
      if (theme === 'rose' || theme === 'girls_sakura') mistRGB = '255, 238, 246';
      if (theme === 'frost_ny') mistRGB = '245, 251, 255';
      if (theme === 'lawn_day') mistRGB = '238, 252, 235';
    } else {
      mistRGB = '145, 162, 214';
      if (theme === 'graphite') mistRGB = '214, 192, 165';
      if (theme === 'plum' || theme === 'girls_velvet') mistRGB = '235, 148, 195';
      if (theme === 'pine_ny') mistRGB = '130, 195, 204';
      if (theme === 'lawn_night') mistRGB = '126, 224, 168';
    }

    for (const b of mistBlobs) {
      const g = ctx.createRadialGradient(b.x, b.y, 10, b.x, b.y, b.r);
      g.addColorStop(0, `rgba(${mistRGB}, ${isNight ? 0.08 : 0.34})`);
      g.addColorStop(1, `rgba(${mistRGB}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }

    renderLawnEcosystem(isNight);

    const isSnowTheme = theme === 'frost_ny' || theme === 'pine_ny' || isNewYearActive();
    for (const d of dustMotes) {
      const alpha = 0.24 + Math.sin(d.phase) * 0.16;
      if (isSnowTheme) {
        const fallY = height - d.y;
        ctx.fillStyle = isNight
          ? `rgba(235, 246, 255, ${Math.max(0.18, alpha + 0.22)})`
          : `rgba(255, 255, 255, ${Math.max(0.45, alpha + 0.4)})`;
        ctx.beginPath();
        ctx.arc(d.x, fallY, d.r * 1.25, 0, Math.PI * 2);
        ctx.fill();
      } else if (isGirlsActive()) {
        ctx.fillStyle = `rgba(255, 165, 208, ${Math.max(0.22, alpha + 0.25)})`;
        ctx.beginPath();
        ctx.ellipse(d.x, height - d.y, d.r * 1.6, d.r * 0.9, d.phase, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = isNight
          ? `rgba(255, 255, 255, ${Math.max(0.06, alpha)})`
          : `rgba(255, 255, 255, ${Math.max(0.15, alpha + 0.25)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (const rp of ripples) {
      ctx.strokeStyle = isNight
        ? `rgba(216, 155, 194, ${Math.max(0, rp.alpha * 0.45)})`
        : `rgba(107, 132, 173, ${Math.max(0, rp.alpha * 0.38)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      if (p.type === 'smoke') {
        ctx.fillStyle = p.color ? p.color : `rgba(${mistRGB}, 0.55)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'heart') {
        const s = p.r / 10;
        ctx.translate(p.x, p.y);
        ctx.scale(s, s);
        ctx.fillStyle = '#ff6b9d';
        ctx.beginPath();
        ctx.moveTo(0, 6);
        ctx.bezierCurveTo(-10, -2, -9, -10, -3.5, -10);
        ctx.bezierCurveTo(-1, -10, 0, -7, 0, -7);
        ctx.bezierCurveTo(0, -7, 1, -10, 3.5, -10);
        ctx.bezierCurveTo(9, -10, 10, -2, 0, 6);
        ctx.fill();
      } else if (p.type === 'sakura') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = '#ff9ec9';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'sheet') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1;
        ctx.fillRect(-6, -8, 12, 16);
        ctx.strokeRect(-6, -8, 12, 16);
        ctx.strokeStyle = '#2f9e66';
        ctx.beginPath();
        ctx.moveTo(-3, 3); ctx.lineTo(0, -1); ctx.lineTo(3, -4);
        ctx.stroke();
      } else if (p.type === 'snowball') {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = 'rgba(155, 188, 224, 0.75)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (p.type === 'ring' || p.type === 'bubble') {
        ctx.strokeStyle = isNight ? 'rgba(216, 155, 194, 0.8)' : 'rgba(130, 175, 230, 0.85)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.type === 'sparkle') {
        ctx.fillStyle = p.color || '#ffd97d';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'note') {
        ctx.fillStyle = p.color || (isNight ? '#f2b8d8' : '#6b84ad');
        ctx.font = '700 13px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.symbol || '♪', p.x, p.y);
      }
      ctx.restore();
    }

    for (const c of creatures) {
      if (isNight) drawNightImp(c);
      else drawDayThought(c);
    }
  }

  function drawBrutalSuit(ctx, r, isNight) {
    if (!isBrutalActive()) return;
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r - 0.5, 0.14 * Math.PI, 0.86 * Math.PI);
    ctx.fillStyle = isNight ? '#161b24' : '#2d3748';
    ctx.fill();

    // Белый воротничок и галстук
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-7, r - 9);
    ctx.lineTo(0, r - 4);
    ctx.lineTo(7, r - 9);
    ctx.lineTo(5, r - 11);
    ctx.lineTo(0, r - 7);
    ctx.lineTo(-5, r - 11);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isNight ? '#ffd166' : '#e05666';
    ctx.beginPath();
    ctx.moveTo(-2, r - 7);
    ctx.lineTo(2, r - 7);
    ctx.lineTo(3, r - 1);
    ctx.lineTo(0, r + 1);
    ctx.lineTo(-3, r - 1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBrutalExtras(ctx, c, r) {
    if (c.behavior === 'br_headbang' || c.packVariant === 'rocker_hair') {
      ctx.save();
      ctx.fillStyle = '#1f242d';
      ctx.beginPath();
      ctx.moveTo(-18, -r + 6);
      ctx.lineTo(-14, -r - 12);
      ctx.lineTo(-6, -r - 5);
      ctx.lineTo(0, -r - 16);
      ctx.lineTo(6, -r - 5);
      ctx.lineTo(14, -r - 12);
      ctx.lineTo(18, -r + 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (c.behavior === 'br_shades' || c.packVariant === 'shades_agent') {
      const drop = c.behavior === 'br_shades' ? Math.min(1, c.actionElapsed * 3.5) : 1;
      const sy = -10 + drop * 23;
      ctx.save();
      ctx.fillStyle = '#0f141c';
      ctx.beginPath();
      ctx.roundRect(-15, sy - 4, 13, 8, 2);
      ctx.roundRect(2, sy - 4, 13, 8, 2);
      ctx.fill();
      ctx.strokeStyle = '#0f141c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-2, sy - 1); ctx.lineTo(2, sy - 1);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-12, sy - 2); ctx.lineTo(-9, sy + 1);
      ctx.moveTo(5, sy - 2); ctx.lineTo(8, sy + 1);
      ctx.stroke();
      ctx.restore();
    }

    if (c.behavior === 'br_rockon') {
      ctx.save();
      ctx.translate(c.facing * (r + 8), 2);
      ctx.rotate(Math.sin(c.actionElapsed * 13) * 0.25);
      ctx.fillStyle = '#f2c6a0';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-5, -4, 10, 9, 2.5);
      ctx.roundRect(-5, -12, 2.8, 9, 1.4);
      ctx.roundRect(2.2, -12, 2.8, 9, 1.4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (c.behavior === 'br_driving' || c.packVariant === 'driver_pro') {
      ctx.save();
      ctx.translate(c.facing * (r + 6), 6);
      ctx.rotate(Math.sin(c.actionElapsed * 5) * 0.45);
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.moveTo(-9, 0); ctx.lineTo(9, 0);
      ctx.moveTo(0, 0); ctx.lineTo(0, 9);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawDayThought(c) {
    const bobY = Math.sin(c.phase) * 3.5;
    const drawX = c.x;
    const drawY = c.y + bobY + c.hopOffset;
    const r = c.radius;
    const isDropTarget = dropTargetId === c.id;
    const isBrutal = isBrutalActive();
    const isGirls = isGirlsActive();

    ctx.save();
    ctx.translate(drawX, drawY);

    if (c.hasChildren || isDropTarget) {
      ctx.save();
      ctx.rotate(c.phase * (isDropTarget ? 1.2 : 0.25));
      ctx.strokeStyle = isDropTarget ? '#e06377' : 'rgba(82, 108, 152, 0.72)';
      ctx.lineWidth = isDropTarget ? 2.8 : 2.1;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, r + (isDropTarget ? 13 : 9), 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    ctx.rotate(c.spinAngle);

    if (c.behavior === 'flutter') {
      const flap = Math.sin(c.actionElapsed * 22) * 0.35;
      ctx.fillStyle = isGirls ? 'rgba(255, 224, 240, 0.92)' : 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.ellipse(-r - 5, -2, 10, 5.5, -0.3 + flap, 0, Math.PI * 2);
      ctx.ellipse(r + 5, -2, 10, 5.5, 0.3 - flap, 0, Math.PI * 2);
      ctx.fill();
    }

    if (c.behavior === 'walk') {
      const step = Math.sin(c.legPhase) * 4.5;
      ctx.strokeStyle = isBrutal ? '#3d526b' : '#7b8ca8';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-7, r - 2); ctx.lineTo(-7 + step, r + 7);
      ctx.moveTo(7, r - 2); ctx.lineTo(7 - step, r + 7);
      ctx.stroke();
    }

    ctx.save();
    ctx.scale(c.squashX, c.squashY);

    const glow = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r + 14);
    glow.addColorStop(0, isGirls ? 'rgba(255, 214, 236, 0.9)' : 'rgba(255, 255, 255, 0.85)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r + 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isBrutal ? '#f4f7fa' : isGirls ? '#fff8fc' : '#ffffff';
    ctx.strokeStyle = isBrutal ? 'rgba(61, 82, 107, 0.65)' : isGirls ? 'rgba(217, 98, 152, 0.5)' : 'rgba(130, 152, 184, 0.42)';
    ctx.lineWidth = isBrutal ? 2.1 : 1.6;
    ctx.beginPath();
    if (isBrutal) ctx.roundRect(-r, -r, r * 2, r * 2, 22);
    else ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawBrutalSuit(ctx, r, false);
    drawDayFace(c, r);

    ctx.restore();

    if (isNewYearActive()) {
      ctx.save();
      ctx.rotate(-0.18);
      ctx.fillStyle = '#e85a71';
      ctx.beginPath();
      ctx.moveTo(-16, -r + 5);
      ctx.quadraticCurveTo(-4, -r - 20, 15, -r - 11);
      ctx.quadraticCurveTo(10, -r - 1, 16, -r + 5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-18, -r + 1, 36, 7, 3.5);
      ctx.arc(16, -r - 10, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (isGirls && c.behavior !== 'crown') {
      // Бантик For Girls Only
      ctx.save();
      ctx.translate(15, -r + 5);
      ctx.rotate(0.32);
      ctx.fillStyle = '#ff8ec4';
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(-8, -5); ctx.lineTo(-8, 5); ctx.closePath();
      ctx.moveTo(0, 0); ctx.lineTo(8, -5); ctx.lineTo(8, 5); ctx.closePath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (c.behavior === 'crown') {
      ctx.fillStyle = '#ffd666';
      ctx.strokeStyle = '#d9a73b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-11, -r + 2);
      ctx.lineTo(-8, -r - 10);
      ctx.lineTo(-3, -r - 4);
      ctx.lineTo(0, -r - 13);
      ctx.lineTo(3, -r - 4);
      ctx.lineTo(8, -r - 10);
      ctx.lineTo(11, -r + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (c.behavior === 'meditate') {
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.9)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, -r - 9, 13, 3.8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (c.behavior === 'wave' || c.behavior === 'group_hug' || c.behavior === 'self_hug') {
      const waveY = c.behavior === 'wave' ? Math.sin(c.actionElapsed * 10) * 4 : 4;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = 'rgba(130, 150, 180, 0.6)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(c.facing * (r + 5), waveY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    drawBrutalExtras(ctx, c, r);
    drawNewYearProps(c, r);
    ctx.restore();

    if (c.domEl) {
      const iconY = drawY - 5 * c.squashY;
      c.domEl.style.transform = `translate3d(${drawX.toFixed(1)}px, ${iconY.toFixed(1)}px, 0) rotate(${c.spinAngle.toFixed(3)}rad) scale(${c.squashX.toFixed(3)}, ${c.squashY.toFixed(3)})`;
    }
  }

  function drawDayFace(c, r) {
    const eyeY = 14;
    const lookX = (c.behavior === 'look_around' || c.behavior === 'flirt_wink') ? Math.sin(c.actionElapsed * 3.5) * 3 : 0;
    const isHappy = ['hop', 'dance', 'flutter', 'ny_fireworks', 'hearts_shower', 'group_hug', 'sakura_vortex', 'crown'].includes(c.behavior);
    const isSleep = ['sleep_zzz', 'nap_side', 'meditate'].includes(c.behavior) || c.purrTimer > 0 || c.isBlinking;
    const isBrutal = isBrutalActive();

    ctx.fillStyle = '#475569';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';

    if (c.ageStage >= 2) {
      ctx.strokeStyle = 'rgba(120, 134, 156, 0.55)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-15, eyeY - 3); ctx.lineTo(-17, eyeY - 1);
      ctx.moveTo(15, eyeY - 3); ctx.lineTo(17, eyeY - 1);
      ctx.stroke();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.6;
    }

    if (isBrutal) {
      ctx.beginPath();
      ctx.moveTo(-12 + lookX, eyeY - 4); ctx.lineTo(-6 + lookX, eyeY - 2.5);
      ctx.moveTo(12 + lookX, eyeY - 4); ctx.lineTo(6 + lookX, eyeY - 2.5);
      ctx.stroke();
    }

    if (c.behavior === 'flirt_wink' || c.behavior === 'gr_kiss_blow') {
      ctx.beginPath();
      ctx.arc(-8 + lookX, eyeY, 2.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(8 + lookX, eyeY + 0.5, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);
      ctx.stroke();
    } else if (isSleep) {
      ctx.beginPath();
      ctx.arc(-8 + lookX, eyeY, 2.3, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8 + lookX, eyeY, 2.3, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    } else if (isHappy) {
      ctx.beginPath();
      ctx.arc(-8 + lookX, eyeY + 1, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8 + lookX, eyeY + 1, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-8 + lookX, eyeY, 1.9, 0, Math.PI * 2);
      ctx.arc(8 + lookX, eyeY, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    const blushAlpha = (c.purrTimer > 0 || c.behavior === 'flirt_wink' || isGirlsActive()) ? 0.65 : 0.44;
    ctx.fillStyle = `rgba(244, 154, 178, ${blushAlpha})`;
    ctx.beginPath();
    ctx.ellipse(-13 + lookX, eyeY + 1.5, 3, 1.7, 0, 0, Math.PI * 2);
    ctx.ellipse(13 + lookX, eyeY + 1.5, 3, 1.7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (c.ageStage >= 1) {
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lookX, eyeY + 2.5);
      ctx.quadraticCurveTo(-3.5 + lookX, eyeY + 1.5, -6 + lookX, eyeY + 3.5);
      ctx.moveTo(lookX, eyeY + 2.5);
      ctx.quadraticCurveTo(3.5 + lookX, eyeY + 1.5, 6 + lookX, eyeY + 3.5);
      ctx.stroke();
    }

    if (c.ageStage >= 2) {
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.7)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-7 + lookX, eyeY + 4);
      ctx.quadraticCurveTo(lookX, eyeY + 15, 7 + lookX, eyeY + 4);
      ctx.quadraticCurveTo(lookX, eyeY + 6, -7 + lookX, eyeY + 4);
      ctx.fill();
      ctx.stroke();
    } else if (['yawn', 'whistle', 'ny_cocoa', 'br_espresso'].includes(c.behavior)) {
      ctx.beginPath();
      ctx.arc(lookX, eyeY + 2.5, 1.8, 0, Math.PI * 2);
      ctx.stroke();
    } else if (c.behavior === 'gr_kiss_blow') {
      ctx.fillStyle = '#ff6b9d';
      ctx.beginPath();
      ctx.arc(lookX, eyeY + 2.5, 2.1, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(lookX, eyeY + 1.2, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }

  function drawNightImp(c) {
    const bobY = Math.sin(c.phase) * 3.5;
    const drawX = c.x;
    const drawY = c.y + bobY + c.hopOffset;
    const r = c.radius;
    const accent = c.tint || '#e3a1cc';
    const isBrutal = isBrutalActive();
    const isGirls = isGirlsActive();

    ctx.save();
    ctx.translate(drawX, drawY);
    ctx.rotate(c.spinAngle);

    // Хвостик
    ctx.save();
    const tailWag = Math.sin(c.tailPhase) * 0.28;
    ctx.scale(-c.facing, 1);
    ctx.rotate(tailWag);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(r - 3, 8);
    ctx.quadraticCurveTo(r + 16, 4, r + 18, -8);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.beginPath();
    if (isGirls) {
      ctx.arc(r + 18, -9, 4.5, 0, Math.PI * 2);
    } else {
      ctx.moveTo(r + 18, -13); ctx.lineTo(r + 23, -6); ctx.lineTo(r + 18, -4); ctx.lineTo(r + 13, -6);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    if (c.behavior === 'flutter') {
      const flap = Math.sin(c.actionElapsed * 22) * 0.38;
      ctx.fillStyle = isGirls ? 'rgba(255, 165, 208, 0.78)' : 'rgba(185, 154, 230, 0.72)';
      ctx.beginPath();
      ctx.ellipse(-r - 6, -3, 11, 5.5, -0.35 + flap, 0, Math.PI * 2);
      ctx.ellipse(r + 6, -3, 11, 5.5, 0.35 - flap, 0, Math.PI * 2);
      ctx.fill();
    }

    if (c.behavior === 'walk') {
      const step = Math.sin(c.legPhase) * 4.5;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-7, r - 2); ctx.lineTo(-7 + step, r + 7);
      ctx.moveTo(7, r - 2); ctx.lineTo(7 - step, r + 7);
      ctx.stroke();
    }

    ctx.save();
    ctx.scale(c.squashX, c.squashY);

    // Рожки / атрибуты
    ctx.save();
    ctx.fillStyle = accent;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1;
    if (c.packVariant === 'reindeer') {
      ctx.strokeStyle = '#d99b66';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-11, -r + 3); ctx.lineTo(-18, -r - 14);
      ctx.moveTo(11, -r + 3); ctx.lineTo(18, -r - 14);
      ctx.stroke();
    } else if (c.packVariant === 'tiara_fairy' || c.behavior === 'crown') {
      ctx.fillStyle = '#ffd666';
      ctx.beginPath();
      ctx.moveTo(-10, -r + 2); ctx.lineTo(-7, -r - 9); ctx.lineTo(0, -r - 13); ctx.lineTo(7, -r - 9); ctx.lineTo(10, -r + 2);
      ctx.closePath();
      ctx.fill();
    } else if (c.hornStyle === 'straight') {
      ctx.beginPath();
      ctx.moveTo(-14, -r + 5); ctx.lineTo(-21, -r - 12); ctx.lineTo(-9, -r + 2); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(14, -r + 5); ctx.lineTo(21, -r - 12); ctx.lineTo(9, -r + 2); ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(-14, -r + 5); ctx.quadraticCurveTo(-22, -r - 12, -25, -r - 8); ctx.quadraticCurveTo(-24, -r + 1, -19, -r + 9); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(14, -r + 5); ctx.quadraticCurveTo(22, -r - 12, 25, -r - 8); ctx.quadraticCurveTo(24, -r + 1, 19, -r + 9); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    const bodyGrad = ctx.createRadialGradient(-8, -10, 4, 0, 0, r);
    bodyGrad.addColorStop(0, isBrutal ? '#2b3342' : '#363f5c');
    bodyGrad.addColorStop(1, isBrutal ? '#141820' : '#202638');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = accent;
    ctx.lineWidth = isBrutal ? 2.1 : 1.7;
    ctx.beginPath();
    if (isBrutal) ctx.roundRect(-r, -r, r * 2, r * 2, 22);
    else ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawBrutalSuit(ctx, r, true);
    drawNightFace(c);

    ctx.restore();

    if (c.behavior === 'meditate') {
      ctx.strokeStyle = 'rgba(255, 209, 102, 0.9)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, -r - 9, 13, 3.8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    drawBrutalExtras(ctx, c, r);
    drawNewYearProps(c, r);
    ctx.restore();

    if (c.domEl) {
      const iconY = drawY - 5 * c.squashY;
      c.domEl.style.transform = `translate3d(${drawX.toFixed(1)}px, ${iconY.toFixed(1)}px, 0) rotate(${c.spinAngle.toFixed(3)}rad) scale(${c.squashX.toFixed(3)}, ${c.squashY.toFixed(3)})`;
    }
  }

  function drawNightFace(c) {
    const eyeY = 14;
    const lookX = (c.behavior === 'look_around' || c.behavior === 'flirt_wink') ? Math.sin(c.actionElapsed * 3.5) * 3 : 0;
    const isHappy = ['hop', 'dance', 'flutter', 'ny_fireworks', 'hearts_shower', 'group_hug', 'sakura_vortex', 'crown'].includes(c.behavior);
    const isSleep = ['sleep_zzz', 'meditate'].includes(c.behavior) || c.purrTimer > 0 || c.isBlinking;

    ctx.fillStyle = '#eef2ff';
    ctx.strokeStyle = '#eef2ff';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';

    if (isSleep) {
      ctx.beginPath();
      ctx.arc(-8 + lookX, eyeY, 2.3, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8 + lookX, eyeY, 2.3, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    } else if (c.behavior === 'wink_grin' || c.behavior === 'flirt_wink' || c.behavior === 'gr_kiss_blow') {
      ctx.beginPath();
      ctx.arc(-8, eyeY, 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(5.5, eyeY); ctx.lineTo(10.5, eyeY);
      ctx.stroke();
    } else if (isHappy) {
      ctx.beginPath();
      ctx.arc(-8 + lookX, eyeY + 1, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8 + lookX, eyeY + 1, 2.3, 1.1 * Math.PI, 1.9 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-8 + lookX, eyeY, 1.9, 0, Math.PI * 2);
      ctx.arc(8 + lookX, eyeY, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(lookX, eyeY + 1.2, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    if (c.behavior === 'tongue_tease') {
      ctx.fillStyle = '#f27999';
      ctx.beginPath();
      ctx.arc(lookX, eyeY + 4.2, 2.1, 0, Math.PI);
      ctx.fill();
    }

    const blushAlpha = (c.purrTimer > 0 || c.behavior === 'purr_blush' || c.behavior === 'flirt_wink') ? 0.65 : 0.42;
    ctx.fillStyle = `rgba(238, 138, 182, ${blushAlpha})`;
    ctx.beginPath();
    ctx.ellipse(-12 + lookX, eyeY + 1.8, 2.8, 1.6, 0, 0, Math.PI * 2);
    ctx.ellipse(12 + lookX, eyeY + 1.8, 2.8, 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawNewYearProps(c, r) {
    if (c.behavior === 'ny_sledding') {
      ctx.save();
      ctx.strokeStyle = '#d49a6a';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-22, r + 5); ctx.lineTo(22, r + 5);
      ctx.quadraticCurveTo(28, r + 5, 27, r - 2);
      ctx.stroke();
      ctx.restore();
    } else if (c.behavior === 'ny_candycane') {
      ctx.save();
      ctx.translate(c.facing * (r + 7), 4);
      ctx.rotate(Math.sin(c.actionElapsed * 6) * 0.35);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 12); ctx.lineTo(0, -8); ctx.arc(4, -8, 4, Math.PI, 0);
      ctx.stroke();
      ctx.strokeStyle = '#f26b84';
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    } else if (c.behavior === 'ny_sparkler') {
      ctx.save();
      ctx.strokeStyle = '#a0aec0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(c.facing * (r - 2), 4);
      ctx.lineTo(c.facing * 26, -16 + Math.sin(c.actionElapsed * 8) * 5);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Жесты: тап, перетаскивание (в т.ч. внутрь другой мысли), поглаживание
  let activePointerId = null;
  let draggedCreature = null;
  let lastMoveX = 0;
  let lastMoveY = 0;
  let moveDistance = 0;
  let rubScore = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (activePointerId !== null) return;
    activePointerId = e.pointerId;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    lastMoveX = px;
    lastMoveY = py;
    moveDistance = 0;
    rubScore = 0;
    dropTargetId = null;

    let hit = null;
    let bestDist = 48;
    for (let i = creatures.length - 1; i >= 0; i--) {
      const d = Math.hypot(creatures[i].x - px, creatures[i].y - py);
      if (d < bestDist) {
        bestDist = d;
        hit = creatures[i];
      }
    }

    if (hit) {
      draggedCreature = hit;
      hit.isDragging = true;
      hit.squashX = 1.12;
      hit.squashY = 0.9;
    } else {
      ripples.push({ x: px, y: py, r: 8, alpha: 0.7 });
      playAsmrSound('tap');
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== activePointerId || !draggedCreature) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const stepDist = Math.hypot(px - lastMoveX, py - lastMoveY);
    moveDistance += stepDist;
    lastMoveX = px;
    lastMoveY = py;

    const distFromCenter = Math.hypot(px - draggedCreature.x, py - draggedCreature.y);
    if (distFromCenter < 38 && moveDistance < 90) {
      rubScore += stepDist;
      if (rubScore > 42) {
        rubScore = 0;
        draggedCreature.purrTimer = 1.8;
        draggedCreature.squashX = 1.14;
        draggedCreature.squashY = 0.88;
        if (state.mode === 'day') {
          const th = findThoughtById(getActiveDaySpace().thoughts, draggedCreature.id);
          if (th) { touchThought(th); saveState(); }
        }
        playAsmrSound('purr');
      }
    } else {
      draggedCreature.x = Math.max(58, Math.min(width - 58, px));
      draggedCreature.y = Math.max(115, Math.min(height - 115, py));

      dropTargetId = null;
      if (state.mode === 'day') {
        for (const other of creatures) {
          if (other.id !== draggedCreature.id && Math.hypot(other.x - draggedCreature.x, other.y - draggedCreature.y) < 46) {
            dropTargetId = other.id;
            break;
          }
        }
      }
    }
  });

  function endPointer(e) {
    if (e.pointerId !== activePointerId) return;
    if (draggedCreature) {
      const c = draggedCreature;
      c.isDragging = false;
      draggedCreature = null;

      if (state.mode === 'day' && dropTargetId && moveDistance >= 14) {
        const targetId = dropTargetId;
        dropTargetId = null;
        const space = getActiveDaySpace();
        const movingThought = findThoughtById(space.thoughts, c.id);
        const targetThought = findThoughtById(space.thoughts, targetId);
        if (movingThought && targetThought && movingThought.id !== targetThought.id) {
          removeThoughtById(space.thoughts, movingThought.id);
          if (!Array.isArray(targetThought.children)) targetThought.children = [];
          targetThought.children.push(movingThought);
          touchThought(targetThought);
          saveState();
          spawnSmokePuff(c.x, c.y, 8);
          playAsmrSound('spawn');
          syncCreaturesWithState();
          showToast(`Перенесено в «${targetThought.title}» ✦`);
        }
      } else if (moveDistance < 10) {
        dropTargetId = null;
        playAsmrSound('tap');
        if (state.mode === 'day') openThoughtViewModal(c.id);
        else openImpViewModal(c.id);
      } else {
        dropTargetId = null;
      }
    }
    activePointerId = null;
  }

  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  // Синхронизация темы и нижнего бордюра iOS
  function applyVisualTheme() {
    const isNight = state.mode === 'night';
    const theme = isNight ? state.night.theme : state.day.theme;
    document.body.setAttribute('data-mode', state.mode);
    document.body.setAttribute('data-theme', theme);

    document.getElementById('sunIconSvg').style.display = isNight ? 'none' : 'block';
    document.getElementById('moonIconSvg').style.display = isNight ? 'block' : 'none';

    const edgeColors = {
      day: {
        morning: '#d6dfec',
        golden: '#e5d8c0',
        rose: '#e6cfd9',
        frost_ny: '#c5daf0',
        brutal_steel: '#bcc6d4',
        lawn_day: '#bfe0b8',
        girls_sakura: '#f4c8de'
      },
      night: {
        midnight: '#090b10',
        graphite: '#0c0b0a',
        plum: '#0e080c',
        pine_ny: '#060f14',
        brutal_obsidian: '#07090c',
        lawn_night: '#060f0c',
        girls_velvet: '#11070e'
      }
    };
    const edgeColor = (edgeColors[state.mode] && edgeColors[state.mode][theme]) || (isNight ? '#090b10' : '#d6dfec');
    document.documentElement.style.backgroundColor = edgeColor;
    document.body.style.backgroundColor = edgeColor;
    const metaTheme = document.getElementById('metaThemeColor');
    if (metaTheme) metaTheme.setAttribute('content', edgeColor);
  }

  function renderTopHeader() {
    const strip = document.getElementById('spacesStrip');
    const prefixEl = document.getElementById('worldPrefix');
    const titleEl = document.getElementById('worldTitleText');
    const badgeEl = document.getElementById('worldCountBadge');
    const pencilEl = document.getElementById('worldEditPencil');
    strip.innerHTML = '';

    if (state.mode === 'day') {
      prefixEl.style.display = 'none';
      badgeEl.style.display = 'none';
      pencilEl.style.display = 'none';

      if (dayPath.length > 0) {
        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'glass-circle-btn';
        backBtn.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>';
        backBtn.addEventListener('click', () => {
          dayPath.pop();
          playAsmrSound('tap');
          renderTopHeader();
          syncCreaturesWithState();
        });
        strip.appendChild(backBtn);

        const currentId = dayPath[dayPath.length - 1];
        const th = findThoughtById(getActiveDaySpace().thoughts, currentId);
        titleEl.textContent = (th && th.title) ? th.title : 'Внутренний мир';
      } else {
        const sp = getActiveDaySpace();
        state.day.spaces.forEach((item, index) => {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'space-pill' + (item.id === sp.id ? ' active' : '');
          pill.textContent = String(index + 1);
          pill.addEventListener('click', () => {
            state.day.activeSpaceId = item.id;
            dayPath = [];
            saveState();
            playAsmrSound('tap');
            renderTopHeader();
            syncCreaturesWithState();
          });
          strip.appendChild(pill);
        });

        const addPill = document.createElement('button');
        addPill.type = 'button';
        addPill.className = 'space-pill';
        addPill.textContent = '+';
        addPill.addEventListener('click', () => {
          const num = state.day.spaces.length + 1;
          const newSp = { id: `space_${Date.now()}`, name: `Пространство ${num}`, thoughts: [] };
          state.day.spaces.push(newSp);
          state.day.activeSpaceId = newSp.id;
          dayPath = [];
          saveState();
          playAsmrSound('spawn');
          renderTopHeader();
          syncCreaturesWithState();
        });
        strip.appendChild(addPill);

        titleEl.textContent = sp.name;
      }
    } else {
      const w = getActiveNightWorld();
      prefixEl.style.display = 'inline';
      badgeEl.style.display = 'inline-block';
      pencilEl.style.display = 'inline-flex';
      badgeEl.textContent = String(w.imps.length);
      titleEl.textContent = w.habit;

      state.night.worlds.forEach((item, index) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'space-pill' + (item.id === w.id ? ' active' : '');
        pill.textContent = String(index + 1);
        pill.addEventListener('click', () => {
          state.night.activeWorldId = item.id;
          saveState();
          playAsmrSound('tap');
          renderTopHeader();
          syncCreaturesWithState();
        });
        strip.appendChild(pill);
      });

      const addNightPill = document.createElement('button');
      addNightPill.type = 'button';
      addNightPill.className = 'space-pill';
      addNightPill.textContent = '+';
      addNightPill.addEventListener('click', () => openNightWorldModal('create'));
      strip.appendChild(addNightPill);
    }
  }

  document.getElementById('worldCloudPill').addEventListener('click', () => {
    if (state.mode === 'night') openNightWorldModal('rename');
    else openRenameDayModal();
  });

  document.getElementById('modeToggleBtn').addEventListener('click', () => {
    state.mode = state.mode === 'day' ? 'night' : 'day';
    saveState();
    playAsmrSound('tap');
    if (isLawnActive()) resetLawnEcosystem();
    applyVisualTheme();
    renderTopHeader();
    syncCreaturesWithState();

    if (state.mode === 'night') {
      try {
        if (!localStorage.getItem(ONBOARD_NIGHT_KEY)) {
          openOnboarding('night');
        }
      } catch (e) {}
    }
  });

  document.getElementById('mainPlusBtn').addEventListener('click', () => {
    if (state.mode === 'day') {
      openThoughtFormModal('create');
    } else {
      const w = getActiveNightWorld();
      const imp = makeRandomImpData();
      w.imps.push(imp);
      state.night.historyLog.push({
        id: imp.id,
        worldId: w.id,
        habit: w.habit,
        stickerId: imp.stickerId,
        tint: imp.tint,
        packLabel: imp.packLabel || '',
        dateKey: getLocalDateKey(imp.createdAt),
        createdAt: imp.createdAt
      });
      saveState();
      playAsmrSound('spawn');
      renderTopHeader();
      syncCreaturesWithState(imp.id);
    }
  });

  // Форма дневной мысли
  const thoughtFormModal = document.getElementById('thoughtFormModal');
  const customEmojiInput = document.getElementById('customEmojiInput');
  const thoughtTitleInput = document.getElementById('thoughtTitleInput');
  const thoughtNoteInput = document.getElementById('thoughtNoteInput');
  let selectedCatId = 'nature';
  let selectedStickerId = 'd_sprout';
  let editingThoughtId = null;

  function renderDayStickerPicker() {
    const tabsEl = document.getElementById('dayCatTabs');
    const gridEl = document.getElementById('dayStickerGrid');
    tabsEl.innerHTML = '';
    gridEl.innerHTML = '';

    const cats = getAvailableDayCategories();
    if (!cats.some((c) => c.id === selectedCatId)) selectedCatId = cats[0].id;

    cats.forEach((cat) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'cat-tab' + (cat.id === selectedCatId ? ' active' : '');
      tab.textContent = cat.label;
      tab.addEventListener('click', () => {
        selectedCatId = cat.id;
        renderDayStickerPicker();
      });
      tabsEl.appendChild(tab);
    });

    const currentCat = cats.find((c) => c.id === selectedCatId) || cats[0];
    currentCat.stickers.forEach((st) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      const isSelected = !customEmojiInput.value.trim() && st.id === selectedStickerId;
      cell.className = 'sticker-cell' + (isSelected ? ' selected' : '');
      cell.innerHTML = st.svg;
      cell.addEventListener('click', () => {
        selectedStickerId = st.id;
        customEmojiInput.value = '';
        renderDayStickerPicker();
      });
      gridEl.appendChild(cell);
    });
  }

  customEmojiInput.addEventListener('input', renderDayStickerPicker);

  function openThoughtFormModal(mode, targetId) {
    editingThoughtId = mode === 'edit' ? targetId : null;
    const cats = getAvailableDayCategories();
    if (mode === 'edit' && targetId) {
      const th = findThoughtById(getActiveDaySpace().thoughts, targetId);
      if (!th) return;
      touchThought(th);
      document.getElementById('thoughtFormHeading').textContent = 'Изменить мысль';
      document.getElementById('saveThoughtBtn').textContent = 'Сохранить';
      thoughtTitleInput.value = th.title || '';
      thoughtNoteInput.value = th.note || '';
      customEmojiInput.value = th.emoji || '';
      selectedStickerId = th.stickerId || ALL_DAY_STICKERS[0].id;
      selectedCatId = cats[0].id;
      cats.forEach((c) => {
        if (c.stickers.some((s) => s.id === selectedStickerId)) selectedCatId = c.id;
      });
    } else {
      document.getElementById('thoughtFormHeading').textContent = 'Новая мысль';
      document.getElementById('saveThoughtBtn').textContent = 'Поселить в тумане';
      thoughtTitleInput.value = '';
      thoughtNoteInput.value = '';
      customEmojiInput.value = '';
      selectedCatId = cats[0].id;
      selectedStickerId = cats[0].stickers[0].id;
    }
    renderDayStickerPicker();
    thoughtFormModal.classList.add('open');
  }

  document.getElementById('closeThoughtFormModal').addEventListener('click', () => thoughtFormModal.classList.remove('open'));
  thoughtFormModal.addEventListener('click', (e) => { if (e.target === thoughtFormModal) thoughtFormModal.classList.remove('open'); });

  document.getElementById('saveThoughtBtn').addEventListener('click', () => {
    const title = thoughtTitleInput.value.trim() || 'Тихая мысль';
    const note = thoughtNoteInput.value.trim();
    const emoji = customEmojiInput.value.trim();
    const now = Date.now();

    if (editingThoughtId) {
      const th = findThoughtById(getActiveDaySpace().thoughts, editingThoughtId);
      if (th) {
        th.title = title;
        th.note = note;
        th.emoji = emoji;
        th.stickerId = selectedStickerId;
        touchThought(th);
      }
      saveState();
      thoughtFormModal.classList.remove('open');
      playAsmrSound('tap');
      renderTopHeader();
      syncCreaturesWithState();
    } else {
      const newThought = {
        id: `th_${now}_${Math.random().toString(36).slice(2, 6)}`,
        stickerId: selectedStickerId,
        emoji,
        title,
        note,
        createdAt: now,
        lastInteractedAt: now,
        children: []
      };
      getCurrentDayThoughtList().push(newThought);
      saveState();
      thoughtFormModal.classList.remove('open');
      playAsmrSound('spawn');
      syncCreaturesWithState(newThought.id);
    }
  });

  // Просмотр дневной мысли + защита от случайного удаления
  const thoughtViewModal = document.getElementById('thoughtViewModal');
  const dissolveThoughtBtn = document.getElementById('dissolveThoughtBtn');
  let viewingThoughtId = null;
  let confirmDissolveThought = false;
  let confirmThoughtTimer = null;

  function resetThoughtDeleteConfirm() {
    confirmDissolveThought = false;
    clearTimeout(confirmThoughtTimer);
    dissolveThoughtBtn.textContent = 'Развеять';
    dissolveThoughtBtn.classList.remove('confirming');
  }

  function openThoughtViewModal(id) {
    const th = findThoughtById(getActiveDaySpace().thoughts, id);
    if (!th) return;
    const prevAge = getThoughtAgeStage(th);
    touchThought(th);
    saveState();

    viewingThoughtId = th.id;
    resetThoughtDeleteConfirm();
    renderAnyIconToElement(document.getElementById('viewThoughtIcon'), th);
    document.getElementById('viewThoughtTitle').textContent = th.title || 'Без названия';

    const ageEl = document.getElementById('viewThoughtAge');
    if (prevAge >= 2) {
      ageEl.textContent = 'Мудрая мысль • скучала с бородкой';
      ageEl.style.display = 'inline-block';
    } else if (prevAge === 1) {
      ageEl.textContent = 'Отрастила усики без внимания';
      ageEl.style.display = 'inline-block';
    } else {
      ageEl.style.display = 'none';
    }

    const noteEl = document.getElementById('viewThoughtNote');
    if (th.note && th.note.trim()) {
      noteEl.textContent = th.note.trim();
      noteEl.style.display = 'block';
    } else {
      noteEl.style.display = 'none';
    }
    thoughtViewModal.classList.add('open');
  }

  document.getElementById('closeThoughtViewModal').addEventListener('click', () => thoughtViewModal.classList.remove('open'));
  thoughtViewModal.addEventListener('click', (e) => { if (e.target === thoughtViewModal) thoughtViewModal.classList.remove('open'); });

  document.getElementById('enterWorldBtn').addEventListener('click', () => {
    if (!viewingThoughtId) return;
    dayPath.push(viewingThoughtId);
    thoughtViewModal.classList.remove('open');
    playAsmrSound('tap');
    renderTopHeader();
    syncCreaturesWithState();
  });

  document.getElementById('editThoughtBtn').addEventListener('click', () => {
    if (!viewingThoughtId) return;
    const id = viewingThoughtId;
    thoughtViewModal.classList.remove('open');
    openThoughtFormModal('edit', id);
  });

  dissolveThoughtBtn.addEventListener('click', () => {
    if (!viewingThoughtId) return;
    if (!confirmDissolveThought) {
      confirmDissolveThought = true;
      dissolveThoughtBtn.textContent = 'Точно?';
      dissolveThoughtBtn.classList.add('confirming');
      clearTimeout(confirmThoughtTimer);
      confirmThoughtTimer = setTimeout(resetThoughtDeleteConfirm, 3000);
      return;
    }
    const space = getActiveDaySpace();
    const th = findThoughtById(space.thoughts, viewingThoughtId);
    if (th) {
      lastDeletedBackup = {
        mode: 'day',
        spaceId: space.id,
        path: [...dayPath],
        item: JSON.parse(JSON.stringify(th))
      };
    }
    const c = creatures.find((item) => item.id === viewingThoughtId);
    if (c) spawnSmokePuff(c.x, c.y, 10);
    removeThoughtById(space.thoughts, viewingThoughtId);
    saveState();
    thoughtViewModal.classList.remove('open');
    playAsmrSound('dissolve');
    syncCreaturesWithState();
    showToast('Мысль развеяна', true);
  });

  // Ночные миры привычек
  const nightWorldModal = document.getElementById('nightWorldModal');
  const nightHabitInput = document.getElementById('nightHabitInput');
  let nightModalMode = 'create';

  function renderNightHabitChips() {
    const wrap = document.getElementById('nightHabitChips');
    let base = ['тревожусь', 'откладываю дела', 'трачу импульсивно', 'залипаю в телефон', 'ем сладкое на стрессе'];
    if (isBrutalActive()) {
      base = ['прокрастинирую', 'не выспался', 'залипаю в новости', 'переработал', 'сорвался с режима', ...base];
    }
    if (isGirlsActive()) {
      base = ['покупаю лишнюю косметику', 'переживаю по пустякам', 'поздно ложусь спать', 'ем десерты на стрессе', ...base];
    }
    wrap.innerHTML = base.map((h) => `<span class="habit-chip" data-habit="${h}">${h}</span>`).join('');
    wrap.querySelectorAll('.habit-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        nightHabitInput.value = chip.getAttribute('data-habit') || '';
      });
    });
  }

  function openNightWorldModal(mode = 'create') {
    nightModalMode = mode;
    renderNightHabitChips();
    if (nightModalMode === 'rename') {
      document.getElementById('nightWorldModalTitle').textContent = 'Изменить привычку';
      nightHabitInput.value = getActiveNightWorld().habit;
    } else {
      document.getElementById('nightWorldModalTitle').textContent = 'Новый мир привычки';
      nightHabitInput.value = '';
    }
    nightWorldModal.classList.add('open');
  }

  document.getElementById('closeNightWorldModal').addEventListener('click', () => nightWorldModal.classList.remove('open'));
  nightWorldModal.addEventListener('click', (e) => { if (e.target === nightWorldModal) nightWorldModal.classList.remove('open'); });

  document.getElementById('saveNightWorldBtn').addEventListener('click', () => {
    const habit = nightHabitInput.value.trim() || 'тревожусь';
    if (nightModalMode === 'rename') {
      getActiveNightWorld().habit = habit;
    } else {
      const nw = { id: `nworld_${Date.now()}`, habit, imps: [] };
      state.night.worlds.push(nw);
      state.night.activeWorldId = nw.id;
    }
    saveState();
    nightWorldModal.classList.remove('open');
    playAsmrSound('spawn');
    renderTopHeader();
    syncCreaturesWithState();
  });

  // Просмотр шалости + защита от случайного удаления
  const impViewModal = document.getElementById('impViewModal');
  const dissolveImpBtn = document.getElementById('dissolveImpBtn');
  let viewingImpId = null;
  let confirmDissolveImp = false;
  let confirmImpTimer = null;

  function resetImpDeleteConfirm() {
    confirmDissolveImp = false;
    clearTimeout(confirmImpTimer);
    dissolveImpBtn.textContent = 'Развеять';
    dissolveImpBtn.classList.remove('confirming');
  }

  function openImpViewModal(impId) {
    const imp = getActiveNightWorld().imps.find((item) => item.id === impId);
    if (!imp) return;
    viewingImpId = imp.id;
    resetImpDeleteConfirm();
    renderAnyIconToElement(document.getElementById('viewImpIcon'), imp);
    const label = imp.packLabel || imp.nyLabel;
    const prefix = label ? `${label} • ` : '';
    document.getElementById('viewImpTime').textContent = prefix + formatBirthTime(imp.createdAt);
    impViewModal.classList.add('open');
  }

  document.getElementById('closeImpViewModal').addEventListener('click', () => impViewModal.classList.remove('open'));
  impViewModal.addEventListener('click', (e) => { if (e.target === impViewModal) impViewModal.classList.remove('open'); });

  dissolveImpBtn.addEventListener('click', () => {
    if (!viewingImpId) return;
    if (!confirmDissolveImp) {
      confirmDissolveImp = true;
      dissolveImpBtn.textContent = 'Точно развеять?';
      dissolveImpBtn.classList.add('confirming');
      clearTimeout(confirmImpTimer);
      confirmImpTimer = setTimeout(resetImpDeleteConfirm, 3000);
      return;
    }
    const w = getActiveNightWorld();
    const impObj = w.imps.find((item) => item.id === viewingImpId);
    const histObj = state.night.historyLog.find((h) => h.id === viewingImpId);
    if (impObj) {
      lastDeletedBackup = {
        mode: 'night',
        worldId: w.id,
        item: JSON.parse(JSON.stringify(impObj)),
        historyItem: histObj ? JSON.parse(JSON.stringify(histObj)) : null
      };
    }
    const c = creatures.find((item) => item.id === viewingImpId);
    if (c) spawnSmokePuff(c.x, c.y, 10, c.tint);
    w.imps = w.imps.filter((item) => item.id !== viewingImpId);
    state.night.historyLog = state.night.historyLog.filter((h) => h.id !== viewingImpId);
    saveState();
    impViewModal.classList.remove('open');
    playAsmrSound('dissolve');
    renderTopHeader();
    syncCreaturesWithState();
    showToast('Шалость развеяна', true);
  });

  // Переименование дневного мира
  const renameDayModal = document.getElementById('renameDayModal');
  const renameDayInput = document.getElementById('renameDayInput');

  function openRenameDayModal() {
    if (dayPath.length > 0) {
      const th = findThoughtById(getActiveDaySpace().thoughts, dayPath[dayPath.length - 1]);
      renameDayInput.value = th ? th.title : '';
    } else {
      renameDayInput.value = getActiveDaySpace().name;
    }
    renameDayModal.classList.add('open');
  }

  document.getElementById('closeRenameDayModal').addEventListener('click', () => renameDayModal.classList.remove('open'));
  renameDayModal.addEventListener('click', (e) => { if (e.target === renameDayModal) renameDayModal.classList.remove('open'); });

  document.getElementById('saveRenameDayBtn').addEventListener('click', () => {
    const val = renameDayInput.value.trim();
    if (val) {
      if (dayPath.length > 0) {
        const th = findThoughtById(getActiveDaySpace().thoughts, dayPath[dayPath.length - 1]);
        if (th) th.title = val;
      } else {
        getActiveDaySpace().name = val;
      }
      saveState();
      renderTopHeader();
    }
    renameDayModal.classList.remove('open');
  });

  // Настройки / Магазин / Подсказки
  const settingsModal = document.getElementById('settingsModal');

  function setSettingsTab(tab) {
    const isSettings = tab === 'settings';
    const isShop = tab === 'shop';
    const isHints = tab === 'hints';

    document.getElementById('tabSettingsBtn').classList.toggle('active', isSettings);
    document.getElementById('tabShopBtn').classList.toggle('active', isShop);
    document.getElementById('tabHintsBtn').classList.toggle('active', isHints);

    document.getElementById('settingsPane').style.display = isSettings ? 'block' : 'none';
    document.getElementById('shopPane').style.display = isShop ? 'block' : 'none';
    document.getElementById('hintsPane').style.display = isHints ? 'block' : 'none';

    if (isShop) {
      renderShopUI();
      document.getElementById('settingsModalTitle').textContent = 'Магазин';
    } else if (isHints) {
      document.getElementById('settingsModalTitle').textContent = 'Подсказки';
    } else {
      document.getElementById('settingsModalTitle').textContent = 'Мысли и шалости';
    }
  }

  document.getElementById('tabSettingsBtn').addEventListener('click', () => setSettingsTab('settings'));
  document.getElementById('tabShopBtn').addEventListener('click', () => setSettingsTab('shop'));
  document.getElementById('tabHintsBtn').addEventListener('click', () => setSettingsTab('hints'));

  function renderShopUI() {
    const nyClaimed = !!(state.shop && state.shop.nyClaimed);
    const nyActive = !!(state.shop && state.shop.nyActive);
    document.getElementById('shopClaimBox').style.display = nyClaimed ? 'none' : 'block';
    document.getElementById('shopActiveBox').style.display = nyClaimed ? 'flex' : 'none';
    document.getElementById('nyActiveTogglePill').classList.toggle('on', nyActive);

    const brClaimed = !!(state.shop && state.shop.brutalClaimed);
    const brActive = !!(state.shop && state.shop.brutalActive);
    document.getElementById('brutalClaimBox').style.display = brClaimed ? 'none' : 'block';
    document.getElementById('brutalActiveBox').style.display = brClaimed ? 'flex' : 'none';
    document.getElementById('brutalActiveTogglePill').classList.toggle('on', brActive);

    const lwClaimed = !!(state.shop && state.shop.lawnClaimed);
    const lwActive = !!(state.shop && state.shop.lawnActive);
    document.getElementById('lawnClaimBox').style.display = lwClaimed ? 'none' : 'block';
    document.getElementById('lawnActiveBox').style.display = lwClaimed ? 'flex' : 'none';
    document.getElementById('lawnActiveTogglePill').classList.toggle('on', lwActive);

    const grClaimed = !!(state.shop && state.shop.girlsClaimed);
    const grActive = !!(state.shop && state.shop.girlsActive);
    document.getElementById('girlsClaimBox').style.display = grClaimed ? 'none' : 'block';
    document.getElementById('girlsActiveBox').style.display = grClaimed ? 'flex' : 'none';
    document.getElementById('girlsActiveTogglePill').classList.toggle('on', grActive);
  }

  function toggleNewYearPack(enable) {
    state.shop.nyActive = enable;
    if (enable) {
      state.day.theme = 'frost_ny';
      state.night.theme = 'pine_ny';
    } else {
      if (state.day.theme === 'frost_ny') state.day.theme = 'morning';
      if (state.night.theme === 'pine_ny') state.night.theme = 'midnight';
      resetPackAnimations(NEW_YEAR_BEHAVIORS);
    }
    saveState();
    applyVisualTheme();
    renderThemeCardsInSettings();
    renderShopUI();
    if (enable) creatures.forEach((c) => pickNextBehavior(c));
  }

  function toggleBrutalPack(enable) {
    state.shop.brutalActive = enable;
    if (enable) {
      state.day.theme = 'brutal_steel';
      state.night.theme = 'brutal_obsidian';
    } else {
      if (state.day.theme === 'brutal_steel') state.day.theme = 'morning';
      if (state.night.theme === 'brutal_obsidian') state.night.theme = 'midnight';
      resetPackAnimations(BRUTAL_BEHAVIORS);
    }
    saveState();
    applyVisualTheme();
    renderThemeCardsInSettings();
    renderShopUI();
    if (enable) creatures.forEach((c) => pickNextBehavior(c));
  }

  function toggleLawnPack(enable) {
    state.shop.lawnActive = enable;
    if (enable) {
      state.day.theme = 'lawn_day';
      state.night.theme = 'lawn_night';
      resetLawnEcosystem();
    } else {
      lawnFlora = [];
      lawnCritters = [];
      if (state.day.theme === 'lawn_day') state.day.theme = 'morning';
      if (state.night.theme === 'lawn_night') state.night.theme = 'midnight';
    }
    saveState();
    applyVisualTheme();
    renderThemeCardsInSettings();
    renderShopUI();
  }

  function resetPackAnimations(packBehaviors) {
    const set = new Set(packBehaviors);
    creatures.forEach((c) => {
      if (set.has(c.behavior)) {
        c.partnerId = null;
        setBehavior(c, 'float', 2.5 + Math.random() * 2.5);
      }
    });
  }

  function toggleGirlsPack(enable) {
    state.shop.girlsActive = enable;
    if (enable) {
      state.day.theme = 'girls_sakura';
      state.night.theme = 'girls_velvet';
    } else {
      if (state.day.theme === 'girls_sakura') state.day.theme = 'morning';
      if (state.night.theme === 'girls_velvet') state.night.theme = 'midnight';
      resetPackAnimations(GIRLS_BEHAVIORS);
      for (let i = particles.length - 1; i >= 0; i--) {
        if (particles[i].type === 'sakura' || particles[i].type === 'heart') particles.splice(i, 1);
      }
    }
    saveState();
    applyVisualTheme();
    renderThemeCardsInSettings();
    renderShopUI();
    if (enable) creatures.forEach((c) => pickNextBehavior(c));
  }

  document.getElementById('claimNyPackBtn').addEventListener('click', () => {
    state.shop.nyClaimed = true;
    toggleNewYearPack(true);
    playAsmrSound('spawn');
    spawnFireworkBurst(width * 0.5, height * 0.35);
    showToast('Пак «Новый год» активирован 🎄');
  });

  document.getElementById('nyActiveToggleRow').addEventListener('click', () => {
    const nextVal = !(state.shop && state.shop.nyActive);
    toggleNewYearPack(nextVal);
    playAsmrSound('tap');
    showToast(nextVal ? 'Новогодний режим включён 🎄' : 'Новогодний режим выключен');
  });

  document.getElementById('claimBrutalPackBtn').addEventListener('click', () => {
    state.shop.brutalClaimed = true;
    toggleBrutalPack(true);
    playAsmrSound('spawn');
    showToast('Tiny Brutal Pack активирован 🤘');
  });

  document.getElementById('brutalActiveToggleRow').addEventListener('click', () => {
    const nextVal = !(state.shop && state.shop.brutalActive);
    toggleBrutalPack(nextVal);
    playAsmrSound('tap');
    showToast(nextVal ? 'Tiny Brutal Pack включён 🤘' : 'Tiny Brutal Pack выключен');
  });

  document.getElementById('claimLawnPackBtn').addEventListener('click', () => {
    state.shop.lawnClaimed = true;
    toggleLawnPack(true);
    playAsmrSound('spawn');
    showToast('Локация «Газон» открыта 🌿');
  });

  document.getElementById('lawnActiveToggleRow').addEventListener('click', () => {
    const nextVal = !(state.shop && state.shop.lawnActive);
    toggleLawnPack(nextVal);
    playAsmrSound('tap');
    showToast(nextVal ? 'Живой газон включён 🌿' : 'Живой газон выключен');
  });

  document.getElementById('claimGirlsPackBtn').addEventListener('click', () => {
    state.shop.girlsClaimed = true;
    toggleGirlsPack(true);
    playAsmrSound('spawn');
    for (let i = 0; i < 6; i++) spawnSakuraPetal(width * 0.5, height * 0.4);
    showToast('Пак «For Girls Only» активирован 🌸');
  });

  document.getElementById('girlsActiveToggleRow').addEventListener('click', () => {
    const nextVal = !(state.shop && state.shop.girlsActive);
    toggleGirlsPack(nextVal);
    playAsmrSound('tap');
    showToast(nextVal ? 'Режим For Girls Only включён 🌸' : 'Режим For Girls Only выключен');
  });

  function renderThemeCardsInSettings() {
    const selector = document.getElementById('themeSelector');
    selector.innerHTML = '';
    const isNight = state.mode === 'night';
    const currentTheme = isNight ? state.night.theme : state.day.theme;

    const themes = isNight
      ? [
          { id: 'midnight', name: 'Полночный индиго', bg: 'radial-gradient(#2c3552, #0e111a)' },
          { id: 'graphite', name: 'Тёплый графит', bg: 'radial-gradient(#3d3732, #12100e)' },
          { id: 'plum', name: 'Винный сумрак', bg: 'radial-gradient(#422939, #140b10)' }
        ]
      : [
          { id: 'morning', name: 'Утренний туман', bg: 'radial-gradient(#f7f9fc, #d6dfec)' },
          { id: 'golden', name: 'Золотистая дымка', bg: 'radial-gradient(#fcf9f2, #e5d8c0)' },
          { id: 'rose', name: 'Нежный рассвет', bg: 'radial-gradient(#fcf6f8, #e6cfd9)' }
        ];

    if (state.shop?.nyClaimed) {
      themes.push(isNight
        ? { id: 'pine_ny', name: '🎄 Новогодняя полночь', bg: 'radial-gradient(#1f4754, #060f14)' }
        : { id: 'frost_ny', name: '❄️ Морозное утро', bg: 'radial-gradient(#f4faff, #c5daf0)' });
    }
    if (state.shop?.brutalClaimed) {
      themes.push(isNight
        ? { id: 'brutal_obsidian', name: '🤘 Чёрный обсидиан', bg: 'radial-gradient(#232a35, #07090c)' }
        : { id: 'brutal_steel', name: '💼 Стальной бетон', bg: 'radial-gradient(#edf1f5, #bcc6d4)' });
    }
    if (state.shop?.lawnClaimed) {
      themes.push(isNight
        ? { id: 'lawn_night', name: '🍄 Ночной газон', bg: 'radial-gradient(#1c4236, #060f0c)' }
        : { id: 'lawn_day', name: '🌿 Зелёный газон', bg: 'radial-gradient(#f3faef, #bfe0b8)' });
    }
    if (state.shop?.girlsClaimed) {
      themes.push(isNight
        ? { id: 'girls_velvet', name: '🌸 Розовый бархат', bg: 'radial-gradient(#4a203c, #11070e)' }
        : { id: 'girls_sakura', name: '🌸 Сакура и шёлк', bg: 'radial-gradient(#fff6fa, #f4c8de)' });
    }

    themes.forEach((t) => {
      const card = document.createElement('div');
      card.className = 'theme-card' + (t.id === currentTheme ? ' active' : '');
      card.innerHTML = `<div class="theme-dot" style="background: ${t.bg};"></div><div class="theme-name">${t.name}</div>`;
      card.addEventListener('click', () => {
        if (isNight) state.night.theme = t.id;
        else state.day.theme = t.id;
        saveState();
        applyVisualTheme();
        renderThemeCardsInSettings();
        playAsmrSound('tap');
      });
      selector.appendChild(card);
    });
  }

  document.getElementById('openSettingsBtn').addEventListener('click', () => {
    setSettingsTab('settings');
    document.getElementById('newDaySection').style.display = state.mode === 'night' ? 'block' : 'none';
    document.getElementById('newDayConfirmRow').style.display = 'none';
    document.getElementById('soundTogglePill').classList.toggle('on', state.soundEnabled);
    renderThemeCardsInSettings();
    settingsModal.classList.add('open');
  });

  document.getElementById('closeSettingsModal').addEventListener('click', () => settingsModal.classList.remove('open'));
  settingsModal.addEventListener('click', (e) => { if (e.target === settingsModal) settingsModal.classList.remove('open'); });

  document.getElementById('soundToggleRow').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    document.getElementById('soundTogglePill').classList.toggle('on', state.soundEnabled);
    if (state.soundEnabled) playAsmrSound('tap');
  });

  document.getElementById('renameCurrentSpaceBtn').addEventListener('click', () => {
    settingsModal.classList.remove('open');
    if (state.mode === 'night') openNightWorldModal('rename');
    else openRenameDayModal();
  });

  document.getElementById('deleteCurrentSpaceBtn').addEventListener('click', () => {
    if (state.mode === 'night') {
      if (state.night.worlds.length <= 1) {
        showToast('Нельзя удалить единственный мир');
        return;
      }
      const curNightId = getActiveNightWorld().id;
      state.night.worlds = state.night.worlds.filter((w) => w.id !== curNightId);
      state.night.activeWorldId = state.night.worlds[0].id;
    } else {
      if (dayPath.length > 0) {
        const targetId = dayPath.pop();
        removeThoughtById(getActiveDaySpace().thoughts, targetId);
      } else {
        if (state.day.spaces.length <= 1) {
          showToast('Нельзя удалить единственное пространство');
          return;
        }
        const curDayId = getActiveDaySpace().id;
        state.day.spaces = state.day.spaces.filter((s) => s.id !== curDayId);
        state.day.activeSpaceId = state.day.spaces[0].id;
      }
    }
    saveState();
    settingsModal.classList.remove('open');
    playAsmrSound('dissolve');
    renderTopHeader();
    syncCreaturesWithState();
  });

  document.getElementById('newDayBtn').addEventListener('click', () => {
    const row = document.getElementById('newDayConfirmRow');
    row.style.display = row.style.display === 'none' ? 'grid' : 'none';
  });

  function resetNewDay(allWorlds) {
    creatures.forEach((c) => {
      spawnSmokePuff(c.x, c.y, 8, c.tint);
      spawnSparkle(c.x, c.y, 4, c.tint);
    });
    if (allWorlds) state.night.worlds.forEach((w) => { w.imps = []; });
    else getActiveNightWorld().imps = [];
    saveState();
    settingsModal.classList.remove('open');
    playAsmrSound('dissolve');
    renderTopHeader();
    syncCreaturesWithState();
    showToast('Новый день начался ✦');
  }

  document.getElementById('newDayCurrentBtn').addEventListener('click', () => resetNewDay(false));
  document.getElementById('newDayAllBtn').addEventListener('click', () => resetNewDay(true));

  // Недельный календарь
  const calendarModal = document.getElementById('calendarModal');
  let selectedCalDateKey = getLocalDateKey();

  function getCurrentWeekDays() {
    const now = new Date();
    const jsDay = now.getDay();
    const mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset);
    const names = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      return { dateKey: getLocalDateKey(d.getTime()), name: names[i], num: d.getDate() };
    });
  }

  function renderCalendarModal() {
    const weekDays = getCurrentWeekDays();
    const weekKeys = new Set(weekDays.map((d) => d.dateKey));
    if (!weekKeys.has(selectedCalDateKey)) selectedCalDateKey = getLocalDateKey();

    const weekLogs = (state.night.historyLog || []).filter((item) => weekKeys.has(item.dateKey));
    const strip = document.getElementById('weekStrip');
    strip.innerHTML = '';

    weekDays.forEach((day) => {
      const count = weekLogs.filter((c) => c.dateKey === day.dateKey).length;
      const cell = document.createElement('div');
      cell.className = 'day-cell' + (day.dateKey === selectedCalDateKey ? ' selected' : '') + (count > 0 ? ' has-items' : '');
      cell.innerHTML = `<span class="day-cell-name">${day.name}</span><span class="day-cell-num">${day.num}</span><span class="day-cell-dot"></span>`;
      cell.addEventListener('click', () => {
        selectedCalDateKey = day.dateKey;
        renderCalendarModal();
      });
      strip.appendChild(cell);
    });

    const selectedDayObj = weekDays.find((d) => d.dateKey === selectedCalDateKey) || weekDays[0];
    const todayKey = getLocalDateKey();
    document.getElementById('calDayLabel').textContent = selectedDayObj.dateKey === todayKey
      ? `Сегодня (${selectedDayObj.name}, ${selectedDayObj.num})`
      : `${selectedDayObj.name}, ${selectedDayObj.num}`;
    document.getElementById('calWeekTotal').textContent = `За неделю: ${weekLogs.length}`;

    const dayLogs = weekLogs.filter((item) => item.dateKey === selectedCalDateKey);
    const container = document.getElementById('calWorldsContainer');
    container.innerHTML = '';

    state.night.worlds.forEach((w) => {
      const items = dayLogs.filter((log) => log.worldId === w.id);
      const group = document.createElement('div');
      group.className = 'cal-world-group';

      let chipsHtml = '';
      if (items.length === 0) {
        chipsHtml = '<div style="font-size: 12px; color: var(--text-muted);">Тихий день — шалостей не было</div>';
      } else {
        const chips = items.map((it) => {
          const svg = NIGHT_STICKER_MAP.get(it.stickerId) || NIGHT_STICKERS[0].svg;
          const dtObj = new Date(it.createdAt);
          const tm = `${String(dtObj.getHours()).padStart(2, '0')}:${String(dtObj.getMinutes()).padStart(2, '0')}`;
          return `<span class="cal-imp-chip">${svg}<span>${tm}</span></span>`;
        });
        chipsHtml = `<div class="cal-imps-row">${chips.join('')}</div>`;
      }

      group.innerHTML = `<div class="cal-world-head"><span>Каждый раз когда я <strong>${w.habit}</strong></span><span class="world-count-badge">${items.length}</span></div>${chipsHtml}`;
      container.appendChild(group);
    });
  }

  document.getElementById('openCalendarBtn').addEventListener('click', () => {
    settingsModal.classList.remove('open');
    selectedCalDateKey = getLocalDateKey();
    renderCalendarModal();
    calendarModal.classList.add('open');
  });

  document.getElementById('closeCalendarModal').addEventListener('click', () => calendarModal.classList.remove('open'));
  calendarModal.addEventListener('click', (e) => { if (e.target === calendarModal) calendarModal.classList.remove('open'); });

  // Разделённый онбординг + кнопка '?'
  const onboardModal = document.getElementById('onboardModal');
  let activeOnboardType = 'day';

  function openOnboarding(type) {
    activeOnboardType = type || state.mode;
    const visual = document.getElementById('onboardVisual');
    const badge = document.getElementById('onboardBadge');
    const title = document.getElementById('onboardTitle');
    const desc = document.getElementById('onboardDesc');
    const btn = document.getElementById('onboardNextBtn');

    if (activeOnboardType === 'day') {
      visual.innerHTML = '<svg width="46" height="46" viewBox="0 0 40 40"><path d="M20 31 V17" stroke="#6aa374" stroke-width="2.4" stroke-linecap="round"/><path d="M20 20 C13 19, 11 13, 17 11 C20 10, 20 16, 20 20 Z" fill="#8fd19e"/><path d="M20 17 C27 16, 29 10, 23 8 C20 7, 20 13, 20 17 Z" fill="#a8e3b5"/><ellipse cx="20" cy="31" rx="6" ry="2.5" fill="#d4c3ae"/></svg>';
      badge.textContent = 'Дневной мир • Мысли';
      title.textContent = 'Это день — здесь живут мысли';
      desc.textContent = 'Пастельный туман для ваших идей. Перетаскивайте одну мысль внутрь другой, проваливайтесь во вложенные миры и не забывайте гладить кружочки — без внимания они стареют и отращивают усики и бородку.';
      btn.textContent = 'Понятно, в туман';
    } else {
      visual.innerHTML = '<svg width="46" height="46" viewBox="0 0 40 40"><path d="M12 13 Q7 6 5 9 Q6 14 10 17 Z" fill="#d89bc2"/><path d="M28 13 Q33 6 35 9 Q34 14 30 17 Z" fill="#d89bc2"/><circle cx="20" cy="22" r="12" fill="#2a324b" stroke="#d89bc2" stroke-width="1.6"/><circle cx="16" cy="22" r="1.6" fill="#fff"/><circle cx="24" cy="22" r="1.6" fill="#fff"/><path d="M17.5 25 Q20 27.5 22.5 25" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>';
      badge.textContent = 'Ночной мир • Шалости';
      title.textContent = 'Ночной трекер шалостей';
      desc.textContent = 'Нажмите на плашку с карандашиком ✎ сверху, чтобы задать привычку, и жмите «+» в один тап. Утром в настройках ⚙ нажмите «✦ Начать новый день» — экран очистится, а вся статистика за неделю сохранится в «📅 Календаре».';
      btn.textContent = 'Отлично';
    }
    onboardModal.classList.add('open');
  }

  document.getElementById('onboardNextBtn').addEventListener('click', () => {
    onboardModal.classList.remove('open');
    try {
      if (activeOnboardType === 'day') localStorage.setItem(ONBOARD_DAY_KEY, '1');
      else localStorage.setItem(ONBOARD_NIGHT_KEY, '1');
    } catch (e) {}
    playAsmrSound('spawn');
  });

  document.getElementById('openHelpCircleBtn').addEventListener('click', () => {
    playAsmrSound('tap');
    openOnboarding(state.mode);
  });

  document.getElementById('replayOnboardBtn').addEventListener('click', () => {
    settingsModal.classList.remove('open');
    openOnboarding(state.mode);
  });

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resizeCanvas);

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    updateSimulation(dt);
    renderScene();
    requestAnimationFrame(loop);
  }

  window.onload = function () {
    generateAppIcons();
    resizeCanvas();
    initAtmosphere();
    if (isLawnActive()) resetLawnEcosystem();
    if (isLawnActive()) resetLawnEcosystem();
    applyVisualTheme();
    renderTopHeader();
    syncCreaturesWithState();

    try {
      if (!localStorage.getItem(ONBOARD_DAY_KEY)) {
        openOnboarding('day');
      }
    } catch (e) {}

    requestAnimationFrame(loop);
  };
})();
