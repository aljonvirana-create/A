/* ==========================================================================
   Christmas Surprise Interactive Experience
   Customize the SURPRISE_CONFIG object below to personalize messages,
   names, or add your own holiday MP3 track.
   ========================================================================== */

const SURPRISE_CONFIG = {
  seasonLabel: 'Christmas 2026',
  recipientName: 'Tala', // Overridden automatically by ?to=Name
  senderName: 'Pinaka Pogi mo Kaibigan Aljon', // Overridden automatically by ?from=Name
  salutationPrefix: 'Dear',
  eyebrow: 'Season’s Warmest Wishes',
  heading: 'Merry Christmas',
  signoffLead: 'With warmth & endless gratitude,',
  paragraphs: [
    'Yoo Mimi, how are you? It has been a long time since we last hung out. When are we doing it again? Anyway, Merry Christmas. I do not have much to say since we barely hung out, but that is okay.',
    'I know you have a lot of problems, but you can handle it. We can handle it. I am here whenever you cannot handle things or when you need a distraction. As for love life, we always fail too. Just let them go and do not chase them. With your looks, they should be chasing you. Aso yarn? eme WHAHAHAHAHA.',
    'Also, thanks for the free food. I hope I can make it up to you. I always invite you, and you always say no. peyk friend kasi tssskk'
  ],
  // Optional: set to e.g. './assets/music.mp3' to use your own audio file instead of the built-in music box
  customMusicUrl: '',

  // Hidden Sweet Messages (keep 5 for best grid harmony, or add more!)
  hiddenMessages: [
    {
      id: 'laughter',
      icon: '✦',
      label: 'Note One',
      title: 'For Your Laughter',
      message:
        'Whenever we laugh, it feels like all the bad vibes just disappear. Thanks for all the jokes, random talks, and good energy you bring. I miss your laugh, boi!',
      footer: '— Always cheering for your smile'
    },
    {
      id: 'kindness',
      icon: '❀',
      label: 'Note Two',
      title: 'For Your Kind Heart',
      message:
        'Even when you are busy, you still make time to talk, and I really appreciate everything. Thank you.',
      footer: '— Never forget how rare that is'
    },
    {
      id: 'memories',
      icon: '❄',
      label: 'Note Three',
      title: 'For Our Memories',
      message:
        'Alam mo, nung una kang ipinakilala sa akin ni Madam, alam ko nang medyo matapang ka pero mabait talaga. Hindi ko makakalimutan yung mga magagandang memories natin, lalo na kapag naglalaro tayo ng Valorant at MIR4.',
      footer: '— Grateful for every single chapter'
    },
    {
      id: 'strength',
      icon: '✧',
      label: 'Note Four',
      title: 'For Your Quiet Strength',
      message:
        'I’m always proud of you, even when I don’t know everything you’re feeling. You should be proud of yourself too, because so many people are proud of you—including me, boi!',
      footer: '— You’re doing wonderfully'
    },
    {
      id: 'tomorrow',
      icon: '♥',
      label: 'Note Five',
      title: 'For the Year Ahead',
      message:
        'I wish you good health and hope you’re gentle with yourself sometimes—because we still have drinks to share! I hope unexpected good news comes your way soon, and once we’re both successful, you already know what’s up HAHAHAHA.',
      footer: '— Sending you all the warmth'
    }
  ],

  bonusBlessing: {
    title: 'One Last Whisper for the New Year',
    text:
      'No matter where this next year leads, know that you always have a corner of the world rooting loudly for your happiness. Merry Christmas—may every petal that falls here carry a little extra peace straight to you.'
  },

  secretStarWhispers: [
    'A wishing star just smiled at you—may your quietest hope come true soon.',
    'Bonus sparkle unlocked: you deserve cocoa, cozy blankets, and good news today.',
    'May tonight be calm, bright, and gently unforgettable.'
  ]
};

