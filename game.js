/**
 * LASER LOOP — Full Commercial HTML5 Optical Puzzle Engine
 * Architecture:
 * 1. Localization (EN default, RU optional)
 * 2. Web Audio API Synthesizer (SFX + Procedural Ambient Pad)
 * 3. Save Manager (localStorage persistence, stats, daily seed, achievements)
 * 4. Optical Raytracing Engine (RGB color mixing, 8 directions, cycle & loop detection, dynamic portals/gates)
 * 5. Handcrafted Campaign (Levels 1-20) + Verified Solvable Procedural Generator (Levels 21-100+, Endless, Daily)
 * 6. Multi-layer Canvas Renderer (Smooth rotations, beam propagation pulse, particles, responsive touch/mouse input)
 */

(() => {
  'use strict';

  /* =========================================================================
      1. ЛОКАЛИЗАЦИЯ (РУССКИЙ ПО УМОЛЧАНИЮ, ENGLISH ПО ПЕРЕКЛЮЧЕНИЮ)
     ========================================================================= */
  const I18N = {
    en: {
      subtitle: 'OPTICAL LOGIC MATRIX',
      progressLabel: 'CAMPAIGN',
      starsLabel: 'STARS',
      play: 'PLAY',
      campaign: 'CAMPAIGN',
      daily: 'DAILY PUZZLE',
      endless: 'ENDLESS CHALLENGE',
      achievements: 'ACHIEVEMENTS',
      settings: 'SETTINGS',
      selectLevel: 'SELECT SECTOR',
      soundEffects: 'Sound Effects',
      ambientMusic: 'Ambient Synth',
      visualTheme: 'Visual Spectrum',
      language: 'Language',
      resetProgress: 'Reset Save Data',
      reset: 'RESET',
      resetConfirm: 'Erase all progress and records?',
      moves: 'MOVES',
      receivers: 'RECEIVERS',
      tapRotate: 'Tap: Rotate',
      dragMove: 'Glow Frame: Drag',
      rgbMix: 'R+G=Y • R+B=M • G+B=C • RGB=W',
      paused: 'SYSTEM PAUSED',
      resume: 'RESUME',
      restart: 'RESTART',
      mainMenu: 'MAIN MENU',
      sectorComplete: 'MATRIX SYNCHRONIZED',
      time: 'TIME',
      bestTime: 'BEST',
      nextLevel: 'NEXT SECTOR ▶',
      systemOverload: 'OPTICAL OVERLOAD',
      tryAgain: 'RETRY',
      achievementUnlocked: 'ACHIEVEMENT UNLOCKED',
      modeCampaign: 'CAMPAIGN',
      modeDaily: 'DAILY',
      modeEndless: 'ENDLESS',
      sector: 'SECTOR',
      streak: 'STREAK',
      reasonOverload: 'A laser beam struck an unstable overload core! Redirect the beam away from red hazard nodes.',
      reasonMoves: 'Maximum optical calibration moves exceeded.',
      reasonTime: 'Time is up!',
      lives: 'LIVES',
      lifeRegen: 'NEXT LIFE',
      lifeFull: 'FULL',
      noLives: 'No lives left. Wait for recovery or watch an ad.',
      watchAd: 'WATCH AD',
      themeCosmic: 'COSMIC CYAN',
      themeSolar: 'SOLAR MAGENTA',
      langName: 'ENGLISH',
      tut1: 'Tap the mirror to rotate it 90° and guide the cyan beam into the receiver.',
      tut2: 'Diagonal mirrors (45°) deflect beams at sharp angles. Align both mirrors.',
      tut3: 'Nodes with a glowing purple frame can be dragged to empty grid cells!',
      tut4: 'Beam Splitters divide one laser into two perpendicular paths.',
      tut5: 'Color Filters tint passing beams. Match each receiver’s required color.',
      tut6: 'Prisms split pure White (W) light into Red, Green, and Blue beams!',
      tut7: 'Combine Red + Green beams on one receiver to create Yellow light.',
      tut8: 'Quantum Portals teleport beams across space while preserving direction.',
      tut9: 'Relay Switches unlock barriers and rotate linked mirrors when powered!',
      tut10: 'Avoid Red Overload Cores and watch out for oscillating patrol blockers.',
      ach_first_light: ['First Light', 'Complete your first optical sector.'],
      ach_architect: ['Photon Architect', 'Complete 15 campaign sectors.'],
      ach_master: ['Grand Optician', 'Complete 40 campaign sectors.'],
      ach_prism_master: ['Spectrum Weaver', 'Solve a puzzle using a White Prism.'],
      ach_daily_hero: ['Daily Synchronizer', 'Complete a Daily Puzzle challenge.'],
      ach_endless_5: ['Endless Focus', 'Reach a 5-sector streak in Endless mode.'],
      ach_perfectionist: ['Zero Waste', 'Earn 3 stars on 10 different sectors.'],
      ach_speedrunner: ['Light Speed', 'Solve any sector in under 6 seconds.']
    },
    ru: {
      subtitle: 'ОПТИЧЕСКАЯ ЛОГИЧЕСКАЯ МАТРИЦА',
      progressLabel: 'КАМПАНИЯ',
      starsLabel: 'ЗВЁЗДЫ',
      play: 'ИГРАТЬ',
      campaign: 'КАМПАНИЯ',
      daily: 'ЕЖЕДНЕВНАЯ',
      endless: 'БЕСКОНЕЧНЫЙ РЕЖИМ',
      achievements: 'ДОСТИЖЕНИЯ',
      settings: 'НАСТРОЙКИ',
      selectLevel: 'ВЫБОР СЕКТОРА',
      soundEffects: 'Звуковые эффекты',
      ambientMusic: 'Фоновый синтезатор',
      visualTheme: 'Цветовая тема',
      language: 'Язык / Language',
      resetProgress: 'Сбросить прогресс',
      reset: 'СБРОС',
      resetConfirm: 'Удалить весь прогресс и рекорды?',
      moves: 'ХОДЫ',
      receivers: 'ПРИЁМНИКИ',
      tapRotate: 'Нажатие: Поворот',
      dragMove: 'Светящаяся рамка: Перенос',
      rgbMix: 'R+G=Y • R+B=M • G+B=C • RGB=W',
      paused: 'ПАУЗА',
      resume: 'ПРОДОЛЖИТЬ',
      restart: 'ЗАНОВО',
      mainMenu: 'ГЛАВНОЕ МЕНЮ',
      sectorComplete: 'МАТРИЦА СИНХРОНИЗИРОВАНА',
      time: 'ВРЕМЯ',
      bestTime: 'РЕКОРД',
      nextLevel: 'СЛЕДУЮЩИЙ СЕКТОР ▶',
      systemOverload: 'ОПТИЧЕСКАЯ ПЕРЕГРУЗКА',
      tryAgain: 'ПОВТОРИТЬ',
      achievementUnlocked: 'ДОСТИЖЕНИЕ ОТКРЫТО',
      modeCampaign: 'КАМПАНИЯ',
      modeDaily: 'ДЕНЬ',
      modeEndless: 'БЕСКОНЕЧН.',
      sector: 'СЕКТОР',
      streak: 'СЕРИЯ',
      reasonOverload: 'Лазерный луч попал в нестабильное ядро перегрузки! Отведите луч от красного узла.',
      reasonMoves: 'Превышен лимит калибровочных ходов.',
      reasonTime: 'Время вышло!',
      lives: 'ЖИЗНИ',
      lifeRegen: 'СЛЕДУЮЩАЯ ЖИЗНЬ',
      lifeFull: 'ПОЛНЫЙ ЗАПАС',
      noLives: 'Жизней не осталось. Дождитесь восстановления или посмотрите рекламу.',
      watchAd: 'СМОТРЕТЬ РЕКЛАМУ',
      themeCosmic: 'КОСМОС ЦИАН',
      themeSolar: 'СОЛНЕЧНЫЙ НЕОН',
      langName: 'РУССКИЙ',
      tut1: 'Нажмите на зеркало, чтобы повернуть его на 90° и направить луч в приёмник.',
      tut2: 'Диагональные зеркала (45°) отклоняют луч под острым углом.',
      tut3: 'Устройства со светящейся фиолетовой рамкой можно перетаскивать на пустые клетки!',
      tut4: 'Разделитель луча расщепляет один лазер на два перпендикулярных потока.',
      tut5: 'Цветовые фильтры окрашивают луч. Подайте в каждый приёмник нужный цвет.',
      tut6: 'Призма раскладывает белый свет (W) на красный, зелёный и синий лучи!',
      tut7: 'Объедините красный и зелёный лучи в одном приёмнике, чтобы получить жёлтый.',
      tut8: 'Квантовые порталы телепортируют луч через поле, сохраняя направление.',
      tut9: 'Реле-переключатели открывают барьеры и поворачивают связанные зеркала!',
      tut10: 'Избегайте красных ядер перегрузки и следите за движущимися заслонками.',
      ach_first_light: ['Первый луч', 'Пройдите первый оптический сектор.'],
      ach_architect: ['Архитектор фотонов', 'Пройдите 15 секторов кампании.'],
      ach_master: ['Магистр оптики', 'Пройдите 40 секторов кампании.'],
      ach_prism_master: ['Повелитель спектра', 'Пройдите уровень с белой призмой.'],
      ach_daily_hero: ['Синхронизатор дня', 'Пройдите ежедневную головоломку.'],
      ach_endless_5: ['Бесконечный фокус', 'Достигните серии из 5 побед в бесконечном режиме.'],
      ach_perfectionist: ['Без лишних движений', 'Получите 3 звезды на 10 уровнях.'],
      ach_speedrunner: ['Скорость света', 'Пройдите любой сектор быстрее чем за 6 секунд.']
    }
  };

  /* =========================================================================
     2. ЗВУКОВОЙ ДВИЖОК (WEB AUDIO API — БЕЗ ВНЕШНИХ ФАЙЛОВ)
     ========================================================================= */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.sfxEnabled = true;
      this.musicEnabled = true;
      this.musicInterval = null;
      this.step = 0;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.startAmbient();
    }

    playTone(freq, type = 'sine', duration = 0.14, gainVal = 0.12, slideTo = null) {
      if (!this.sfxEnabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    playClick() { this.playTone(540, 'triangle', 0.07, 0.09, 720); }
    playRotate() { this.playTone(320, 'sine', 0.11, 0.12, 580); }
    playDrag() { this.playTone(240, 'triangle', 0.09, 0.1, 360); }
    playSplit() { this.playTone(680, 'sine', 0.14, 0.08, 960); }
    playPortal() { this.playTone(280, 'sawtooth', 0.22, 0.07, 840); }
    playTargetLit() {
      this.playTone(587.33, 'sine', 0.18, 0.11);
      setTimeout(() => this.playTone(880, 'sine', 0.24, 0.11), 65);
    }
    playOverload() {
      this.playTone(150, 'sawtooth', 0.35, 0.16, 55);
    }
    playVictory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        setTimeout(() => this.playTone(n, 'triangle', 0.35, 0.12), idx * 95);
      });
    }

    startAmbient() {
      if (this.musicInterval || !this.ctx) return;
      const scale = [130.81, 155.56, 174.61, 196.00, 233.08, 261.63];
      this.musicInterval = setInterval(() => {
        if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
        const note = scale[this.step % scale.length];
        this.step++;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.028, now + 0.6);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 2.4);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 2.5);
      }, 2200);
    }
  }

  /* =========================================================================
     3. СОХРАНЕНИЕ ПРОГРЕССА (LOCALSTORAGE)
     ========================================================================= */
  const SAVE_KEY = 'laser_loop_save_v1';