/* ==========================================================================
   Helpers & State
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const STORAGE_KEY_WISHES = 'christmas_surprise_wishes_v1';

const state = {
  isRevealed: false,
  isUnwrapping: false,
  userPausedMusic: false,
  openedNoteIds: new Set(),
  bonusUnlocked: false,
  secretStarCount: 0,
  lastFocusedElement: null,
  recipient: SURPRISE_CONFIG.recipientName,
  sender: SURPRISE_CONFIG.senderName,
  hasCustomRecipient: false
};

const el = {
  body: document.body,
  seasonLabel: document.getElementById('season-label'),
  stageEyebrow: document.getElementById('stage-eyebrow'),
  stageTitle: document.getElementById('stage-title'),
  stageSubtitle: document.getElementById('stage-subtitle'),
  giftStage: document.getElementById('gift-stage'),
  giftBox: document.getElementById('gift-box'),
  giftOrigin: document.getElementById('gift-origin'),
  greetingStage: document.getElementById('greeting-stage'),
  greetingEyebrow: document.getElementById('greeting-eyebrow'),
  greetingHeading: document.getElementById('greeting-heading'),
  greetingSalutation: document.getElementById('greeting-salutation'),
  greetingBody: document.getElementById('greeting-body'),
  signoffLead: document.getElementById('signoff-lead'),
  signoffName: document.getElementById('signoff-name'),
  celebrateBtn: document.getElementById('celebrate-btn'),
  rewrapBtn: document.getElementById('rewrap-btn'),
  notesProgressBtn: document.getElementById('notes-progress-btn'),
  notesProgressText: document.getElementById('notes-progress-text'),
  progressFill: document.getElementById('progress-fill'),
  progressCaption: document.getElementById('progress-caption'),
  keepsakeGrid: document.getElementById('keepsake-grid'),
  bonusBanner: document.getElementById('bonus-banner'),
  bonusTitle: document.getElementById('bonus-title'),
  bonusText: document.getElementById('bonus-text'),
  bonusBurstBtn: document.getElementById('bonus-burst-btn'),
  musicToggle: document.getElementById('music-toggle'),
  musicLabel: document.getElementById('music-label'),
  musicNext: document.getElementById('music-next'),
  secretStar: document.getElementById('secret-star'),
  wishForm: document.getElementById('wish-form'),
  wishInput: document.getElementById('wish-input'),
  wishFeedback: document.getElementById('wish-feedback'),
  wishChips: document.getElementById('wish-chips'),
  lanternLayer: document.getElementById('lantern-layer'),
  noteModal: document.getElementById('note-modal'),
  noteModalClose: document.getElementById('note-modal-close'),
  noteModalDone: document.getElementById('note-modal-done'),
  noteModalIcon: document.getElementById('note-modal-icon'),
  noteModalLabel: document.getElementById('note-modal-label'),
  noteModalTitle: document.getElementById('note-modal-title'),
  noteModalMessage: document.getElementById('note-modal-message'),
  noteModalFooter: document.getElementById('note-modal-footer'),
  personalizeBtn: document.getElementById('personalize-btn'),
  personalizeModal: document.getElementById('personalize-modal'),
  personalizeClose: document.getElementById('personalize-close'),
  personalizeForm: document.getElementById('personalize-form'),
  inputTo: document.getElementById('input-to'),
  inputFrom: document.getElementById('input-from'),
  sharePreview: document.getElementById('share-preview'),
  shareUrlOutput: document.getElementById('share-url-output'),
  copyUrlBtn: document.getElementById('copy-url-btn'),
  copyStatus: document.getElementById('copy-status'),
  toast: document.getElementById('toast'),
  petalsCanvas: document.getElementById('petals-canvas'),
  burstCanvas: document.getElementById('burst-canvas')
};

function sanitizeParam(value, maxLen = 40) {
  if (!value) return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

let toastTimer = null;
function showToast(message, duration = 3200) {
  el.toast.textContent = message;
  el.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.classList.remove('is-visible');
  }, duration);
}

function getElementCenter(node) {
  if (!node) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const rect = node.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}

/* ==========================================================================
   Personalization & Initial DOM Population
   ========================================================================== */

function applyConfigAndQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const toParam = sanitizeParam(params.get('to'), 40);
  const fromParam = sanitizeParam(params.get('from'), 40);

  if (toParam) {
    state.recipient = toParam;
    state.hasCustomRecipient = true;
  }
  if (fromParam) {
    state.sender = fromParam;
  }

  document.title = state.hasCustomRecipient
    ? `A Christmas Surprise for ${state.recipient}`
    : 'A Christmas Surprise for You';

  el.seasonLabel.textContent = SURPRISE_CONFIG.seasonLabel;
  el.stageEyebrow.textContent = state.hasCustomRecipient
    ? `A Holiday Surprise for ${state.recipient}`
    : 'For Someone Truly Special';
  el.greetingEyebrow.textContent = SURPRISE_CONFIG.eyebrow;
  el.greetingHeading.textContent = SURPRISE_CONFIG.heading;
  el.greetingSalutation.textContent = `${SURPRISE_CONFIG.salutationPrefix || 'Dear'} ${state.recipient},`;
  el.signoffLead.textContent = SURPRISE_CONFIG.signoffLead;
  el.signoffName.textContent = state.sender;

  el.greetingBody.textContent = '';
  SURPRISE_CONFIG.paragraphs.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    el.greetingBody.appendChild(p);
  });

  el.bonusTitle.textContent = SURPRISE_CONFIG.bonusBlessing.title;
  el.bonusText.textContent = SURPRISE_CONFIG.bonusBlessing.text;

  el.inputTo.value = state.hasCustomRecipient ? state.recipient : '';
  el.inputFrom.value = fromParam || '';
}

function renderKeepsakes() {
  el.keepsakeGrid.textContent = '';
  const total = SURPRISE_CONFIG.hiddenMessages.length;

  SURPRISE_CONFIG.hiddenMessages.forEach((item) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'keepsake-card';
    card.dataset.noteId = item.id;
    card.setAttribute('role', 'listitem');
    card.setAttribute('aria-label', `Open ${item.label}: ${item.title}`);

    const seal = document.createElement('span');
    seal.className = 'keepsake-seal';
    seal.setAttribute('aria-hidden', 'true');
    seal.textContent = item.icon;

    const tag = document.createElement('span');
    tag.className = 'keepsake-tag';
    tag.textContent = item.label;

    const title = document.createElement('h3');
    title.className = 'keepsake-title';
    title.textContent = item.title;

    const hint = document.createElement('span');
    hint.className = 'keepsake-hint';
    hint.textContent = 'Tap to break seal';

    card.append(seal, tag, title, hint);
    card.addEventListener('click', () => openKeepsake(item, card));
    el.keepsakeGrid.appendChild(card);
  });

  updateProgressUI(total);
}

function updateProgressUI() {
  const total = SURPRISE_CONFIG.hiddenMessages.length;
  const count = state.openedNoteIds.size;
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;

  el.notesProgressText.textContent = `${count} / ${total} Notes`;
  el.progressFill.style.width = `${pct}%`;
  el.progressCaption.textContent =
    count === total
      ? 'All keepsakes opened — your secret blessing is unlocked!'
      : `${count} of ${total} keepsakes opened`;
}

/* ==========================================================================
   Holiday Music Box (Web Audio API + Optional Custom MP3)
   ========================================================================== */

const NOTE_FREQ = {
  C4: 261.63, Cs4: 277.18, D4: 293.66, Ds4: 311.13, E4: 329.63, F4: 349.23,
  Fs4: 369.99, G4: 392.00, Gs4: 415.30, A4: 440.00, As4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, Ds5: 622.25, E5: 659.25, F5: 698.46,
  Fs5: 739.99, G5: 783.99, Gs5: 830.61, A5: 880.00, As5: 932.33, B5: 987.77,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94
};

// [melodyNote, durationBeats, optionalBassNote]
const MELODIES = [
  {
    name: 'We Wish You a Merry Christmas',
    bpm: 132,
    notes: [
      ['G4', 1, 'G3'], ['C5', 1, 'C3'], ['C5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5],
      ['A4', 1, 'F3'], ['A4', 1], ['A4', 1],
      ['D5', 1, 'G3'], ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5],
      ['B4', 1, 'E3'], ['G4', 1], ['G4', 1],
      ['E5', 1, 'A3'], ['E5', 0.5], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5],
      ['C5', 1, 'F3'], ['A4', 1], ['G4', 0.5], ['G4', 0.5],
      ['A4', 1, 'D3'], ['D5', 1, 'G3'], ['B4', 1],
      ['C5', 2, 'C3'], [null, 1]
    ]
  },
  {
    name: 'Silent Night',
    bpm: 96,
    notes: [
      ['G4', 1.5, 'C3'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
      ['G4', 1.5, 'C3'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
      ['D5', 2, 'G3'], ['D5', 1], ['B4', 3, 'B3'],
      ['C5', 2, 'C3'], ['C5', 1], ['G4', 3, 'E3'],
      ['A4', 2, 'F3'], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5, 'C3'], ['A4', 0.5], ['G4', 1], ['E4', 3, 'G3'],
      ['D5', 2, 'G3'], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1],
      ['C5', 3, 'C3'], ['E5', 3, 'G3'],
      ['C5', 1.5, 'C3'], ['G4', 0.5], ['E4', 1], ['G4', 1.5, 'G3'], ['F4', 0.5], ['D4', 1],
      ['C4', 3, 'C3'], [null, 1]
    ]
  },
  {
    name: 'Jingle Bells',
    bpm: 138,
    notes: [
      ['E5', 1, 'C3'], ['E5', 1], ['E5', 2, 'G3'],
      ['E5', 1, 'C3'], ['E5', 1], ['E5', 2, 'G3'],
      ['E5', 1, 'C3'], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 3, 'C3'], [null, 1],
      ['F5', 1, 'F3'], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1, 'C3'], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['E5', 1, 'G3'], ['D5', 1], ['D5', 1], ['E5', 1],
      ['D5', 2, 'G3'], ['G5', 2, 'G3'],
      ['E5', 1, 'C3'], ['E5', 1], ['E5', 2, 'G3'],
      ['E5', 1, 'C3'], ['E5', 1], ['E5', 2, 'G3'],
      ['E5', 1, 'C3'], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 3, 'C3'], [null, 1],
      ['F5', 1, 'F3'], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1, 'C3'], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['G5', 1, 'G3'], ['G5', 1], ['F5', 1], ['D5', 1],
      ['C5', 3, 'C3'], [null, 1]
    ]
  }
];

class MusicBox {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.delay = null;
    this.isPlaying = false;
    this.trackIndex = 0;
    this.stepIndex = 0;
    this.timer = null;
    this.customAudio = null;