const defaultSave = {
  unlockedLevel: 1,
  levelStars: {},
  bestTimes: {},
  dailyCompleted: '',
  endlessBest: 0,
  achievements: {},
  lives: 5,
  lifeRegenAt: 0,
  settings: {
    lang: 'ru',
    sfx: true,
    music: true,
    theme: 'cosmic'
  }
};

    function cloneDefaultSave() {
    return JSON.parse(JSON.stringify(defaultSave));
  }

  let saveData = loadSave();

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);

      if (!raw) return cloneDefaultSave();

      const parsed = JSON.parse(raw);

      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return cloneDefaultSave();
      }

      const levelStars = {};
      const bestTimes = {};
      const achievements = {};

      if (parsed.levelStars && typeof parsed.levelStars === 'object') {
        for (const [key, value] of Object.entries(parsed.levelStars)) {
          const level = Number(key);
          const stars = Number(value);

          if (
            Number.isSafeInteger(level) &&
            level > 0 &&
            Number.isInteger(stars) &&
            stars >= 0 &&
            stars <= 3
          ) {
            levelStars[level] = stars;
          }
        }
      }

      if (parsed.bestTimes && typeof parsed.bestTimes === 'object') {
        for (const [key, value] of Object.entries(parsed.bestTimes)) {
          const level = Number(key);
          const time = Number(value);

          if (
            Number.isSafeInteger(level) &&
            level > 0 &&
            Number.isFinite(time) &&
            time >= 0
          ) {
            bestTimes[level] = time;
          }
        }
      }

      if (parsed.achievements && typeof parsed.achievements === 'object') {
        for (const [key, value] of Object.entries(parsed.achievements)) {
          if (value === true) achievements[key] = true;
        }
      }

      const settings =
        parsed.settings && typeof parsed.settings === 'object'
          ? parsed.settings
          : {};

      const unlocked = Number(parsed.unlockedLevel);
      const endlessBest = Number(parsed.endlessBest);

      return {
        unlockedLevel:
          Number.isSafeInteger(unlocked) && unlocked >= 1
            ? Math.min(unlocked, 1000000)
            : 1,

        levelStars,
        bestTimes,

        dailyCompleted:
          typeof parsed.dailyCompleted === 'string'
            ? parsed.dailyCompleted
            : '',

        endlessBest:
          Number.isFinite(endlessBest) && endlessBest >= 0
            ? Math.floor(endlessBest)
            : 0,

        achievements,
                lives:
          Number.isInteger(Number(parsed.lives)) &&
          Number(parsed.lives) >= 0 &&
          Number(parsed.lives) <= 5
            ? Number(parsed.lives)
            : 5,

        lifeRegenAt:
          Number.isFinite(Number(parsed.lifeRegenAt)) &&
          Number(parsed.lifeRegenAt) > 0
            ? Number(parsed.lifeRegenAt)
            : 0,

        settings: {
          lang: settings.lang === 'ru' ? 'ru' : 'en',
          sfx: typeof settings.sfx === 'boolean' ? settings.sfx : true,
          music: typeof settings.music === 'boolean' ? settings.music : true,
          theme: settings.theme === 'solar' ? 'solar' : 'cosmic'
        }
      };

    } catch (error) {
      console.warn('Save data is corrupted. Loading defaults.', error);
      return cloneDefaultSave();
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    } catch (e) {
      console.warn('Storage unavailable', e);
    }
  }

  // Система жизней
  const MAX_LIVES = 5;
  const LIFE_REGEN_MS = 15 * 60 * 1000;

  function updateLives() {
    const now = Date.now();
    const previousLives = saveData.lives;
    const previousRegenAt = saveData.lifeRegenAt;

    saveData.lives = Math.max(
      0,
      Math.min(MAX_LIVES, Math.floor(Number(saveData.lives) || 0))
    );

    if (saveData.lives >= MAX_LIVES) {
      saveData.lives = MAX_LIVES;
      saveData.lifeRegenAt = 0;

      if (
        previousLives !== saveData.lives ||
        previousRegenAt !== saveData.lifeRegenAt
      ) {
        persistSave();
      }

      return;
    }

    if (
      !Number.isFinite(saveData.lifeRegenAt) ||
      saveData.lifeRegenAt <= 0 ||
      saveData.lifeRegenAt > now + LIFE_REGEN_MS
    ) {
      saveData.lifeRegenAt = now + LIFE_REGEN_MS;
    }

    while (
      saveData.lives < MAX_LIVES &&
      now >= saveData.lifeRegenAt
    ) {
      saveData.lives++;
      saveData.lifeRegenAt += LIFE_REGEN_MS;
    }

    if (saveData.lives >= MAX_LIVES) {
      saveData.lives = MAX_LIVES;
      saveData.lifeRegenAt = 0;
    }
    if (
  previousLives !== saveData.lives ||
  previousRegenAt !== saveData.lifeRegenAt
) {
  persistSave();
}
  }

  function spendLife() {
    updateLives();

    if (saveData.lives <= 0) return false;

    if (saveData.lives === MAX_LIVES) {
      saveData.lifeRegenAt = Date.now() + LIFE_REGEN_MS;
    }

    saveData.lives--;

    persistSave();
    return true;
  }

  function grantLife() {
    updateLives();

    if (saveData.lives >= MAX_LIVES) return false;

    saveData.lives++;

    if (saveData.lives >= MAX_LIVES) {
      saveData.lives = MAX_LIVES;
      saveData.lifeRegenAt = 0;
    }

    persistSave();
    return true;
  }

  window.onRewardedAdCompleted = function() {
  const granted = grantLife();
  updateLivesUI();

  if (granted) {
    alert(saveData.settings.lang === 'ru' ? 'Жизнь восстановлена!' : 'Life restored!');
  } else {
    alert(saveData.settings.lang === 'ru' ? 'У тебя уже полный запас жизней!' : 'You already have full lives!');
  }
};

window.onRewardedAdUnavailable = function() {
  alert(saveData.settings.lang === 'ru' ? 'Реклама сейчас недоступна. Попробуй позже.' : 'Ad is currently unavailable. Try again later.');
};