    if (SURPRISE_CONFIG.customMusicUrl) {
      this.customAudio = new Audio(SURPRISE_CONFIG.customMusicUrl);
      this.customAudio.loop = true;
      this.customAudio.volume = 0.5;
    }
  }

  ensureContext() {
    if (this.customAudio) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.58;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 3800;
        filter.Q.value = 0.45;

        // Subtle warm music-box shimmer echo
        this.delay = this.ctx.createDelay(0.6);
        this.delay.delayTime.value = 0.26;
        const feedback = this.ctx.createGain();
        feedback.gain.value = 0.22;
        const delayWet = this.ctx.createGain();
        delayWet.gain.value = 0.2;

        this.master.connect(filter);
        filter.connect(this.ctx.destination);
        filter.connect(this.delay);
        this.delay.connect(feedback);
        feedback.connect(this.delay);
        this.delay.connect(delayWet);
        delayWet.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  playTone(freq, duration = 0.9, gainPeak = 0.24, isBass = false) {
    if (!this.ctx || !this.master) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle bell harmonic
    overtone.type = isBass ? 'sine' : 'triangle';
    overtone.frequency.setValueAtTime(isBass ? freq * 2 : freq * 2.003, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(isBass ? 0.08 : 0.14, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(env);
    overtone.connect(overGain);
    overGain.connect(env);
    env.connect(this.master);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  playRevealChime() {
    if (this.customAudio) return;
    if (!this.ensureContext()) return;
    const freqs = [523.25, 659.25, 783.99, 987.77, 1046.5, 1174.66];
    freqs.forEach((f, idx) => {
      setTimeout(() => {
        this.playTone(f, 1.4, 0.11, false);
      }, idx * 75);
    });
  }

  playBellPing(pitch = 783.99) {
    if (this.customAudio) return;
    if (!this.ensureContext()) return;
    this.playTone(pitch, 0.85, 0.12, false);
    setTimeout(() => this.playTone(pitch * 1.25, 1.1, 0.08, false), 90);
  }

  scheduleNext() {
    if (!this.isPlaying || this.customAudio) return;
    const track = MELODIES[this.trackIndex];
    const [note, beats, bass] = track.notes[this.stepIndex];
    const beatMs = (60 / track.bpm) * 1000;
    const noteMs = beats * beatMs;

    if (note && NOTE_FREQ[note]) {
      this.playTone(NOTE_FREQ[note], Math.max(0.65, (noteMs / 1000) * 1.75), 0.24, false);
    }
    if (bass && NOTE_FREQ[bass]) {
      this.playTone(NOTE_FREQ[bass], Math.max(1.2, (noteMs / 1000) * 2.8), 0.12, true);
    }

    this.stepIndex = (this.stepIndex + 1) % track.notes.length;
    this.timer = window.setTimeout(() => this.scheduleNext(), noteMs);
  }

  async play(announce = false) {
    if (this.isPlaying) return;
    if (this.customAudio) {
      this.customAudio
        .play()
        .then(() => {
          this.isPlaying = true;
          updateMusicUI();
          if (announce) showToast('Holiday music playing');
        })
        .catch(() => {
          showToast('Tap Play Music to enable audio');
        });
      return;
    }

    if (!this.ensureContext()) {
      showToast('Audio playback is not supported in this browser.');
      return;
    }

    this.isPlaying = true;
    updateMusicUI();

    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Ignore resume rejection if browser blocks autoplay
      }
    }

    if (!this.isPlaying) return;
    clearTimeout(this.timer);
    this.scheduleNext();
    if (announce) {
      showToast(`Playing: ${MELODIES[this.trackIndex].name}`);
    }
  }

  pause() {
    this.isPlaying = false;
    clearTimeout(this.timer);
    if (this.customAudio) {
      this.customAudio.pause();
    }
    updateMusicUI();
  }

  toggle() {
    if (this.isPlaying) {
      state.userPausedMusic = true;
      this.pause();
    } else {
      state.userPausedMusic = false;
      this.play(true);
    }
  }

  async nextTrack() {
    if (this.customAudio) return;
    this.trackIndex = (this.trackIndex + 1) % MELODIES.length;
    this.stepIndex = 0;
    clearTimeout(this.timer);
    if (!this.ensureContext()) return;
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Ignore
      }
    }
    this.isPlaying = true;
    updateMusicUI();
    this.scheduleNext();
    showToast(`Now playing: ${MELODIES[this.trackIndex].name}`);
  }

  getTrackLabel() {
    if (this.customAudio) return this.isPlaying ? 'Pause Music' : 'Play Music';
    if (!this.isPlaying) return 'Play Music';
    const shortNames = ['Merry Xmas', 'Silent Night', 'Jingle Bells'];
    return shortNames[this.trackIndex] || 'Playing';
  }
}

const musicBox = new MusicBox();

function updateMusicUI() {
  const playing = musicBox.isPlaying;
  el.musicToggle.classList.toggle('is-playing', playing);
  el.musicToggle.setAttribute('aria-pressed', String(playing));
  el.musicToggle.setAttribute(
    'aria-label',
    playing ? 'Pause holiday music' : 'Play holiday music'
  );
  el.musicLabel.textContent = musicBox.getTrackLabel();
  el.musicNext.hidden = !playing || Boolean(musicBox.customAudio);
}

/* ==========================================================================
   Animated Falling Flower Petals & Gold Dust Canvas
   ========================================================================== */

const PETAL_PALETTES = [
  { fill: '#f6d6dc', edge: '#d998a7', vein: 'rgba(184, 86, 108, 0.25)' }, // Blush blossom
  { fill: '#e8a8b7', edge: '#bd6578', vein: 'rgba(143, 34, 52, 0.24)' },  // Soft winter rose
  { fill: '#fbf2e8', edge: '#e5cdb4', vein: 'rgba(190, 150, 102, 0.2)' }, // Ivory camellia
  { fill: '#c84b5f', edge: '#8b2133', vein: 'rgba(255, 224, 228, 0.22)' },// Poinsettia crimson
  { fill: '#f1d69c', edge: '#c69847', vein: 'rgba(130, 88, 22, 0.18)' }   // Champagne gold petal
];

class PetalsEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.petals = [];
    this.motes = [];
    this.pointer = { x: -9999, y: -9999, vx: 0, vy: 0, lastX: null, lastY: null };
    this.lastTime = 0;
    this.rafId = null;

    this.resize();
    this.populate();
    this.bindEvents();
    this.start();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  getTargetPetalCount() {
    const areaCount = Math.round((this.width * this.height) / 28000);
    const clamped = Math.max(22, Math.min(54, areaCount));
    return prefersReducedMotion ? Math.round(clamped * 0.45) : clamped;
  }

  createPetal(randomY = false) {
    const depth = 0.45 + Math.random() * 0.85;
    const palette = PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)];
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : -30 - Math.random() * 140,
      size: (8 + Math.random() * 11) * depth,
      vy: (0.48 + Math.random() * 0.88) * depth * (prefersReducedMotion ? 0.3 : 1),
      vx: (-0.25 + Math.random() * 0.5) * depth,
      swayAmp: 0.45 + Math.random() * 1.1,
      swayFreq: 0.6 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (-0.018 + Math.random() * 0.036) * (prefersReducedMotion ? 0.25 : 1),
      flipPhase: Math.random() * Math.PI * 2,
      flipSpeed: (0.012 + Math.random() * 0.025) * (prefersReducedMotion ? 0.25 : 1),
      alpha: 0.45 + depth * 0.38,
      depth,
      palette,
      pushX: 0,
      pushY: 0
    };
  }

  createMote() {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      r: 0.8 + Math.random() * 2.1,
      vy: -0.08 - Math.random() * 0.18,
      vx: -0.1 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.55
    };
  }

  populate() {
    const petalCount = this.getTargetPetalCount();
    this.petals = Array.from({ length: petalCount }, () => this.createPetal(true));
    const moteCount = prefersReducedMotion ? 16 : Math.min(40, Math.max(18, Math.round(this.width / 38)));
    this.motes = Array.from({ length: moteCount }, () => this.createMote());
  }

  bindEvents() {
    let resizeDebounce = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeDebounce);
      resizeDebounce = setTimeout(() => {
        this.resize();
        const target = this.getTargetPetalCount();
        while (this.petals.length < target) this.petals.push(this.createPetal(true));
        if (this.petals.length > target) this.petals.length = target;
      }, 150);
    });

    const onMove = (clientX, clientY) => {
      if (this.pointer.lastX !== null) {
        this.pointer.vx = Math.max(-18, Math.min(18, clientX - this.pointer.lastX));
        this.pointer.vy = Math.max(-18, Math.min(18, clientY - this.pointer.lastY));
      }
      this.pointer.x = clientX;
      this.pointer.y = clientY;
      this.pointer.lastX = clientX;
      this.pointer.lastY = clientY;
    };

    window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY), { passive: true });
    window.addEventListener('pointerleave', () => {
      this.pointer.x = -9999;
      this.pointer.y = -9999;
      this.pointer.lastX = null;
      this.pointer.lastY = null;
    });
  }

  drawPetal(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);

    // Subtle 3D tumbling illusion
    const flipScale = 0.35 + 0.65 * Math.abs(Math.cos(p.flipPhase));
    ctx.scale(1, flipScale);
    ctx.globalAlpha = p.alpha;

    const s = p.size;
    const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.25, s * 0.1, 0, 0, s * 1.15);
    grad.addColorStop(0, p.palette.fill);
    grad.addColorStop(1, p.palette.edge);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.95);
    ctx.bezierCurveTo(s * 0.72, -s * 0.85, s * 0.88, s * 0.18, s * 0.2, s * 0.88);
    ctx.quadraticCurveTo(0, s * 1.05, -s * 0.2, s * 0.88);
    ctx.bezierCurveTo(-s * 0.88, s * 0.18, -s * 0.72, -s * 0.85, 0, -s * 0.95);
    ctx.closePath();
    ctx.fill();

    // Soft center vein
    ctx.strokeStyle = p.palette.vein;
    ctx.lineWidth = Math.max(0.6, s * 0.055);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.55);
    ctx.quadraticCurveTo(s * 0.06, s * 0.05, 0, s * 0.62);
    ctx.stroke();

    ctx.restore();
  }

  tick(timestamp) {
    const dt = this.lastTime ? Math.min(2.2, (timestamp - this.lastTime) / 16.67) : 1;
    this.lastTime = timestamp;
    const t = timestamp * 0.001;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Draw soft floating golden dust motes
    for (let i = 0; i < this.motes.length; i++) {
      const m = this.motes[i];
      m.y += m.vy * dt;
      m.x += (m.vx + Math.sin(t * 0.7 + m.phase) * 0.08) * dt;
      if (m.y < -10) {
        m.y = this.height + 10;
        m.x = Math.random() * this.width;
      }
      if (m.x < -10) m.x = this.width + 10;
      if (m.x > this.width + 10) m.x = -10;

      const twinkle = 0.5 + 0.5 * Math.sin(t * 2.1 + m.phase);
      ctx.save();
      ctx.globalAlpha = m.alpha * (0.4 + twinkle * 0.6);
      ctx.fillStyle = '#f8e3b3';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw falling organic flower petals with breeze interaction
    for (let i = 0; i < this.petals.length; i++) {
      const p = this.petals[i];
      const sway = Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;

      // Gentle pointer breeze
      const dx = p.x - this.pointer.x;
      const dy = p.y - this.pointer.y;
      const distSq = dx * dx + dy * dy;
      if (distSq < 110 * 110 && distSq > 1) {
        const dist = Math.sqrt(distSq);
        const force = (1 - dist / 110) * 0.85 * p.depth;
        p.pushX += (dx / dist) * force + this.pointer.vx * 0.04;
        p.pushY += (dy / dist) * force * 0.4;
      }

      p.pushX *= 0.94;
      p.pushY *= 0.94;

      p.x += (p.vx + sway * 0.55 + p.pushX) * dt;
      p.y += (p.vy + p.pushY) * dt;
      p.rotation += p.rotSpeed * dt;
      p.flipPhase += p.flipSpeed * dt;

      if (p.y > this.height + 40 || p.x < -60 || p.x > this.width + 60) {
        this.petals[i] = this.createPetal(false);
        this.petals[i].y = -28 - Math.random() * 40;
      }

      this.drawPetal(ctx, p);
    }

    this.pointer.vx *= 0.85;
    this.pointer.vy *= 0.85;

    this.rafId = window.requestAnimationFrame((ts) => this.tick(ts));
  }

  start() {
    this.rafId = window.requestAnimationFrame((ts) => this.tick(ts));
  }
}