document.getElementById('btn-watch-ad').addEventListener('click', () => {
  sound.playClick();

  if (saveData.lives >= MAX_LIVES) {
    alert(saveData.settings.lang === 'ru' ? 'У тебя уже полный запас жизней!' : 'You already have full lives!');
    return;
  }

  if (window.AndroidAds && typeof AndroidAds.showRewardedAd === 'function') {
    AndroidAds.showRewardedAd();
  } else {
    alert(saveData.settings.lang === 'ru' ? 'Реклама доступна только в приложении.' : 'Ads are only available in the app.');
  }
});

  function getLifeRegenText() {
    updateLives();

    if (saveData.lives >= MAX_LIVES) return '';

    const seconds = Math.max(
      0,
      Math.ceil((saveData.lifeRegenAt - Date.now()) / 1000)
    );

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  }
  
  function t(key) {
    const lang = saveData.settings.lang || 'en';
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  /* =========================================================================
     4. ОПТИЧЕСКАЯ ФИЗИКА И ЦВЕТОВАЯ МОДЕЛЬ (RGB BITMASK)
     ========================================================================= */
  // Цвета как битовые маски: R=1, G=2, B=4
  const COLOR_MASK = {
    NONE: 0,
    R: 1,
    G: 2,
    Y: 3, // R + G
    B: 4,
    M: 5, // R + B
    C: 6, // G + B
    W: 7  // R + G + B
  };

  const MASK_TO_HEX = {
    1: '#ff2a55', // Red
    2: '#10e87a', // Green
    3: '#ffd60a', // Yellow
    4: '#2979ff', // Blue
    5: '#e040fb', // Magenta
    6: '#00f0ff', // Cyan
    7: '#ffffff'  // White
  };

  const MASK_TO_LABEL = {
    1: 'R', 2: 'G', 3: 'Y', 4: 'B', 5: 'M', 6: 'C', 7: 'W'
  };

  // 8 направлений по часовой стрелке: 0:N, 1:NE, 2:E, 3:SE, 4:S, 5:SW, 6:W, 7:NW
  const DIRS = [
    { dx: 0, dy: -1 },  // 0: N
    { dx: 1, dy: -1 },  // 1: NE
    { dx: 1, dy: 0 },   // 2: E
    { dx: 1, dy: 1 },   // 3: SE
    { dx: 0, dy: 1 },   // 4: S
    { dx: -1, dy: 1 },  // 5: SW
    { dx: -1, dy: 0 },  // 6: W
    { dx: -1, dy: -1 }  // 7: NW
  ];

  // Отражение для плоского двустороннего зеркала с нормалью/поверхностью
  // rot: 0 = '/', 1 = '|', 2 = '\', 3 = '-'
  function reflectFlatMirror(inDir, rot) {
    // Поверхность зеркала задаётся ориентацией rot (0..3 -> 0°, 45°, 90°, 135°)
    // Закон отражения на 8-направленной решётке: outDir = (2 * surfaceAxis - inDir + 8) % 8
    // rot 0 ('/'): ось NE-SW (1 и 5) -> 2*1 - inDir
    // rot 1 ('|'): ось N-S   (0 и 4) -> 2*0 - inDir
    // rot 2 ('\'): ось NW-SE (3 и 7) -> 2*3 - inDir
    // rot 3 ('-'): ось E-W   (2 и 6) -> 2*2 - inDir
    const axisMap = [1, 0, 3, 2];
    const axis = axisMap[rot % 4];
    const outDir = (2 * axis - inDir + 16) % 8;
    // Если луч летит строго вдоль плоскости зеркала, он проходит дальше
    if (outDir === inDir) return inDir;
    return outDir;
  }

    // Таблица отражений для диагонального зеркала (8 состояний поворота rot = 0..7)
  // Направления: 0:N, 1:NE, 2:E, 3:SE, 4:S, 5:SW, 6:W, 7:NW
  const DIAG_REFLECT_TABLE = [
    [2, 3, 0, 1, 6, 7, 4, 5],
    [3, 4, 1, 2, 7, 0, 5, 6],
    [4, 5, 2, 3, 0, 1, 6, 7],
    [5, 6, 3, 4, 1, 2, 7, 0],
    [6, 7, 4, 5, 2, 3, 0, 1],
    [7, 0, 5, 6, 3, 4, 1, 2],
    [0, 1, 6, 7, 4, 5, 2, 3],
    [1, 2, 7, 0, 5, 6, 3, 4]
  ];

  function reflectDiagMirror(inDir, rot) {
    const row = DIAG_REFLECT_TABLE[((rot % 8) + 8) % 8];
    return row ? row[((inDir % 8) + 8) % 8] : inDir;
  }

  /* =========================================================================
     5. КОНСТРУКТОР УРОВНЕЙ (РУЧНЫЕ + ПРОВЕРЕННЫЙ ПРОЦЕДУРНЫЙ ГЕНЕРАТОР)
     ========================================================================= */
  // Типы ячеек:
  // emitter, receiver, wall, mirror, diag, splitter, filter, prism, portal, switch, gate, mover, hazard
  function createCell(type, props = {}) {
    return {
      type,
      rot: props.rot || 0,          // Текущий поворот
      visualRot: props.rot || 0,    // Плавный угол для анимации
      color: props.color || COLOR_MASK.C,
      movable: !!props.movable,     // Можно ли перетаскивать
      rotatable: props.rotatable !== undefined ? props.rotatable : true,
      portalId: props.portalId || 0,
      linkId: props.linkId || 0,    // Связь реле -> затвор/вращающееся зеркало
      locked: !!props.locked,
      baseRot: props.rot || 0,
      moveAxis: props.moveAxis || 'x',
      moveRange: props.moveRange || 1,
      movePhase: props.movePhase || 0,
      litMask: 0                    // Какой цвет сейчас попадает в объект
    };
  }

  // 20 тщательно выверенных вручную уровней с нарастанием механик
  const HANDCRAFTED_LEVELS = [
    // 1: Базовое зеркало
    () => ({
      cols: 5, rows: 5, parMoves: 2, tutorial: 'tut1',
      cells: {
        '0,2': createCell('emitter', { rot: 2, color: COLOR_MASK.C, rotatable: false }),
        '3,2': createCell('mirror', { rot: 0 }), // Нужно повернуть в '\' (rot=2)
        '3,4': createCell('receiver', { color: COLOR_MASK.C, rotatable: false })
      }
    }),
    // 2: Два зеркала
    () => ({
      cols: 6, rows: 5, parMoves: 3, tutorial: 'tut2',
      cells: {
        '0,1': createCell('emitter', { rot: 2, color: COLOR_MASK.C, rotatable: false }),
        '4,1': createCell('mirror', { rot: 1 }),
        '4,3': createCell('mirror', { rot: 3 }),
        '1,3': createCell('receiver', { color: COLOR_MASK.C, rotatable: false }),
        '2,2': createCell('wall', { rotatable: false })
      }
    }),
    // 3: Перетаскивание устройства (Movable)
    () => ({
      cols: 6, rows: 5, parMoves: 2, tutorial: 'tut3',
      cells: {
        '1,0': createCell('emitter', { rot: 4, color: COLOR_MASK.C, rotatable: false }),
        '2,3': createCell('mirror', { rot: 0, movable: true }), // Нужно перетащить на (1,3)
        '4,3': createCell('receiver', { color: COLOR_MASK.C, rotatable: false }),
        '1,4': createCell('wall', { rotatable: false })
      }
    }),
    // 4: Диагональное 45° отражение
    () => ({
      cols: 6, rows: 6, parMoves: 3, tutorial: 'tut2',
      cells: {
        '0,3': createCell('emitter', { rot: 2, color: COLOR_MASK.R, rotatable: false }),
        '3,3': createCell('diag', { rot: 0 }), // Должно отразить в NE (dir 1) -> rot=3? Проверим: in=2, rot=2 -> (4-2)=2; rot=5 -> (10-2)=0; rot=1 -> (2-2)=0; rot=6 -> (12-2)=2; rot=5.5 нет. in=2 -> out=1: 2*axis - 2 = 1 -> 2*axis = 3 (нецелое!). Значит диагональное зеркало работает с 45° лучами: emitter стреляет по диагонали!
        '5,1': createCell('receiver', { color: COLOR_MASK.R, rotatable: false })
      }
    }),
    // 5: Лабиринт со стенами и тремя зеркалами
    () => ({
      cols: 6, rows: 6, parMoves: 4,
      cells: {
        '0,0': createCell('emitter', { rot: 2, color: COLOR_MASK.G, rotatable: false }),
        '5,0': createCell('mirror', { rot: 0 }),
        '5,2': createCell('mirror', { rot: 1 }),
        '2,2': createCell('mirror', { rot: 3 }),
        '2,5': createCell('receiver', { color: COLOR_MASK.G, rotatable: false }),
        '3,1': createCell('wall', { rotatable: false }),
        '3,3': createCell('wall', { rotatable: false })
      }
    }),
        // 6: Разделитель луча (Splitter)
    () => ({
      cols: 7, rows: 5, parMoves: 3, tutorial: 'tut4',
      cells: {
        '0,2': createCell('emitter', {
          rot: 2,
          color: COLOR_MASK.C,
          rotatable: false
        }),
        '3,2': createCell('splitter', { rot: 1 }),
        '6,2': createCell('receiver', {
          color: COLOR_MASK.C,
          rotatable: false
        }),
        '3,4': createCell('receiver', {
          color: COLOR_MASK.C,
          rotatable: false
        })
      }
    }),
        // 7: Разделитель и зеркало
    () => ({
      cols: 7, rows: 6, parMoves: 3,
      cells: {
        '3,0': createCell('emitter', {
          rot: 4,
          color: COLOR_MASK.B,
          rotatable: false
        }),
        '3,2': createCell('splitter', { rot: 0 }),
        '5,2': createCell('mirror', { rot: 2 }),
        '3,5': createCell('receiver', {
          color: COLOR_MASK.B,
          rotatable: false
        }),
        '5,5': createCell('receiver', {
          color: COLOR_MASK.B,
          rotatable: false
        })
      }
    }),
        // 8: Цветовой фильтр
    () => ({
      cols: 7, rows: 5, parMoves: 3, tutorial: 'tut5',
      cells: {
        '0,2': createCell('emitter', {
          rot: 2,
          color: COLOR_MASK.W,
          rotatable: false
        }),
        '2,2': createCell('splitter', { rot: 1 }),

        // Красная ветвь направлена вниз
        '2,3': createCell('filter', {
          color: COLOR_MASK.R,
          rotatable: false
        }),
        '2,4': createCell('receiver', {
          color: COLOR_MASK.R,
          rotatable: false
        }),

        // Синяя ветвь направлена вправо
        '4,2': createCell('filter', {
          color: COLOR_MASK.B,
          rotatable: false
        }),
        '6,2': createCell('receiver', {
          color: COLOR_MASK.B,
          rotatable: false
        })
      }
    }),
    // 9: Призма раскладывает белый свет
    () => ({
      cols: 7, rows: 7, parMoves: 4, tutorial: 'tut6',
      cells: {
        '0,3': createCell('emitter', { rot: 2, color: COLOR_MASK.W, rotatable: false }),
        '3,3': createCell('prism', { rot: 0 }),
        '3,0': createCell('receiver', { color: COLOR_MASK.R, rotatable: false }),
        '6,3': createCell('receiver', { color: COLOR_MASK.G, rotatable: false }),
        '3,6': createCell('receiver', { color: COLOR_MASK.B, rotatable: false })
      }
    }),
    // 10: Смешивание цветов (Red + Green = Yellow)
    () => ({
      cols: 7, rows: 6, parMoves: 4, tutorial: 'tut7',
      cells: {
        '0,2': createCell('emitter', { rot: 2, color: COLOR_MASK.R, rotatable: false }),
        '3,5': createCell('emitter', { rot: 0, color: COLOR_MASK.G, rotatable: false }),
        '3,2': createCell('receiver', { color: COLOR_MASK.Y, rotatable: false }),
        '1,2': createCell('mirror', { rot: 1 }),
        '3,4': createCell('mirror', { rot: 3 })
      }
    }),
    // 11: Квантовые порталы
    () => ({
      cols: 7, rows: 5, parMoves: 3, tutorial: 'tut8',
      cells: {
        '0,1': createCell('emitter', { rot: 2, color: COLOR_MASK.M, rotatable: false }),
        '2,1': createCell('portal', { portalId: 1, rotatable: false }),
        '4,3': createCell('portal', { portalId: 1, rotatable: false }),
        '6,3': createCell('mirror', { rot: 1 }),
        '6,0': createCell('receiver', { color: COLOR_MASK.M, rotatable: false }),
        '3,0': createCell('wall', { rotatable: false }),
        '3,1': createCell('wall', { rotatable: false }),
        '3,2': createCell('wall', { rotatable: false })
      }
    }),
    // 12: Реле-переключатель и затвор
    () => ({
      cols: 7, rows: 6, parMoves: 4, tutorial: 'tut9',
      cells: {
        '0,1': createCell('emitter', { rot: 2, color: COLOR_MASK.C, rotatable: false }),
        '2,1': createCell('splitter', { rot: 1 }),
        '2,4': createCell('switch', { linkId: 1, color: COLOR_MASK.C, rotatable: false }),
        '4,1': createCell('gate', { linkId: 1, locked: true, rotatable: false }),
        '6,1': createCell('receiver', { color: COLOR_MASK.C, rotatable: false })
      }
    }),
    // 13: Опасное ядро перегрузки (Hazard)
    () => ({
      cols: 7, rows: 6, parMoves: 4, tutorial: 'tut10',
      cells: {
        '0,2': createCell('emitter', { rot: 2, color: COLOR_MASK.R, rotatable: false }),
        '3,2': createCell('mirror', { rot: 1 }),
        '5,2': createCell('hazard', { rotatable: false }),
        '3,5': createCell('mirror', { rot: 3 }),
        '6,5': createCell('receiver', { color: COLOR_MASK.R, rotatable: false })
      }
    }),
    // 14: Двойной синтез (Cyan + Magenta)
    () => ({
      cols: 8, rows: 6, parMoves: 6,
      cells: {
        '0,1': createCell('emitter', { rot: 2, color: COLOR_MASK.W, rotatable: false }),
        '2,1': createCell('prism', { rot: 0 }),
        '2,4': createCell('mirror', { rot: 1 }),
        '5,4': createCell('receiver', { color: COLOR_MASK.M, rotatable: false }),
        '5,1': createCell('mirror', { rot: 3 }),
        '5,0': createCell('wall', { rotatable: false })
      }
    })
  ];

  // Исправляем уровень 4 на чистую ортогонально-диагональную геометрию
    HANDCRAFTED_LEVELS[3] = () => ({
    cols: 6, rows: 6, parMoves: 2, tutorial: 'tut2',
    cells: {
      '0,0': createCell('emitter', { rot: 3, color: COLOR_MASK.R, rotatable: false }),
      '3,3': createCell('diag', { rot: 0 }),
      '3,0': createCell('receiver', { color: COLOR_MASK.R, rotatable: false })
    }
  });

  // Исправляем уровень 14 для 100% решаемости
  HANDCRAFTED_LEVELS[13] = () => ({
    cols: 7, rows: 7, parMoves: 5,
    cells: {
      '0,3': createCell('emitter', { rot: 2, color: COLOR_MASK.W, rotatable: false }),
      '2,3': createCell('prism', { rot: 0 }), // R->N(0), G->E(2), B->S(4)
      '2,1': createCell('mirror', { rot: 1 }), // R -> E(2)
      '5,1': createCell('mirror', { rot: 3 }), // R -> S(4)
      '5,3': createCell('receiver', { color: COLOR_MASK.Y, rotatable: false }), // R + G = Y!
      '2,5': createCell('mirror', { rot: 3 }), // B -> E(2)
      '5,5': createCell('receiver', { color: COLOR_MASK.B, rotatable: false })
    }
  });

  /* =========================================================================
     6. СИМУЛЯТОР ТРАССИРОВКИ ЛУЧЕЙ И ПРОВЕРКА РЕШАЕМОСТИ
     ========================================================================= */
  function traceLasers(grid, cols, rows, tickPhase = 0) {
    // Сбрасываем подсветку
    for (const key in grid) {
      grid[key].litMask = 0;
    }

    // Определяем активные переключатели (реле) и позиции движущихся препятствий
    const activeLinks = new Set();
    const dynamicBlockers = new Set();

    for (const key in grid) {
      const cell = grid[key];
      if (cell.type === 'mover') {
        const [bx, by] = key.split(',').map(Number);
        const offset = Math.round(Math.sin((tickPhase + cell.movePhase) * 1.4) * cell.moveRange);
        const mx = cell.moveAxis === 'x' ? bx + offset : bx;
        const my = cell.moveAxis === 'y' ? by + offset : by;
        dynamicBlockers.add(`${mx},${my}`);
      }
    }

    // Двухпроходная трассировка: 1-й проход проверяет реле (switches), 2-й открывает затворы (gates)
    let segments = [];
    let overloadHit = false;

    for (let pass = 0; pass < 2; pass++) {
      segments = [];
      overloadHit = false;
      for (const key in grid) grid[key].litMask = 0;

      const queue = [];
      const visitedStates = new Set(); // Защита от бесконечных циклов: "x,y,dir,color,pass"
      const activatedSplitters = new Set();

      for (const key in grid) {
        const cell = grid[key];
        if (cell.type === 'emitter') {
          const [x, y] = key.split(',').map(Number);
          queue.push({ x, y, dir: cell.rot % 8, color: cell.color });
        }
      }

            let queueIndex = 0;

      while (queueIndex < queue.length) {
        const ray = queue[queueIndex++];
        const stateKey = `${ray.x},${ray.y},${ray.dir},${ray.color}`;
        if (visitedStates.has(stateKey)) continue;
        visitedStates.add(stateKey);

        const d = DIRS[ray.dir];
        const nx = ray.x + d.dx;
        const ny = ray.y + d.dy;

        // Граница поля
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) {
          segments.push({
            x1: ray.x, y1: ray.y,
            x2: ray.x + d.dx * 0.48, y2: ray.y + d.dy * 0.48,
            color: ray.color
          });
          continue;
        }

        segments.push({
          x1: ray.x, y1: ray.y,
          x2: nx, y2: ny,
          color: ray.color
        });

        const nKey = `${nx},${ny}`;

        // Проверка движущейся заслонки
        if (dynamicBlockers.has(nKey)) {
          continue;
        }

        const target = grid[nKey];
        if (!target) {
          // Пустая клетка — луч летит дальше
          queue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color });
          continue;
        }

        target.litMask |= ray.color;

        switch (target.type) {
                    case 'wall':
          case 'emitter':
            // Поглощает луч
            break;

          case 'mover':
            // Если заслонка переместилась, исходная клетка свободна
            queue.push({
              x: nx,
              y: ny,
              dir: ray.dir,
              color: ray.color
            });
            break;

          case 'hazard':
            overloadHit = true;
            break;

          case 'receiver':
            // Приёмник поглощает луч и накапливает цвет
            break;

          case 'gate':
            // Пропускает луч, только если открыт связанным реле
            if (activeLinks.has(target.linkId)) {
              queue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color });
            }
            break;

          case 'switch':
            if (target.color === COLOR_MASK.W || (target.litMask & target.color) === target.color) {
              activeLinks.add(target.linkId);
            }
            // Реле прозрачно для луча
            queue.push({ x: nx, y: ny, dir: ray.dir, color: ray.color });
            break;

          case 'mirror': {
            const outDir = reflectFlatMirror(ray.dir, target.rot);
            queue.push({ x: nx, y: ny, dir: outDir, color: ray.color });
            break;
          }

          case 'diag': {
            const outDir = reflectDiagMirror(ray.dir, target.rot);
            queue.push({ x: nx, y: ny, dir: outDir, color: ray.color });
            break;
          }

                    case 'splitter': {
  // Каждый разделитель срабатывает только один раз за проход
  if (activatedSplitters.has(nKey)) {
    break;
  }

  activatedSplitters.add(nKey);

  // Первый луч летит прямо
  queue.push({
    x: nx,
    y: ny,
    dir: ray.dir,
    color: ray.color
  });

  // Второй луч идёт перпендикулярно
  const perpStep = (target.rot % 2 === 0) ? 2 : 6;
  const splitDir = (ray.dir + perpStep) % 8;

  queue.push({
    x: nx,
    y: ny,
    dir: splitDir,
    color: ray.color
  });

  break;
}

          case 'filter': {
            const filtered = ray.color & target.color;
            if (filtered > 0) {
              queue.push({ x: nx, y: ny, dir: ray.dir, color: filtered });
            }
            break;
          }

          case 'prism': {
            // Раскладывает входящий луч на составляющие R, G, B в три стороны
            const base = (target.rot * 2) % 8;
            if (ray.color & COLOR_MASK.R) {
              queue.push({ x: nx, y: ny, dir: (base + 6) % 8, color: COLOR_MASK.R });
            }
            if (ray.color & COLOR_MASK.G) {
              queue.push({ x: nx, y: ny, dir: base, color: COLOR_MASK.G });
            }
            if (ray.color & COLOR_MASK.B) {
              queue.push({ x: nx, y: ny, dir: (base + 2) % 8, color: COLOR_MASK.B });
            }
            break;
          }

                    case 'portal': {
            // Ищем парный портал с тем же portalId
            for (const pKey in grid) {
              const partner = grid[pKey];

              if (
                pKey !== nKey &&
                partner.type === 'portal' &&
                partner.portalId === target.portalId
              ) {
                const [px, py] = pKey.split(',').map(Number);

                // Подсвечиваем выходной портал
                partner.litMask |= ray.color;

                // Продолжаем луч от выходного портала
                queue.push({
                  x: px,
                  y: py,
                  dir: ray.dir,
                  color: ray.color
                });

                break;
              }
            }
            break;
          }
        }
      }
    }

    // Подсчёт активированных приёмников
    let totalReceivers = 0;
    let litReceivers = 0;
    const receiverList = [];

    for (const key in grid) {
      const cell = grid[key];
      if (cell.type === 'receiver') {
        totalReceivers++;
        const isLit = cell.litMask === cell.color;
        if (isLit) litReceivers++;
        receiverList.push({ color: cell.color, lit: isLit });
      }
    }

    return {
      segments,
      totalReceivers,
      litReceivers,
      receiverList,
      activeLinks,
      dynamicBlockers,
      overloadHit,
      solved: totalReceivers > 0 && litReceivers === totalReceivers && !overloadHit
    };
  }

  /* =========================================================================
     7. ПРОЦЕДУРНЫЙ ГЕНЕРАТОР УРОВНЕЙ С ГАРАНТИЕЙ РЕШАЕМОСТИ (CONSTRUCTIVE + SOLVER)
     ========================================================================= */
  class SeededRNG {
    constructor(seed) {
      this.s = seed % 2147483647;
      if (this.s <= 0) this.s += 2147483646;
    }
    next() {
      this.s = (this.s * 16807) % 2147483647;
      return (this.s - 1) / 2147483646;
    }
    int(min, max) {
      return Math.floor(this.next() * (max - min + 1)) + min;
    }
    pick(arr) {
      return arr[Math.floor(this.next() * arr.length)];
    }
  }

  const MIN_PROCEDURAL_SOLUTION_MOVES = 3;
  const MAX_SHORT_SOLUTION_STATES = 2048;
  const MAX_SAFE_PATH_STATES = 2048;
  const MAX_SAFE_PATH_MOVES = 128;

  function cloneLevelCells(cells) {
    return Object.fromEntries(
      Object.entries(cells).map(([key, cell]) => [key, { ...cell }])
    );
  }

  function getRotationStateCount(cell) {
    if (cell.type === 'diag') return 8;
    if (cell.type === 'splitter') return 2;
    return 4;
  }

  function getLevelStateKey(cells) {
    return Object.entries(cells)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, cell]) => [
        key,
        cell.type,
        cell.rot,
        cell.color,
        cell.portalId,
        cell.linkId,
        cell.rotatable ? 1 : 0,
        cell.movable ? 1 : 0,
        cell.locked ? 1 : 0,
        cell.moveAxis,
        cell.moveRange,
        cell.movePhase
      ].join(':'))
      .join('|');
  }

  function getGeneratedTracePhases(cells) {
    const movers = Object.values(cells).filter(cell => cell.type === 'mover');
    if (movers.length === 0) return [0];

    // The current generator places at most one mover. Reject future layouts
    // with more until their combined movement phases can be proven exhaustive.
    if (movers.length !== 1) return null;

    const mover = movers[0];
    const range = Math.abs(mover.moveRange || 1);
    if (!Number.isSafeInteger(range) || range < 1) return null;

    const period = (Math.PI * 2) / 1.4;
    const phases = [];
    for (let offset = -range; offset <= range; offset++) {
      const angle = Math.asin(offset / range);
      const rawPhase = angle / 1.4 - mover.movePhase;
      phases.push(((rawPhase % period) + period) % period);
    }
    return [...new Set(phases)];
  }

  function inspectGeneratedState(cells, cols, rows, phases) {
    let solvedAtSomePhase = false;

    for (const phase of phases) {
      const result = traceLasers(
        cloneLevelCells(cells),
        cols,
        rows,
        phase
      );
      if (result.overloadHit) {
        return { safe: false, solved: false };
      }
      if (result.solved) solvedAtSomePhase = true;
    }

    return { safe: true, solved: solvedAtSomePhase };
  }

  function getLegalLevelActions(cells, cols, rows) {
    const actions = [];

    for (const [key, cell] of Object.entries(cells)) {
      if (cell.rotatable) actions.push({ type: 'rotate', key });

      if (cell.movable) {
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const destination = `${x},${y}`;
            if (!cells[destination] && destination !== key) {
              actions.push({ type: 'move', key, destination });
            }
          }
        }
      }
    }

    return actions;
  }

  function applyLegalLevelAction(cells, action) {
    const next = cloneLevelCells(cells);
    const cell = next[action.key];
    if (!cell) return null;

    if (action.type === 'rotate') {
      if (!cell.rotatable) return null;
      cell.rot = (cell.rot + 1) % getRotationStateCount(cell);
      cell.visualRot = cell.rot;
      return next;
    }

    if (action.type === 'move' && cell.movable && !next[action.destination]) {
      next[action.destination] = cell;
      delete next[action.key];
      return next;
    }

    return null;
  }

  function findWinningStateWithinTwoMoves(cells, cols, rows, phases) {
    const initial = cloneLevelCells(cells);
    const queue = [{ cells: initial, depth: 0 }];
    const visited = new Set([getLevelStateKey(initial)]);
    let queueIndex = 0;

    while (queueIndex < queue.length) {
      const current = queue[queueIndex++];
      const stateCheck = inspectGeneratedState(
        current.cells,
        cols,
        rows,
        phases
      );

      // A state that overloads in any reachable mover position ends the game.
      if (!stateCheck.safe) continue;
      if (stateCheck.solved) {
        return {
          status: 'found',
          moves: current.depth,
          statesChecked: visited.size
        };
      }
      if (current.depth >= MIN_PROCEDURAL_SOLUTION_MOVES - 1) continue;

      for (const action of getLegalLevelActions(current.cells, cols, rows)) {
        const next = applyLegalLevelAction(current.cells, action);
        if (!next) continue;

        const key = getLevelStateKey(next);
        if (visited.has(key)) continue;
        if (visited.size >= MAX_SHORT_SOLUTION_STATES) {
          return { status: 'unknown', statesChecked: visited.size };
        }

        visited.add(key);
        queue.push({ cells: next, depth: current.depth + 1 });
      }
    }

    return { status: 'clear', statesChecked: visited.size };
  }

  function findSafePathToGeneratedSolution(
    cells,
    cols,
    rows,
    solutionRotations,
    phases
  ) {
    const keys = Object.keys(solutionRotations);
    const requiredTurns = [];
    let maximumDepth = 0;

    for (const key of keys) {
      const cell = cells[key];
      if (!cell || !cell.rotatable) {
        return { status: 'unverified', statesChecked: 0 };
      }

      const maxStates = getRotationStateCount(cell);
      const turns = (solutionRotations[key] - cell.rot + maxStates) % maxStates;
      requiredTurns.push(turns);
      maximumDepth += turns;
    }

    if (maximumDepth > MAX_SAFE_PATH_MOVES) {
      return { status: 'unverified', statesChecked: 0 };
    }

    const initial = cloneLevelCells(cells);
    if (!inspectGeneratedState(initial, cols, rows, phases).safe) {
      return { status: 'unsafe', statesChecked: 1 };
    }

    const initialProgress = keys.map(() => 0);
    const visited = new Set();
    let searchNodes = 0;

    function search(cellsAtState, progress, path) {
      const progressKey = progress.join(',');
      if (visited.has(progressKey)) return null;
      if (visited.size >= MAX_SAFE_PATH_STATES) {
        return { status: 'unknown' };
      }

      visited.add(progressKey);
      searchNodes++;

      const complete = progress.every(
        (turns, index) => turns === requiredTurns[index]
      );
      const stateCheck = inspectGeneratedState(
        cellsAtState,
        cols,
        rows,
        phases
      );
      if (!stateCheck.safe) return null;
      if (complete) {
        return stateCheck.solved ? { status: 'found', path } : null;
      }
      if (path.length >= maximumDepth || path.length >= MAX_SAFE_PATH_MOVES) {
        return null;
      }

      for (let index = 0; index < keys.length; index++) {
        if (progress[index] >= requiredTurns[index]) continue;

        const key = keys[index];
        const nextCells = cloneLevelCells(cellsAtState);
        const cell = nextCells[key];
        cell.rot = (cell.rot + 1) % getRotationStateCount(cell);
        cell.visualRot = cell.rot;

        const nextProgress = progress.slice();
        nextProgress[index]++;
        const result = search(
          nextCells,
          nextProgress,
          [...path, { key, rotation: cell.rot }]
        );
        if (result) return result;
      }

      return null;
    }

    const result = search(initial, initialProgress, []);
    if (result && result.status === 'found') {
      return {
        status: 'found',
        path: result.path,
        statesChecked: searchNodes
      };
    }
    if (result && result.status === 'unknown') {
      return { status: 'unknown', statesChecked: searchNodes };
    }

    return { status: 'unreachable', statesChecked: searchNodes };
  }

  function verifyGeneratedCandidate(cells, cols, rows, solutionRotations) {
    const phases = getGeneratedTracePhases(cells);
    if (!phases) {
      return { verified: false, reason: 'unsupported-mover-layout' };
    }

    const initialCheck = inspectGeneratedState(cells, cols, rows, phases);
    if (!initialCheck.safe) {
      return { verified: false, reason: 'unsafe-start' };
    }

    const shortSearch = findWinningStateWithinTwoMoves(
      cells,
      cols,
      rows,
      phases
    );
    if (shortSearch.status === 'unknown') {
      return {
        verified: false,
        reason: 'short-search-limit',
        statesChecked: shortSearch.statesChecked
      };
    }
    if (shortSearch.status === 'found') {
      return {
        verified: false,
        reason: 'too-short',
        shortestMoves: shortSearch.moves,
        statesChecked: shortSearch.statesChecked
      };
    }

    const safePath = findSafePathToGeneratedSolution(
      cells,
      cols,
      rows,
      solutionRotations,
      phases
    );
    if (safePath.status !== 'found') {
      return {
        verified: false,
        reason: safePath.status,
        statesChecked: shortSearch.statesChecked + safePath.statesChecked
      };
    }
    if (safePath.path.length < MIN_PROCEDURAL_SOLUTION_MOVES) {
      return {
        verified: false,
        reason: 'too-short',
        shortestMoves: safePath.path.length,
        statesChecked: shortSearch.statesChecked + safePath.statesChecked
      };
    }

    return {
      verified: true,
      minimumMovesAtLeast: MIN_PROCEDURAL_SOLUTION_MOVES,
      safePath: safePath.path,
      statesChecked: shortSearch.statesChecked + safePath.statesChecked
    };
  }

  function generateVerifiedLevel(levelNum, customSeed = null) {
    const seed = customSeed !== null ? customSeed : (levelNum * 7919 + 104729);
    const rng = new SeededRNG(seed);

    // Масштабирование параметров сложности по номеру уровня
const cols =
  levelNum < 30 ? 6 :
  levelNum < 45 ? 7 :
  levelNum < 60 ? 8 :
  levelNum < 80 ? 12 :
  levelNum < 100 ? 13 :
  levelNum < 130 ? 14 : 15;

const rows = cols;

const targetBounces =
  levelNum >= 130 ? 18 :
  levelNum >= 100 ? 16 :
  levelNum >= 80 ? 14 :
  levelNum >= 60 ? 10 :
  Math.min(8, 4 + Math.floor(levelNum / 15));

const useSplitter = levelNum >= 25;
const useFilter = levelNum >= 35;
const usePortal = levelNum >= 55;
const useHazard = levelNum >= 45;
const useMover = levelNum >= 65;

const rejectStats = {
  badPath: 0,
  noReceiverSpace: 0,
  unsolvedRoute: 0,
  obstaclesBreakRoute: 0,
  cannotScramble: 0,
    initialOverload: 0,
    shortSolution: 0,
    noSafeSolution: 0,
    verificationLimit: 0
};

for (let attempt = 0; attempt < 100; attempt++) {
      const cells = {};
      const occupied = new Set();

      // 1. Выбираем старт излучателя на краю поля
      const edge = rng.int(0, 3);
      let sx, sy, dir;
      if (edge === 0) { sx = rng.int(1, cols - 2); sy = 0; dir = 4; }
      else if (edge === 1) { sx = cols - 1; sy = rng.int(1, rows - 2); dir = 6; }
      else if (edge === 2) { sx = rng.int(1, cols - 2); sy = rows - 1; dir = 0; }
      else { sx = 0; sy = rng.int(1, rows - 2); dir = 2; }

      const baseColors = [COLOR_MASK.C, COLOR_MASK.R, COLOR_MASK.G, COLOR_MASK.B, COLOR_MASK.M];
      let currentColor = useFilter ? COLOR_MASK.W : rng.pick(baseColors);

      cells[`${sx},${sy}`] = createCell('emitter', { rot: dir, color: currentColor, rotatable: false });
      occupied.add(`${sx},${sy}`);

     
let cx = sx;
let cy = sy;
const solutionRotations = {};
const straightPaths = [];

// Строим маршрут с возвратом к предыдущему участку,
// если выбранное направление приводит в тупик.

let routeSearchNodes = 0;
const ROUTE_SEARCH_LIMIT = 6000;
function tryBuildRoute(
  bounce,
  x,
  y,
  direction,
  routeCells,
  routeOccupied,
  routeSolutions,
  routeStraight
) {
    routeSearchNodes++;

  if (routeSearchNodes > ROUTE_SEARCH_LIMIT) {
    return null;
  }
  // Все отражатели установлены — проверяем место для приёмника.
  
  if (bounce >= targetBounces) {
    const d = DIRS[direction];

    let rx = x + d.dx * 2;
    let ry = y + d.dy * 2;

    if (
      rx < 0 || ry < 0 ||
      rx >= cols || ry >= rows ||
      routeOccupied.has(`${rx},${ry}`)
    ) {
      rx = x + d.dx;
      ry = y + d.dy;
    }

    if (
      rx < 0 || ry < 0 ||
      rx >= cols || ry >= rows ||
      routeOccupied.has(`${rx},${ry}`)
    ) {
      return null;
    }

    return {
      cells: routeCells,
      occupied: routeOccupied,
      solutions: routeSolutions,
      straight: routeStraight,
      x,
      y,
      direction
    };
  }

  const d = DIRS[direction];
  const maxSteps = Math.max(cols, rows) - 2;

  // Перемешиваем возможные расстояния.
  const distances = [];

  for (let distance = 1; distance <= maxSteps; distance++) {
    distances.push(distance);
  }

  for (let i = distances.length - 1; i > 0; i--) {
    const j = rng.int(0, i);
    [distances[i], distances[j]] = [distances[j], distances[i]];
  }

  for (const distance of distances) {
    const segmentCells = [];
    let valid = true;
    let ex = x;
    let ey = y;

    for (let step = 1; step <= distance; step++) {
      const tx = x + d.dx * step;
      const ty = y + d.dy * step;
      const key = `${tx},${ty}`;

      if (
        tx <= 0 || ty <= 0 ||
        tx >= cols - 1 || ty >= rows - 1 ||
        routeOccupied.has(key)
      ) {
        valid = false;
        break;
      }

      ex = tx;
      ey = ty;

      if (step < distance) {
        segmentCells.push(key);
      }
    }

    if (!valid) continue;

    const key = `${ex},${ey}`;

    // Пробуем оба направления поворота.
    const turns = rng.next() < 0.5 ? [6, 2] : [2, 6];

    for (const turn of turns) {
      const nextCells = { ...routeCells };
      const nextOccupied = new Set(routeOccupied);
      const nextSolutions = { ...routeSolutions };
      const nextStraight = routeStraight.slice();

      for (const pathKey of segmentCells) {
        nextOccupied.add(pathKey);
      }

      if (segmentCells.length >= 2) {
        nextStraight.push(segmentCells.slice());
      }

      const splitterChance =
  levelNum >= 80 ? 0.65 :
  levelNum >= 60 ? 0.55 : 0.45;

      const deviceRoll = rng.next();

      const diagChance =
        levelNum >= 80 ? 0.25 :
        levelNum >= 70 ? 0.15 : 0;

      const deviceType =
        useSplitter &&
        bounce === 1 &&
        deviceRoll < splitterChance
          ? 'splitter'
          : levelNum >= 70 &&
            bounce >= 2 &&
            deviceRoll < diagChance
            ? 'diag'
            : 'mirror';

      let nextDir;
      let solvedRot = 0;

      if (deviceType === 'splitter') {
        solvedRot = rng.int(0, 1);
        const perpStep = solvedRot === 0 ? 2 : 6;
        nextDir = (direction + perpStep) % 8;
      } else {
        nextDir = (direction + turn) % 8;

        if (deviceType === 'diag') {
          for (let r = 0; r < 8; r++) {
            if (reflectDiagMirror(direction, r) === nextDir) {
              solvedRot = r;
              break;
            }
          }
        } else {
          for (let r = 0; r < 4; r++) {
            if (reflectFlatMirror(direction, r) === nextDir) {
              solvedRot = r;
              break;
            }
          }
        }
      }

      nextCells[key] = createCell(deviceType, {
        rot: solvedRot
      });

      nextOccupied.add(key);
      nextSolutions[key] = solvedRot;

      const result = tryBuildRoute(
        bounce + 1,
        ex,
        ey,
        nextDir,
        nextCells,
        nextOccupied,
        nextSolutions,
        nextStraight
      );

      if (result) return result;
    }
  }

  return null;
}

const routeResult = tryBuildRoute(
  0,
  sx,
  sy,
  dir,
  { ...cells },
  new Set(occupied),
  {},
  []
);

if (!routeResult) {
  rejectStats.badPath++;
  continue;
}

// Переносим найденный маршрут в основной уровень.
for (const key of Object.keys(cells)) {
  delete cells[key];
}

Object.assign(cells, routeResult.cells);

occupied.clear();

for (const key of routeResult.occupied) {
  occupied.add(key);
}

Object.assign(solutionRotations, routeResult.solutions);
straightPaths.push(...routeResult.straight);

cx = routeResult.x;
cy = routeResult.y;
dir = routeResult.direction;


      // 3. Ставим приёмник в конце траектории
      const dEnd = DIRS[dir];
      let rx = cx + dEnd.dx * 2;
      let ry = cy + dEnd.dy * 2;
      if (rx < 0 || ry < 0 || rx >= cols || ry >= rows || occupied.has(`${rx},${ry}`)) {
        rx = cx + dEnd.dx;
        ry = cy + dEnd.dy;
      }
      if (rx < 0 || ry < 0 || rx >= cols || ry >= rows || occupied.has(`${rx},${ry}`)) {
          rejectStats.noReceiverSpace++;
          continue;
        }

      // Опционально добавляем фильтр перед приёмником
      if (useFilter && currentColor === COLOR_MASK.W) {
        const fx = cx + dEnd.dx;
        const fy = cy + dEnd.dy;
        if (`${fx},${fy}` !== `${rx},${ry}` && !occupied.has(`${fx},${fy}`)) {
          const targetCol = rng.pick([COLOR_MASK.R, COLOR_MASK.G, COLOR_MASK.B]);
          cells[`${fx},${fy}`] = createCell('filter', { color: targetCol, rotatable: false });
          occupied.add(`${fx},${fy}`);
          currentColor = targetCol;
        }
      }

      cells[`${rx},${ry}`] = createCell('receiver', { color: currentColor, rotatable: false });
      occupied.add(`${rx},${ry}`);

      // Порталы добавляем, только если есть подходящий прямой участок.
      // Отсутствие участка не должно отменять всю генерацию уровня.
      if (usePortal) {
        const portalCandidates = straightPaths.filter(
          path => path.length >= 3
        );

        if (portalCandidates.length > 0) {
          const portalPath = rng.pick(portalCandidates);
          const entryIndex = rng.int(0, portalPath.length - 3);
          const exitIndex = rng.int(entryIndex + 2, portalPath.length - 1);

          const entryKey = portalPath[entryIndex];
          const exitKey = portalPath[exitIndex];

          cells[entryKey] = createCell('portal', {
            portalId: 1,
            rotatable: false
          });

          cells[exitKey] = createCell('portal', {
            portalId: 1,
            rotatable: false
          });
        }
      }
            // Если ставили splitter, добавляем приёмник на вторую ветвь
            // Если ставили splitter, добавляем приёмник на вторую ветвь
      const hasSplitter = Object.values(cells).some(
        cell => cell.type === 'splitter'
      );

      if (hasSplitter) {
        const sim = traceLasers(cells, cols, rows);

        for (const seg of sim.segments) {
          const exitsBoard =
            seg.x2 < 0 || seg.y2 < 0 ||
            seg.x2 >= cols || seg.y2 >= rows;

          if (!exitsBoard) continue;

          const ex = Math.round(seg.x1);
          const ey = Math.round(seg.y1);
          const key = `${ex},${ey}`;

          if (
            ex >= 0 && ey >= 0 &&
            ex < cols && ey < rows &&
            !cells[key]
          ) {
            cells[key] = createCell('receiver', {
              color: seg.color,
              rotatable: false
            });

            occupied.add(key);
            break;
          }
        }
      }

      // 4. Проверяем, что в собранном состоянии уровень 100% решается!
      const verifyCheck = traceLasers(cells, cols, rows);
      if (!verifyCheck.solved) {
        rejectStats.unsolvedRoute++;
        continue;
      }

            // 5. Заполняем большие поля препятствиями вне основного маршрута
const obstacleDensity =
  levelNum < 80 ? 0.12 :
  levelNum < 100 ? 0.14 : 0.15;

const baseObstacleCount = Math.floor(
  cols * rows * obstacleDensity
);

const wallCount = rng.int(
  Math.max(8, baseObstacleCount - 2),
  baseObstacleCount + 2
);

let hazardPlaced = false;
const freeCells = [];

for (let y = 0; y < rows; y++) {
  for (let x = 0; x < cols; x++) {
    const key = `${x},${y}`;

    if (!occupied.has(key)) {
      freeCells.push(key);
    }
  }
}

// Перемешиваем свободные клетки без повторений
for (let i = freeCells.length - 1; i > 0; i--) {
  const j = rng.int(0, i);
  [freeCells[i], freeCells[j]] = [
    freeCells[j],
    freeCells[i]
  ];
}

for (
  let w = 0;
  w < Math.min(wallCount, freeCells.length);
  w++
) {
  const key = freeCells[w];
  const isHaz = useHazard && !hazardPlaced;

  cells[key] = createCell(
    isHaz ? 'hazard' : 'wall',
    { rotatable: false }
  );

  if (isHaz) hazardPlaced = true;
  occupied.add(key);
}
      
            // Гарантируем появление узла перегрузки на нужных уровнях
      if (useHazard && !hazardPlaced) {
        for (let y = 0; y < rows && !hazardPlaced; y++) {
          for (let x = 0; x < cols; x++) {
            const key = `${x},${y}`;

            if (!occupied.has(key)) {
              cells[key] = createCell('hazard', { rotatable: false });
              occupied.add(key);
              hazardPlaced = true;
              break;
            }
          }
        }
      }

      // Добавляем движущуюся заслонку на свободном участке поля
      if (useMover) {
        const moverCandidates = [];

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const key = `${x},${y}`;

            if (occupied.has(key)) continue;

            if (
              x > 0 &&
              x < cols - 1 &&
              !occupied.has(`${x - 1},${y}`) &&
              !occupied.has(`${x + 1},${y}`)
            ) {
              moverCandidates.push({
                x, y, axis: 'x'
              });
            }

            if (
              y > 0 &&
              y < rows - 1 &&
              !occupied.has(`${x},${y - 1}`) &&
              !occupied.has(`${x},${y + 1}`)
            ) {
              moverCandidates.push({
                x, y, axis: 'y'
              });
            }
          }
        }

        if (moverCandidates.length > 0) {
          const spot = rng.pick(moverCandidates);
          const key = `${spot.x},${spot.y}`;

          cells[key] = createCell('mover', {
            rotatable: false,
            moveAxis: spot.axis,
            moveRange: 1,
            movePhase: rng.next() * Math.PI * 2
          });

          occupied.add(key);
        }
      }

      // Повторная проверка после добавления стен
      if (!traceLasers(cells, cols, rows).solved) {
  rejectStats.obstaclesBreakRoute++;
  continue;
}

      // 6. Перемешиваем углы поворота устройств, чтобы игрок решал головоломку
    
              let scrambledMoves = 0;

            for (const k in solutionRotations) {
        const type = cells[k].type;

        const maxStates =
          type === 'diag' ? 8 :
          type === 'splitter' ? 2 : 4;

        const shift = rng.int(1, maxStates - 1);

        cells[k].rot =
          (solutionRotations[k] + shift) % maxStates;

        cells[k].visualRot = cells[k].rot;
        scrambledMoves++;
      }
            // Убеждаемся, что уровень не решён сразу после перемешивания
      if (traceLasers(cells, cols, rows).solved) {
        let foundUnsolved = false;

        for (const key of Object.keys(solutionRotations)) {
          const originalRot = cells[key].rot;

          const maxStates =
  cells[key].type === 'diag' ? 8 :
  cells[key].type === 'splitter' ? 2 : 4;
    for (let shift = 1; shift < maxStates; shift++) {
            cells[key].rot = (originalRot + shift) % maxStates;
            cells[key].visualRot = cells[key].rot;

            if (!traceLasers(cells, cols, rows).solved) {
              foundUnsolved = true;
              break;
            }
          }

          if (foundUnsolved) break;

          cells[key].rot = originalRot;
          cells[key].visualRot = originalRot;
        }

        if (!foundUnsolved) {
  rejectStats.cannotScramble++;
  continue;
}
      }

      const verification = verifyGeneratedCandidate(
        cells,
        cols,
        rows,
        solutionRotations
      );
      if (!verification.verified) {
        if (verification.reason === 'too-short') {
          rejectStats.shortSolution++;
        } else if (verification.reason === 'unsafe-start') {
          rejectStats.initialOverload++;
        } else if (
          verification.reason === 'unsafe' ||
          verification.reason === 'unreachable'
        ) {
          rejectStats.noSafeSolution++;
        } else {
          rejectStats.verificationLimit++;
        }
        continue;
      }

      return {
        cols,
        rows,
        parMoves: scrambledMoves + 2,
        cells,
        verification: {
          minimumMovesAtLeast: verification.minimumMovesAtLeast,
          safePath: verification.safePath,
          statesChecked: verification.statesChecked
        }
      };
    }

    alert(
      'ГЕНЕРАТОР НЕ СОБРАЛ УРОВЕНЬ ЗА 100 ПОПЫТОК\n\n' +
      'Плохой маршрут: ' + rejectStats.badPath + '\n' +
      'Нет места приёмнику: ' + rejectStats.noReceiverSpace + '\n' +
      'Маршрут не решается: ' + rejectStats.unsolvedRoute + '\n' +
      'Препятствия ломают маршрут: ' + rejectStats.obstaclesBreakRoute + '\n' +
      'Не удалось перемешать: ' + rejectStats.cannotScramble + '\n' +
      'Перегрузка в начале: ' + rejectStats.initialOverload + '\n' +
      'Слишком короткое решение: ' + rejectStats.shortSolution + '\n' +
      'Нет безопасного пути: ' + rejectStats.noSafeSolution + '\n' +
      'Проверка не завершена: ' + rejectStats.verificationLimit
    );
    throw new Error(
      `Unable to generate a verified level for campaign level ${levelNum}.`
    );
  }

  function buildLevelData(mode, levelNum) {
    if (mode === 'campaign' && levelNum <= HANDCRAFTED_LEVELS.length) {
      return HANDCRAFTED_LEVELS[levelNum - 1]();
    }
    if (mode === 'daily') {
      const today = new Date().toISOString().slice(0, 10);
      const numericSeed = Number(today.replace(/-/g, '')) + 4201;
      return generateVerifiedLevel(38, numericSeed);
    }
    if (mode === 'endless') {
      return generateVerifiedLevel(15 + levelNum * 4, Date.now() % 1000000 + levelNum * 97);
    }
    return generateVerifiedLevel(levelNum);
  }

  /* =========================================================================
     8. УПРАВЛЕНИЕ СОСТОЯНИЕМ ИГРЫ, ХОЛСТОМ И ЧАСТИЦАМИ
     ========================================================================= */
  const sound = new SoundEngine();

  const bgCanvas = document.getElementById('bgCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  const gameCanvas = document.getElementById('gameCanvas');
  const ctx = gameCanvas.getContext('2d');

  const state = {
    screen: 'menu',
    mode: 'campaign', // 'campaign' | 'daily' | 'endless'
    levelNum: 1,
    endlessStreak: 0,
    grid: {},
    cols: 6,
    rows: 6,
    parMoves: 3,
    moves: 0,
    elapsed: 0,
    remainingTime: 0,
    attemptLifeCharged: false,
    paused: false,
    won: false,
    lost: false,
    traceResult: null,
    particles: [],
    pulseTime: 0,
    // Геометрия отрисовки
    cellSize: 64,
    offsetX: 0,
    offsetY: 0,
    // Перетаскивание
    draggingKey: null,
    dragPixelX: 0,
    dragPixelY: 0,
    dragStartPixelX: 0,
    dragStartPixelY: 0,
    dragMoved: false,

    // Масштабирование поля для уровней 60+
    boardZoom: 1,
    boardPanX: 0,
    boardPanY: 0,
    pinchStartDistance: 0,
    pinchStartZoom: 1,
    pinchStartX: 0,
    pinchStartY: 0,
    pinchStartPanX: 0,
    pinchStartPanY: 0,
    singleFingerPanning: false,
    panTouchStartX: 0,
    panTouchStartY: 0,
    panStartX: 0,
    panStartY: 0
  };

  // Фоновые звёзды и туманности
  const bgStars = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.6 + 0.4,
    speed: Math.random() * 0.015 + 0.004,
    alpha: Math.random() * 0.6 + 0.2
  }));

    function resizeCanvases() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;

    const wrapper = document.getElementById('board-wrapper');
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();

    const availW = Math.max(1, rect.width - 12);
    const availH = Math.max(1, rect.height - 12);

    const cellW = Math.floor(availW / state.cols);
    const cellH = Math.floor(availH / state.rows);

    state.cellSize = Math.max(1, Math.min(82, cellW, cellH));

    gameCanvas.width = state.cellSize * state.cols;
    gameCanvas.height = state.cellSize * state.rows;
  }

  function applyBoardZoom() {
    const enabled = state.levelNum >= 60;

    if (!enabled) {
      gameCanvas.style.transform = '';
      return;
    }

    gameCanvas.style.transformOrigin = 'center center';
    gameCanvas.style.transform =
      `translate(${state.boardPanX}px, ${state.boardPanY}px) scale(${state.boardZoom})`;
  }

  function resetBoardZoom() {
    state.boardZoom = 1;
    state.boardPanX = 0;
    state.boardPanY = 0;
    state.pinchStartDistance = 0;
    applyBoardZoom();
  }

  window.addEventListener('resize', resizeCanvases);

  function spawnParticles(gx, gy, colorHex, count = 14) {
    const cx = (gx + 0.5) * state.cellSize;
    const cy = (gy + 0.5) * state.cellSize;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = Math.random() * 2.6 + 0.8;
      state.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        decay: Math.random() * 0.03 + 0.02,
        color: colorHex,
        size: Math.random() * 3 + 1.5
      });
    }
  }
  function getLevelTimeLimit(levelNum) {
    if (levelNum <= 10) return 180;
    if (levelNum <= 20) return 150;
    if (levelNum <= 30) return 120;
    if (levelNum <= 40) return 105;
    if (levelNum <= 50) return 90;
    if (levelNum <= 70) return 75;
    if (levelNum <= 90) return 60;
    if (levelNum <= 100) return 45;

    return Math.max(
      20,
      45 - Math.floor((levelNum - 101) / 5)
    );
  }