/* ==========================================================================
   Celebratory Particle Burst Canvas (Stars, Petals, Ribbon Confetti, Rings)
   ========================================================================== */

const BURST_COLORS = [
  '#fff3d1', '#f3dfb0', '#e5c482', '#cfa255',
  '#f6d6dc', '#d96073', '#b8364a', '#8da896'
];

class BurstEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.particles = [];
    this.rings = [];
    this.rafId = null;
    this.lastTime = 0;

    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  spawn({ x, y, count = 110, speed = 1, includeRing = true, shapes = ['star', 'petal', 'confetti', 'spark'] }) {
    const effectiveCount = prefersReducedMotion ? Math.round(count * 0.32) : count;

    if (includeRing) {
      this.rings.push({
        x,
        y,
        r: 12,
        maxR: Math.max(120, Math.min(280, count * 2.1)),
        alpha: 0.85,
        lineWidth: 3.5,
        color: '#f3dfb0'
      });
    }

    for (let i = 0; i < effectiveCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const baseVel = (2.8 + Math.random() * 9.8) * speed;
      const upwardBias = (Math.random() * 2.6 + 1.2) * speed;
      const kind = shapes[Math.floor(Math.random() * shapes.length)];
      const color = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * baseVel,
        vy: Math.sin(angle) * baseVel - upwardBias,
        gravity: kind === 'petal' ? 0.085 : 0.145,
        drag: kind === 'petal' ? 0.968 : 0.974,
        size: kind === 'spark' ? 2 + Math.random() * 3.2 : 5 + Math.random() * 7.5,
        color,
        kind,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: -0.18 + Math.random() * 0.36,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 0.08 + Math.random() * 0.16,
        life: 0,
        maxLife: 62 + Math.random() * 58
      });
    }

    this.ensureLoop();
  }

  celebrateGrand(originX = this.width / 2, originY = this.height * 0.46) {
    this.spawn({ x: originX, y: originY, count: 145, speed: 1.22, includeRing: true });
    setTimeout(() => {
      this.spawn({
        x: originX - Math.min(180, this.width * 0.2),
        y: originY - 30,
        count: 68,
        speed: 0.95,
        includeRing: false
      });
    }, 220);
    setTimeout(() => {
      this.spawn({
        x: originX + Math.min(180, this.width * 0.2),
        y: originY - 20,
        count: 68,
        speed: 0.95,
        includeRing: false
      });
    }, 360);
  }

  ensureLoop() {
    if (this.rafId !== null) return;
    this.lastTime = 0;
    this.rafId = window.requestAnimationFrame((ts) => this.tick(ts));
  }

  drawStar(ctx, size) {
    ctx.beginPath();
    const spikes = 4;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? size : size * 0.34;
      const a = (i * Math.PI) / spikes;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  drawPetalShape(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.78, -size * 0.75, size * 0.85, size * 0.2, 0, size);
    ctx.bezierCurveTo(-size * 0.85, size * 0.2, -size * 0.78, -size * 0.75, 0, -size);
    ctx.closePath();
    ctx.fill();
  }

  tick(timestamp) {
    const dt = this.lastTime ? Math.min(2, (timestamp - this.lastTime) / 16.67) : 1;
    this.lastTime = timestamp;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Expanding shockwave glow rings
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const ring = this.rings[i];
      ring.r += (ring.maxR - ring.r) * 0.095 * dt + 1.8 * dt;
      ring.alpha -= 0.028 * dt;
      ring.lineWidth *= 0.96;

      if (ring.alpha <= 0.01) {
        this.rings.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, ring.alpha);
      ctx.strokeStyle = ring.color;
      ctx.lineWidth = Math.max(0.8, ring.lineWidth);
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Burst particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }

      p.vx *= Math.pow(p.drag, dt);
      p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.rotSpeed * dt;
      p.tilt += p.tiltSpeed * dt;

      const progress = p.life / p.maxLife;
      const alpha = progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;

      if (p.kind === 'star') {
        this.drawStar(ctx, p.size);
      } else if (p.kind === 'petal') {
        ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(p.tilt)));
        this.drawPetalShape(ctx, p.size);
      } else if (p.kind === 'confetti') {
        ctx.scale(1, Math.cos(p.tilt));
        ctx.fillRect(-p.size * 0.7, -p.size * 0.36, p.size * 1.4, p.size * 0.72);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    if (this.particles.length > 0 || this.rings.length > 0) {
      this.rafId = window.requestAnimationFrame((ts) => this.tick(ts));
    } else {
      ctx.clearRect(0, 0, this.width, this.height);
      this.rafId = null;
    }
  }
}

const petalsEngine = new PetalsEngine(el.petalsCanvas);
const burstEngine = new BurstEngine(el.burstCanvas);
void petalsEngine;

/* ==========================================================================
   Gift Box Unwrap Sequence & Replay
   ========================================================================== */