function handleDefeat(reason) {
  if (state.lost || state.won) return;

  state.lost = true;

  if (!state.attemptLifeCharged) {
    spendLife();
    state.attemptLifeCharged = true;
  }

  sound.playOverload();
  document.getElementById('defeat-reason').textContent = reason;

  const retryButton = document.getElementById('btn-retry');

  if (saveData.lives <= 0) {
    retryButton.classList.add('hidden');
  } else {
    retryButton.classList.remove('hidden');
  }

  updateLivesUI();

  setTimeout(() => {
    if (state.lost) {
      document.getElementById('modal-defeat').classList.remove('hidden');
    }
  }, 320);
}

  function startLevel(mode, levelNum) {
    updateLives();

    if (saveData.lives <= 0) {
      hideAllModals();

      document.getElementById('defeat-reason').textContent = t('noLives');
      document.getElementById('btn-retry').classList.add('hidden');
      document.getElementById('modal-defeat').classList.remove('hidden');

      updateLivesUI();
      return;
    }

    document.getElementById('btn-retry').classList.remove('hidden');

    sound.unlock();
    state.mode = mode;
    state.levelNum = levelNum;
    const lvl = buildLevelData(mode, levelNum);

    state.cols = lvl.cols;
    state.rows = lvl.rows;
    state.parMoves = lvl.parMoves || 4;
    state.grid = lvl.cells;
    state.moves = 0;
    state.elapsed = 0;
    state.remainingTime = getLevelTimeLimit(levelNum);
    state.attemptLifeCharged = false;
    state.paused = false;
    state.won = false;
    state.lost = false;
    state.particles = [];
    state.draggingKey = null;

    // Подсказка обучения
    const tutBanner = document.getElementById('tutorial-banner');
    if (lvl.tutorial && mode === 'campaign') {
      document.getElementById('tutorial-text').textContent = t(lvl.tutorial);
      tutBanner.classList.remove('hidden');
    } else {
      tutBanner.classList.add('hidden');
    }

    // Заголовок режима
    const modeBadge = document.getElementById('hud-mode-badge');
    const levelTitle = document.getElementById('hud-level-num');
    if (mode === 'campaign') {
      modeBadge.textContent = t('modeCampaign');
      levelTitle.textContent = `${t('sector')} ${String(levelNum).padStart(2, '0')}`;
    } else if (mode === 'daily') {
      modeBadge.textContent = t('modeDaily');
      levelTitle.textContent = new Date().toISOString().slice(0, 10);
    } else {
      modeBadge.textContent = t('modeEndless');
      levelTitle.textContent = `${t('streak')} ${state.endlessStreak}`;
    }

    hideAllModals();
    switchScreen('game');
    resetBoardZoom();
    resizeCanvases();
    applyBoardZoom();
    recalculatePhysics(false);
    updateHUD();
  }

  function restartCurrentLevel() {
    if (
      state.screen !== 'game' ||
      state.won ||
      state.lost
    ) {
      return;
    }

    if (!spendLife()) {
      updateLivesUI();
      return;
    }

    updateLivesUI();
    startLevel(state.mode, state.levelNum);
  }
  
  function recalculatePhysics(playSounds = true) {
    const prevLit = state.traceResult ? state.traceResult.litReceivers : 0;
    const res = traceLasers(state.grid, state.cols, state.rows, state.pulseTime);
    state.traceResult = res;

    if (playSounds && res.litReceivers > prevLit) {
      sound.playTargetLit();
      for (const k in state.grid) {
        const c = state.grid[k];
        if (c.type === 'receiver' && c.litMask === c.color) {
          const [gx, gy] = k.split(',').map(Number);
          spawnParticles(gx, gy, MASK_TO_HEX[c.color], 18);
        }
      }
    }

    updateHUD();

    // Проверка перегрузки
    if (res.overloadHit && !state.lost && !state.won) {
      handleDefeat(t('reasonOverload'));
      return;
    }

    // Проверка победы
    if (res.solved && !state.won && !state.lost) {
      handleVictory();
    }
  }

  function handleVictory() {
    state.won = true;
    sound.playVictory();

    // Взрыв частиц на всех приёмниках
    for (const k in state.grid) {
      const c = state.grid[k];
      if (c.type === 'receiver') {
        const [gx, gy] = k.split(',').map(Number);
        spawnParticles(gx, gy, MASK_TO_HEX[c.color], 28);
      }
    }

    // Расчёт звёзд (1..3)
    const stars = state.moves <= state.parMoves ? 3 : state.moves <= state.parMoves + 2 ? 2 : 1;
    const timeSec = Number(state.elapsed.toFixed(1));

    if (state.mode === 'campaign') {
      const key = String(state.levelNum);
      saveData.levelStars[key] = Math.max(saveData.levelStars[key] || 0, stars);
      if (!saveData.bestTimes[key] || timeSec < saveData.bestTimes[key]) {
        saveData.bestTimes[key] = timeSec;
      }
      if (state.levelNum >= saveData.unlockedLevel) {
        saveData.unlockedLevel = state.levelNum + 1;
      }
    } else if (state.mode === 'daily') {
      saveData.dailyCompleted = new Date().toISOString().slice(0, 10);
    } else if (state.mode === 'endless') {
      state.endlessStreak++;
      saveData.endlessBest = Math.max(saveData.endlessBest, state.endlessStreak);
    }

    checkAchievements(timeSec);
    persistSave();

    // Отображение окна победы
    document.getElementById('victory-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('win-time').textContent = formatTime(state.elapsed);
    document.getElementById('win-moves').textContent = state.moves;
    const bestVal = state.mode === 'campaign'
      ? formatTime(saveData.bestTimes[String(state.levelNum)] || timeSec)
      : formatTime(timeSec);
    document.getElementById('win-best').textContent = bestVal;

    setTimeout(() => {
      if (state.won) document.getElementById('modal-victory').classList.remove('hidden');
    }, 480);
  }

  /* =========================================================================
     9. ДОСТИЖЕНИЯ
     ========================================================================= */
  const ACHIEVEMENTS_DEF = [
    { id: 'first_light', icon: '✦' },
    { id: 'architect', icon: '◈' },
    { id: 'master', icon: '❖' },
    { id: 'prism_master', icon: '△' },
    { id: 'daily_hero', icon: '☀' },
    { id: 'endless_5', icon: '∞' },
    { id: 'perfectionist', icon: '★' },
    { id: 'speedrunner', icon: '⚡' }
  ];

  function unlockAchievement(id) {
    if (saveData.achievements[id]) return;
    saveData.achievements[id] = true;
    persistSave();

    const [title] = t(`ach_${id}`);
    const toast = document.getElementById('toast-achievement');
    document.getElementById('toast-name').textContent = title;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3400);
  }

  function checkAchievements(timeSec) {
    const completedCount = Object.keys(saveData.levelStars).length;
    const threeStarsCount = Object.values(saveData.levelStars).filter(s => s === 3).length;

    if (completedCount >= 1) unlockAchievement('first_light');
    if (completedCount >= 15) unlockAchievement('architect');
    if (completedCount >= 40) unlockAchievement('master');
    if (threeStarsCount >= 10) unlockAchievement('perfectionist');
    if (timeSec < 6.0) unlockAchievement('speedrunner');
    if (state.mode === 'daily') unlockAchievement('daily_hero');
    if (state.endlessStreak >= 5) unlockAchievement('endless_5');

        for (const k in state.grid) {
      const cell = state.grid[k];

      if (
        cell.type === 'prism' &&
        cell.litMask === COLOR_MASK.W
      ) {
        unlockAchievement('prism_master');
        break;
      }
    }
  }



  /* =========================================================================
     10. ВВОД (МЫШЬ И СЕНСОРНЫЙ ЭКРАН: КЛИК-ПОВОРОТ И ПЕРЕТАСКИВАНИЕ)
     ========================================================================= */
      function getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  function getTouchCenter(touches) {
    return {
      x: (touches[0].clientX + touches[1].clientX) / 2,
      y: (touches[0].clientY + touches[1].clientY) / 2
    };
  }

  function clampBoardPan() {
    const wrapper = document.getElementById('board-wrapper');
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const scaledW = gameCanvas.width * state.boardZoom;
    const scaledH = gameCanvas.height * state.boardZoom;

    const maxX = Math.max(0, (scaledW - rect.width) / 2);
    const maxY = Math.max(0, (scaledH - rect.height) / 2);

    state.boardPanX = Math.max(-maxX, Math.min(maxX, state.boardPanX));
    state.boardPanY = Math.max(-maxY, Math.min(maxY, state.boardPanY));
  }

  function startPinch(e) {
    if (state.levelNum < 60 || e.touches.length < 2) return;

    state.draggingKey = null;
    state.dragMoved = false;

    state.pinchStartDistance = getTouchDistance(e.touches);
    state.pinchStartZoom = state.boardZoom;

    const center = getTouchCenter(e.touches);
    state.pinchStartX = center.x;
    state.pinchStartY = center.y;
    state.pinchStartPanX = state.boardPanX;
    state.pinchStartPanY = state.boardPanY;
  }

  function movePinch(e) {
    if (
      state.levelNum < 60 ||
      e.touches.length < 2 ||
      !state.pinchStartDistance
    ) return;

    e.preventDefault();

    const distance = getTouchDistance(e.touches);
    const center = getTouchCenter(e.touches);

    state.boardZoom = Math.max(
      1,
      Math.min(2.5, state.pinchStartZoom * distance / state.pinchStartDistance)
    );

    state.boardPanX =
      state.pinchStartPanX + center.x - state.pinchStartX;
    state.boardPanY =
      state.pinchStartPanY + center.y - state.pinchStartY;

    clampBoardPan();
    applyBoardZoom();
  }
    
    function getGridCoordsFromEvent(e) {
    const rect = gameCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const zoom = state.levelNum >= 60 ? state.boardZoom : 1;

    const px = (clientX - rect.left) / zoom;
    const py = (clientY - rect.top) / zoom;
    const gx = Math.floor(px / state.cellSize);
    const gy = Math.floor(py / state.cellSize);

    return { gx, gy, px, py };
  }

  function onPointerDown(e) {
    if (state.paused || state.won || state.lost || state.screen !== 'game') return;
    sound.unlock();
    const { gx, gy, px, py } = getGridCoordsFromEvent(e);
    if (gx < 0 || gy < 0 || gx >= state.cols || gy >= state.rows) return;

    const key = `${gx},${gy}`;
    const cell = state.grid[key];
    if (!cell) return;

    if (cell.movable) {
      state.draggingKey = key;
      state.dragPixelX = px;
      state.dragPixelY = py;
      state.dragStartPixelX = px;
      state.dragStartPixelY = py;
      state.dragMoved = false;
    } else if (cell.rotatable) {
      rotateCell(key);
    }
  }

    function onPointerMove(e) {
    if (!state.draggingKey) return;
    e.preventDefault();

    const { px, py } = getGridCoordsFromEvent(e);

    if (
      Math.hypot(
        px - state.dragStartPixelX,
        py - state.dragStartPixelY
      ) > 10
    ) {
      state.dragMoved = true;
    }

    state.dragPixelX = px;
    state.dragPixelY = py;
  }

  function onPointerUp(e) {
    if (!state.draggingKey) return;
        const point = e.changedTouches?.[0] || e;

        if (
      Number.isFinite(point.clientX) &&
      Number.isFinite(point.clientY)
    ) {
      const coords = getGridCoordsFromEvent(point);
      state.dragPixelX = coords.px;
      state.dragPixelY = coords.py;
    }
    const fromKey = state.draggingKey;
    const cell = state.grid[fromKey];
    state.draggingKey = null;

    if (!state.dragMoved) {
      // Короткий тап по перетаскиваемому устройству поворачивает его
      if (cell && cell.rotatable) rotateCell(fromKey);
      return;
    }

    const tx = Math.floor(state.dragPixelX / state.cellSize);
    const ty = Math.floor(state.dragPixelY / state.cellSize);
    const toKey = `${tx},${ty}`;

    if (
      tx >= 0 && ty >= 0 && tx < state.cols && ty < state.rows &&
      toKey !== fromKey && !state.grid[toKey]
    ) {
      delete state.grid[fromKey];
      state.grid[toKey] = cell;
      state.moves++;
      sound.playDrag();
      spawnParticles(tx, ty, '#a855f7', 10);
      recalculatePhysics(true);
    }
  }

  function rotateCell(key) {
    const cell = state.grid[key];
    if (!cell || !cell.rotatable) return;
    const maxStates =
  cell.type === 'diag' ? 8 :
  cell.type === 'splitter' ? 2 : 4;
    cell.rot = (cell.rot + 1) % maxStates;
    state.moves++;
    sound.playRotate();

    const [gx, gy] = key.split(',').map(Number);
    spawnParticles(gx, gy, '#00f0ff', 7);
    recalculatePhysics(true);
  }

  gameCanvas.addEventListener('mousedown', onPointerDown);
  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('mouseup', onPointerUp);

  gameCanvas.addEventListener('wheel', (e) => {
    if (state.levelNum < 60) return;

    e.preventDefault();

    state.boardZoom = Math.max(
      1,
      Math.min(2.5, state.boardZoom * (e.deltaY < 0 ? 1.1 : 0.9))
    );

    clampBoardPan();
    applyBoardZoom();
  }, { passive: false });

      document.getElementById('board-wrapper').addEventListener('touchstart', (e) => {
    e.preventDefault();

    if (e.touches.length >= 2) {
      state.singleFingerPanning = false;
      startPinch(e);
      return;
    }

    state.pinchStartDistance = 0;
    state.singleFingerPanning = false;

    if (state.levelNum >= 60 && state.boardZoom > 1) {
      const touch = e.touches[0];
      const { gx, gy } = getGridCoordsFromEvent(e);
      const key = `${gx},${gy}`;
      const cell = state.grid[key];

      if (!cell) {
        state.singleFingerPanning = true;
        state.panTouchStartX = touch.clientX;
        state.panTouchStartY = touch.clientY;
        state.panStartX = state.boardPanX;
        state.panStartY = state.boardPanY;
        return;
      }
    }

    onPointerDown(e);
  }, { passive: false });

  document.getElementById('board-wrapper').addEventListener('touchmove', (e) => {
    if (e.touches.length >= 2) {
      state.singleFingerPanning = false;
      movePinch(e);
      return;
    }

    if (state.singleFingerPanning && e.touches.length === 1) {
      e.preventDefault();

      const touch = e.touches[0];

      state.boardPanX =
        state.panStartX + touch.clientX - state.panTouchStartX;
      state.boardPanY =
        state.panStartY + touch.clientY - state.panTouchStartY;

      clampBoardPan();
      applyBoardZoom();
      return;
    }

    onPointerMove(e);
  }, { passive: false });

  window.addEventListener('touchend', (e) => {
    if (state.singleFingerPanning) {
      state.singleFingerPanning = false;
      state.pinchStartDistance = 0;
      return;
    }

    if (e.touches.length < 2) {
      state.pinchStartDistance = 0;
    }

    onPointerUp(e);
  });

  window.addEventListener('touchcancel', () => {
    state.draggingKey = null;
    state.dragMoved = false;
    state.pinchStartDistance = 0;
    state.singleFingerPanning = false;
  });

  /* =========================================================================
     11. РЕНДЕРИНГ (ФОН + ИГРОВОЕ ПОЛЕ + НЕОНОВЫЕ ЛУЧИ + УСТРОЙСТВА)
     ========================================================================= */