function unwrapGift() {
  if (state.isUnwrapping || state.isRevealed) return;
  state.isUnwrapping = true;

  el.giftBox.classList.add('is-opening');
  el.giftBox.setAttribute('aria-disabled', 'true');
  el.body.classList.add('is-bursting');

  // Celebratory chime & gentle start of holiday music (unless user manually paused)
  musicBox.playRevealChime();

  const origin = getElementCenter(el.giftOrigin);

  // Fire burst right as the lid pops open!
  window.setTimeout(() => {
    burstEngine.celebrateGrand(origin.x, origin.y);
    if (!state.userPausedMusic && !musicBox.isPlaying) {
      musicBox.play(false);
    }
  }, 390);

  // Fade out Act I and gracefully reveal Act II
  window.setTimeout(() => {
    el.giftStage.classList.add('is-leaving');
  }, 820);

  window.setTimeout(() => {
    el.giftStage.hidden = true;
    el.giftStage.classList.remove('is-leaving');
    el.greetingStage.hidden = false;
    el.notesProgressBtn.hidden = false;
    el.body.classList.remove('state-wrapped', 'is-bursting');
    el.body.classList.add('state-revealed');
    state.isRevealed = true;
    state.isUnwrapping = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
    el.greetingHeading.setAttribute('tabindex', '-1');
    el.greetingHeading.focus({ preventScroll: true });
    showToast('Merry Christmas! Scroll down to discover 5 hidden notes.');
  }, 1260);
}

function rewrapGift() {
  state.isRevealed = false;
  state.isUnwrapping = false;
  el.giftBox.classList.remove('is-opening');
  el.giftBox.removeAttribute('aria-disabled');
  el.greetingStage.hidden = true;
  el.notesProgressBtn.hidden = true;
  el.giftStage.hidden = false;
  el.body.classList.remove('state-revealed', 'is-bursting');
  el.body.classList.add('state-wrapped');
  window.scrollTo({ top: 0, behavior: 'auto' });
  el.giftBox.focus({ preventScroll: true });
  showToast('Gift wrapped again — tap to replay the surprise!');
}

/* ==========================================================================
   Hidden Sweet Messages Modal & Bonus Finale
   ========================================================================== */

function openKeepsake(item, cardNode) {
  const isFirstOpen = !state.openedNoteIds.has(item.id);
  const center = getElementCenter(cardNode);

  if (isFirstOpen) {
    state.openedNoteIds.add(item.id);
    cardNode.classList.add('is-opened');
    const hint = cardNode.querySelector('.keepsake-hint');
    if (hint) hint.textContent = 'Opened — tap to reread';
    updateProgressUI();

    musicBox.playBellPing(783.99 + state.openedNoteIds.size * 52);
    burstEngine.spawn({
      x: center.x,
      y: center.y,
      count: 42,
      speed: 0.72,
      includeRing: true,
      shapes: ['star', 'petal', 'spark']
    });
  } else {
    musicBox.playBellPing(698.46);
  }

  state.lastFocusedElement = cardNode;
  el.noteModalIcon.textContent = item.icon;
  el.noteModalLabel.textContent = item.label;
  el.noteModalTitle.textContent = item.title;
  el.noteModalMessage.textContent = item.message;
  el.noteModalFooter.textContent = item.footer;

  openModal(el.noteModal, el.noteModalDone);
}

function maybeUnlockBonus() {
  if (state.bonusUnlocked) return;
  if (state.openedNoteIds.size === SURPRISE_CONFIG.hiddenMessages.length) {
    state.bonusUnlocked = true;
    el.bonusBanner.hidden = false;

    window.setTimeout(() => {
      const center = getElementCenter(el.bonusBanner);
      burstEngine.celebrateGrand(center.x, Math.max(180, Math.min(window.innerHeight - 180, center.y)));
      musicBox.playRevealChime();
      showToast('✦ You opened every note — a secret blessing appeared below!');
      el.bonusBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 280);
  }
}

function openModal(modal, focusTarget) {
  modal.hidden = false;
  el.body.classList.add('modal-open');
  if (focusTarget) {
    window.setTimeout(() => focusTarget.focus(), 40);
  }
}

function closeModal(modal, triggerBonusCheck = false) {
  if (modal.hidden) return;
  modal.hidden = true;
  if (el.noteModal.hidden && el.personalizeModal.hidden) {
    el.body.classList.remove('modal-open');
  }
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
  }
  if (triggerBonusCheck) {
    maybeUnlockBonus();
  }
}

/* ==========================================================================
   Holiday Wish Lanterns (Saved in localStorage)
   ========================================================================== */

function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_WISHES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string').slice(-6) : [];
  } catch {
    return [];
  }
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(STORAGE_KEY_WISHES, JSON.stringify(wishes.slice(-6)));
  } catch {
    // Ignore storage quota or private-browsing failures
  }
}

function renderWishChips(wishes) {
  el.wishChips.textContent = '';
  wishes.forEach((wish, index) => {
    const chip = document.createElement('span');
    chip.className = 'wish-chip';

    const label = document.createElement('span');
    label.className = 'wish-chip-text';
    label.textContent = `✦ ${wish}`;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'wish-chip-remove';
    removeBtn.setAttribute('aria-label', `Remove wish: ${wish}`);
    removeBtn.title = 'Remove wish';
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', () => {
      const current = loadWishes();
      current.splice(index, 1);
      saveWishes(current);
      renderWishChips(current);
      el.wishFeedback.textContent = 'Wish removed.';
    });

    chip.append(label, removeBtn);
    el.wishChips.appendChild(chip);
  });
}

function launchWishLantern(text) {
  const lantern = document.createElement('div');
  lantern.className = 'wish-lantern';
  lantern.textContent = `✦ ${text}`;
  const startLeft = 14 + Math.random() * 68;
  const driftX = -45 + Math.random() * 90;
  lantern.style.left = `${startLeft}vw`;
  lantern.style.setProperty('--drift-x', `${driftX}px`);
  el.lanternLayer.appendChild(lantern);

  lantern.addEventListener('animationend', () => lantern.remove());
  // Fallback cleanup
  window.setTimeout(() => lantern.remove(), 9200);
}

/* ==========================================================================
   Personalize / Share Link Generator
   ========================================================================== */

function buildShareUrl(to, from) {
  const url = new URL(window.location.href);
  url.search = '';
  if (to) url.searchParams.set('to', to);
  if (from) url.searchParams.set('from', from);
  return url.toString();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      const ok = document.execCommand('copy');
      temp.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */

function bindEvents() {
  // Subtle translucent backdrop on header once user scrolls
  const topBar = document.querySelector('.top-bar');
  const syncHeaderScroll = () => {
    if (topBar) topBar.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  syncHeaderScroll();
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });

  // Gift box unwrap
  el.giftBox.addEventListener('click', unwrapGift);

  // Celebrate again burst button
  el.celebrateBtn.addEventListener('click', () => {
    const center = getElementCenter(el.celebrateBtn);
    burstEngine.celebrateGrand(center.x, Math.max(180, center.y - 80));
    musicBox.playRevealChime();
    showToast('Sending a shower of holiday magic! ✦');
  });

  // Bonus petal shower
  el.bonusBurstBtn.addEventListener('click', () => {
    const center = getElementCenter(el.bonusBurstBtn);
    burstEngine.celebrateGrand(center.x, center.y - 60);
    musicBox.playBellPing(880);
  });

  // Top progress pill jumps to hidden notes
  el.notesProgressBtn.addEventListener('click', () => {
    const target = document.getElementById('messages-section');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Music toggle & track switch
  el.musicToggle.addEventListener('click', () => musicBox.toggle());
  el.musicNext.addEventListener('click', () => musicBox.nextTrack());

  // Keyboard shortcut: M to toggle music, Escape to close modals
  document.addEventListener('keydown', (e) => {
    const tag = e.target.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable;

    if (e.key === 'Escape') {
      if (!el.noteModal.hidden) closeModal(el.noteModal, true);
      if (!el.personalizeModal.hidden) closeModal(el.personalizeModal, false);
      return;
    }

    if (!isTyping && (e.key === 'm' || e.key === 'M')) {
      musicBox.toggle();
    }
  });

  // Secret Wishing Star Easter Egg
  el.secretStar.addEventListener('click', () => {
    const center = getElementCenter(el.secretStar);
    burstEngine.spawn({
      x: center.x,
      y: center.y,
      count: 34,
      speed: 0.72,
      includeRing: true,
      shapes: ['star', 'spark']
    });
    musicBox.playBellPing(1046.5);
    const whisper =
      SURPRISE_CONFIG.secretStarWhispers[
        state.secretStarCount % SURPRISE_CONFIG.secretStarWhispers.length
      ];
    state.secretStarCount += 1;
    showToast(whisper, 3800);
  });

  // Note modal close handlers
  el.noteModalClose.addEventListener('click', () => closeModal(el.noteModal, true));
  el.noteModalDone.addEventListener('click', () => closeModal(el.noteModal, true));
  el.noteModal.addEventListener('click', (e) => {
    if (e.target === el.noteModal) closeModal(el.noteModal, true);
  });

  // Wish lantern form
  const initialWishes = loadWishes();
  renderWishChips(initialWishes);

  el.wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const wishText = sanitizeParam(el.wishInput.value, 120);
    if (!wishText) {
      el.wishFeedback.textContent = 'Type a little wish first before sending it skyward.';
      el.wishInput.focus();
      return;
    }

    const updated = [...loadWishes(), wishText].slice(-6);
    saveWishes(updated);
    renderWishChips(updated);
    el.wishInput.value = '';
    el.wishFeedback.textContent = 'Your wish is drifting softly into the winter night sky. ✦';

    const btnCenter = getElementCenter(el.wishForm);
    burstEngine.spawn({
      x: btnCenter.x,
      y: btnCenter.y,
      count: 48,
      speed: 0.8,
      includeRing: true,
      shapes: ['star', 'spark', 'petal']
    });
    launchWishLantern(wishText);
    musicBox.playBellPing(932.33);
  });

  // Rewrap gift
  el.rewrapBtn.addEventListener('click', rewrapGift);

  // Personalize modal
  el.personalizeBtn.addEventListener('click', () => {
    state.lastFocusedElement = el.personalizeBtn;
    el.copyStatus.textContent = '';
    openModal(el.personalizeModal, el.inputTo);
  });
  el.personalizeClose.addEventListener('click', () => closeModal(el.personalizeModal, false));
  el.personalizeModal.addEventListener('click', (e) => {
    if (e.target === el.personalizeModal) closeModal(el.personalizeModal, false);
  });

  el.personalizeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const to = sanitizeParam(el.inputTo.value, 40);
    const from = sanitizeParam(el.inputFrom.value, 40);
    const link = buildShareUrl(to, from);

    el.shareUrlOutput.value = link;
    el.sharePreview.hidden = false;

    const copied = await copyText(link);
    el.copyStatus.textContent = copied
      ? 'Link copied to your clipboard — ready to send! ✦'
      : 'Link generated! Select and copy it above.';
  });

  el.copyUrlBtn.addEventListener('click', async () => {
    const copied = await copyText(el.shareUrlOutput.value);
    el.copyStatus.textContent = copied
      ? 'Copied! Share it with your friend.'
      : 'Please select and copy the link manually.';
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */

applyConfigAndQueryParams();
renderKeepsakes();
updateMusicUI();
bindEvents();