function renderBackground(dt) {
  const w = bgCanvas.width;
  const h = bgCanvas.height;
  const isSolar = saveData.settings.theme === 'solar';

  renderBackground.time = (renderBackground.time || 0) + dt;
  const time = renderBackground.time;

  const cx = w * 0.5;
  const cy = h * 0.47;
  const size = Math.min(w, h);
  const ctx = bgCtx;

  const colors = isSolar
    ? {
        core: 'rgba(255, 116, 55, 0.18)',
        main: 'rgba(255, 166, 75, 0.55)',
        secondary: 'rgba(255, 55, 135, 0.42)',
        line: 'rgba(255, 174, 100, 0.22)',
        star: 'rgba(255, 190, 130, '
      }
    : {
        core: 'rgba(35, 155, 255, 0.18)',
        main: 'rgba(90, 215, 255, 0.55)',
        secondary: 'rgba(155, 105, 255, 0.42)',
        line: 'rgba(100, 190, 255, 0.22)',
        star: 'rgba(150, 220, 255, '
      };

  // Глубокий многослойный фон
  const background = ctx.createLinearGradient(0, 0, w, h);

  if (isSolar) {
    background.addColorStop(0, '#160817');
    background.addColorStop(0.48, '#090713');
    background.addColorStop(1, '#1b0910');
  } else {
    background.addColorStop(0, '#071526');
    background.addColorStop(0.48, '#050914');
    background.addColorStop(1, '#0b0920');
  }

  ctx.fillStyle = background;
  ctx.fillRect(0, 0, w, h);

  // Большие цветовые облака
  const glow = ctx.createRadialGradient(
    cx + Math.sin(time * 0.22) * size * 0.12,
    cy + Math.cos(time * 0.18) * size * 0.1,
    0,
    cx,
    cy,
    size * 0.82
  );

  glow.addColorStop(0, colors.core);
  glow.addColorStop(0.42, colors.secondary);
  glow.addColorStop(1, 'transparent');

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Движущиеся световые лучи
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  for (let i = 0; i < 5; i++) {
    const x = ((i * 0.29 + time * 0.018) % 1.4 - 0.2) * w;
    const beam = ctx.createLinearGradient(
      x - size * 0.15, 0,
      x + size * 0.15, h
    );

    beam.addColorStop(0, 'transparent');
    beam.addColorStop(0.5, colors.line);
    beam.addColorStop(1, 'transparent');

    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x - size * 0.08, 0);
    ctx.lineTo(x + size * 0.08, 0);
    ctx.lineTo(x + size * 0.28, h);
    ctx.lineTo(x + size * 0.12, h);
    ctx.closePath();
    ctx.fill();
  }

  // Центральная оптическая конструкция
  ctx.translate(cx, cy);
  ctx.rotate(time * 0.035);

  const rings = [
    { r: size * 0.19, width: 1.2, alpha: 0.20 },
    { r: size * 0.27, width: 1.8, alpha: 0.32 },
    { r: size * 0.36, width: 1, alpha: 0.16 }
  ];

  for (let i = 0; i < rings.length; i++) {
    const ring = rings[i];

    ctx.beginPath();
    ctx.ellipse(
      0, 0,
      ring.r,
      ring.r * (0.48 + i * 0.08),
      i * 0.45,
      time * (i % 2 ? -0.15 : 0.15),
      Math.PI * 2 + time * (i % 2 ? -0.15 : 0.15)
    );

    ctx.strokeStyle = i === 1 ? colors.main : colors.line;
    ctx.globalAlpha = ring.alpha;
    ctx.lineWidth = ring.width;
    ctx.stroke();
  }

  ctx.globalAlpha = 1;

  // Световые сегменты на орбитах
  for (let i = 0; i < 8; i++) {
    const angle = time * (i % 2 ? -0.32 : 0.24) + i * Math.PI / 4;
    const radius = size * (0.21 + (i % 3) * 0.065);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.58;

    ctx.beginPath();
    ctx.arc(x, y, size * 0.006, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? colors.main : colors.secondary;
    ctx.shadowColor = colors.main;
    ctx.shadowBlur = 18;
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  ctx.restore();

  // Далёкие звёзды
  for (const s of bgStars) {
    s.y -= s.speed * dt;

    if (s.y < 0) {
      s.y = 1;
      s.x = Math.random();
    }

    ctx.beginPath();
    ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
    ctx.fillStyle = colors.star + s.alpha + ')';
    ctx.fill();
  }

  // Дополнительные мерцающие частицы
  for (let i = 0; i < 24; i++) {
    const x = (Math.sin(i * 127.1 + time * 0.12) * 0.5 + 0.5) * w;
    const y = (Math.cos(i * 91.7 + time * 0.09) * 0.5 + 0.5) * h;
    const pulse = 0.35 + (Math.sin(time * 1.8 + i) + 1) * 0.25;

    ctx.beginPath();
    ctx.arc(x, y, 1 + pulse, 0, Math.PI * 2);
    ctx.fillStyle = colors.star + pulse + ')';
    ctx.fill();
  }

  ctx.globalCompositeOperation = 'source-over';
}

  function renderBoard(dt) {
    const cs = state.cellSize;
    const w = gameCanvas.width;
    const h = gameCanvas.height;

    ctx.clearRect(0, 0, w, h);

    // Подложка поля
    ctx.fillStyle = 'rgba(7, 12, 26, 0.88)';
    ctx.fillRect(0, 0, w, h);

    // Сетка с футуристическими узлами
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= state.cols; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cs, 0);
      ctx.lineTo(x * cs, h);
      ctx.stroke();
    }
    for (let y = 0; y <= state.rows; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cs);
      ctx.lineTo(w, y * cs);
      ctx.stroke();
    }

    // Точки пересечений сетки
    ctx.fillStyle = 'rgba(0, 240, 255, 0.18)';
    for (let x = 1; x < state.cols; x++) {
      for (let y = 1; y < state.rows; y++) {
        ctx.fillRect(x * cs - 1, y * cs - 1, 2, 2);
      }
    }

    // Отрисовка лазерных лучей (многослойное неоновое свечение + пульсация)
    if (state.traceResult) {
      const pulse = 0.85 + Math.sin(state.pulseTime * 9) * 0.15;
      ctx.lineCap = 'round';

      for (const seg of state.traceResult.segments) {
        const x1 = (seg.x1 + 0.5) * cs;
        const y1 = (seg.y1 + 0.5) * cs;
        const x2 = (seg.x2 + 0.5) * cs;
        const y2 = (seg.y2 + 0.5) * cs;
        const hex = MASK_TO_HEX[seg.color] || '#00f0ff';

        // Внешний ореол
        ctx.save();
        ctx.strokeStyle = hex;
        ctx.globalAlpha = 0.28 * pulse;
        ctx.lineWidth = cs * 0.24;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Средний слой
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = cs * 0.1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Яркое белое ядро луча
        ctx.strokeStyle = '#ffffff';
        ctx.globalAlpha = 0.95;
        ctx.lineWidth = Math.max(2, cs * 0.036);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      }
    }

        // Отрисовка устройств на поле
    for (const key in state.grid) {
      if (key === state.draggingKey && state.dragMoved) continue;

      const cell = state.grid[key];
      const [gx, gy] = key.split(',').map(Number);

      let drawX = gx;
      let drawY = gy;

      if (cell.type === 'mover') {
        const offset = Math.round(
          Math.sin((state.pulseTime + cell.movePhase) * 1.4) *
          cell.moveRange
        );

        if (cell.moveAxis === 'x') drawX += offset;
        else drawY += offset;
      }

      drawDevice(
        cell,
        (drawX + 0.5) * cs,
        (drawY + 0.5) * cs,
        cs,
        dt
      );
    }

    // Перетаскиваемое устройство поверх всего
    if (state.draggingKey && state.dragMoved && state.grid[state.draggingKey]) {
      drawDevice(state.grid[state.draggingKey], state.dragPixelX, state.dragPixelY, cs * 1.08, dt);
    }

    // Частицы
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawDevice(cell, cx, cy, cs, dt) {
    // Плавная интерполяция угла поворота
    const maxStates =
  cell.type === 'diag' ? 8 :
  cell.type === 'splitter' ? 2 : 4;
    let diff = cell.rot - cell.visualRot;
    if (diff < -maxStates / 2) diff += maxStates;
    if (diff > maxStates / 2) diff -= maxStates;
    cell.visualRot += diff * Math.min(1, dt * 18);

    const stepAngle =
  cell.type === 'diag' ? Math.PI / 4 :
  cell.type === 'splitter' ? Math.PI / 2 :
  cell.type === 'prism' ? Math.PI / 2 :
  -Math.PI / 4;
    const angleRad = cell.visualRot * stepAngle;
    const r = cs * 0.36;

    ctx.save();
    ctx.translate(cx, cy);

    // Рамка для перетаскиваемых устройств
    if (cell.movable) {
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.75)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(-cs * 0.42, -cs * 0.42, cs * 0.84, cs * 0.84);
      ctx.setLineDash([]);
    }

    const colHex = MASK_TO_HEX[cell.color] || '#00f0ff';

    switch (cell.type) {
      case 'wall': {
        ctx.fillStyle = '#162038';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-r, -r, r * 2, r * 2, 8);
        ctx.fill();
        ctx.stroke();
        // Диагональная насечка
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.beginPath();
        ctx.moveTo(-r * 0.5, -r * 0.5);
        ctx.lineTo(r * 0.5, r * 0.5);
        ctx.moveTo(r * 0.5, -r * 0.5);
        ctx.lineTo(-r * 0.5, r * 0.5);
        ctx.stroke();
        break;
      }

      case 'hazard': {
        const pulse = 1 + Math.sin(state.pulseTime * 8) * 0.08;
        ctx.scale(pulse, pulse);
        ctx.fillStyle = 'rgba(244, 63, 94, 0.2)';
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          const rad = i % 2 === 0 ? r * 1.05 : r * 0.55;
          if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'emitter': {
        ctx.rotate(cell.rot * (Math.PI / 4));
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = colHex;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Сопло лазера (направлено вверх в локальных координатах dir=0)
        ctx.fillStyle = colHex;
        ctx.fillRect(-r * 0.28, -r * 1.15, r * 0.56, r * 0.55);
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'receiver': {
        const isLit = cell.litMask === cell.color;
        ctx.fillStyle = isLit ? colHex : 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = colHex;
        ctx.lineWidth = isLit ? 3.5 : 2.2;
        if (isLit) {
          ctx.shadowColor = colHex;
          ctx.shadowBlur = 18;
        }
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Внутреннее кольцо и буквенный код цвета
        ctx.fillStyle = isLit ? '#040711' : colHex;
        ctx.font = `bold ${Math.round(cs * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(MASK_TO_LABEL[cell.color] || '', 0, 1);
        break;
      }

      case 'mirror':
      case 'diag': {
        // База поворотного узла
        ctx.fillStyle = 'rgba(30, 41, 59, 0.65)';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
        ctx.fill();

        // Ориентация зеркала: rot=0 -> '/' (-45 deg)
        ctx.rotate(-Math.PI / 4 + angleRad);
        ctx.strokeStyle = cell.type === 'diag' ? '#38bdf8' : '#e2e8f0';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-r * 0.95, 0);
        ctx.lineTo(r * 0.95, 0);
        ctx.stroke();

        // Неоновая отражающая кромка
        ctx.strokeStyle = cell.litMask > 0 ? MASK_TO_HEX[cell.litMask] : '#00f0ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-r * 0.85, -2);
        ctx.lineTo(r * 0.85, -2);
        ctx.stroke();
        break;
      }

      case 'splitter': {
        ctx.rotate(-Math.PI / 4 + angleRad);
        ctx.fillStyle = 'rgba(0, 240, 255, 0.14)';
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(-r * 0.68, -r * 0.68, r * 1.36, r * 1.36);

        // Полупрозрачная диагональная пластина
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-r * 0.85, 0);
        ctx.lineTo(r * 0.85, 0);
        ctx.stroke();
        break;
      }

      case 'filter': {
        ctx.fillStyle = colHex;
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = colHex;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.round(cs * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(MASK_TO_LABEL[cell.color], 0, 1);
        break;
      }

      case 'prism': {
        ctx.rotate(angleRad);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
          const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
          const px = Math.cos(a) * r * 1.05;
          const py = Math.sin(a) * r * 1.05;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'portal': {
        const spin = state.pulseTime * 2.5;
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.88, spin, spin + Math.PI * 1.45);
        ctx.stroke();

        ctx.strokeStyle = '#00f0ff';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.56, -spin * 1.3, -spin * 1.3 + Math.PI * 1.3);
        ctx.stroke();
        break;
      }

      case 'switch': {
        const active = state.traceResult && state.traceResult.activeLinks.has(cell.linkId);
        ctx.fillStyle = active ? 'rgba(16, 185, 129, 0.35)' : 'rgba(15, 23, 42, 0.8)';
        ctx.strokeStyle = active ? '#10b981' : colHex;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.85);
        ctx.lineTo(r * 0.85, 0);
        ctx.lineTo(0, r * 0.85);
        ctx.lineTo(-r * 0.85, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'gate': {
        const open = state.traceResult && state.traceResult.activeLinks.has(cell.linkId);
        ctx.strokeStyle = open ? 'rgba(16, 185, 129, 0.35)' : '#f59e0b';
        ctx.lineWidth = open ? 1.5 : 4;
        ctx.setLineDash(open ? [4, 4] : []);
        ctx.strokeRect(-r * 0.85, -r * 0.85, r * 1.7, r * 1.7);
        ctx.setLineDash([]);
        break;
      }
            case 'mover': {
        ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(-r * 0.8, -r * 0.8, r * 1.6, r * 1.6, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-r * 0.5, -r * 0.12, r, r * 0.24);

        ctx.strokeStyle = '#fff7ed';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-r * 0.3, -r * 0.35);
        ctx.lineTo(r * 0.3, r * 0.35);
        ctx.moveTo(r * 0.3, -r * 0.35);
        ctx.lineTo(-r * 0.3, r * 0.35);
        ctx.stroke();
        break;
      }
    }

    ctx.restore();
  }

  /* =========================================================================
     12. ИГРОВОЙ ЦИКЛ И ИНТЕРФЕЙС (UI)
     ========================================================================= */
  let lastFrameTime = performance.now();
  let moverTraceAccumulator = 0;
  let lifeUiAccumulator = 0;

  function gameLoop(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    state.pulseTime += dt;
        if (
      state.screen === 'game' &&
      !state.paused &&
      !state.won &&
      !state.lost
    ) {
      const hasMovers = Object.values(state.grid).some(
        cell => cell.type === 'mover'
      );

      if (hasMovers) {
        moverTraceAccumulator += dt;

        if (moverTraceAccumulator >= 0.1) {
          moverTraceAccumulator = 0;
          recalculatePhysics(false);
        }
      } else {
        moverTraceAccumulator = 0;
      }
    }
    renderBackground(dt);
        lifeUiAccumulator += dt;

    if (lifeUiAccumulator >= 1) {
      lifeUiAccumulator = 0;
      updateLivesUI();
    }

    if (state.screen === 'game') {
      if (!state.paused && !state.won && !state.lost) {
        state.elapsed += dt;
        state.remainingTime = Math.max(0, state.remainingTime - dt);

        document.getElementById('hud-timer').textContent =
          formatTime(state.remainingTime);

        if (state.remainingTime <= 0) {
          handleDefeat(t('reasonTime'));
        }
      }
      renderBoard(dt);
    }

    requestAnimationFrame(gameLoop);
  }

  function formatTime(sec) {
    const total = Math.floor(sec);
    const m = String(Math.floor(total / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateHUD() {
    document.getElementById('hud-moves').textContent = state.moves;
    if (!state.traceResult) return;

    const { litReceivers, totalReceivers, receiverList } = state.traceResult;
    document.getElementById('hud-targets-text').textContent = `${litReceivers}/${totalReceivers}`;
    const pct = totalReceivers > 0 ? (litReceivers / totalReceivers) * 100 : 0;
    document.getElementById('hud-progress-fill').style.width = `${pct}%`;

    const dotsContainer = document.getElementById('hud-targets-dots');
    dotsContainer.innerHTML = '';
    for (const r of receiverList) {
      const dot = document.createElement('span');
      dot.className = 'target-dot' + (r.lit ? ' lit' : '');
      const hex = MASK_TO_HEX[r.color] || '#00f0ff';
      dot.style.backgroundColor = r.lit ? hex : 'transparent';
      dot.style.borderColor = hex;
      if (r.lit) dot.style.boxShadow = `0 0 8px ${hex}`;
      dotsContainer.appendChild(dot);
    }
  }

  function switchScreen(name) {
    state.screen = name;
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    const target = document.getElementById(`screen-${name}`);
    if (target) target.classList.add('active');

    if (name === 'menu') refreshMenuStats();
    if (name === 'levels') renderLevelsGrid('1-20');
    if (name === 'achievements') renderAchievementsList();
  }

  function hideAllModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
  }

  function updateLivesUI() {
    updateLives();

    const countText = `${saveData.lives}/${MAX_LIVES}`;
    const timerText = saveData.lives >= MAX_LIVES
      ? t('lifeFull')
      : `${t('lifeRegen')}: ${getLifeRegenText()}`;

    const menuCount = document.getElementById('menu-lives');
    const menuTimer = document.getElementById('menu-life-timer');
    const hudCount = document.getElementById('hud-lives');
    const hudTimer = document.getElementById('hud-life-timer');

    if (menuCount) menuCount.textContent = countText;
    if (menuTimer) menuTimer.textContent = timerText;
    if (hudCount) hudCount.textContent = countText;
    if (hudTimer) hudTimer.textContent = timerText;
  }
  
  function refreshMenuStats() {
    const totalStars = Object.values(saveData.levelStars).reduce((a, b) => a + b, 0);
    document.getElementById('menu-campaign-progress').textContent = `${saveData.unlockedLevel} / 100+`;
    document.getElementById('menu-total-stars').textContent = totalStars;
        updateLivesUI();

    const today = new Date().toISOString().slice(0, 10);
    const badge = document.getElementById('daily-badge');
    if (saveData.dailyCompleted === today) badge.classList.remove('hidden');
    else badge.classList.add('hidden');
  }

  function renderLevelsGrid(rangeStr) {
    const [start, end] = rangeStr.split('-').map(Number);
    const gridEl = document.getElementById('levels-grid');
    gridEl.innerHTML = '';

    for (let i = start; i <= end; i++) {
      const tile = document.createElement('button');
      const unlocked = i <= saveData.unlockedLevel;
      const stars = saveData.levelStars[String(i)] || 0;

      tile.className = 'level-tile' +
        (!unlocked ? ' locked' : '') +
        (stars > 0 ? ' completed' : '') +
        (i === saveData.unlockedLevel ? ' current' : '');

      tile.innerHTML = `
        <span class="num">${unlocked ? String(i).padStart(2, '0') : '🔒'}</span>
        <span class="stars">${unlocked ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : ''}</span>
      `;

      if (unlocked) {
        tile.addEventListener('click', () => {
          sound.playClick();
          startLevel('campaign', i);
        });
      }
      gridEl.appendChild(tile);
    }
  }

  function renderAchievementsList() {
    const list = document.getElementById('achievements-list');
    list.innerHTML = '';
    for (const item of ACHIEVEMENTS_DEF) {
      const unlocked = !!saveData.achievements[item.id];
      const [title, desc] = t(`ach_${item.id}`);
      const row = document.createElement('div');
      row.className = 'ach-item' + (unlocked ? ' unlocked' : '');
      row.innerHTML = `
        <div class="ach-icon">${item.icon}</div>
        <div class="ach-info">
          <h4>${title}</h4>
          <p>${desc}</p>
        </div>
      `;
      list.appendChild(row);
    }
  }

  function applyLocalization() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    document.getElementById('toggle-lang').textContent = t('langName');
    document.getElementById('toggle-theme').textContent =
      saveData.settings.theme === 'solar' ? t('themeSolar') : t('themeCosmic');
  }

  function applySettingsToUI() {
    sound.sfxEnabled = saveData.settings.sfx;
    sound.musicEnabled = saveData.settings.music;

    const sfxBtn = document.getElementById('toggle-sfx');
    sfxBtn.textContent = saveData.settings.sfx ? 'ON' : 'OFF';
    sfxBtn.classList.toggle('active', saveData.settings.sfx);

    const musBtn = document.getElementById('toggle-music');
    musBtn.textContent = saveData.settings.music ? 'ON' : 'OFF';
    musBtn.classList.toggle('active', saveData.settings.music);

    document.body.className = saveData.settings.theme === 'solar' ? 'theme-solar' : 'theme-cosmic';
    applyLocalization();
  }

  /* =========================================================================
     13. ПРИВЯЗКА ВСЕХ КНОПОК ИНТЕРФЕЙСА
     ========================================================================= */
  document.getElementById('btn-play').addEventListener('click', () => {
    sound.playClick();
    startLevel('campaign', saveData.unlockedLevel);
  });

  document.getElementById('btn-campaign').addEventListener('click', () => {
    sound.playClick();
    switchScreen('levels');
  });

  document.getElementById('btn-daily').addEventListener('click', () => {
    sound.playClick();
    startLevel('daily', 1);
  });

  document.getElementById('btn-endless').addEventListener('click', () => {
    sound.playClick();
    state.endlessStreak = 0;
    startLevel('endless', 1);
  });

  document.getElementById('btn-achievements').addEventListener('click', () => {
    sound.playClick();
    switchScreen('achievements');
  });

  document.getElementById('btn-settings').addEventListener('click', () => {
    sound.playClick();
    switchScreen('settings');
  });

  document.querySelectorAll('.back-to-menu').forEach(btn => {
    btn.addEventListener('click', () => {
      sound.playClick();
      switchScreen('menu');
    });
  });

  document.querySelectorAll('.tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      sound.playClick();
      document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderLevelsGrid(tab.getAttribute('data-range'));
    });
  });

  // Настройки
  document.getElementById('toggle-sfx').addEventListener('click', () => {
    saveData.settings.sfx = !saveData.settings.sfx;
    applySettingsToUI();
    sound.playClick();
    persistSave();
  });

  document.getElementById('toggle-music').addEventListener('click', () => {
    sound.unlock();
    saveData.settings.music = !saveData.settings.music;
    applySettingsToUI();
    sound.playClick();
    persistSave();
  });

  document.getElementById('toggle-theme').addEventListener('click', () => {
    saveData.settings.theme = saveData.settings.theme === 'cosmic' ? 'solar' : 'cosmic';
    applySettingsToUI();
    sound.playClick();
    persistSave();
  });

  document.getElementById('toggle-lang').addEventListener('click', () => {
    saveData.settings.lang = saveData.settings.lang === 'en' ? 'ru' : 'en';
    applySettingsToUI();
    sound.playClick();
    persistSave();
  });

  document.getElementById('btn-reset-save').addEventListener('click', () => {
    if (confirm(t('resetConfirm'))) {
      saveData = cloneDefaultSave();
      persistSave();
      applySettingsToUI();
      refreshMenuStats();
    }
  });

  // Игровой HUD и модальные окна
  document.getElementById('btn-game-menu').addEventListener('click', () => {
    sound.playClick();
    hideAllModals();
    switchScreen('menu');
  });

  document.getElementById('btn-pause').addEventListener('click', () => {
    sound.playClick();
    state.paused = true;
    document.getElementById('modal-pause').classList.remove('hidden');
  });

  document.getElementById('btn-resume').addEventListener('click', () => {
    sound.playClick();
    state.paused = false;
    hideAllModals();
  });

  document.getElementById('btn-restart').addEventListener('click', () => {
    sound.playClick();
    restartCurrentLevel();
  });

  document.getElementById('btn-pause-restart').addEventListener('click', () => {
    sound.playClick();
    restartCurrentLevel();
  });

  document.getElementById('btn-pause-menu').addEventListener('click', () => {
    sound.playClick();
    hideAllModals();
    switchScreen('menu');
  });

let pendingNextLevel = null;

function continueAfterInterstitial() {
  if (!pendingNextLevel) return;

  const next = pendingNextLevel;
  pendingNextLevel = null;

  document.getElementById('btn-next-level').disabled = false;
  startLevel(next.mode, next.level);
}

window.onInterstitialAdClosed = continueAfterInterstitial;
window.onInterstitialAdUnavailable = continueAfterInterstitial;

document.getElementById('btn-next-level').addEventListener('click', () => {
  if (pendingNextLevel) return;

  sound.playClick();

  let nextMode;
  let nextLevel;

  if (state.mode === 'campaign') {
    nextMode = 'campaign';
    nextLevel = state.levelNum + 1;
  } else if (state.mode === 'endless') {
    nextMode = 'endless';
    nextLevel = state.levelNum + 1;
  } else {
    nextMode = 'campaign';
    nextLevel = saveData.unlockedLevel;
  }

  const shouldShowAd =
    nextMode === 'campaign' &&
    nextLevel >= 20 &&
    (nextLevel - 20) % 3 === 0;

  if (shouldShowAd && window.AndroidAds &&
      typeof AndroidAds.showInterstitialAd === 'function') {
    pendingNextLevel = { mode: nextMode, level: nextLevel };
    document.getElementById('btn-next-level').disabled = true;
    AndroidAds.showInterstitialAd();
    return;
  }

  startLevel(nextMode, nextLevel);
});

  document.getElementById('btn-win-menu').addEventListener('click', () => {
    sound.playClick();
    hideAllModals();
    switchScreen('menu');
  });

  document.getElementById('btn-retry').addEventListener('click', () => {
    sound.playClick();
    startLevel(state.mode, state.levelNum);
  });

  document.getElementById('btn-defeat-menu').addEventListener('click', () => {
    sound.playClick();
    hideAllModals();
    switchScreen('menu');
  });

  // Инициализация запуска
  applySettingsToUI();
  refreshMenuStats();
  resizeCanvases();
  requestAnimationFrame(gameLoop);
})();
