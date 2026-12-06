// Flappy Bat - Bone Pillars + Custom Trophies + Sound Toggle + Music Toggle + Power-ups + Moving Pipes + Patterned Variety + Custom Backgrounds + Echo Crystals

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
let REDUCED_MOTION = window.ArcadeUX.motionReduced();
window.ArcadeUX.onPreferences(() => { REDUCED_MOTION = window.ArcadeUX.motionReduced(); });

const hudEl = document.getElementById("hud");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const coinsEl = document.getElementById("coins");
const diveBtn = document.getElementById("dive");
const pauseBtn = document.getElementById("pause");
const restartBtn = document.getElementById("restart");

const menuEl = document.getElementById("menu");
const menuBestEl = document.getElementById("menu-best");
const menuCoinsEl = document.getElementById("menu-coins");
const titleBatFrameA = document.getElementById("title-bat-frame-a");
const titleBatFrameB = document.getElementById("title-bat-frame-b");
const profileSummaryEl = document.getElementById("profile-summary");
const dailyChallengeEl = document.getElementById("daily-challenge");
const expeditionListEl = document.getElementById("expedition-list");
const btnPlay = document.getElementById("btn-play");
const btnShop = document.getElementById("btn-shop");
const btnAchievements = document.getElementById("btn-achievements");
const btnSound = document.getElementById("btn-sound");
const btnMusic = document.getElementById("btn-music");
const btnEffects = document.getElementById("btn-effects");
const btnTapFlash = document.getElementById("btn-tap-flash");
const btnResetBest = document.getElementById("btn-reset-best");

const shopEl = document.getElementById("shop");
const shopCoinsEl = document.getElementById("shop-coins");
const shopPreviewCanvas = document.getElementById("shop-preview");
const shopPreviewCtx = shopPreviewCanvas ? shopPreviewCanvas.getContext("2d") : null;
const shopPreviewNameEl = document.getElementById("shop-preview-name");
const shopListEl = document.getElementById("shop-list");
const btnShopBack = document.getElementById("btn-shop-back");

const achievementsEl = document.getElementById("achievements");
const achSubEl = document.getElementById("ach-sub");
const achListEl = document.getElementById("ach-list");
const btnAchBack = document.getElementById("btn-ach-back");
const btnAchReset = document.getElementById("btn-ach-reset");

const overlay = document.getElementById("overlay");
const overTitle = document.getElementById("over-title");
const finalScoreEl = document.getElementById("final-score");
const finalBestEl = document.getElementById("final-best");
const deathCauseEl = document.getElementById("death-cause");
const runDailyEl = document.getElementById("run-daily");
const runProgressionEl = document.getElementById("run-progression");
const runMedalEl = document.getElementById("run-medal");
const runRankEl = document.getElementById("run-rank");
const runSummaryEl = document.getElementById("run-summary");
const playAgainBtn = document.getElementById("play-again");
const btnMenu = document.getElementById("btn-menu");
const NATIONAL_GAME_ID = "flappy-bat";
const NATIONAL_GAME_NAME = "Flappy Bat";

const pauseOverlay = document.getElementById("pause-overlay");
const pausedScoreEl = document.getElementById("paused-score");

window.NationalLeaderboard?.init({
  gameId: NATIONAL_GAME_ID,
  gameName: NATIONAL_GAME_NAME,
  getPersonalScores: () => [
    { label: "Best Score", score: highScore || 0 },
    { label: "Coins", score: coinBank || 0 },
    { label: "Flights", score: profile?.flights || 0 }
  ]
});

function submitNationalScore(finalScore) {
  window.NationalLeaderboard?.submitScore(NATIONAL_GAME_ID, finalScore, {
    gameName: NATIONAL_GAME_NAME,
    flight: activeExpedition()?.name || "Classic"
  });
}

function isDeveloperMode() {
  return Boolean(window.ArcadeDeveloperMode?.enabled);
}
const btnResume = document.getElementById("btn-resume");
const btnPauseRestart = document.getElementById("btn-pause-restart");
const btnPauseMenu = document.getElementById("btn-pause-menu");

const toastEl = document.getElementById("toast");

// -------------------- Persistent keys --------------------
const HS_KEY = "flappybat_highscore";
const ACH_KEY = "flappybat_achievements_v2";
const SOUND_KEY = "flappybat_sound_enabled_v1";
const MUSIC_KEY = "flappybat_music_enabled_v1";
const EFFECTS_KEY = "flappybat_effects_enabled_v1";
const TAP_FLASH_KEY = "flappybat_tap_flash_enabled_v1";
const COIN_KEY = "flappybat_coins_v1";
const SHOP_KEY = "flappybat_shop_v1";
const SKIN_KEY = "flappybat_skin_v1";
const DAILY_KEY = "flappybat_daily_curse_v1";
const EXPEDITION_KEY = "flappybat_expedition_v1";
const EXPEDITION_BEST_KEY = "flappybat_expedition_bests_v1";
const PROFILE_KEY = "flappybat_profile_v1";

const storageFallback = new Map();

function getStorageItem(key) {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? storageFallback.get(key) ?? null : value;
  } catch (error) {
    return storageFallback.get(key) ?? null;
  }
}

function setStorageItem(key, value) {
  const stringValue = String(value);
  storageFallback.set(key, stringValue);
  try {
    window.localStorage.setItem(key, stringValue);
  } catch (error) {
    // Keep this session playable even when persistence is blocked.
  }
}

function haptic(pattern = 12) {
  try {
    window.ArcadeUX.vibrate(pattern);
  } catch (error) {
    // Optional mobile feedback.
  }
}

// -------------------- Achievements --------------------
const ACHIEVEMENTS = [
  {
    id: "fresh_meat",
    name: "Fresh Meat",
    desc: "Crash for the first time."
  },
  {
    id: "night_flight", progress: () => ({ metric: "score", current: Math.max(score, highScore), target: 10 }), 
    name: "Night Flight",
    desc: "Reach 10 points in one run."
  },
  {
    id: "crypt_runner", progress: () => ({ metric: "score", current: Math.max(score, highScore), target: 20 }), 
    name: "Midnight Runner",
    desc: "Reach 20 points in one run."
  },
  {
    id: "deep_cave", progress: () => ({ metric: "score", current: Math.max(score, highScore), target: 35 }), 
    name: "Deep Cave",
    desc: "Reach 35 points in one run."
  },
  {
    id: "night_monarch", progress: () => ({ metric: "score", current: Math.max(score, highScore), target: 60 }), 
    name: "Night Monarch",
    desc: "Reach 60 points in one run."
  },
  {
    id: "bone_ward",
    name: "Bone Ward",
    desc: "Collect a shield relic."
  },
  {
    id: "time_rot",
    name: "Time Rot",
    desc: "Collect a slow-time relic."
  },
  {
    id: "grave_dodger",
    name: "Grave Dodger",
    desc: "Pass 3 moving bone pillars in one run."
  },
  {
    id: "second_chance",
    name: "Second Chance",
    desc: "Let a shield save you from a crash."
  },
  {
    id: "hexproof",
    name: "Hexproof",
    desc: "Collect both relic types in one run."
  },
  {
    id: "pure_skill",
    name: "Pure Skill",
    desc: "Reach 12 points without collecting relics."
  },
  {
    id: "thread_the_needle",
    name: "Thread the Needle",
    desc: "Earn 5 close calls in one run."
  },
  {
    id: "echo_hunter",
    name: "Echo Hunter",
    desc: "Collect 5 echo crystals in one run."
  },
  {
    id: "daily_curse",
    name: "Daily Curse",
    desc: "Complete today's cursed modifier goal."
  },
  {
    id: "on_a_roll",
    name: "On a Roll",
    desc: "Chain 6 daring feats without losing the streak."
  },
  {
    id: "seasoned_wing",
    name: "Seasoned Wing",
    desc: "Reach Mastery Level 5."
  },
  {
    id: "moon_legend", progress: () => ({ metric: "score", current: Math.max(score, highScore), target: 90 }), 
    name: "Moon Legend",
    desc: "Reach 90 points in one run."
  },
  {
    id: "coin_haunt",
    name: "Coin Haunt",
    desc: "Collect 25 coins in one run."
  },
  {
    id: "echo_storm",
    name: "Echo Storm",
    desc: "Collect 10 echo crystals in one run."
  },
  {
    id: "pillar_dancer",
    name: "Pillar Dancer",
    desc: "Pass 8 moving pillars in one run."
  },
  {
    id: "blood_moon", progress: () => ({ metric: "score", current: Math.max(score, highScore), target: 120 }), 
    name: "Blood Moon",
    desc: "Reach 120 points in one run."
  },
  {
    id: "eclipse_wing", progress: () => ({ metric: "score", current: Math.max(score, highScore), target: 150 }), 
    name: "Eclipse Wing",
    desc: "Reach 150 points in one run."
  },
  {
    id: "coin_crypt",
    name: "Coin Crypt",
    desc: "Collect 40 coins in one run."
  },
  {
    id: "coin_mausoleum",
    name: "Coin Mausoleum",
    desc: "Collect 60 coins in one run."
  },
  {
    id: "echo_chorus",
    name: "Echo Chorus",
    desc: "Collect 15 echo crystals in one run."
  },
  {
    id: "moving_maze",
    name: "Moving Maze",
    desc: "Pass 12 moving pillars in one run."
  },
  {
    id: "close_ten",
    name: "Whisker Flight",
    desc: "Earn 10 close calls in one run."
  },
  {
    id: "close_twenty",
    name: "No Room Left",
    desc: "Earn 20 close calls in one run."
  },
  {
    id: "pure_25",
    name: "Pure Twenty-Five",
    desc: "Reach 25 points without collecting relics."
  },
  {
    id: "pure_40",
    name: "Bare Wing",
    desc: "Reach 40 points without collecting relics."
  },
  {
    id: "daring_nine",
    name: "Daring Nine",
    desc: "Reach a daring streak of 9."
  },
  {
    id: "daring_twelve",
    name: "Daring Twelve",
    desc: "Reach a daring streak of 12."
  },
  {
    id: "streak_coins_10",
    name: "Streak Purse",
    desc: "Earn 10 streak bonus coins in one run."
  },
  {
    id: "streak_coins_20",
    name: "Streak Hoard",
    desc: "Earn 20 streak bonus coins in one run."
  },
  {
    id: "mastery_10",
    name: "Mastery Ten",
    desc: "Reach Mastery Level 10."
  },
  {
    id: "mastery_15",
    name: "Mastery Fifteen",
    desc: "Reach Mastery Level 15."
  },
  {
    id: "flights_10", progress: () => ({ metric: "flights", current: profile.flights, target: 10, scope: "Total flights" }), 
    name: "Frequent Flyer",
    desc: "Complete 10 flights."
  },
  {
    id: "flights_25", progress: () => ({ metric: "flights", current: profile.flights, target: 25, scope: "Total flights" }), 
    name: "Crypt Commuter",
    desc: "Complete 25 flights."
  },
  {
    id: "flights_50", progress: () => ({ metric: "flights", current: profile.flights, target: 50, scope: "Total flights" }), 
    name: "Night Resident",
    desc: "Complete 50 flights."
  },
  {
    id: "pillars_250", progress: () => ({ metric: "pillars", current: profile.pillars, target: 250, scope: "Total pillars" }), 
    name: "Pillar Ledger",
    desc: "Clear 250 pillars across flights."
  },
  {
    id: "pillars_500", progress: () => ({ metric: "pillars", current: profile.pillars, target: 500, scope: "Total pillars" }), 
    name: "Pillar Archive",
    desc: "Clear 500 pillars across flights."
  },
  {
    id: "pillars_1000", progress: () => ({ metric: "pillars", current: profile.pillars, target: 1000, scope: "Total pillars" }), 
    name: "Pillar Myth",
    desc: "Clear 1,000 pillars across flights."
  },
  {
    id: "profile_coins_250",
    name: "Coin Vault",
    desc: "Claim 250 coins across flights."
  },
  {
    id: "profile_coins_500",
    name: "Coin Catacomb",
    desc: "Claim 500 coins across flights."
  },
  {
    id: "profile_echoes_100",
    name: "Echo Archive",
    desc: "Collect 100 echoes across flights."
  },
  {
    id: "profile_close_100",
    name: "Edge Scholar",
    desc: "Earn 100 close calls across flights."
  },
  {
    id: "first_purchase",
    name: "Crypt Shopper",
    desc: "Buy your first shop item."
  },
  {
    id: "shop_three",
    name: "Closet Of Wings",
    desc: "Own 3 shop items."
  },
  {
    id: "shop_all",
    name: "Full Roost",
    desc: "Own every shop item."
  },
  {
    id: "expedition_trio",
    name: "Route Scout",
    desc: "Score at least 20 on every expedition."
  }
];

const ACH_BY_ID = {};
for (const ach of ACHIEVEMENTS) {
  ACH_BY_ID[ach.id] = ach;
}

const SHOP_ITEMS = [
  {
    id: "default_skin",
    type: "skin",
    skin: "default",
    name: "Default Bat",
    price: 0,
    desc: "The classic cave bat look."
  },
  {
    id: "start_shield",
    type: "upgrade",
    name: "Grave Ward",
    price: 70,
    desc: "Begin every run with one shield ready."
  },
  {
    id: "coin_magnet",
    type: "upgrade",
    name: "Bat Magnet",
    price: 95,
    desc: "Coins drift toward you when they get close."
  },
  {
    id: "slow_start",
    type: "upgrade",
    name: "Hourglass Fang",
    price: 120,
    desc: "Start each run with a brief slow-time charm."
  },
  {
    id: "green",
    type: "skin",
    skin: "green",
    name: "Green Costume",
    price: 120,
    desc: "A moss-bright cave look for clean runs."
  },
  {
    id: "mummy",
    type: "skin",
    skin: "mummy",
    name: "Mummy Costume",
    price: 150,
    desc: "Wrapped up for dusty crypt flights."
  },
  {
    id: "skeleton",
    type: "skin",
    skin: "skeleton",
    name: "Skeleton Costume",
    price: 165,
    desc: "Bone-white style for threading bone pillars."
  },
  {
    id: "superhero",
    type: "skin",
    skin: "superhero",
    name: "Superhero Costume",
    price: 180,
    desc: "Cape-ready colors for bold rescues."
  },
  {
    id: "gold",
    type: "skin",
    skin: "gold",
    name: "Gold Costume",
    price: 220,
    desc: "A shiny prize for high-coin hunters."
  }
];

const SKIN_NAMES = {
  default: "Default Bat",
  green: "Green Costume",
  mummy: "Mummy Costume",
  skeleton: "Skeleton Costume",
  superhero: "Superhero Costume",
  gold: "Gold Costume"
};

const DAILY_CURSES = [
  {
    id: "heavy_wings",
    name: "Heavy Wings",
    effect: "Gravity bites harder, but gaps open slightly wider.",
    label: "Survive to 14",
    metric: "score",
    target: 14,
    reward: 25,
    modifiers: { gravityMult: 1.1, jumpMult: 1.04, gapBonus: 10 }
  },
  {
    id: "crimson_haste",
    name: "Crimson Haste",
    effect: "The cave scrolls 8% faster; openings are a little roomier.",
    label: "Survive to 15",
    metric: "score",
    target: 15,
    reward: 27,
    modifiers: { speedMult: 1.08, gapBonus: 10 }
  },
  {
    id: "rattling_columns",
    name: "Rattling Columns",
    effect: "Moving pillars arrive early and often, with gentler sway.",
    label: "Pass 3 moving pillars",
    metric: "moving",
    target: 3,
    reward: 30,
    modifiers: { movingMinScore: 3, movingChanceBonus: 0.16, movingAmpMult: 0.78, gapBonus: 6 }
  },
  {
    id: "gold_rush",
    name: "Gold Rush",
    effect: "Coin trails fill the cave and favor safer flight lines.",
    label: "Grab 10 coins",
    metric: "coins",
    target: 10,
    reward: 12,
    modifiers: { coinSpawnChance: 0.9, coinRiskyChance: 0.18 }
  },
  {
    id: "echoing_hollow",
    name: "Echoing Hollow",
    effect: "Echo crystals appear far more often for bonus score.",
    label: "Catch 4 echoes",
    metric: "echoes",
    target: 4,
    reward: 14,
    modifiers: { echoSpawnChance: 0.44, echoCooldownPipes: 1 }
  },
  {
    id: "wardless_night",
    name: "Wardless Night",
    effect: "No relics spawn in flight, but pillar gaps ease open.",
    label: "Survive to 16",
    metric: "score",
    target: 16,
    reward: 29,
    modifiers: { noPowerups: true, gapBonus: 12 }
  },
  {
    id: "tight_squeeze",
    name: "Tight Squeeze",
    effect: "Gaps narrow by 10px, while the cave scrolls 6% slower.",
    label: "Thread 3 close calls",
    metric: "close",
    target: 3,
    reward: 28,
    modifiers: { gapBonus: -10, speedMult: 0.94 }
  }
];

const EXPEDITIONS = [
  {
    id: "moonlit",
    name: "Moonlit Flight",
    tag: "Balanced",
    desc: "The classic route through the crypt.",
    modifiers: {}
  },
  {
    id: "treasure",
    name: "Treasure Hunt",
    tag: "Rich",
    desc: "More dangerous coins, doubled coin value, slightly tighter gaps.",
    coinMultiplier: 2,
    modifiers: { coinSpawnChance: 0.76, coinRiskyChance: 0.46, gapBonus: -4 }
  },
  {
    id: "gauntlet",
    name: "Bone Gauntlet",
    tag: "Hard",
    desc: "Faster flight and frequent moving pillars. Moving passes pay 2 coins.",
    movingPassBonus: 2,
    modifiers: { movingMinScore: 3, movingChanceBonus: 0.18, movingAmpMult: 1.1, speedMult: 1.05 }
  }
];

let highScore = loadHighScore();
let unlocked = loadAchievements();
let coinBank = loadCoinBank();
let shopOwned = loadShopOwned();
let selectedSkin = loadSelectedSkin();
let previewSkin = selectedSkin;
let dailyState = loadDailyState();
let dailyChallenge = getDailyChallenge();
let selectedExpedition = loadSelectedExpedition();
let expeditionBests = loadExpeditionBests();
let profile = loadProfile();

applyDeveloperModeUnlocks();

// Sound / music enabled
let soundEnabled = loadSoundSetting();
let musicEnabled = loadMusicSetting();
let visualEffectsEnabled = loadEffectsSetting();
let tapFlashEnabled = loadTapFlashSetting();

// -------------------- Game mode --------------------
let mode = "menu"; // menu | shop | playing | paused | dying | gameover | achievements
let resetBestConfirmUntil = 0;
let resetAchievementsConfirmUntil = 0;
let screenShakeTimer = null;

// -------------------- State --------------------
let score = 0;
let isGameOver = false;
let runStarted = false;
let diveHeld = false;
let runSetNewHigh = false;
let previousFlightBest = highScore;
let animationId = null;
let flapFrames = 0;
let batFlapPhase = 0;
let scorePulseFrames = 0;

// -------------------- Haunted milestone events --------------------
let hauntedEvent = null;
let hauntedEventFrames = 0;
let hauntedEventMaxFrames = 0;
let hauntedEventTitle = "";
let hauntedTriggered = {};
let hauntedBats = [];

const BLACKOUT_SCORE_STEP_MIN = 12;
const BLACKOUT_SCORE_STEP_MAX = 18;
const BLACKOUT_DURATION_MIN = 90;
const BLACKOUT_DURATION_MAX = 150;

let nextAmbientBlackoutScore = 0;
let ambientBlackoutFrames = 0;
let ambientBlackoutMaxFrames = 0;

// Fixed-step simulation so gameplay stays consistent across refresh rates
const SIM_FPS = 60;
const FIXED_STEP_MS = 1000 / SIM_FPS;
const MAX_FRAME_MS = 100;
const IDLE_DRAW_INTERVAL_MS = 1000 / 30;
let lastTime = 0;
let accumulator = 0;
let lastIdleDrawTime = 0;

// -------------------- Run stats for achievements --------------------
let runMovingPassed = 0;
let runShieldCollected = false;
let runSlowCollected = false;
let runShieldSaved = false;
let runCollectedPowerup = false;
let runCloseCalls = 0;
let runEchoesCollected = 0;
let runDailyCompleted = false;
let runBestStreak = 0;
let runStreakBonusCoins = 0;
let runXPEarned = 0;
let runLevelReward = 0;
let daringStreak = 0;
let daringStreakFrames = 0;
let lastDeathCause = "";

let deathFrames = 0;
let deathFlashFrames = 0;
let gameOverDelayFrames = 0;
const GAME_OVER_CARD_DELAY_FRAMES = 46;

// -------------------- Audio --------------------
let audioCtx = null;
let masterGain = null;

const bgMusic = new Audio("assets/audio/flappybatsong.mp3");
bgMusic.loop = true;
window.ArcadeUX.musicTrack(bgMusic, { volume: () => 0.35, muted: () => false });
bgMusic.preload = "metadata";

// -------------------- Background assets --------------------
const BACKGROUND_SOURCES = [
  "assets/background1.webp",
  "assets/background2.webp",
  "assets/background3.webp",
  "assets/background4.webp",
  "assets/background5.webp",
  "assets/background6.webp",
  "assets/background7.webp",
  "assets/background8.webp",
  "assets/background9.webp",
  "assets/background10.webp",
  "assets/background11.webp"
];

const BACKGROUND_IMAGES = new Array(BACKGROUND_SOURCES.length);

function getBackgroundImage(index) {
  if (!BACKGROUND_IMAGES[index]) {
    const image = new Image();
    image.src = BACKGROUND_SOURCES[index];
    BACKGROUND_IMAGES[index] = image;
  }
  return BACKGROUND_IMAGES[index];
}

const BAT_SPRITE_SOURCES = [
  "assets/charactera.webp",
  "assets/characterb.webp"
];

const SKIN_SPRITE_SOURCES = {
  default: BAT_SPRITE_SOURCES,
  green: ["assets/greencostumea.webp", "assets/greencostumeb.webp"],
  mummy: ["assets/mummycostumea.webp", "assets/mummycostumeb.webp"],
  skeleton: ["assets/skeletoncostumea.webp", "assets/skeletoncostumeb.webp"],
  superhero: ["assets/superherocostumea.webp", "assets/superherocostumeb.webp"],
  gold: ["assets/goldcostumea.webp", "assets/goldcostumeb.webp"]
};

const skinSprites = new Map();

function getSkinSprites(skin) {
  if (!skinSprites.has(skin)) {
    const sources = SKIN_SPRITE_SOURCES[skin] || BAT_SPRITE_SOURCES;
    skinSprites.set(skin, sources.map(src => {
      const image = new Image();
      image.src = src;
      return image;
    }));
  }
  return skinSprites.get(skin);
}

const BAT_SPRITE_FRAMES = [
  { anchorX: 140, anchorY: 179 },
  { anchorX: 134, anchorY: 137 }
];

const BAT_SPRITE_SIZE = 104;
const BAT_SPRITE_SOURCE_SIZE = 256;
const BAT_SPRITE_SCALE = BAT_SPRITE_SIZE / BAT_SPRITE_SOURCE_SIZE;
const BAT_REST_FRAME = 1;
const BAT_FLAP_SEQUENCE = [0, 1];

const PILLAR_IMAGE = new Image();
PILLAR_IMAGE.src = "assets/pillar.webp";
const PILLAR_CAP_FRAME = { sx: 526, sy: 72, sw: 197, sh: 238 };
const PILLAR_SHAFT_FRAME = { sx: 526, sy: 258, sw: 197, sh: 650 };
const PILLAR_CAP_HEIGHT = 72;

const BACKGROUND_SCORE_STEP = 10;
const BACKGROUND_TRANSITION_FRAMES = 70;

let backgroundStartIndex = 0;
let backgroundIndex = 0;
let previousBackgroundIndex = 0;
let backgroundFadeFrames = 0;
let backgroundOrder = [];

function initAudio() {
  if (!soundEnabled || !window.ArcadeUX.effectsAllowed()) return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  if (audioCtx) {
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return;
  }

  audioCtx = new AudioContext();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.15;
  window.ArcadeUX.effectsGain(masterGain, () => soundEnabled ? 0.15 : 0);
  masterGain.connect(audioCtx.destination);
}

function tone(freq, duration = 0.08) {
  if (!soundEnabled || !window.ArcadeUX.effectsAllowed()) return;
  initAudio();
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.frequency.value = freq;
  osc.type = "square";
  gain.gain.value = 0.0001;

  osc.connect(gain);
  gain.connect(masterGain);

  const t = audioCtx.currentTime;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

  osc.start(t);
  osc.stop(t + duration + 0.02);
}

function playSound(name) {
  if (!soundEnabled || !window.ArcadeUX.effectsAllowed()) return;

  if (name === "flap") tone(520, 0.06);
  if (name === "death") tone(120, 0.18);
  if (name === "power") tone(780, 0.07);
  if (name === "shieldpop") tone(260, 0.12);
  if (name === "ach") tone(900, 0.09);
  if (name === "score") tone(640, 0.05);
  if (name === "close") tone(1040, 0.05);
  if (name === "coin") tone(720, 0.045);
}

function loadMusicSetting() {
  const raw = getStorageItem(MUSIC_KEY);
  if (raw === null) return true;
  return raw === "1";
}

function saveMusicSetting() {
  setStorageItem(MUSIC_KEY, musicEnabled ? "1" : "0");
}

function playMusic() {
  if (!musicEnabled || !window.ArcadeUX.musicAllowed()) return;

  const playPromise = bgMusic.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function stopMusic() {
  bgMusic.pause();
}

function updateMusicButton() {
  if (!btnMusic) return;
  window.ArcadeUX.musicToggle(btnMusic, musicEnabled);
}

function loadEffectsSetting() {
  const raw = getStorageItem(EFFECTS_KEY);
  if (raw === null) return true;
  return raw === "1";
}

function saveEffectsSetting() {
  setStorageItem(EFFECTS_KEY, visualEffectsEnabled ? "1" : "0");
}

function updateEffectsButton() {
  if (!btnEffects) return;
  btnEffects.textContent = `Effects: ${visualEffectsEnabled ? "On" : "Lean"}`;
  btnEffects.setAttribute("aria-pressed", String(visualEffectsEnabled));
}

function loadTapFlashSetting() {
  const raw = getStorageItem(TAP_FLASH_KEY);
  if (raw === null) return false;
  return raw === "1";
}

function saveTapFlashSetting() {
  setStorageItem(TAP_FLASH_KEY, tapFlashEnabled ? "1" : "0");
}

function updateTapFlashButton() {
  if (!btnTapFlash) return;
  btnTapFlash.textContent = `Tap Flash: ${tapFlashEnabled ? "On" : "Off"}`;
  btnTapFlash.setAttribute("aria-pressed", String(tapFlashEnabled));
}

// -------------------- Helpers --------------------
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function choice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffledIndexes(length) {
  const indexes = Array.from({ length }, (_, i) => i);

  for (let i = indexes.length - 1; i > 0; i--) {
    const j = Math.floor(rand(0, i + 1));
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }

  return indexes;
}

function makeHauntedBats(count = 18) {
  hauntedBats = [];

  for (let i = 0; i < count; i++) {
    hauntedBats.push({
      x: canvas.width + rand(0, canvas.width * 0.9),
      y: rand(60, canvas.height - 80),
      speed: rand(2.2, 5.2),
      size: rand(0.55, 1.25),
      flapOffset: rand(0, Math.PI * 2)
    });
  }
}

function triggerHauntedEvent(type, title, durationFrames = 300) {
  hauntedEvent = type;
  hauntedEventTitle = title;
  hauntedEventFrames = durationFrames;
  hauntedEventMaxFrames = durationFrames;

  if (type === "swarm" || type === "hunger") {
    makeHauntedBats(type === "hunger" ? 32 : 20);
  }

  if (soundEnabled) {
    playSound("ach");
  }
}

function randomInt(min, max) {
  return Math.floor(rand(min, max + 1));
}

function scheduleNextAmbientBlackout(fromScore = score) {
  nextAmbientBlackoutScore = fromScore + randomInt(BLACKOUT_SCORE_STEP_MIN, BLACKOUT_SCORE_STEP_MAX);
}

function triggerAmbientBlackout(currentScore) {
  ambientBlackoutMaxFrames = randomInt(BLACKOUT_DURATION_MIN, BLACKOUT_DURATION_MAX);
  ambientBlackoutFrames = ambientBlackoutMaxFrames;
  scheduleNextAmbientBlackout(currentScore);

  if (soundEnabled) {
    playSound("close");
  }
}

function triggerAmbientBlackoutsForScore(currentScore) {
  if (nextAmbientBlackoutScore <= 0) {
    scheduleNextAmbientBlackout(currentScore);
    return;
  }

  if (currentScore < nextAmbientBlackoutScore) return;

  triggerAmbientBlackout(currentScore);
}

function triggerHauntedEventForScore(currentScore) {
  const milestones = {
    10: { type: "eyes", title: "THE CAVE WAKES", frames: 300 },
    25: { type: "swarm", title: "THE SWARM STIRS", frames: 360 },
    50: { type: "rattle", title: "THE BONES RATTLE", frames: 360 },
    100: { type: "blackout", title: "THE LIGHT DIES", frames: 300 },
    150: { type: "whispers", title: "THE FOG WHISPERS", frames: 360 },
    200: { type: "hunger", title: "THE CAVE HUNGERS", frames: 480 }
  };

  let event = milestones[currentScore];

  if (!event && currentScore > 200 && currentScore % 50 === 0) {
    const loopEvents = [
      { type: "eyes", title: "THE CAVE WATCHES", frames: 300 },
      { type: "swarm", title: "WINGS IN THE DARK", frames: 360 },
      { type: "rattle", title: "BONE SONG", frames: 360 },
      { type: "blackout", title: "NO LIGHT LEFT", frames: 300 },
      { type: "whispers", title: "DO NOT LOOK BACK", frames: 360 },
      { type: "hunger", title: "THE CAVE HUNGERS", frames: 480 }
    ];

    event = loopEvents[Math.floor((currentScore / 50) % loopEvents.length)];
  }

  if (!event) return;
  if (hauntedTriggered[String(currentScore)]) return;

  hauntedTriggered[String(currentScore)] = true;
  triggerHauntedEvent(event.type, event.title, event.frames);
}

function triggerHauntedEventsBetween(previousScore, nextScore) {
  for (let s = previousScore + 1; s <= nextScore; s++) {
    triggerHauntedEventForScore(s);
    triggerAmbientBlackoutsForScore(s);
  }
}

function awardScore(points, options = {}) {
  if (points <= 0) return;

  const previousScore = score;
  score += points;
  scorePulseFrames = 18;
  if (score > highScore) {
    highScore = score;
    runSetNewHigh = true;
    saveHighScore();
  }
  const expedition = activeExpedition();
  if (score > Number(expeditionBests[expedition.id] || 0)) {
    expeditionBests[expedition.id] = score;
    saveExpeditionBests();
  }
  if (options.sound) playSound("score");
  setBackgroundForScore(score);
  updateUI();
  claimDailyChallengeIfReady();
  triggerHauntedEventsBetween(previousScore, score);
}

function circleHit(ax, ay, ar, bx, by, br) {
  const dx = ax - bx;
  const dy = ay - by;
  const rr = ar + br;
  return dx * dx + dy * dy <= rr * rr;
}

function circleRectHit(cx, cy, cr, rx, ry, rw, rh) {
  const closestX = clamp(cx, rx, rx + rw);
  const closestY = clamp(cy, ry, ry + rh);
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy <= cr * cr;
}

function pipeHitsBird(pipe) {
  const lipInset = 6;
  const sideInset = 4;
  const hitRadius = fb_bird.radius - 2;
  const floorY = groundY();

  const topRectX = pipe.x + sideInset;
  const topRectY = 0;
  const topRectW = FB_PIPE_W - sideInset * 2;
  const topRectH = Math.max(0, pipe.gapY - lipInset);

  const bottomRectX = pipe.x + sideInset;
  const bottomRectY = pipe.gapY + pipe.gapH + lipInset;
  const bottomRectW = FB_PIPE_W - sideInset * 2;
  const bottomRectH = Math.max(0, floorY - bottomRectY);

  return (
    circleRectHit(fb_bird.x, fb_bird.y, hitRadius, topRectX, topRectY, topRectW, topRectH) ||
    circleRectHit(fb_bird.x, fb_bird.y, hitRadius, bottomRectX, bottomRectY, bottomRectW, bottomRectH)
  );
}

function pipeGapClearance(pipe) {
  const topClearance = (fb_bird.y - fb_bird.radius) - pipe.gapY;
  const bottomClearance = (pipe.gapY + pipe.gapH) - (fb_bird.y + fb_bird.radius);
  return Math.min(topClearance, bottomClearance);
}

function screenShake() {
  if (!visualEffectsEnabled || REDUCED_MOTION) {
    canvas.style.transform = "none";
    return;
  }

  if (screenShakeTimer) {
    clearTimeout(screenShakeTimer);
  }

  canvas.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
  screenShakeTimer = setTimeout(() => {
    canvas.style.transform = "none";
    screenShakeTimer = null;
  }, 180);
}

function confirmReset(confirmUntil, promptText) {
  const now = performance.now();

  if (now < confirmUntil) {
    return { confirmed: true, confirmUntil: 0 };
  }

  showToast(promptText);
  return { confirmed: false, confirmUntil: now + 3200 };
}

function resetLoopTiming() {
  accumulator = 0;
  lastTime = 0;
}

// -------------------- Achievements persistence --------------------
function loadAchievements() {
  try {
    const raw = getStorageItem(ACH_KEY);
    if (!raw) return {};
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}

function saveAchievements() {
  setStorageItem(ACH_KEY, JSON.stringify(unlocked));
}

function loadHighScore() {
  const parsed = Number(getStorageItem(HS_KEY) || 0);
  return Number.isFinite(parsed) ? Math.max(0, Math.floor(parsed)) : 0;
}

function saveHighScore() {
  setStorageItem(HS_KEY, highScore);
}

function loadCoinBank() {
  const parsed = Number(getStorageItem(COIN_KEY) || 0);
  return Number.isFinite(parsed) ? Math.max(0, Math.floor(parsed)) : 0;
}

function saveCoinBank() {
  setStorageItem(COIN_KEY, coinBank);
}

function todayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function hashString(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
  }
  return hash >>> 0;
}

function seededRandom(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state += 0x6D2B79F5;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function loadDailyState() {
  try {
    const raw = getStorageItem(DAILY_KEY);
    if (!raw) return { claimedDate: "" };
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : { claimedDate: "" };
  } catch {
    return { claimedDate: "" };
  }
}

function saveDailyState() {
  setStorageItem(DAILY_KEY, JSON.stringify(dailyState));
}

function loadSelectedExpedition() {
  const raw = getStorageItem(EXPEDITION_KEY);
  return EXPEDITIONS.some((expedition) => expedition.id === raw) ? raw : "moonlit";
}

function saveSelectedExpedition() {
  setStorageItem(EXPEDITION_KEY, selectedExpedition);
}

function loadExpeditionBests() {
  try {
    const raw = getStorageItem(EXPEDITION_BEST_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}

function saveExpeditionBests() {
  setStorageItem(EXPEDITION_BEST_KEY, JSON.stringify(expeditionBests));
}

function activeExpedition() {
  return EXPEDITIONS.find((expedition) => expedition.id === selectedExpedition) || EXPEDITIONS[0];
}

function defaultProfile() {
  return { xp: 0, flights: 0, pillars: 0, coins: 0, echoes: 0, closeCalls: 0 };
}

function loadProfile() {
  try {
    const raw = getStorageItem(PROFILE_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return { ...defaultProfile(), ...(obj && typeof obj === "object" ? obj : {}) };
  } catch {
    return defaultProfile();
  }
}

function saveProfile() {
  setStorageItem(PROFILE_KEY, JSON.stringify(profile));
}

function masteryInfo(xp = profile.xp) {
  let level = 1;
  let current = Math.max(0, Math.floor(xp));
  let needed = 60;

  while (current >= needed) {
    current -= needed;
    level++;
    needed = 60 + (level - 1) * 34;
  }

  return { level, current, needed };
}

function getDailyChallenge() {
  const date = todayKey();
  const seed = hashString(`flappybat-curse:${date}`);
  const roll = seededRandom(seed)();
  const index = Math.floor(roll * DAILY_CURSES.length);
  return { ...DAILY_CURSES[index], modifiers: { ...DAILY_CURSES[index].modifiers }, date, seed };
}

function runModifier(name, fallback) {
  const dailyValue = dailyChallenge && dailyChallenge.modifiers
    ? dailyChallenge.modifiers[name]
    : undefined;
  const expeditionValue = activeExpedition().modifiers[name];

  if (name.endsWith("Mult")) {
    return (dailyValue === undefined ? fallback : dailyValue) *
      (expeditionValue === undefined ? 1 : expeditionValue);
  }

  if (name.endsWith("Bonus")) {
    return (dailyValue === undefined ? fallback : dailyValue) +
      (expeditionValue === undefined ? 0 : expeditionValue);
  }

  if (name.endsWith("Chance")) {
    return Math.max(
      dailyValue === undefined ? fallback : dailyValue,
      expeditionValue === undefined ? fallback : expeditionValue
    );
  }

  if (typeof fallback === "boolean") {
    return Boolean(dailyValue || expeditionValue || fallback);
  }

  return dailyValue === undefined
    ? (expeditionValue === undefined ? fallback : expeditionValue)
    : dailyValue;
}

function dailyChallengeClaimed() {
  return dailyState.claimedDate === dailyChallenge.date;
}

function dailyProgressValue() {
  if (dailyChallenge.metric === "score") return score;
  if (dailyChallenge.metric === "coins") return runCoinsCollected;
  if (dailyChallenge.metric === "echoes") return runEchoesCollected;
  if (dailyChallenge.metric === "close") return runCloseCalls;
  if (dailyChallenge.metric === "moving") return runMovingPassed;
  return 0;
}

function dailyProgressText() {
  const progress = clamp(dailyProgressValue(), 0, dailyChallenge.target);
  return `${progress}/${dailyChallenge.target}`;
}

function renderDailyChallenge(el, compact = false) {
  if (!el) return;

  const claimed = dailyChallengeClaimed();
  el.classList.toggle("claimed", claimed || runDailyCompleted);
  el.innerHTML = "";

  const title = document.createElement("b");
  title.textContent = claimed || runDailyCompleted
    ? `${dailyChallenge.name} Sealed`
    : `Today's Curse: ${dailyChallenge.name}`;

  const body = document.createElement("span");
  if (compact && (claimed || runDailyCompleted)) {
    body.textContent = ` ${dailyChallenge.effect} Reward claimed today.`;
  } else {
    body.textContent = compact
      ? ` ${dailyChallenge.effect} ${dailyChallenge.label}: ${dailyProgressText()} | +${dailyChallenge.reward} coins`
      : ` ${dailyChallenge.effect} Goal: ${dailyChallenge.label} (${dailyProgressText()}). Reward: ${dailyChallenge.reward} coins. ${claimed ? "Claimed today." : "Unclaimed."}`;
  }

  el.appendChild(title);
  el.appendChild(body);
}

function claimDailyChallengeIfReady() {
  if (runDailyCompleted || dailyChallengeClaimed()) return;
  if (dailyProgressValue() < dailyChallenge.target) return;

  runDailyCompleted = true;
  dailyState.claimedDate = dailyChallenge.date;
  coinBank += dailyChallenge.reward;
  persistProgress();
  saveDailyState();
  unlockAchievement("daily_curse");
  addFloatingText(`CURSE +${dailyChallenge.reward}`, fb_bird.x + 42, fb_bird.y - 34, "#ffd166");
  spawnBurst(fb_bird.x, fb_bird.y, "#ffd166", 22, 1.1);
  haptic([16, 24, 16]);
  playSound("ach");
  showToast(`Daily Curse sealed: +${dailyChallenge.reward} coins`);
  updateUI();
}

function loadShopOwned() {
  try {
    const raw = getStorageItem(SHOP_KEY);
    if (!raw) return {};
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}

function saveShopOwned() {
  setStorageItem(SHOP_KEY, JSON.stringify(shopOwned));
}

function ownsShopItem(id) {
  if (id === "default_skin") return true;
  return !!shopOwned[String(id)];
}

function loadSelectedSkin() {
  const raw = getStorageItem(SKIN_KEY);
  if (raw && raw !== "default" && SKIN_NAMES[raw] && ownsShopItem(raw)) return raw;
  return "default";
}

function saveSelectedSkin() {
  setStorageItem(SKIN_KEY, selectedSkin);
}

function persistProgress() {
  saveHighScore();
  saveCoinBank();
  saveShopOwned();
  saveSelectedSkin();
  saveAchievements();
  saveDailyState();
  saveSelectedExpedition();
  saveExpeditionBests();
  saveProfile();
}

function isUnlocked(id) {
  return !!unlocked[String(id)];
}

function unlockAchievement(id) {
  if (isUnlocked(id)) return;

  const ach = ACH_BY_ID[id];
  if (!ach) return;

  unlocked[String(id)] = true;
  saveAchievements();
  renderAchievementsList();
  haptic([18, 30, 18]);
  showToast(`Trophy Unlocked: ${ach.name}`);
  playSound("ach");
}

function ownedShopCount() {
  return SHOP_ITEMS.filter((item) => item.price <= 0 || ownsShopItem(item.id)).length;
}

function applyDeveloperModeUnlocks() {
  if (!isDeveloperMode()) return;

  SHOP_ITEMS.forEach((item) => {
    shopOwned[String(item.id)] = true;
  });
  coinBank = Math.max(coinBank, 999999);
  selectedSkin = SKIN_NAMES[selectedSkin] ? selectedSkin : "default";
  previewSkin = selectedSkin;
  persistProgress();
}

function preventDeveloperDeath(cause) {
  if (!window.ArcadeDeveloperMode?.preventDeath?.(NATIONAL_GAME_ID, cause)) return false;

  invulnFrames = Math.max(invulnFrames, 120);
  shieldActive = true;
  runShieldSaved = true;
  fb_bird.y = clamp(fb_bird.y, CEILING_HEIGHT + fb_bird.radius + 34, groundY() - fb_bird.radius - 34);
  fb_bird.velocity = fb_bird.y < BIRD_START_Y ? 2.4 : -2.4;
  deathFlashFrames = 10;
  addFloatingText("DEV SAVE", fb_bird.x + 32, fb_bird.y - 18, "#8efff0");
  spawnBurst(fb_bird.x, fb_bird.y, "#8efff0", 18, 1.05);
  screenShake();
  updateUI();
  return true;
}

// -------------------- Sound persistence --------------------
function loadSoundSetting() {
  const raw = getStorageItem(SOUND_KEY);
  if (raw === null) return true;
  return raw === "1";
}

function saveSoundSetting() {
  setStorageItem(SOUND_KEY, soundEnabled ? "1" : "0");
}

function updateSoundButton() {
  btnSound.textContent = `Sound: ${soundEnabled ? "On" : "Off"}`;
  btnSound.setAttribute("aria-pressed", String(soundEnabled));
}

// -------------------- Toast --------------------
let toastTimer = null;

function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 1600);
}

// -------------------- Juice feedback --------------------
function pushParticle(particle) {
  particles.push(particle);

  if (particles.length > MAX_PARTICLES) {
    particles.splice(0, particles.length - MAX_PARTICLES);
  }
}

function spawnBurst(x, y, color, count = 12, power = 1) {
  if (!visualEffectsEnabled) {
    count = Math.min(count, 5);
    power *= 0.75;
  }

  for (let i = 0; i < count; i++) {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(0.7, 2.8) * power;

    pushParticle({
      x,
      y,
      vx: Math.cos(angle) * speed - 0.5,
      vy: Math.sin(angle) * speed,
      r: rand(1.3, 3.2),
      color,
      life: Math.floor(rand(22, 42)),
      maxLife: 42,
      drag: 0.94,
      gravity: 0.015
    });
  }
}

function spawnBatTrail() {
  if (!visualEffectsEnabled) return;
  if (fb_frame % 3 !== 0) return;

  const shielded = shieldActive || invulnFrames > 0;
  const slowed = slowTimeFrames > 0;

  pushParticle({
    x: fb_bird.x - 18,
    y: fb_bird.y + rand(-7, 8),
    vx: rand(-1.4, -0.35),
    vy: rand(-0.35, 0.35),
    r: rand(1.6, 3.4),
    color: shielded ? "#8ee7ff" : slowed ? "#ffd166" : "#ff5277",
    life: 28,
    maxLife: 28,
    drag: 0.96,
    gravity: 0
  });
}

function addFloatingText(text, x, y, color = "#f8f3e8") {
  floatingTexts.push({
    text,
    x,
    y,
    vy: -0.55,
    life: 54,
    maxLife: 54,
    color
  });

  if (floatingTexts.length > 8) {
    floatingTexts.shift();
  }
}

function updateFeedback() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= p.drag;
    p.vy = p.vy * p.drag + p.gravity;
    p.life--;

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const t = floatingTexts[i];
    t.y += t.vy;
    t.vy *= 0.98;
    t.life--;

    if (t.life <= 0) {
      floatingTexts.splice(i, 1);
    }
  }
}

// -------------------- UI mode switching --------------------
function isRunSceneMode() {
  return mode === "playing" || mode === "paused" || mode === "dying" || mode === "gameover";
}

function setMode(next) {
  mode = next;
  if (mode !== "playing") setDiveHeld(false);

  const showMenu = mode === "menu";
  const showShop = mode === "shop";
  const showAch = mode === "achievements";
  const showOver = mode === "gameover";
  const showPause = mode === "paused";

  menuEl.classList.toggle("hidden", !showMenu);
  shopEl.classList.toggle("hidden", !showShop);
  achievementsEl.classList.toggle("hidden", !showAch);
  overlay.classList.toggle("hidden", !showOver);
  pauseOverlay.classList.toggle("hidden", !showPause);
  menuEl.setAttribute("aria-hidden", String(!showMenu));
  shopEl.setAttribute("aria-hidden", String(!showShop));
  achievementsEl.setAttribute("aria-hidden", String(!showAch));
  overlay.setAttribute("aria-hidden", String(!showOver));
  pauseOverlay.setAttribute("aria-hidden", String(!showPause));

  hudEl.classList.toggle("hidden", mode !== "playing" && mode !== "paused");

  if (pauseBtn) {
    pauseBtn.textContent = mode === "paused" ? "Resume" : "Pause";
    pauseBtn.setAttribute("aria-pressed", String(mode === "paused"));
  }

  if (mode !== "playing") resetLoopTiming();
}

function renderAchievementsList() {
  achListEl.innerHTML = "";

  for (const ach of ACHIEVEMENTS) {
    const row = document.createElement("div");
    row.className = "ach-item";

    const left = document.createElement("div");
    left.className = "badge";
    left.style.alignItems = "flex-start";

    const dot = document.createElement("span");
    dot.className = "dot" + (isUnlocked(ach.id) ? " on" : "");

    const textWrap = document.createElement("div");

    const label = document.createElement("div");
    label.textContent = ach.name;

    const desc = document.createElement("div");
    desc.textContent = ach.desc;
    desc.style.fontSize = "0.72em";
    desc.style.opacity = "0.72";
    desc.style.lineHeight = "1.1";
    desc.style.marginTop = "2px";

    textWrap.appendChild(label);
    textWrap.appendChild(desc);

    left.appendChild(dot);
    left.appendChild(textWrap);

    const right = document.createElement("div");
    right.style.opacity = isUnlocked(ach.id) ? "1" : "0.6";
    right.textContent = isUnlocked(ach.id) ? "Unlocked" : "Locked";

    row.appendChild(left);
    row.appendChild(right);
    window.ArcadeUX.trophy(row, isUnlocked(ach.id), ach.progress?.(), ach);
    achListEl.appendChild(row);
  }
}

function shopItemStatus(item) {
  const owned = ownsShopItem(item.id);
  const equipped = item.type === "skin" && selectedSkin === item.skin;

  if (equipped) return "Equipped";
  if (owned) return item.type === "skin" ? "Owned" : "Active";
  return `${item.price} coins`;
}

function updateTitleBatSkin() {
  const sources = SKIN_SPRITE_SOURCES[selectedSkin] || SKIN_SPRITE_SOURCES.default;
  if (titleBatFrameA && sources[0] && titleBatFrameA.getAttribute("src") !== sources[0]) {
    titleBatFrameA.src = sources[0];
  }
  if (titleBatFrameB && sources[1] && titleBatFrameB.getAttribute("src") !== sources[1]) {
    titleBatFrameB.src = sources[1];
  }
}

function renderShopList() {
  if (!shopListEl) return;

  shopListEl.innerHTML = "";

  for (const item of SHOP_ITEMS) {
    const owned = ownsShopItem(item.id);
    const row = document.createElement("div");
    row.className = `shop-item${owned ? " owned" : ""}`;

    const copy = document.createElement("div");

    const title = document.createElement("div");
    title.className = "shop-item-title";
    title.textContent = item.name;

    const desc = document.createElement("div");
    desc.className = "shop-item-desc";
    desc.textContent = item.desc;

    const meta = document.createElement("div");
    meta.className = "shop-item-meta";
    meta.textContent = shopItemStatus(item);

    copy.appendChild(title);
    copy.appendChild(desc);
    copy.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "shop-item-actions";

    if (item.type === "skin") {
      const previewBtn = document.createElement("button");
      previewBtn.type = "button";
      previewBtn.textContent = "Preview";
      previewBtn.addEventListener("click", () => {
        previewSkin = item.skin;
        renderShopPreview();
        updateUI();
      });
      actions.appendChild(previewBtn);
    }

    const actionBtn = document.createElement("button");
    actionBtn.type = "button";

    if (owned && item.type === "skin") {
      actionBtn.textContent = selectedSkin === item.skin ? "Equipped" : "Equip";
      actionBtn.disabled = selectedSkin === item.skin;
      actionBtn.addEventListener("click", () => {
        selectedSkin = item.skin;
        previewSkin = item.skin;
        saveSelectedSkin();
        updateTitleBatSkin();
        renderShopList();
        renderShopPreview();
        updateUI();
        showToast(`${item.name} equipped.`);
      });
    } else if (owned) {
      actionBtn.textContent = "Active";
      actionBtn.disabled = true;
    } else {
      actionBtn.textContent = "Buy";
      actionBtn.disabled = coinBank < item.price;
      actionBtn.addEventListener("click", () => {
        buyShopItem(item);
      });
    }

    actions.appendChild(actionBtn);
    row.appendChild(copy);
    row.appendChild(actions);
    shopListEl.appendChild(row);
  }
}

function chooseExpedition(id) {
  selectedExpedition = id;
  saveSelectedExpedition();
  updateUI();
  playSound("power");
}

function renderExpeditionList() {
  if (!expeditionListEl) return;

  expeditionListEl.innerHTML = "";

  for (const expedition of EXPEDITIONS) {
    const selected = expedition.id === selectedExpedition;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `expedition${selected ? " selected" : ""}`;
    button.setAttribute("aria-pressed", selected ? "true" : "false");

    const title = document.createElement("b");
    title.textContent = expedition.name;

    const tag = document.createElement("span");
    tag.className = "expedition-tag";
    tag.textContent = expedition.tag;

    const desc = document.createElement("small");
    const best = Number(expeditionBests[expedition.id] || 0);
    desc.textContent = `${expedition.desc} Best: ${best}`;

    button.appendChild(title);
    button.appendChild(tag);
    button.appendChild(desc);
    button.addEventListener("click", () => chooseExpedition(expedition.id));

    expeditionListEl.appendChild(button);
  }
}

function renderShopPreview() {
  if (!shopPreviewCtx || !shopPreviewCanvas) return;

  const previewName = SKIN_NAMES[previewSkin] || SKIN_NAMES.default;
  if (shopPreviewNameEl) shopPreviewNameEl.textContent = previewName;

  const w = shopPreviewCanvas.width;
  const h = shopPreviewCanvas.height;
  const ctx2 = shopPreviewCtx;
  const sprites = getSkinSprites(previewSkin);
  const frameIndex = Math.floor(fb_frame / 8) % BAT_FLAP_SEQUENCE.length;
  const spriteIndex = BAT_FLAP_SEQUENCE[frameIndex];
  const img = sprites[spriteIndex];
  const frame = BAT_SPRITE_FRAMES[spriteIndex];

  ctx2.setTransform(1, 0, 0, 1, 0, 0);
  ctx2.clearRect(0, 0, w, h);

  const bg = ctx2.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#10131b");
  bg.addColorStop(1, "#030104");
  ctx2.fillStyle = bg;
  ctx2.fillRect(0, 0, w, h);

  ctx2.fillStyle = "rgba(142, 255, 240, 0.09)";
  ctx2.beginPath();
  ctx2.arc(w / 2, h / 2, 48 + Math.sin(fb_frame * 0.08) * 4, 0, Math.PI * 2);
  ctx2.fill();

  if (!imageReady(img)) {
    ctx2.fillStyle = "rgba(246, 241, 232, 0.72)";
    ctx2.font = "22px VT323";
    ctx2.textAlign = "center";
    ctx2.textBaseline = "middle";
    ctx2.fillText("Loading", w / 2, h / 2);
    return;
  }

  const scale = 112 / BAT_SPRITE_SOURCE_SIZE;
  const anchorX = frame.anchorX;
  const anchorY = frame.anchorY;

  ctx2.save();
  ctx2.translate(w / 2 - 4, h / 2 + 5 + Math.sin(fb_frame * 0.08) * 3);
  ctx2.rotate(Math.sin(fb_frame * 0.05) * 0.08);
  ctx2.imageSmoothingEnabled = false;
  ctx2.drawImage(
    img,
    -anchorX * scale,
    -anchorY * scale,
    img.naturalWidth * scale,
    img.naturalHeight * scale
  );
  ctx2.restore();
}

function buyShopItem(item) {
  if (!item || ownsShopItem(item.id)) return;

  if (coinBank < item.price) {
    showToast("Not enough coins.");
    return;
  }

  coinBank -= item.price;
  shopOwned[String(item.id)] = true;

  if (item.type === "skin") {
    selectedSkin = item.skin;
    previewSkin = item.skin;
    saveSelectedSkin();
    updateTitleBatSkin();
  }

  saveCoinBank();
  saveShopOwned();
  renderShopList();
  renderShopPreview();
  updateUI();
  checkAchievements();
  playSound(item.type === "skin" ? "ach" : "power");
  showToast(`${item.name} unlocked.`);
}

function updateUI() {
  updateTitleBatSkin();

  const currentDailyChallenge = getDailyChallenge();
  if (currentDailyChallenge.date !== dailyChallenge.date) {
    dailyState = loadDailyState();
    dailyChallenge = currentDailyChallenge;
  }

  scoreEl.textContent = `Score: ${score}`;
  bestEl.textContent = `Best: ${highScore}`;
  if (coinsEl) coinsEl.textContent = `Coins: ${coinBank}`;
  menuBestEl.textContent = String(highScore);
  if (menuCoinsEl) menuCoinsEl.textContent = String(coinBank);
  if (shopCoinsEl) shopCoinsEl.textContent = String(coinBank);
  if (finalBestEl) finalBestEl.textContent = String(highScore);
  if (pausedScoreEl) pausedScoreEl.textContent = String(score);
  if (profileSummaryEl && mode === "menu") {
    const mastery = masteryInfo();
    profileSummaryEl.innerHTML = "";
    const title = document.createElement("b");
    title.textContent = `Mastery ${mastery.level}`;
    const progress = document.createElement("span");
    progress.textContent = ` ${mastery.current}/${mastery.needed} XP | ${profile.flights} flights | ${profile.pillars} pillars cleared`;
    profileSummaryEl.appendChild(title);
    profileSummaryEl.appendChild(progress);
  }
  if (mode === "menu") {
    renderDailyChallenge(dailyChallengeEl);
    renderExpeditionList();
    updateSoundButton();
    updateMusicButton();
    updateEffectsButton();
    updateTapFlashButton();
  }
  if (mode === "dying" || mode === "gameover") renderDailyChallenge(runDailyEl, true);
  if (mode === "shop") renderShopList();

  if (achSubEl) {
    achSubEl.textContent = "Score goals, streaks, mastery, and cursed tricks.";
  }

  if (btnPlay && mode === "menu") {
    btnPlay.textContent = `Play: ${activeExpedition().name}`;
  }
}

function runRankForScore(finalScore) {
  if (finalScore >= 100) return "Night Monarch";
  if (finalScore >= 60) return "Cave Legend";
  if (finalScore >= 35) return "Crypt Ace";
  if (finalScore >= 20) return "Bone Runner";
  if (finalScore >= 10) return "Night Flyer";
  if (finalScore >= 5) return "Young Wing";
  return "Fresh Flight";
}

function runMedalForScore(finalScore) {
  if (finalScore >= 60) return { label: "Moon", tone: "moon" };
  if (finalScore >= 35) return { label: "Fang", tone: "fang" };
  if (finalScore >= 20) return { label: "Bone", tone: "bone" };
  if (finalScore >= 10) return { label: "Ash", tone: "ash" };
  return { label: "Wing", tone: "wing" };
}

function renderRunSummary() {
  const expedition = activeExpedition();

  if (runMedalEl) {
    const medal = runMedalForScore(score);
    runMedalEl.textContent = medal.label;
    runMedalEl.className = `run-medal ${medal.tone}`;
  }

  if (runRankEl) {
    runRankEl.textContent = `${runRankForScore(score)} | ${expedition.name}`;
  }

  if (runProgressionEl) {
    const mastery = masteryInfo();
    const rewardText = runLevelReward > 0 ? ` | Level reward +${runLevelReward} coins` : "";
    runProgressionEl.textContent = `+${runXPEarned} XP | Mastery ${mastery.level} (${mastery.current}/${mastery.needed})${rewardText}`;
  }

  if (!runSummaryEl) return;

  runSummaryEl.innerHTML = "";

  const relics = Number(runShieldCollected) + Number(runSlowCollected);
  const stats = [
    { label: "Coins Claimed", value: runCoinsCollected },
    { label: "Close Calls", value: runCloseCalls },
    { label: "Echo Crystals", value: runEchoesCollected },
    { label: "Moving Pillars", value: runMovingPassed },
    { label: "Best Streak", value: runBestStreak },
    { label: "Streak Coins", value: runStreakBonusCoins },
    { label: "Relic Types", value: relics }
  ];

  for (const stat of stats) {
    const item = document.createElement("div");
    item.className = "run-stat";

    const value = document.createElement("b");
    value.textContent = String(stat.value);

    const label = document.createElement("span");
    label.textContent = stat.label;

    item.appendChild(value);
    item.appendChild(label);
    runSummaryEl.appendChild(item);
  }
}

// -------------------- Game logic --------------------
const BIRD_START_X = 112;
const BIRD_START_Y = 300;

let fb_bird = { x: BIRD_START_X, y: BIRD_START_Y, velocity: 0, radius: 15, rotation: 0 };
let fb_pipes = [];
let fb_frame = 0;
let framesSincePipe = 0;

const FB_GRAVITY = 0.285;
const FB_JUMP = -6.35;
const FB_MAX_FALL = 8.0;
const FB_DIVE_ACCEL = 0.34;
const FB_DIVE_MAX_FALL = 10.6;
const FB_SPEED_BASE = 2.95;
const FB_SPEED_MAX = 5.05;

let fb_speed = FB_SPEED_BASE;
const FB_PIPE_W = 60;
const FB_GAP_BASE = 176;
const PIPE_SPACING_BASE = 286;
const PIPE_SPACING_MIN = 232;
const FIRST_PIPE_DELAY_FRAMES = 44;
const MIN_GAP_HEIGHT = 136;
const MIN_PIPE_CLEARANCE_FRAMES = 68;

const GROUND_HEIGHT = 46;
const CEILING_HEIGHT = 12;
const TOP_MARGIN = 58;
const BOTTOM_MARGIN = GROUND_HEIGHT + 46;
const MAX_GAP_JUMP = 78;

// Moving pipe settings
const MOVING_PIPE_CHANCE_BASE = 0.04;
const MOVING_PIPE_CHANCE_MAX = 0.18;
const MOVING_PIPE_MIN_SCORE = 8;
const MOVING_AMP_MIN = 14;
const MOVING_AMP_MAX = 24;
const MOVING_SPEED_MIN = 0.035;
const MOVING_SPEED_MAX = 0.06;

let lastSpawnWasMoving = false;

// Power-ups
const POWER_MIN_SCORE = 5;
const POWER_SPAWN_CHANCE = 0.08;
const POWER_COOLDOWN_PIPES = 6;
const POWER_SIZE = 10;
const SLOW_TIME_FRAMES = 240;
const SLOW_MULT = 0.65;
const INVULN_FRAMES = 45;

let powerups = [];
let powerCooldownPipes = 0;
let shieldActive = false;
let slowTimeFrames = 0;
let invulnFrames = 0;

// Echo crystals reward taking a cleaner line through the gap.
const ECHO_MIN_SCORE = 3;
const ECHO_SPAWN_CHANCE = 0.16;
const ECHO_COOLDOWN_PIPES = 2;
const ECHO_SIZE = 8;
const ECHO_SCORE = 1;

let echoCrystals = [];
let echoCooldownPipes = 0;

// Coins fuel long-term shop unlocks. Most appear in gaps, a few dare the player toward the edge.
const COIN_SPAWN_CHANCE = 0.56;
const COIN_RISKY_CHANCE = 0.32;
const COIN_SIZE = 8;
const COIN_VALUE = 1;
const COIN_MAGNET_RADIUS = 96;
const COIN_MAGNET_PULL = 0.14;

let coins = [];
let runCoinsCollected = 0;

// Close calls reward daring lines without changing the Flappy-style one-point-per-pillar rhythm.
const CLOSE_CALL_MARGIN = 18;
const DARING_STREAK_FRAMES = 230;

let particles = [];
let floatingTexts = [];
const MAX_PARTICLES = 120;

function coinValueForRun() {
  return COIN_VALUE * (activeExpedition().coinMultiplier || 1);
}

function awardRunCoins(amount, label, x, y, countsForStreakBonus = false) {
  if (amount <= 0) return;

  runCoinsCollected += amount;
  coinBank += amount;
  if (countsForStreakBonus) runStreakBonusCoins += amount;
  saveCoinBank();
  addFloatingText(label || `+${amount} coin`, x, y, "#ffd166");
  haptic(countsForStreakBonus ? [8, 16, 8] : 8);
  updateUI();
}

function addDaringStreak(label, x, y) {
  daringStreak++;
  daringStreakFrames = DARING_STREAK_FRAMES;
  runBestStreak = Math.max(runBestStreak, daringStreak);
  addFloatingText(`${label} x${daringStreak}`, x, y, "#ffe29a");

  if (daringStreak >= 6) unlockAchievement("on_a_roll");

  if (daringStreak >= 3 && daringStreak % 3 === 0) {
    const bonus = Math.min(2 + Math.floor((daringStreak - 3) / 3) * 2, 8);
    awardRunCoins(bonus, `STREAK +${bonus}`, x, y - 19, true);
    playSound("coin");
  }
}

function bankFlightMastery() {
  const before = masteryInfo();
  runXPEarned = Math.max(
    4,
    score * 2 + runCoinsCollected + runCloseCalls * 3 + runEchoesCollected * 3 + runMovingPassed * 2 + runBestStreak
  );

  profile.xp += runXPEarned;
  profile.flights++;
  profile.pillars += Math.max(0, score - runEchoesCollected);
  profile.coins += runCoinsCollected;
  profile.echoes += runEchoesCollected;
  profile.closeCalls += runCloseCalls;

  const after = masteryInfo();
  runLevelReward = 0;
  for (let level = before.level + 1; level <= after.level; level++) {
    runLevelReward += 8 + level * 3;
  }

  if (runLevelReward > 0) {
    coinBank += runLevelReward;
    saveCoinBank();
    showToast(`Mastery ${after.level}! +${runLevelReward} coins`);
  }

  if (after.level >= 5) unlockAchievement("seasoned_wing");
  checkAchievements();
  saveProfile();
}

// Patterns
const PATTERNS = [
  { name: "standard", lenRange: [5, 8], steps: [0, 0, 0, 0, 0, 0, 0, 0], gapMul: 1.0 },
  { name: "stairUp", lenRange: [6, 9], steps: [0, -25, -50, -75, -90, -105, -120, -135, -150], gapMul: 1.0 },
  { name: "stairDown", lenRange: [6, 9], steps: [0, 25, 50, 75, 90, 105, 120, 135, 150], gapMul: 1.0 },
  { name: "zigzag", lenRange: [6, 10], steps: [0, 55, -55, 55, -55, 55, -55, 55, -55, 55], gapMul: 1.0 },
  { name: "gentleWave", lenRange: [7, 11], steps: [0, 25, 45, 60, 45, 25, 0, -25, -45, -60, -45, -25], gapMul: 1.0 },
  { name: "tightSection", lenRange: [5, 8], steps: [0, 10, -10, 15, -15, 10, -10, 0], gapMul: 0.86 },
  { name: "breather", lenRange: [4, 6], steps: [0, 0, 0, 0, 0, 0], gapMul: 1.12 }
];

let pattern = null;
let patternIndex = 0;
let patternRemaining = 0;
let patternBaseGapY = 0;
let lastGapY = null;
let lastPatternName = null;

function pickPattern() {
  const pool = [];

  PATTERNS.forEach((p) => {
    let w = 1;
    if (p.name === "standard") w = 2;
    if (p.name === "tightSection") w = 2;
    for (let i = 0; i < w; i++) {
      pool.push(p);
    }
  });

  let picked = choice(pool);

  if (lastPatternName && picked.name === lastPatternName) {
    for (let tries = 0; tries < 6; tries++) {
      const alt = choice(pool);
      if (alt.name !== lastPatternName) {
        picked = alt;
        break;
      }
    }
  }

  lastPatternName = picked.name;
  pattern = picked;
  patternIndex = 0;
  patternRemaining = Math.floor(rand(pattern.lenRange[0], pattern.lenRange[1] + 1));

  const gapH = FB_GAP_BASE * pattern.gapMul;
  const minGapY = TOP_MARGIN;
  const maxGapY = canvas.height - BOTTOM_MARGIN - gapH;

  patternBaseGapY = rand(minGapY, maxGapY);
}

function groundY() {
  return canvas.height - GROUND_HEIGHT;
}

function targetPipeSpacing() {
  const tension = clamp(score / 45, 0, 1);
  return PIPE_SPACING_BASE - (PIPE_SPACING_BASE - PIPE_SPACING_MIN) * tension;
}

function computeSpawnEvery() {
  const scroll = Math.max(1, currentScrollSpeed());
  const difficultyTarget = Math.round(targetPipeSpacing() / scroll);
  const safeMinimum = Math.ceil(MIN_PIPE_CLEARANCE_FRAMES + FB_PIPE_W / scroll);

  return clamp(Math.max(difficultyTarget, safeMinimum), safeMinimum, 118);
}

function movingPipeChance() {
  const minimumScore = runModifier("movingMinScore", MOVING_PIPE_MIN_SCORE);
  if (score < minimumScore) return 0;
  const pressure = clamp((score - minimumScore) / 55, 0, 1);
  const baseChance = MOVING_PIPE_CHANCE_BASE + (MOVING_PIPE_CHANCE_MAX - MOVING_PIPE_CHANCE_BASE) * pressure;
  return clamp(baseChance + runModifier("movingChanceBonus", 0), 0, 0.48);
}

function maybeMakeMovingPipe(pipe) {
  if (score < runModifier("movingMinScore", MOVING_PIPE_MIN_SCORE)) return;
  if (lastSpawnWasMoving) return;
  if (Math.random() > movingPipeChance()) return;

  pipe.isMoving = true;
  pipe.oscBase = pipe.gapY;
  pipe.oscT = rand(0, Math.PI * 2);
  pipe.oscAmp = rand(MOVING_AMP_MIN, MOVING_AMP_MAX) * runModifier("movingAmpMult", 1);
  pipe.oscSpeed = rand(MOVING_SPEED_MIN, MOVING_SPEED_MAX);

  const minGapY = TOP_MARGIN;
  const maxGapY = canvas.height - BOTTOM_MARGIN - pipe.gapH;
  pipe.oscBase = clamp(pipe.oscBase, minGapY + pipe.oscAmp, maxGapY - pipe.oscAmp);

  lastSpawnWasMoving = true;
}

function maybeSpawnPowerup(pipe) {
  if (runModifier("noPowerups", false)) return false;
  if (score < POWER_MIN_SCORE) return false;
  if (powerups.length > 0) return false;
  if (powerCooldownPipes > 0) return false;
  if (pipe.isMoving) return false;
  if (Math.random() > runModifier("powerSpawnChance", POWER_SPAWN_CHANCE)) return false;

  const type = Math.random() < 0.6 ? "shield" : "slow";
  const x = pipe.x + FB_PIPE_W / 2;
  const y = pipe.gapY + pipe.gapH / 2;

  powerups.push({ x, y, r: POWER_SIZE, type });
  powerCooldownPipes = POWER_COOLDOWN_PIPES;
  return true;
}

function maybeSpawnEchoCrystal(pipe) {
  if (score < ECHO_MIN_SCORE) return false;
  if (echoCooldownPipes > 0) return false;
  if (pipe.isMoving) return false;
  if (Math.random() > runModifier("echoSpawnChance", ECHO_SPAWN_CHANCE)) return false;

  const gapTop = pipe.gapY + 34;
  const gapBottom = pipe.gapY + pipe.gapH - 34;
  const y = gapBottom > gapTop ? rand(gapTop, gapBottom) : pipe.gapY + pipe.gapH / 2;

  echoCrystals.push({
    x: pipe.x + FB_PIPE_W / 2,
    y,
    r: ECHO_SIZE,
    spin: rand(0, Math.PI * 2),
    pulse: rand(0, Math.PI * 2)
  });

  echoCooldownPipes = runModifier("echoCooldownPipes", ECHO_COOLDOWN_PIPES);
  return true;
}

function maybeSpawnCoin(pipe) {
  if (Math.random() > runModifier("coinSpawnChance", COIN_SPAWN_CHANCE)) return false;

  const risky = Math.random() < runModifier("coinRiskyChance", COIN_RISKY_CHANCE);
  const x = pipe.x + FB_PIPE_W / 2 + rand(-12, 18);
  let y;

  if (risky) {
    const upperEdge = Math.random() < 0.5;
    y = upperEdge
      ? pipe.gapY + rand(16, 38)
      : pipe.gapY + pipe.gapH - rand(16, 38);
  } else {
    const center = pipe.gapY + pipe.gapH / 2;
    y = center + rand(-pipe.gapH * 0.22, pipe.gapH * 0.22);
  }

  coins.push({
    x,
    y: clamp(y, TOP_MARGIN + COIN_SIZE, groundY() - COIN_SIZE - 10),
    r: COIN_SIZE,
    risky,
    spin: rand(0, Math.PI * 2),
    pulse: rand(0, Math.PI * 2)
  });

  return true;
}

function spawnPipe(x = canvas.width, opening = false) {
  if (!pattern || patternRemaining <= 0) pickPattern();

  const stepOffset = pattern.steps[patternIndex % pattern.steps.length] ?? 0;

  let gapH = FB_GAP_BASE * pattern.gapMul;
  const gapTighten = clamp(score * 0.48, 0, 32);
  gapH = clamp(gapH - gapTighten + runModifier("gapBonus", 0), MIN_GAP_HEIGHT, 220);
  const secondOpening = !opening && fb_pipes.length === 1 && fb_pipes[0].gapH === 236;
  if (opening || secondOpening) gapH = opening ? 236 : 216;

  const minGapY = TOP_MARGIN;
  const maxGapY = canvas.height - BOTTOM_MARGIN - gapH;

  let gapY = patternBaseGapY + stepOffset;
  if (opening || secondOpening) gapY = BIRD_START_Y - gapH / 2 + (secondOpening ? 36 : 0);
  gapY = clamp(gapY, minGapY, maxGapY);

  if (lastGapY != null) {
    gapY = clamp(gapY, lastGapY - MAX_GAP_JUMP, lastGapY + MAX_GAP_JUMP);
    gapY = clamp(gapY, minGapY, maxGapY);
  }

  const pipe = {
    x,
    gapY,
    gapH,
    opening: opening || secondOpening,
    passed: false,
    isMoving: false,
    oscBase: 0,
    oscT: 0,
    oscAmp: 0,
    oscSpeed: 0
  };

  if (!pipe.opening) maybeMakeMovingPipe(pipe);
  lastSpawnWasMoving = pipe.isMoving;

  fb_pipes.push(pipe);
  lastGapY = gapY;

  const spawnedPowerup = pipe.opening || maybeSpawnPowerup(pipe);
  if (!spawnedPowerup) {
    maybeSpawnEchoCrystal(pipe);
  }
  if (opening) {
    // The center is clear. The three coins lead up to a riskier upper lane.
    for (let i = 0; i < 3; i++) {
      coins.push({
        x: x + FB_PIPE_W / 2 - (2 - i) * 36,
        y: gapY + gapH * (0.37 - i * 0.085),
        r: COIN_SIZE, risky: i === 2, spin: i, pulse: i
      });
    }
  } else if (secondOpening) {
    for (let i = 0; i < 3; i++) {
      coins.push({
        x: x + FB_PIPE_W / 2 - (2 - i) * 36,
        y: gapY + gapH * (0.63 + i * 0.085),
        r: COIN_SIZE, risky: i === 2, spin: i, pulse: i
      });
    }
  } else {
    maybeSpawnCoin(pipe);
  }

  if (powerCooldownPipes > 0) powerCooldownPipes--;
  if (echoCooldownPipes > 0) echoCooldownPipes--;

  patternIndex++;
  patternRemaining--;
}

function currentScrollSpeed() {
  const mult = slowTimeFrames > 0 ? SLOW_MULT : 1;
  return fb_speed * mult * runModifier("speedMult", 1);
}

function initRun() {
  dailyState = loadDailyState();
  dailyChallenge = getDailyChallenge();
  isGameOver = false;
  runStarted = false;
  setDiveHeld(false);
  runSetNewHigh = false;
  previousFlightBest = highScore;
  window.ArcadeUX.clearResult();
  score = 0;
  pickRunBackground();

  fb_bird = { x: BIRD_START_X, y: BIRD_START_Y, velocity: 0, radius: 15, rotation: 0 };
  fb_pipes = [];
  fb_frame = 0;
  framesSincePipe = 0;
  fb_speed = FB_SPEED_BASE;
  flapFrames = 0;
  batFlapPhase = 0;
  scorePulseFrames = 0;
  hauntedEvent = null;
  hauntedEventFrames = 0;
  hauntedEventMaxFrames = 0;
  hauntedEventTitle = "";
  hauntedTriggered = {};
  hauntedBats = [];
  ambientBlackoutFrames = 0;
  ambientBlackoutMaxFrames = 0;
  scheduleNextAmbientBlackout(0);

  pattern = null;
  patternIndex = 0;
  patternRemaining = 0;
  patternBaseGapY = 0;
  lastGapY = null;
  lastPatternName = null;
  lastSpawnWasMoving = false;

  powerups = [];
  powerCooldownPipes = 0;
  shieldActive = false;
  slowTimeFrames = 0;
  invulnFrames = 0;
  echoCrystals = [];
  echoCooldownPipes = 0;
  coins = [];
  particles = [];
  floatingTexts = [];
  deathFrames = 0;
  deathFlashFrames = 0;
  gameOverDelayFrames = 0;

  runMovingPassed = 0;
  runShieldCollected = false;
  runSlowCollected = false;
  runShieldSaved = false;
  runCollectedPowerup = false;
  runCloseCalls = 0;
  runEchoesCollected = 0;
  runCoinsCollected = 0;
  runDailyCompleted = false;
  runBestStreak = 0;
  runStreakBonusCoins = 0;
  runXPEarned = 0;
  runLevelReward = 0;
  daringStreak = 0;
  daringStreakFrames = 0;
  lastDeathCause = "";

  if (ownsShopItem("start_shield")) {
    shieldActive = true;
  }

  if (ownsShopItem("slow_start")) {
    slowTimeFrames = Math.floor(SLOW_TIME_FRAMES * 0.48);
  }

  spawnPipe(canvas.width - FB_PIPE_W - 20, true);
  framesSincePipe = 0;

  if (runRankEl) runRankEl.textContent = "";
  if (runProgressionEl) runProgressionEl.textContent = "";
  if (runSummaryEl) runSummaryEl.innerHTML = "";
  if (deathCauseEl) deathCauseEl.textContent = "";

  resetLoopTiming();
  updateUI();
}

function checkAchievements() {
  window.ArcadeUX.trackMetrics({ score, flights: profile.flights, pillars: profile.pillars });
  if (score >= 10) unlockAchievement("night_flight");
  if (score >= 20) unlockAchievement("crypt_runner");
  if (score >= 35) unlockAchievement("deep_cave");
  if (score >= 60) unlockAchievement("night_monarch");
  if (score >= 120) unlockAchievement("blood_moon");
  if (score >= 150) unlockAchievement("eclipse_wing");
  if (runShieldCollected) unlockAchievement("bone_ward");
  if (runSlowCollected) unlockAchievement("time_rot");
  if (runMovingPassed >= 3) unlockAchievement("grave_dodger");
  if (runShieldSaved) unlockAchievement("second_chance");
  if (runShieldCollected && runSlowCollected) unlockAchievement("hexproof");
  if (score >= 12 && !runCollectedPowerup) unlockAchievement("pure_skill");
  if (score >= 25 && !runCollectedPowerup) unlockAchievement("pure_25");
  if (score >= 40 && !runCollectedPowerup) unlockAchievement("pure_40");
  if (runCloseCalls >= 5) unlockAchievement("thread_the_needle");
  if (runCloseCalls >= 10) unlockAchievement("close_ten");
  if (runCloseCalls >= 20) unlockAchievement("close_twenty");
  if (runEchoesCollected >= 5) unlockAchievement("echo_hunter");
  if (score >= 90) unlockAchievement("moon_legend");
  if (runCoinsCollected >= 25) unlockAchievement("coin_haunt");
  if (runCoinsCollected >= 40) unlockAchievement("coin_crypt");
  if (runCoinsCollected >= 60) unlockAchievement("coin_mausoleum");
  if (runEchoesCollected >= 10) unlockAchievement("echo_storm");
  if (runEchoesCollected >= 15) unlockAchievement("echo_chorus");
  if (runMovingPassed >= 8) unlockAchievement("pillar_dancer");
  if (runMovingPassed >= 12) unlockAchievement("moving_maze");
  if (runBestStreak >= 9) unlockAchievement("daring_nine");
  if (runBestStreak >= 12) unlockAchievement("daring_twelve");
  if (runStreakBonusCoins >= 10) unlockAchievement("streak_coins_10");
  if (runStreakBonusCoins >= 20) unlockAchievement("streak_coins_20");
  const mastery = masteryInfo();
  if (mastery.level >= 10) unlockAchievement("mastery_10");
  if (mastery.level >= 15) unlockAchievement("mastery_15");
  if (profile.flights >= 10) unlockAchievement("flights_10");
  if (profile.flights >= 25) unlockAchievement("flights_25");
  if (profile.flights >= 50) unlockAchievement("flights_50");
  if (profile.pillars >= 250) unlockAchievement("pillars_250");
  if (profile.pillars >= 500) unlockAchievement("pillars_500");
  if (profile.pillars >= 1000) unlockAchievement("pillars_1000");
  if (profile.coins >= 250) unlockAchievement("profile_coins_250");
  if (profile.coins >= 500) unlockAchievement("profile_coins_500");
  if (profile.echoes >= 100) unlockAchievement("profile_echoes_100");
  if (profile.closeCalls >= 100) unlockAchievement("profile_close_100");
  const ownedCount = ownedShopCount();
  if (ownedCount >= 2) unlockAchievement("first_purchase");
  if (ownedCount >= 3) unlockAchievement("shop_three");
  if (ownedCount >= SHOP_ITEMS.length) unlockAchievement("shop_all");
  if (EXPEDITIONS.every((expedition) => Number(expeditionBests[expedition.id] || 0) >= 20)) unlockAchievement("expedition_trio");
}

function handleDeath(cause = "The cave claimed you.") {
  if (preventDeveloperDeath(cause)) return;

  isGameOver = true;
  lastDeathCause = cause;
  deathFrames = 1;
  deathFlashFrames = 18;
  gameOverDelayFrames = 0;
  fb_bird.velocity = fb_bird.y - fb_bird.radius <= CEILING_HEIGHT + 4
    ? 2.4
    : Math.min(fb_bird.velocity, -2.6);
  playSound("death");
  stopMusic();
  spawnBurst(fb_bird.x, fb_bird.y, "#ff3344", 24, 1.25);
  haptic([30, 40, 45]);
  screenShake();
  unlockAchievement("fresh_meat");
  bankFlightMastery();
  saveExpeditionBests();

  if (runSetNewHigh) {
    saveHighScore();
    overTitle.textContent = "NEW RECORD!";
  } else {
    overTitle.textContent = "Game Over";
  }

  finalScoreEl.textContent = String(score);
  if (finalBestEl) finalBestEl.textContent = String(highScore);
  if (deathCauseEl) deathCauseEl.textContent = lastDeathCause;
  submitNationalScore(score);
  renderRunSummary();
  renderDailyChallenge(runDailyEl, true);
  updateUI();
  window.ArcadeUX.result({ reason: lastDeathCause, value: score, best: previousFlightBest });
  setMode("gameover");
}

function beginRunMotion() {
  if (runStarted) return;

  runStarted = true;
  framesSincePipe = fb_pipes.length > 0
    ? 0
    : Math.max(0, computeSpawnEvery() - FIRST_PIPE_DELAY_FRAMES);
  resetLoopTiming();
  addFloatingText("GO", fb_bird.x + 30, fb_bird.y - 20, "#8efff0");
}

function flap() {
  if (mode !== "playing") return;
  if (isGameOver) return;

  beginRunMotion();
  playSound("flap");
  if (tapFlashEnabled && !window.ArcadeUX.flashesReduced()) {
    spawnBurst(fb_bird.x - 14, fb_bird.y + 8, "#5cecd0", 5, 0.55);
  }
  fb_bird.velocity = FB_JUMP * runModifier("jumpMult", 1);
  flapFrames = 10;
  batFlapPhase = 0;
}

function setDiveHeld(held) {
  diveHeld = Boolean(held && mode === "playing" && !isGameOver);
  if (diveBtn) {
    diveBtn.classList.toggle("active", diveHeld);
    diveBtn.setAttribute("aria-pressed", String(diveHeld));
  }
}

function updateGame() {
  fb_frame++;
  updateFeedback();

  if (!runStarted) {
    fb_bird.velocity = 0;
    fb_bird.y = BIRD_START_Y + Math.sin(fb_frame * 0.07) * 5;
    fb_bird.rotation = Math.sin(fb_frame * 0.04) * 0.12;
    updateBatFlapAnimation();
    return;
  }

  spawnBatTrail();

  if (slowTimeFrames > 0) slowTimeFrames--;
  if (invulnFrames > 0) invulnFrames--;
  if (flapFrames > 0) flapFrames--;
  if (scorePulseFrames > 0) scorePulseFrames--;
  if (daringStreakFrames > 0) {
    daringStreakFrames--;
    if (daringStreakFrames === 0) daringStreak = 0;
  }

  if (hauntedEventFrames > 0) {
    hauntedEventFrames--;
    if (hauntedEventFrames <= 0) {
      hauntedEvent = null;
      hauntedEventTitle = "";
      hauntedEventMaxFrames = 0;
      hauntedBats = [];
    }
  }

  if (ambientBlackoutFrames > 0) {
    ambientBlackoutFrames--;
  }

  const fallLimit = diveHeld ? FB_DIVE_MAX_FALL : FB_MAX_FALL;
  const diveAcceleration = diveHeld ? FB_DIVE_ACCEL : 0;
  fb_bird.velocity = Math.min(fallLimit, fb_bird.velocity + FB_GRAVITY * runModifier("gravityMult", 1) + diveAcceleration);
  fb_bird.y += fb_bird.velocity;
  fb_bird.rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, fb_bird.velocity * 0.1));
  updateBatFlapAnimation();

  fb_speed = clamp(FB_SPEED_BASE + score * 0.032, FB_SPEED_BASE, FB_SPEED_MAX);

  framesSincePipe++;
  const spawnEvery = computeSpawnEvery();

  if (framesSincePipe >= spawnEvery) {
    spawnPipe();
    framesSincePipe = 0;
  }

  const scroll = currentScrollSpeed();

  for (let i = coins.length - 1; i >= 0; i--) {
    const coin = coins[i];
    coin.x -= scroll;
    coin.spin += 0.14;
    coin.pulse += 0.12;

    if (ownsShopItem("coin_magnet")) {
      const dx = fb_bird.x - coin.x;
      const dy = fb_bird.y - coin.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 1 && dist < COIN_MAGNET_RADIUS) {
        const pull = (1 - dist / COIN_MAGNET_RADIUS) * COIN_MAGNET_PULL;
        coin.x += dx * pull;
        coin.y += dy * pull;
      }
    }

    if (circleHit(fb_bird.x, fb_bird.y, fb_bird.radius - 2, coin.x, coin.y, coin.r + 2)) {
      const coinValue = coinValueForRun();
      awardRunCoins(coinValue, `+${coinValue} coin`, coin.x, coin.y - 8);
      if (coin.risky) {
        addDaringStreak("RISKY", coin.x, coin.y - 27);
      }
      spawnBurst(coin.x, coin.y, "#ffd166", 12, 0.8);
      playSound("coin");
      claimDailyChallengeIfReady();
      coins.splice(i, 1);
      continue;
    }

    if (coin.x < -50) {
      coins.splice(i, 1);
    }
  }

  for (let i = echoCrystals.length - 1; i >= 0; i--) {
    const crystal = echoCrystals[i];
    crystal.x -= scroll;
    crystal.spin += 0.08;
    crystal.pulse += 0.1;

    if (circleHit(fb_bird.x, fb_bird.y, fb_bird.radius - 3, crystal.x, crystal.y, crystal.r + 3)) {
      runEchoesCollected++;
      awardScore(ECHO_SCORE, { sound: true });
      addDaringStreak("ECHO", crystal.x, crystal.y - 10);
      spawnBurst(crystal.x, crystal.y, "#5cecd0", 18, 1.1);
      checkAchievements();
      echoCrystals.splice(i, 1);
      continue;
    }

    if (crystal.x < -50) {
      echoCrystals.splice(i, 1);
    }
  }

  for (let i = powerups.length - 1; i >= 0; i--) {
    const pu = powerups[i];
    pu.x -= scroll;

    if (circleHit(fb_bird.x, fb_bird.y, fb_bird.radius - 3, pu.x, pu.y, pu.r)) {
      playSound("power");
      runCollectedPowerup = true;
      spawnBurst(pu.x, pu.y, pu.type === "shield" ? "#66ccff" : "#ffd166", 18, 1);
      addFloatingText(pu.type === "shield" ? "SHIELD" : "SLOW", pu.x, pu.y - 10, pu.type === "shield" ? "#bdf0ff" : "#ffe29a");

      if (pu.type === "shield") {
        shieldActive = true;
        runShieldCollected = true;
      }

      if (pu.type === "slow") {
        slowTimeFrames = SLOW_TIME_FRAMES;
        runSlowCollected = true;
      }

      powerups.splice(i, 1);
      checkAchievements();
      continue;
    }

    if (pu.x < -50) {
      powerups.splice(i, 1);
    }
  }

  for (let i = 0; i < fb_pipes.length; i++) {
    const p = fb_pipes[i];
    p.x -= scroll;

    if (p.isMoving) {
      const oscMult = slowTimeFrames > 0 ? 0.7 : 1;
      p.oscT += p.oscSpeed * oscMult;

      const minGapY = TOP_MARGIN;
      const maxGapY = canvas.height - BOTTOM_MARGIN - p.gapH;
      const newGapY = p.oscBase + Math.sin(p.oscT) * p.oscAmp;

      p.gapY = clamp(newGapY, minGapY, maxGapY);
    }

    if (!p.passed && p.x + FB_PIPE_W < fb_bird.x) {
      const clearance = pipeGapClearance(p);
      const closeCall = clearance >= 0 && clearance <= CLOSE_CALL_MARGIN;

      if (closeCall) {
        runCloseCalls++;
        addDaringStreak("CLOSE", fb_bird.x + 30, fb_bird.y - 20);
        spawnBurst(fb_bird.x + 18, fb_bird.y, "#ffd166", 10, 0.8);
        playSound("close");
      } else {
        addFloatingText("+1", fb_bird.x + 28, fb_bird.y - 18, "#f8f3e8");
        spawnBurst(fb_bird.x + 18, fb_bird.y, "#f8f3e8", 6, 0.52);
      }

      awardScore(1, { sound: true });
      p.passed = true;

      if (p.isMoving) {
        runMovingPassed++;
        const movingBonus = activeExpedition().movingPassBonus || 0;
        if (movingBonus > 0) {
          awardRunCoins(movingBonus, `GAUNTLET +${movingBonus}`, fb_bird.x + 28, fb_bird.y + 6);
        }
        claimDailyChallengeIfReady();
      }

      checkAchievements();
    }

    if (pipeHitsBird(p)) {
      if (invulnFrames > 0) continue;

      if (shieldActive) {
        shieldActive = false;
        runShieldSaved = true;
        invulnFrames = INVULN_FRAMES;
        playSound("shieldpop");
        spawnBurst(fb_bird.x, fb_bird.y, "#8ee7ff", 22, 1.2);
        addFloatingText("SAVED", fb_bird.x + 26, fb_bird.y - 16, "#bdf0ff");

        const safeY = p.gapY + p.gapH / 2;
        fb_bird.y = clamp(safeY, CEILING_HEIGHT + fb_bird.radius, groundY() - fb_bird.radius);
        fb_bird.velocity = 0;

        checkAchievements();
        screenShake();
        continue;
      }

      handleDeath(p.isMoving ? "Caught by a moving bone pillar." : "Clipped a bone pillar.");
      return;
    }
  }

  if (fb_pipes.length > 0 && fb_pipes[0].x < -120) {
    fb_pipes.shift();
  }

  if (fb_bird.y + fb_bird.radius > groundY() || fb_bird.y - fb_bird.radius < CEILING_HEIGHT) {
    if (invulnFrames === 0 && shieldActive) {
      shieldActive = false;
      runShieldSaved = true;
      invulnFrames = INVULN_FRAMES;
      playSound("shieldpop");
      spawnBurst(fb_bird.x, fb_bird.y, "#8ee7ff", 22, 1.2);
      addFloatingText("SAVED", fb_bird.x + 26, fb_bird.y - 16, "#bdf0ff");

      fb_bird.y = clamp(
        fb_bird.y,
        CEILING_HEIGHT + fb_bird.radius + 5,
        groundY() - fb_bird.radius - 5
      );
      fb_bird.velocity = 0;

      checkAchievements();
      screenShake();
    } else if (invulnFrames === 0) {
      const hitTop = fb_bird.y - fb_bird.radius < CEILING_HEIGHT;
      handleDeath(hitTop ? "Scraped the cave ceiling." : "Hit the crypt floor.");
    }
  }
}

function updateGameOverScene() {
  fb_frame++;
  updateFeedback();

  if (deathFlashFrames > 0) {
    deathFlashFrames--;
  }

  if (deathFrames <= 0) return;

  deathFrames++;

  if (fb_bird.y < groundY() - fb_bird.radius) {
    fb_bird.velocity = Math.min(FB_MAX_FALL, fb_bird.velocity + FB_GRAVITY * 0.9);
    fb_bird.y += fb_bird.velocity;
  }

  fb_bird.rotation = clamp(
    fb_bird.rotation + 0.075,
    -Math.PI / 2,
    Math.PI / 2
  );

  const floorLimit = groundY() - fb_bird.radius;
  if (fb_bird.y >= floorLimit) {
    fb_bird.y = floorLimit;
    fb_bird.velocity = 0;
    fb_bird.rotation = Math.PI / 2;
  }
}

// -------------------- Drawing --------------------
const CAVE_DUST = Array.from({ length: 76 }, (_, i) => ({
  x: ((i * 89) % 680) - 40,
  y: 38 + ((i * 137) % 570),
  r: 0.45 + ((i * 23) % 14) * 0.08,
  drift: 0.08 + ((i * 31) % 22) * 0.01,
  alpha: 0.06 + ((i * 17) % 12) * 0.01,
  phase: i * 0.71
}));

const CRYSTAL_CLUSTERS = [
  { x: 34, y: 618, speed: 0.18, scale: 1.05, main: "#52f0cf", glow: "rgba(82, 240, 207, 0.38)" },
  { x: 172, y: 636, speed: 0.12, scale: 0.75, main: "#8f7cff", glow: "rgba(143, 124, 255, 0.26)" },
  { x: 405, y: 627, speed: 0.16, scale: 0.88, main: "#ffd166", glow: "rgba(255, 209, 102, 0.22)" },
  { x: 558, y: 608, speed: 0.2, scale: 1.12, main: "#ff5277", glow: "rgba(255, 82, 119, 0.28)" }
];

function drawBackdropBase(t) {
  const caveGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  caveGrad.addColorStop(0, "#1a0711");
  caveGrad.addColorStop(0.25, "#0c1420");
  caveGrad.addColorStop(0.62, "#071015");
  caveGrad.addColorStop(1, "#040103");
  ctx.fillStyle = caveGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const moonGlow = ctx.createRadialGradient(442, 116, 16, 442, 116, 300);
  moonGlow.addColorStop(0, "rgba(164, 224, 229, 0.18)");
  moonGlow.addColorStop(0.36, "rgba(80, 146, 160, 0.09)");
  moonGlow.addColorStop(1, "rgba(10, 8, 18, 0)");
  ctx.fillStyle = moonGlow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const emberGlow = ctx.createRadialGradient(95, 660, 30, 95, 660, 330);
  emberGlow.addColorStop(0, "rgba(195, 23, 44, 0.17)");
  emberGlow.addColorStop(0.45, "rgba(89, 22, 29, 0.08)");
  emberGlow.addColorStop(1, "rgba(5, 0, 2, 0)");
  ctx.fillStyle = emberGlow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const shimmer = 0.04 + Math.sin(t * 0.012) * 0.02;
  ctx.fillStyle = `rgba(77, 236, 190, ${shimmer})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawMoonCleft(t) {
  ctx.save();

  const pulse = 0.5 + Math.sin(t * 0.025) * 0.5;
  const beam = ctx.createLinearGradient(410, 130, 520, 510);
  beam.addColorStop(0, `rgba(178, 224, 230, ${0.16 + pulse * 0.04})`);
  beam.addColorStop(0.42, "rgba(97, 174, 184, 0.055)");
  beam.addColorStop(1, "rgba(30, 80, 82, 0)");
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(398, 132);
  ctx.lineTo(494, 132);
  ctx.lineTo(578, 500);
  ctx.lineTo(300, 520);
  ctx.closePath();
  ctx.fill();

  ctx.translate(446, 106);
  ctx.rotate(-0.15);

  const opening = ctx.createRadialGradient(-6, -4, 4, -6, -4, 78);
  opening.addColorStop(0, "rgba(231, 248, 236, 0.88)");
  opening.addColorStop(0.35, "rgba(146, 211, 217, 0.44)");
  opening.addColorStop(1, "rgba(52, 102, 117, 0.08)");
  ctx.fillStyle = opening;
  ctx.beginPath();
  ctx.ellipse(0, 0, 78, 52, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(236, 246, 229, 0.82)";
  ctx.beginPath();
  ctx.arc(-15, -9, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(12, 13, 18, 0.55)";
  ctx.beginPath();
  ctx.arc(-2, -12, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 18;
  ctx.strokeStyle = "rgba(4, 3, 6, 0.88)";
  ctx.beginPath();
  ctx.ellipse(0, 0, 84, 57, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(112, 57, 73, 0.34)";
  ctx.beginPath();
  ctx.ellipse(0, 0, 72, 47, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function drawStoneTexture(t) {
  ctx.save();
  ctx.lineCap = "round";

  for (let i = 0; i < 8; i++) {
    const y = 78 + i * 68 + Math.sin(i * 1.8 + t * 0.004) * 8;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(100, 50, 62, 0.12)" : "rgba(54, 127, 123, 0.08)";
    ctx.lineWidth = i % 3 === 0 ? 2 : 1;
    ctx.beginPath();

    for (let x = -20; x <= canvas.width + 30; x += 35) {
      const yy = y + Math.sin(x * 0.026 + i * 1.4) * 9;
      if (x === -20) {
        ctx.moveTo(x, yy);
      } else {
        ctx.lineTo(x, yy);
      }
    }

    ctx.stroke();
  }

  for (let i = 0; i < 20; i++) {
    const x = ((i * 97 - t * 0.035) % 660) - 30;
    const y = 70 + ((i * 173) % 500);
    const len = 18 + (i % 5) * 7;

    ctx.strokeStyle = "rgba(3, 2, 4, 0.32)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len * 0.36, y + 9);
    ctx.lineTo(x + len * 0.58, y + 4);
    ctx.lineTo(x + len, y + 18 + (i % 3) * 5);
    ctx.stroke();
  }

  ctx.restore();
}

function drawDistantCrypt(t) {
  const repeat = 156;
  const offset = (t * 0.12) % repeat;
  const baseY = canvas.height - 78;

  ctx.save();

  const ground = ctx.createLinearGradient(0, baseY - 160, 0, canvas.height);
  ground.addColorStop(0, "rgba(11, 9, 18, 0.25)");
  ground.addColorStop(1, "rgba(3, 1, 3, 0.78)");
  ctx.fillStyle = ground;
  ctx.fillRect(0, baseY - 160, canvas.width, 238);

  for (let i = -1; i < 6; i++) {
    const x = i * repeat - offset;
    const w = 112 + (i % 2) * 18;
    const h = 118 + ((i + 3) % 3) * 18;

    ctx.fillStyle = "rgba(8, 7, 13, 0.72)";
    ctx.fillRect(x + 9, baseY - h + 42, w, h - 42);

    ctx.beginPath();
    ctx.moveTo(x + 9, baseY - h + 47);
    ctx.quadraticCurveTo(x + w * 0.5 + 9, baseY - h - 28, x + w + 9, baseY - h + 47);
    ctx.lineTo(x + w + 9, baseY);
    ctx.lineTo(x + 9, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(24, 67, 70, 0.16)";
    ctx.beginPath();
    ctx.moveTo(x + 37, baseY - 24);
    ctx.lineTo(x + 37, baseY - h + 54);
    ctx.quadraticCurveTo(x + w * 0.5 + 9, baseY - h + 18, x + w - 19, baseY - h + 54);
    ctx.lineTo(x + w - 19, baseY - 24);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(132, 80, 64, 0.12)";
    ctx.fillRect(x + 9, baseY - 11, w, 8);

    ctx.fillStyle = "rgba(2, 1, 3, 0.54)";
    ctx.fillRect(x + 2, baseY - h + 50, 13, h - 50);
    ctx.fillRect(x + w + 2, baseY - h + 50, 13, h - 50);
  }

  ctx.restore();
}

function drawFarCaveLayer(t) {
  ctx.save();

  const backFloor = ctx.createLinearGradient(0, canvas.height - 210, 0, canvas.height);
  backFloor.addColorStop(0, "#102126");
  backFloor.addColorStop(0.55, "#0a0a12");
  backFloor.addColorStop(1, "#030102");
  ctx.fillStyle = backFloor;

  ctx.beginPath();
  ctx.moveTo(-20, canvas.height);
  for (let i = 0; i < 12; i++) {
    const x = i * 75 - ((t * 0.22) % 75);
    const peak = 120 + Math.sin(i * 1.35 + t * 0.005) * 25;

    ctx.lineTo(x, canvas.height);
    ctx.lineTo(x + 20, canvas.height - peak * 0.35);
    ctx.lineTo(x + 42, canvas.height - peak);
    ctx.lineTo(x + 75, canvas.height);
  }
  ctx.lineTo(canvas.width + 20, canvas.height);
  ctx.closePath();
  ctx.fill();

  const backCeiling = ctx.createLinearGradient(0, 0, 0, 155);
  backCeiling.addColorStop(0, "#18060c");
  backCeiling.addColorStop(1, "#07070d");
  ctx.fillStyle = backCeiling;

  ctx.beginPath();
  ctx.moveTo(-20, 0);
  for (let i = 0; i < 10; i++) {
    const x = i * 90 - ((t * 0.16) % 90);
    const drop = 80 + Math.cos(i * 1.1 + t * 0.004) * 18;

    ctx.lineTo(x, 0);
    ctx.lineTo(x + 24, drop);
    ctx.lineTo(x + 52, 0);
  }
  ctx.lineTo(canvas.width + 20, 0);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawCrystalShard(x, y, w, h, color) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w * 0.5, y - h);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w * 0.62, y + h * 0.12);
  ctx.lineTo(x + w * 0.2, y + h * 0.08);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.48, y - h * 0.82);
  ctx.lineTo(x + w * 0.58, y - h * 0.08);
  ctx.lineTo(x + w * 0.36, y - h * 0.2);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = color;
}

function drawCrystalClusters(t) {
  ctx.save();

  for (const cluster of CRYSTAL_CLUSTERS) {
    const drift = (t * cluster.speed) % (canvas.width + 140);
    let x = cluster.x - drift;
    if (x < -100) x += canvas.width + 140;

    const pulse = 0.65 + Math.sin(t * 0.04 + cluster.x) * 0.35;
    ctx.save();
    ctx.translate(x, cluster.y);
    ctx.scale(cluster.scale, cluster.scale);
    ctx.shadowColor = cluster.glow;
    ctx.shadowBlur = 12 + pulse * 10;
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1;
    ctx.fillStyle = cluster.main;

    drawCrystalShard(-18, 0, 18, 46, cluster.main);
    drawCrystalShard(-3, 0, 24, 66, cluster.main);
    drawCrystalShard(17, 0, 16, 38, cluster.main);

    ctx.restore();
  }

  ctx.restore();
}

function drawDustMotes(t) {
  ctx.save();

  for (const mote of CAVE_DUST) {
    const x = ((mote.x - t * mote.drift + canvas.width + 50) % (canvas.width + 100)) - 50;
    const y = mote.y + Math.sin(t * 0.018 + mote.phase) * 8;
    const blink = 0.55 + Math.sin(t * 0.03 + mote.phase * 2) * 0.45;

    ctx.fillStyle = `rgba(216, 238, 208, ${mote.alpha * blink})`;
    ctx.beginPath();
    ctx.arc(x, y, mote.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawFogLayer(t) {
  ctx.save();

  const fogBands = [
    { y: 145, h: 72, speed: 0.18, alpha: 0.07, size: 190, offset: 0, tint: [192, 224, 218] },
    { y: 285, h: 105, speed: 0.12, alpha: 0.06, size: 235, offset: 130, tint: [164, 176, 204] },
    { y: 475, h: 84, speed: 0.2, alpha: 0.065, size: 210, offset: 260, tint: [214, 170, 145] },
    { y: 555, h: 72, speed: 0.09, alpha: 0.05, size: 260, offset: 90, tint: [103, 226, 197] }
  ];

  for (const band of fogBands) {
    for (let i = -1; i < 5; i++) {
      const cx = i * band.size + ((t * band.speed + band.offset) % band.size) - band.size * 0.5;
      const cy = band.y + Math.sin((t * 0.0025) + i * 0.9 + band.offset * 0.01) * 12;
      const [r, g, b] = band.tint;

      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, band.size * 0.75);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${band.alpha})`);
      grad.addColorStop(0.55, `rgba(${r * 0.78}, ${g * 0.78}, ${b * 0.8}, ${band.alpha * 0.55})`);
      grad.addColorStop(1, `rgba(${r * 0.5}, ${g * 0.5}, ${b * 0.55}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, band.size * 0.8, band.h, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawNearCaveFrame(t) {
  ctx.save();

  const floorGrad = ctx.createLinearGradient(0, canvas.height - 165, 0, canvas.height);
  floorGrad.addColorStop(0, "#251016");
  floorGrad.addColorStop(0.5, "#100509");
  floorGrad.addColorStop(1, "#030101");
  ctx.fillStyle = floorGrad;
  ctx.beginPath();
  ctx.moveTo(-30, canvas.height);

  for (let i = -1; i < 16; i++) {
    const x = i * 48 - ((t * 0.58) % 48);
    const h = 76 + Math.sin(i * 1.6 + t * 0.006) * 34 + (i % 4) * 11;
    ctx.lineTo(x, canvas.height);
    ctx.lineTo(x + 17, canvas.height - h * 0.42);
    ctx.lineTo(x + 29, canvas.height - h);
    ctx.lineTo(x + 48, canvas.height);
  }

  ctx.lineTo(canvas.width + 30, canvas.height);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 111, 92, 0.13)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = -1; i < 16; i++) {
    const x = i * 48 - ((t * 0.58) % 48);
    const h = 76 + Math.sin(i * 1.6 + t * 0.006) * 34 + (i % 4) * 11;
    const px = x + 29;
    const py = canvas.height - h;
    if (i === -1) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.stroke();

  const ceilingGrad = ctx.createLinearGradient(0, 0, 0, 142);
  ceilingGrad.addColorStop(0, "#050103");
  ceilingGrad.addColorStop(0.5, "#17070d");
  ceilingGrad.addColorStop(1, "#220e14");
  ctx.fillStyle = ceilingGrad;
  ctx.beginPath();
  ctx.moveTo(-30, 0);

  for (let i = -1; i < 14; i++) {
    const x = i * 58 - ((t * 0.82) % 58);
    const drop = 56 + (i % 5) * 13 + Math.cos(i * 1.2 + t * 0.008) * 13;
    ctx.lineTo(x, 0);
    ctx.lineTo(x + 18, drop * 0.36);
    ctx.lineTo(x + 33, drop);
    ctx.lineTo(x + 58, 0);
  }

  ctx.lineTo(canvas.width + 30, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(92, 236, 208, 0.1)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = -1; i < 14; i++) {
    const x = i * 58 - ((t * 0.82) % 58);
    const drop = 56 + (i % 5) * 13 + Math.cos(i * 1.2 + t * 0.008) * 13;
    const px = x + 33;
    const py = drop;
    if (i === -1) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.stroke();

  ctx.restore();
}

function imageReady(img) {
  return img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;
}

function backgroundIndexForScore(currentScore) {
  if (backgroundOrder.length !== BACKGROUND_IMAGES.length) {
    backgroundOrder = shuffledIndexes(BACKGROUND_IMAGES.length);
  }

  const orderIndex = (
    backgroundStartIndex +
    Math.floor(currentScore / BACKGROUND_SCORE_STEP)
  ) % backgroundOrder.length;

  return backgroundOrder[orderIndex];
}

function setBackgroundForScore(currentScore, force = false) {
  const nextIndex = backgroundIndexForScore(currentScore);
  if (force || nextIndex !== backgroundIndex) {
    getBackgroundImage(nextIndex);
    getBackgroundImage(backgroundIndexForScore(currentScore + BACKGROUND_SCORE_STEP));
  }

  if (force) {
    backgroundIndex = nextIndex;
    previousBackgroundIndex = nextIndex;
    backgroundFadeFrames = 0;
    return;
  }

  if (nextIndex === backgroundIndex) return;

  previousBackgroundIndex = backgroundIndex;
  backgroundIndex = nextIndex;
  backgroundFadeFrames = BACKGROUND_TRANSITION_FRAMES;
}

function pickRunBackground() {
  backgroundOrder = shuffledIndexes(BACKGROUND_IMAGES.length);
  backgroundStartIndex = Math.floor(rand(0, backgroundOrder.length));
  setBackgroundForScore(0, true);
}

function drawCoverBackgroundImage(img, t, layerIndex, alpha = 1) {
  if (!imageReady(img)) return;

  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const scale = Math.max(canvas.width / iw, canvas.height / ih);
  const sourceW = Math.min(iw, canvas.width / scale);
  const sourceH = Math.min(ih, canvas.height / scale);
  const maxSx = Math.max(0, iw - sourceW);
  const maxSy = Math.max(0, ih - sourceH);
  const driftSpeed = visualEffectsEnabled ? 0.0026 : 0.0007;
  const phase = t * driftSpeed + layerIndex * 1.41;
  const sx = maxSx * (0.5 + Math.sin(phase) * 0.5);
  const sy = clamp(
    maxSy * (0.5 + Math.sin(phase * 0.55 + 1.2) * 0.08),
    0,
    maxSy
  );

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, sx, sy, sourceW, sourceH, 0, 0, canvas.width, canvas.height);
  ctx.restore();
}

function drawCustomBackground(t) {
  const current = BACKGROUND_IMAGES[backgroundIndex];
  const previous = BACKGROUND_IMAGES[previousBackgroundIndex];
  const hasCurrent = imageReady(current);
  const hasPrevious = imageReady(previous);

  if (!hasCurrent && !hasPrevious) return false;

  ctx.save();
  ctx.fillStyle = "#050108";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (
    backgroundFadeFrames > 0 &&
    previousBackgroundIndex !== backgroundIndex &&
    hasPrevious
  ) {
    const progress = 1 - backgroundFadeFrames / BACKGROUND_TRANSITION_FRAMES;

    drawCoverBackgroundImage(previous, t, previousBackgroundIndex, 1);

    if (hasCurrent) {
      drawCoverBackgroundImage(current, t, backgroundIndex, progress);
      if (mode !== "paused") {
        backgroundFadeFrames--;
      }
    }
  } else {
    drawCoverBackgroundImage(
      hasCurrent ? current : previous,
      t,
      hasCurrent ? backgroundIndex : previousBackgroundIndex,
      1
    );
    backgroundFadeFrames = 0;
  }

  const readability = ctx.createLinearGradient(0, 0, 0, canvas.height);
  const playfieldAlpha = isRunSceneMode()
    ? (visualEffectsEnabled ? 0.14 : 0.28)
    : 0;
  readability.addColorStop(0, `rgba(4, 1, 8, ${0.24 + playfieldAlpha})`);
  readability.addColorStop(0.5, `rgba(4, 1, 8, ${0.08 + playfieldAlpha})`);
  readability.addColorStop(1, `rgba(4, 1, 8, ${0.34 + playfieldAlpha})`);
  ctx.fillStyle = readability;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.restore();
  return true;
}

function drawVignette() {
  const radial = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height / 2,
    canvas.width * 0.14,
    canvas.width / 2,
    canvas.height / 2,
    canvas.width * 0.68
  );
  radial.addColorStop(0, "rgba(0, 0, 0, 0)");
  radial.addColorStop(0.55, "rgba(0, 0, 0, 0.1)");
  radial.addColorStop(0.8, "rgba(0, 0, 0, 0.3)");
  radial.addColorStop(1, "rgba(0, 0, 0, 0.56)");

  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const topFade = ctx.createLinearGradient(0, 0, 0, 110);
  topFade.addColorStop(0, "rgba(0, 0, 0, 0.36)");
  topFade.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = topFade;
  ctx.fillRect(0, 0, canvas.width, 110);

  const bottomFade = ctx.createLinearGradient(0, canvas.height - 130, 0, canvas.height);
  bottomFade.addColorStop(0, "rgba(0, 0, 0, 0)");
  bottomFade.addColorStop(1, "rgba(0, 0, 0, 0.42)");
  ctx.fillStyle = bottomFade;
  ctx.fillRect(0, canvas.height - 130, canvas.width, 130);
}

function drawCaveBounds() {
  const floorY = groundY();
  const scroll = mode === "playing" && runStarted ? fb_frame * currentScrollSpeed() : fb_frame * 0.45;
  const floorOffset = scroll % 52;
  const ceilingOffset = (scroll * 0.72) % 44;

  ctx.save();

  ctx.fillStyle = "rgba(4, 1, 4, 0.96)";
  ctx.fillRect(0, floorY, canvas.width, GROUND_HEIGHT);

  const floorGrad = ctx.createLinearGradient(0, floorY - 10, 0, canvas.height);
  floorGrad.addColorStop(0, "rgba(255, 111, 92, 0)");
  floorGrad.addColorStop(0.22, "rgba(255, 111, 92, 0.18)");
  floorGrad.addColorStop(1, "rgba(0, 0, 0, 0.86)");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY - 10, canvas.width, GROUND_HEIGHT + 10);

  ctx.strokeStyle = "rgba(246, 241, 232, 0.34)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, floorY + 1);
  ctx.lineTo(canvas.width, floorY + 1);
  ctx.stroke();

  for (let x = -52 - floorOffset; x < canvas.width + 52; x += 52) {
    const ridge = 10 + ((Math.floor((x + floorOffset) / 52) % 3) * 4);
    ctx.fillStyle = "rgba(30, 15, 18, 0.9)";
    ctx.beginPath();
    ctx.moveTo(x, canvas.height);
    ctx.lineTo(x + 13, floorY + ridge);
    ctx.lineTo(x + 31, floorY + 4);
    ctx.lineTo(x + 52, canvas.height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(92, 236, 208, 0.18)";
    ctx.fillRect(x + 20, floorY + 12, 13, 3);
  }

  ctx.fillStyle = "rgba(4, 1, 4, 0.95)";
  ctx.fillRect(0, 0, canvas.width, CEILING_HEIGHT);
  ctx.strokeStyle = "rgba(92, 236, 208, 0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, CEILING_HEIGHT + 1);
  ctx.lineTo(canvas.width, CEILING_HEIGHT + 1);
  ctx.stroke();

  for (let x = -44 - ceilingOffset; x < canvas.width + 44; x += 44) {
    const drop = 9 + ((Math.floor((x + ceilingOffset) / 44) % 4) * 3);
    ctx.fillStyle = "rgba(10, 4, 8, 0.92)";
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 17, CEILING_HEIGHT + drop);
    ctx.lineTo(x + 33, 0);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function drawBackground() {
  const t = fb_frame;

  const customBackgroundDrawn = drawCustomBackground(t);

  if (!customBackgroundDrawn) {
    drawBackdropBase(t);
    drawMoonCleft(t);
    drawStoneTexture(t);
    drawDistantCrypt(t);
    drawFarCaveLayer(t);
    drawCrystalClusters(t);
    drawNearCaveFrame(t);
  }

  if (visualEffectsEnabled) {
    drawDustMotes(t);
    drawFogLayer(t * 0.9);
  }

  if (hauntedEvent === "rattle" || hauntedEvent === "hunger") {
    const pulse = visualEffectsEnabled && !window.ArcadeUX.flashesReduced() ? 0.07 + Math.sin(t * 0.12) * 0.025 : 0.035;
    ctx.fillStyle = `rgba(170, 0, 36, ${pulse})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  drawVignette();

  if (slowTimeFrames > 0) {
    ctx.fillStyle = "rgba(255, 209, 102, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
}

function getBonePalette(isMoving) {
  if (isMoving) {
    return {
      fill: "#d9cbf3",
      shade: "#af97dd",
      line: "#624492",
      accent: "rgba(182, 129, 255, 0.16)",
      eye: "#6d2bba"
    };
  }

  return {
    fill: "#d7cfbb",
    shade: "#b8ad94",
    line: "#6c6253",
    accent: "rgba(255,255,255,0.08)",
    eye: "#4b4133"
  };
}

function drawBoneKnob(cx, cy, r, colors) {
  ctx.fillStyle = colors.fill;
  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = colors.shade;
  ctx.beginPath();
  ctx.arc(cx - r * 0.2, cy + r * 0.15, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
}

function drawSkull(cx, cy, size, colors, upsideDown) {
  ctx.save();
  ctx.translate(cx, cy);

  if (upsideDown) {
    ctx.rotate(Math.PI);
  }

  ctx.fillStyle = colors.fill;
  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.ellipse(0, -1, size * 0.52, size * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillRect(-size * 0.26, size * 0.12, size * 0.52, size * 0.24);
  ctx.strokeRect(-size * 0.26, size * 0.12, size * 0.52, size * 0.24);

  ctx.fillStyle = colors.eye;
  ctx.beginPath();
  ctx.arc(-size * 0.18, -size * 0.02, size * 0.1, 0, Math.PI * 2);
  ctx.arc(size * 0.18, -size * 0.02, size * 0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, size * 0.02);
  ctx.lineTo(-size * 0.06, size * 0.14);
  ctx.lineTo(size * 0.06, size * 0.14);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = colors.line;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * size * 0.11, size * 0.12);
    ctx.lineTo(i * size * 0.11, size * 0.34);
    ctx.stroke();
  }

  ctx.restore();
}

function drawBonePillar(x, y, w, h, isMoving, isTop) {
  if (h <= 0) return;

  const colors = getBonePalette(isMoving);
  const shaftInset = 12;
  const shaftX = x + shaftInset;
  const shaftW = w - shaftInset * 2;
  const centerX = x + w / 2;

  ctx.save();

  if (isMoving) {
    ctx.shadowColor = "rgba(177, 0, 255, 0.18)";
    ctx.shadowBlur = 8;
  }

  ctx.fillStyle = colors.fill;
  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 2;
  ctx.fillRect(shaftX, y, shaftW, h);
  ctx.strokeRect(shaftX, y, shaftW, h);

  ctx.fillStyle = colors.accent;
  ctx.fillRect(shaftX + 2, y + 2, Math.max(2, shaftW * 0.28), h - 4);

  ctx.strokeStyle = "rgba(0,0,0,0.12)";
  ctx.beginPath();
  ctx.moveTo(centerX, y + 4);
  ctx.lineTo(centerX, y + h - 4);
  ctx.stroke();

  for (let segY = y + 18; segY <= y + h - 18; segY += 30) {
    ctx.fillStyle = colors.fill;
    ctx.strokeStyle = colors.line;

    ctx.beginPath();
    ctx.ellipse(centerX, segY, shaftW * 0.9, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = colors.shade;
    ctx.beginPath();
    ctx.ellipse(centerX, segY + 2, shaftW * 0.42, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const jointR = Math.max(8, w * 0.18);

  if (isTop) {
    drawBoneKnob(x + 11, y + h - 12, jointR, colors);
    drawBoneKnob(x + w - 11, y + h - 12, jointR, colors);

    if (h > 48) {
      drawSkull(centerX, y + h - 18, 24, colors, false);
    }
  } else {
    drawBoneKnob(x + 11, y + 12, jointR, colors);
    drawBoneKnob(x + w - 11, y + 12, jointR, colors);

    if (h > 48) {
      drawSkull(centerX, y + 18, 24, colors, true);
    }
  }

  ctx.restore();
}

function drawPillarImage(x, y, w, h, isMoving, isTop) {
  if (h <= 0) return true;
  if (!PILLAR_IMAGE.complete || PILLAR_IMAGE.naturalWidth === 0) return false;

  ctx.save();

  if (isMoving) {
    ctx.shadowColor = "rgba(177, 0, 255, 0.26)";
    ctx.shadowBlur = 12;
  } else {
    ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
    ctx.shadowBlur = 5;
  }

  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const capH = PILLAR_CAP_HEIGHT;
  const shaftH = Math.max(0, h - capH);
  const capY = isTop ? y + h - capH : y;
  const shaftY = isTop ? y : y + capH;

  if (shaftH > 0) {
    ctx.drawImage(
      PILLAR_IMAGE,
      PILLAR_SHAFT_FRAME.sx,
      PILLAR_SHAFT_FRAME.sy,
      PILLAR_SHAFT_FRAME.sw,
      PILLAR_SHAFT_FRAME.sh,
      x,
      shaftY,
      w,
      shaftH
    );
  }

  ctx.drawImage(
    PILLAR_IMAGE,
    PILLAR_CAP_FRAME.sx,
    PILLAR_CAP_FRAME.sy,
    PILLAR_CAP_FRAME.sw,
    PILLAR_CAP_FRAME.sh,
    x,
    capY,
    w,
    capH
  );

  if (isMoving) {
    ctx.fillStyle = "rgba(146, 78, 255, 0.13)";
    ctx.fillRect(x, y, w, h);
  }

  ctx.restore();

  return true;
}

function drawPipes() {
  const rattleActive = !REDUCED_MOTION && (hauntedEvent === "rattle" || hauntedEvent === "hunger");

  fb_pipes.forEach((p, index) => {
    const bottomY = p.gapY + p.gapH;
    const bottomH = Math.max(0, groundY() - bottomY);
    const shake = rattleActive ? Math.sin(fb_frame * 0.7 + index * 1.9) * 2.5 : 0;

    // Visual shake only. Collision still uses the real pipe position, so it stays fair.
    if (!drawPillarImage(p.x + shake, 0, FB_PIPE_W, p.gapY, p.isMoving, true)) {
      drawBonePillar(p.x + shake, 0, FB_PIPE_W, p.gapY, p.isMoving, true);
    }

    if (!drawPillarImage(p.x - shake, bottomY, FB_PIPE_W, bottomH, p.isMoving, false)) {
      drawBonePillar(p.x - shake, bottomY, FB_PIPE_W, bottomH, p.isMoving, false);
    }

    ctx.save();
    ctx.strokeStyle = p.isMoving ? "rgba(224, 202, 255, 0.88)" : "rgba(255, 247, 218, 0.78)";
    ctx.lineWidth = 3;
    ctx.shadowColor = p.isMoving ? "rgba(170, 95, 255, 0.44)" : "rgba(255, 255, 255, 0.2)";
    ctx.shadowBlur = visualEffectsEnabled ? 8 : 2;
    ctx.beginPath();
    ctx.moveTo(p.x + 8, p.gapY);
    ctx.lineTo(p.x + FB_PIPE_W - 8, p.gapY);
    ctx.moveTo(p.x + 8, bottomY);
    ctx.lineTo(p.x + FB_PIPE_W - 8, bottomY);
    ctx.stroke();
    if (p.opening && !p.passed) {
      const center = p.gapY + p.gapH / 2;
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#cbf6de";
      ctx.setLineDash([8, 7]);
      ctx.beginPath();
      ctx.moveTo(p.x - 30, center);
      ctx.lineTo(p.x + FB_PIPE_W + 12, center);
      ctx.stroke();
    }
    ctx.restore();
  });
}

function drawEchoCrystals() {
  echoCrystals.forEach((crystal) => {
    const pulse = 0.65 + Math.sin(crystal.pulse) * 0.35;

    ctx.save();
    ctx.translate(crystal.x, crystal.y);
    ctx.rotate(crystal.spin);
    ctx.shadowColor = `rgba(92, 236, 208, ${0.42 + pulse * 0.2})`;
    ctx.shadowBlur = 14 + pulse * 7;

    ctx.fillStyle = "rgba(92, 236, 208, 0.88)";
    ctx.strokeStyle = "rgba(220, 255, 247, 0.92)";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(0, -crystal.r - 3);
    ctx.lineTo(crystal.r + 4, 0);
    ctx.lineTo(0, crystal.r + 3);
    ctx.lineTo(-crystal.r - 4, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.38)";
    ctx.beginPath();
    ctx.moveTo(-2, -crystal.r * 0.7);
    ctx.lineTo(3, -1);
    ctx.lineTo(-1, 1);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  });
}

function drawCoins() {
  coins.forEach((coin) => {
    const pulse = 0.72 + Math.sin(coin.pulse) * 0.28;
    const squish = 0.46 + Math.abs(Math.cos(coin.spin)) * 0.54;

    ctx.save();
    ctx.translate(coin.x, coin.y);
    ctx.scale(squish, 1);
    ctx.shadowColor = `rgba(255, 209, 102, ${0.32 + pulse * 0.24})`;
    ctx.shadowBlur = 10 + pulse * 8;

    ctx.fillStyle = coin.risky ? "#ffb347" : "#ffd166";
    ctx.strokeStyle = "#fff0b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, coin.r + pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "rgba(80, 40, 12, 0.48)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -coin.r * 0.52);
    ctx.lineTo(0, coin.r * 0.52);
    ctx.stroke();

    if (coin.risky) {
      ctx.strokeStyle = "rgba(255, 82, 119, 0.72)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, coin.r + 5 + Math.sin(coin.pulse) * 1.6, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  });
}

function drawPowerups() {
  powerups.forEach((pu) => {
    const pulse = 0.68 + Math.sin(fb_frame * 0.12 + pu.x * 0.03) * 0.32;

    ctx.save();
    ctx.translate(pu.x, pu.y);
    ctx.rotate(fb_frame * 0.035);

    ctx.shadowColor = pu.type === "shield"
      ? `rgba(102, 204, 255, ${0.35 + pulse * 0.25})`
      : `rgba(255, 209, 102, ${0.32 + pulse * 0.24})`;
    ctx.shadowBlur = 12 + pulse * 8;

    if (pu.type === "shield") {
      ctx.strokeStyle = "#66ccff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, pu.r + pulse * 2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#bdf0ff";
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(4, 0);
      ctx.moveTo(0, -4);
      ctx.lineTo(0, 4);
      ctx.stroke();
    } else {
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-6, -6 - pulse);
      ctx.lineTo(6, -6 - pulse);
      ctx.lineTo(-3, 0);
      ctx.lineTo(6, 6 + pulse);
      ctx.lineTo(-6, 6 + pulse);
      ctx.lineTo(3, 0);
      ctx.closePath();
      ctx.stroke();
    }

    ctx.restore();
  });
}

function drawParticles() {
  ctx.save();

  for (const p of particles) {
    const alpha = clamp(p.life / p.maxLife, 0, 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * (0.55 + alpha * 0.55), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawFloatingTexts() {
  if (floatingTexts.length === 0) return;

  ctx.save();
  ctx.font = "20px VT323";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (const t of floatingTexts) {
    const alpha = clamp(t.life / t.maxLife, 0, 1);
    ctx.globalAlpha = alpha;
    ctx.shadowColor = "rgba(0,0,0,0.72)";
    ctx.shadowBlur = 6;
    ctx.fillStyle = t.color;
    ctx.fillText(t.text, t.x, t.y);
  }

  ctx.restore();
}

function drawBatWingSide(openAmount, colors, isBackWing = false) {
  ctx.save();

  ctx.fillStyle = isBackWing ? colors.backWing : colors.wing;
  ctx.strokeStyle = colors.outline;
  ctx.lineWidth = isBackWing ? 1.5 : 2;
  ctx.globalAlpha = isBackWing ? 0.55 : 1;

  const topY = -8 - openAmount;
  const midY = 2;
  const lowY = 15 + openAmount * 0.45;

  ctx.beginPath();
  ctx.moveTo(-4, -2);
  ctx.quadraticCurveTo(-20, topY, -34, topY - 4);
  ctx.quadraticCurveTo(-28, midY, -39, lowY);
  ctx.quadraticCurveTo(-20, 12, -2, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = colors.wingBone;
  ctx.lineWidth = 1.25;

  ctx.beginPath();
  ctx.moveTo(-3, -1);
  ctx.lineTo(-33, topY - 3);

  ctx.moveTo(-2, 1);
  ctx.lineTo(-28, midY + 2);

  ctx.moveTo(-1, 4);
  ctx.lineTo(-36, lowY - 1);
  ctx.stroke();

  ctx.restore();
}

function currentBatSpriteIndex() {
  const movingInRun = mode === "playing" && runStarted && !isGameOver;
  const flapping = movingInRun || flapFrames > 0 || fb_bird.velocity < -0.65;
  if (!flapping) return BAT_REST_FRAME;

  const sequenceIndex = Math.floor(batFlapPhase) % BAT_FLAP_SEQUENCE.length;
  return BAT_FLAP_SEQUENCE[sequenceIndex];
}

function updateBatFlapAnimation() {
  const movingInRun = mode === "playing" && runStarted && !isGameOver;
  const flapping = movingInRun || flapFrames > 0 || fb_bird.velocity < -0.65;

  if (!flapping) {
    batFlapPhase = 0;
    return;
  }

  const lift = clamp(-fb_bird.velocity / Math.abs(FB_JUMP), 0, 1);
  batFlapPhase = (batFlapPhase + 0.18 + lift * 0.08) % BAT_FLAP_SEQUENCE.length;
}

function drawBatSprite() {
  const frameIndex = currentBatSpriteIndex();
  const sprites = getSkinSprites(selectedSkin);
  const img = sprites[frameIndex];
  const frame = BAT_SPRITE_FRAMES[frameIndex];

  if (!img || !img.complete || img.naturalWidth === 0) return false;

  const sourceW = img.naturalWidth || BAT_SPRITE_SOURCE_SIZE;
  const sourceH = img.naturalHeight || BAT_SPRITE_SOURCE_SIZE;
  const anchorX = frame.anchorX;
  const anchorY = frame.anchorY;
  const drawW = sourceW * BAT_SPRITE_SCALE;
  const drawH = sourceH * BAT_SPRITE_SCALE;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(
    img,
    -anchorX * BAT_SPRITE_SCALE,
    -anchorY * BAT_SPRITE_SCALE,
    drawW,
    drawH
  );
  ctx.restore();

  return true;
}

function drawBat() {
  ctx.save();
  ctx.translate(fb_bird.x, fb_bird.y);
  ctx.rotate(fb_bird.rotation);

  const flicker = invulnFrames > 0 && Math.floor(invulnFrames / 4) % 2 === 0;
  ctx.globalAlpha = flicker ? 0.45 : 1;

  const colors = {
    body: "#2a2a30",
    belly: "#4b4b55",
    wing: "#202027",
    backWing: "#2f2f38",
    wingBone: "#666674",
    outline: "#0e0e12",
    earInner: "#7d4450",
    eye: "#ff3344",
    fang: "#f2efe8"
  };

  const jumpFlap = flapFrames > 0 ? flapFrames / 10 : 0;
  const velocityFlap = clamp(-fb_bird.velocity * 1.4, -2, 6);
  const idleFlap = Math.sin(fb_frame * 0.25) * 1.5;
  const wingOpen = clamp(8 + jumpFlap * 5 + velocityFlap + idleFlap, 3, 22);

  if (shieldActive || invulnFrames > 0) {
    ctx.shadowColor = shieldActive
      ? "rgba(102, 204, 255, 0.45)"
      : "rgba(255,255,255,0.25)";
    ctx.shadowBlur = 12;
  } else {
    ctx.shadowColor = "rgba(255, 0, 50, 0.06)";
    ctx.shadowBlur = 2;
  }

  // Shadow under the bat
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(-2, 20, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (drawBatSprite()) {
    ctx.restore();
    return;
  }

  // Back wing
  ctx.save();
  ctx.translate(4, -2);
  ctx.scale(0.9, 0.9);
  drawBatWingSide(wingOpen * 0.7, colors, true);
  ctx.restore();

  // Body
  ctx.fillStyle = colors.body;
  ctx.strokeStyle = colors.outline;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.ellipse(2, 4, 16, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Belly
  ctx.fillStyle = colors.belly;
  ctx.beginPath();
  ctx.ellipse(0, 7, 8, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head, side view
  ctx.fillStyle = colors.body;
  ctx.beginPath();
  ctx.ellipse(13, -7, 11, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Snout
  ctx.beginPath();
  ctx.ellipse(20, -5, 6, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  ctx.beginPath();
  ctx.moveTo(9, -14);
  ctx.lineTo(7, -27);
  ctx.lineTo(15, -17);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(17, -14);
  ctx.lineTo(18, -28);
  ctx.lineTo(22, -16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner ears
  ctx.fillStyle = colors.earInner;

  ctx.beginPath();
  ctx.moveTo(10, -16);
  ctx.lineTo(9, -23);
  ctx.lineTo(13, -17);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(17, -16);
  ctx.lineTo(18, -23);
  ctx.lineTo(20, -17);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.save();
  ctx.shadowColor = "rgba(255, 51, 68, 0.95)";
  ctx.shadowBlur = 10;
  ctx.fillStyle = colors.eye;
  ctx.beginPath();
  ctx.arc(16, -9, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Mouth
  ctx.strokeStyle = colors.outline;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(18, -2);
  ctx.quadraticCurveTo(21, 0, 24, -2);
  ctx.stroke();

  // Fangs
  ctx.fillStyle = colors.fang;

  ctx.beginPath();
  ctx.moveTo(20, -1.5);
  ctx.lineTo(19, 2.2);
  ctx.lineTo(18.2, -1.2);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(23, -1.2);
  ctx.lineTo(22.1, 2.0);
  ctx.lineTo(21.5, -1.0);
  ctx.closePath();
  ctx.fill();

  // Front wing
  drawBatWingSide(wingOpen, colors, false);

  // Feet
  ctx.strokeStyle = colors.outline;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-3, 15);
  ctx.lineTo(-5, 20);
  ctx.moveTo(2, 15);
  ctx.lineTo(1, 20);
  ctx.stroke();

  ctx.restore();
}

function drawHauntedEyes() {
  if (hauntedEvent !== "eyes" && hauntedEvent !== "hunger") return;

  ctx.save();
  const pulse = 0.45 + Math.sin(fb_frame * 0.08) * 0.25;
  const eyeSets = [
    { x: 85, y: 118, s: 1.0 },
    { x: 230, y: 78, s: 0.75 },
    { x: 410, y: 142, s: 1.15 },
    { x: 530, y: 245, s: 0.8 },
    { x: 140, y: 420, s: 0.9 },
    { x: 365, y: 510, s: 1.05 }
  ];

  for (const e of eyeSets) {
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.scale(e.s, e.s);
    ctx.shadowColor = `rgba(255, 35, 55, ${0.65 * pulse})`;
    ctx.shadowBlur = 12;
    ctx.fillStyle = `rgba(255, 35, 55, ${0.35 + pulse * 0.35})`;

    ctx.beginPath();
    ctx.ellipse(-7, 0, 4.5, 2.6, 0, 0, Math.PI * 2);
    ctx.ellipse(7, 0, 4.5, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(0,0,0,${0.65})`;
    ctx.beginPath();
    ctx.arc(-7, 0, 1.1, 0, Math.PI * 2);
    ctx.arc(7, 0, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawHauntedSwarm() {
  if (hauntedEvent !== "swarm" && hauntedEvent !== "hunger") return;

  ctx.save();
  ctx.fillStyle = visualEffectsEnabled ? "rgba(0,0,0,0.65)" : "rgba(0,0,0,0.34)";
  ctx.strokeStyle = visualEffectsEnabled ? "rgba(80,80,90,0.55)" : "rgba(80,80,90,0.28)";
  ctx.lineWidth = 1;

  const maxBats = visualEffectsEnabled ? hauntedBats.length : Math.min(hauntedBats.length, 10);

  for (let i = 0; i < maxBats; i++) {
    const b = hauntedBats[i];
    if (mode !== "paused") {
      b.x -= b.speed;
      b.y += Math.sin(fb_frame * 0.05 + b.flapOffset) * 0.35;
    }

    if (b.x < -60) {
      b.x = canvas.width + rand(20, 220);
      b.y = rand(60, canvas.height - 80);
    }

    const wing = Math.sin(fb_frame * 0.25 + b.flapOffset) * 5;

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(b.size, b.size);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-12, -5 - wing);
    ctx.lineTo(-20, 2);
    ctx.lineTo(-8, 4);
    ctx.lineTo(0, 0);
    ctx.lineTo(12, -5 - wing);
    ctx.lineTo(20, 2);
    ctx.lineTo(8, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();
}

function drawWhispers() {
  if (hauntedEvent !== "whispers" && hauntedEvent !== "hunger") return;

  ctx.save();
  const phrases = [
    "do not look back",
    "the bones remember",
    "little wings, little grave",
    "still hungry"
  ];

  ctx.font = "18px VT323";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let i = 0; i < phrases.length; i++) {
    const x = 90 + i * 115 + Math.sin(fb_frame * 0.01 + i) * 18;
    const y = 115 + ((i * 83) % 390) + Math.cos(fb_frame * 0.018 + i) * 12;
    const alpha = 0.12 + Math.sin(fb_frame * 0.045 + i * 1.7) * 0.08;

    ctx.fillStyle = `rgba(230, 230, 235, ${Math.max(0.04, alpha)})`;
    ctx.fillText(phrases[i], x, y);
  }

  ctx.restore();
}

function drawBlackout() {
  const hauntedBlackout = hauntedEvent === "blackout" || hauntedEvent === "hunger";
  const ambientBlackout = ambientBlackoutFrames > 0;

  if (!hauntedBlackout && !ambientBlackout) return;

  ctx.save();

  const ambientProgress = ambientBlackoutMaxFrames > 0
    ? 1 - ambientBlackoutFrames / ambientBlackoutMaxFrames
    : 1;
  const ambientFade = ambientBlackout
    ? Math.min(1, Math.sin(Math.PI * clamp(ambientProgress, 0, 1)) * 1.1)
    : 0;
  const radius = hauntedEvent === "hunger"
    ? 120
    : hauntedBlackout
      ? 145
      : 160 + Math.sin(fb_frame * 0.035) * 18;
  const edgeDarkness = hauntedBlackout ? 0.88 : 0.58 + ambientFade * 0.2;
  const midDarkness = hauntedBlackout ? 0.72 : 0.35 + ambientFade * 0.2;

  const glow = ctx.createRadialGradient(
    fb_bird.x,
    fb_bird.y,
    28,
    fb_bird.x,
    fb_bird.y,
    radius
  );

  glow.addColorStop(0, "rgba(0,0,0,0)");
  glow.addColorStop(0.46, hauntedBlackout ? "rgba(0,0,0,0.05)" : `rgba(0,0,0,${0.02 + ambientFade * 0.05})`);
  glow.addColorStop(0.78, `rgba(0,0,0,${midDarkness})`);
  glow.addColorStop(1, `rgba(0,0,0,${edgeDarkness})`);

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (ambientBlackout && !hauntedBlackout) {
    ctx.globalAlpha = 0.14 * ambientFade;
    ctx.fillStyle = "#050108";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.restore();
}

function drawHauntedTitle() {
  if (!hauntedEventTitle || hauntedEventFrames <= 0 || hauntedEventMaxFrames <= 0) return;

  const progress = 1 - hauntedEventFrames / hauntedEventMaxFrames;
  const fadeIn = clamp(progress / 0.18, 0, 1);
  const fadeOut = clamp(hauntedEventFrames / 58, 0, 1);
  const alpha = Math.min(fadeIn, fadeOut);
  const y = 116 + Math.sin(fb_frame * 0.06) * 2;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "34px VT323";
  ctx.lineWidth = 6;
  ctx.shadowColor = "rgba(255, 35, 62, 0.58)";
  ctx.shadowBlur = visualEffectsEnabled ? 18 : 7;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.76)";
  ctx.fillStyle = "rgba(255, 238, 225, 0.94)";
  ctx.strokeText(hauntedEventTitle, canvas.width / 2, y);
  ctx.fillText(hauntedEventTitle, canvas.width / 2, y);

  ctx.globalAlpha = alpha * 0.62;
  ctx.font = "16px VT323";
  ctx.fillStyle = "rgba(142, 255, 240, 0.86)";
  ctx.fillText("keep flying", canvas.width / 2, y + 28);
  ctx.restore();
}

function drawDeathFlash() {
  if (deathFlashFrames <= 0 || window.ArcadeUX.flashesReduced()) return;

  const alpha = deathFlashFrames / 18;
  ctx.save();
  ctx.fillStyle = `rgba(255, 32, 55, ${0.18 * alpha})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = `rgba(255, 245, 230, ${0.08 * alpha})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}

function drawStatusHUD() {
  if (!isRunSceneMode()) return;

  ctx.save();
  ctx.font = "20px VT323";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  let x = 10;
  let y = 10;

  if (shieldActive) {
    ctx.fillStyle = "rgba(102, 204, 255, 0.9)";
    ctx.fillText("SHIELD", x, y);
    y += 18;
  }

  if (slowTimeFrames > 0) {
    ctx.fillStyle = "rgba(255, 209, 102, 0.9)";
    const sec = Math.ceil(slowTimeFrames / 60);
    ctx.fillText(`SLOW (${sec}s)`, x, y);
    y += 18;
  }

  if (invulnFrames > 0) {
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fillText("INVULN", x, y);
    y += 18;
  }

  if (runCloseCalls > 0) {
    ctx.fillStyle = "rgba(255, 209, 102, 0.82)";
    ctx.fillText(`CLOSE ${runCloseCalls}`, x, y);
    y += 18;
  }

  if (runEchoesCollected > 0) {
    ctx.fillStyle = "rgba(92, 236, 208, 0.86)";
    ctx.fillText(`ECHO ${runEchoesCollected}`, x, y);
    y += 18;
  }

  if (runCoinsCollected > 0) {
    ctx.fillStyle = "rgba(255, 209, 102, 0.9)";
    ctx.fillText(`COINS ${runCoinsCollected}`, x, y);
    y += 18;
  }

  if (daringStreak > 0) {
    ctx.fillStyle = "rgba(255, 226, 154, 0.95)";
    ctx.fillText(`STREAK x${daringStreak}`, x, y);
    const streakProgress = daringStreakFrames / DARING_STREAK_FRAMES;
    ctx.fillStyle = "rgba(255, 226, 154, 0.24)";
    ctx.fillRect(x, y + 17, 92, 3);
    ctx.fillStyle = "rgba(255, 209, 102, 0.9)";
    ctx.fillRect(x, y + 17, 92 * streakProgress, 3);
    y += 25;
  }

  if (!dailyChallengeClaimed() && !runDailyCompleted && runStarted) {
    ctx.fillStyle = "rgba(142, 255, 240, 0.82)";
    ctx.fillText(`${dailyChallenge.name.toUpperCase()} ${dailyProgressText()}`, x, y);
  }

  const dangerLevel = clamp(Math.floor(score / 10) + 1, 1, 6);
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(246, 241, 232, 0.72)";
  ctx.fillText(activeExpedition().tag.toUpperCase(), canvas.width - 10, 10);
  ctx.fillText(`DANGER ${dangerLevel}`, canvas.width - 10, 28);

  const pipW = 10;
  const pipGap = 4;
  const startX = canvas.width - 10 - (6 * pipW + 5 * pipGap);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i < dangerLevel
      ? "rgba(255, 82, 119, 0.82)"
      : "rgba(255,255,255,0.12)";
    ctx.fillRect(startX + i * (pipW + pipGap), 49, pipW, 4);
  }

  ctx.restore();
}

function drawBoundaryWarnings() {
  if (mode !== "playing" && mode !== "paused" && mode !== "dying") return;
  if (!runStarted) return;

  const edgeZone = 86;
  const floorY = groundY();
  const topThreat = clamp((edgeZone - (fb_bird.y - fb_bird.radius - CEILING_HEIGHT)) / edgeZone, 0, 1);
  const bottomThreat = clamp((edgeZone - (floorY - (fb_bird.y + fb_bird.radius))) / edgeZone, 0, 1);

  if (topThreat <= 0 && bottomThreat <= 0) return;

  ctx.save();

  if (topThreat > 0) {
    const topGrad = ctx.createLinearGradient(0, 0, 0, 110);
    topGrad.addColorStop(0, `rgba(255, 82, 119, ${0.28 * topThreat})`);
    topGrad.addColorStop(1, "rgba(255, 82, 119, 0)");
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, canvas.width, 110);
  }

  if (bottomThreat > 0) {
    const bottomGrad = ctx.createLinearGradient(0, canvas.height - 120, 0, canvas.height);
    bottomGrad.addColorStop(0, "rgba(255, 82, 119, 0)");
    bottomGrad.addColorStop(1, `rgba(255, 82, 119, ${0.3 * bottomThreat})`);
    ctx.fillStyle = bottomGrad;
    ctx.fillRect(0, canvas.height - 120, canvas.width, 120);
  }

  ctx.restore();
}

function drawBigScore() {
  if (mode !== "playing" && mode !== "paused" && mode !== "dying") return;

  const pulse = scorePulseFrames > 0 ? 1 + Math.sin((scorePulseFrames / 18) * Math.PI) * 0.12 : 1;

  ctx.save();
  ctx.translate(canvas.width / 2, 62);
  ctx.scale(pulse, pulse);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = score >= 100 ? "58px VT323" : "66px VT323";
  ctx.lineWidth = 7;
  ctx.globalAlpha = runStarted ? (mode === "paused" ? 0.5 : 0.9) : 0.36;
  ctx.strokeStyle = "rgba(0,0,0,0.58)";
  ctx.fillStyle = "rgba(246, 241, 232, 0.96)";
  ctx.strokeText(String(score), 0, 0);
  ctx.fillText(String(score), 0, 0);
  ctx.restore();
}

function drawHintIfNeeded() {
  if (mode !== "playing") return;
  if (isGameOver) return;

  if (!runStarted) {
    const pulse = 0.72 + Math.sin(fb_frame * 0.08) * 0.18;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.globalAlpha = 0.88;
    ctx.font = "42px VT323";
    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(0,0,0,0.62)";
    ctx.fillStyle = "rgba(246, 241, 232, 0.96)";
    ctx.strokeText("GET READY", canvas.width / 2, canvas.height / 2 + 58);
    ctx.fillText("GET READY", canvas.width / 2, canvas.height / 2 + 58);

    ctx.globalAlpha = pulse;
    ctx.font = "30px VT323";
    ctx.fillStyle = "rgba(142, 255, 240, 0.9)";
    ctx.fillText("TAP TO START FLYING", canvas.width / 2, canvas.height / 2 + 92);

    ctx.globalAlpha = 0.55;
    ctx.font = "17px VT323";
    ctx.fillStyle = "rgba(255,255,255,0.78)";
    ctx.fillText("thread the gaps, chase the echoes", canvas.width / 2, canvas.height / 2 + 118);
    ctx.restore();
    return;
  }

  if (score >= 1) return;

  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.font = "20px VT323";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("TAP OR SPACE TO FLAP", canvas.width / 2, canvas.height / 2 + 50);
}

function draw() {
  drawBackground();

  drawHauntedEyes();
  drawWhispers();
  drawHauntedSwarm();

  if (isRunSceneMode()) {
    drawBoundaryWarnings();
    drawPipes();
    drawCoins();
    drawEchoCrystals();
    drawPowerups();
    drawParticles();
    drawBat();
    drawCaveBounds();
    drawDeathFlash();
    drawBlackout();
    drawStatusHUD();
    drawBigScore();
    drawFloatingTexts();
    drawHauntedTitle();

    if (mode === "playing") {
      drawHintIfNeeded();
    }

    return;
  }

  fb_frame++;
  const bob = Math.sin(fb_frame * 0.05) * 6;
  fb_bird.x = BIRD_START_X;
  fb_bird.y = 320 + bob;
  fb_bird.rotation = Math.sin(fb_frame * 0.03) * 0.2;
  fb_bird.velocity = 0;

  drawBat();
}

// -------------------- Loop --------------------
function gameLoop(timestamp = 0) {
  if (!lastTime) lastTime = timestamp;

  const frameMs = Math.min(timestamp - lastTime, MAX_FRAME_MS);
  lastTime = timestamp;

  if (mode === "playing" && !isGameOver) {
    accumulator += frameMs;

    while (accumulator >= FIXED_STEP_MS) {
      updateGame();
      accumulator -= FIXED_STEP_MS;

      if (isGameOver || mode !== "playing") {
        accumulator = 0;
        break;
      }
    }
  } else {
    accumulator = 0;

    if (mode === "dying" || mode === "gameover") {
      updateGameOverScene();

      if (mode === "dying") {
        gameOverDelayFrames--;
        if (gameOverDelayFrames <= 0) {
          setMode("gameover");
        }
      }
    }
  }

  const fullRateDraw = mode === "playing" || mode === "dying";
  if (fullRateDraw || !lastIdleDrawTime || timestamp - lastIdleDrawTime >= IDLE_DRAW_INTERVAL_MS) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    draw();
    if (mode === "shop") renderShopPreview();
    lastIdleDrawTime = timestamp;
  }

  animationId = requestAnimationFrame(gameLoop);
}

// -------------------- Controls --------------------
function startGame() {
  initRun();
  const dailyBoost = window.ArcadeDailyRewards?.consumeBoost("flappy-bat");
  if (dailyBoost?.id === "shield") shieldActive = true;
  if (dailyBoost?.id === "slow") slowTimeFrames = SLOW_TIME_FRAMES;
  if (dailyBoost) showToast(`Daily offering: ${dailyBoost.label}`);
  setMode("playing");
  playMusic();
}

function openMenu() {
  persistProgress();
  stopMusic();
  setMode("menu");
  updateUI();
}

window.addEventListener("arcade-daily-claimed", (event) => {
  if (event.detail?.gameId !== "flappy-bat" || event.detail.reward?.id !== "coins") return;
  coinBank = loadCoinBank();
  updateUI();
});

function openAchievements() {
  renderAchievementsList();
  setMode("achievements");
}

function openShop() {
  previewSkin = selectedSkin;
  renderShopList();
  renderShopPreview();
  setMode("shop");
  updateUI();
}

function restartRun() {
  startGame();
}

function pauseGame() {
  if (mode !== "playing" || isGameOver) return;

  stopMusic();
  setMode("paused");
  updateUI();
}

function resumeGame() {
  if (mode !== "paused") return;

  setMode("playing");
  resetLoopTiming();
  playMusic();
  updateUI();
}

function togglePause() {
  if (mode === "playing") {
    pauseGame();
    return;
  }

  if (mode === "paused") {
    resumeGame();
  }
}

window.addEventListener("keydown", (e) => {
  const interactiveTarget = e.target instanceof Element
    ? e.target.closest("button, input, select, textarea, summary, a, [role='button'], [contenteditable='true']")
    : null;
  if (interactiveTarget && (e.key === "Enter" || e.key === " ")) return;

  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
    e.preventDefault();
  }

  if (e.key.toLowerCase() === "m") {
    openMenu();
    return;
  }

  if ((e.key.toLowerCase() === "p" || e.key === "Escape") && (mode === "playing" || mode === "paused")) {
    e.preventDefault();
    togglePause();
    return;
  }

  if (e.key.toLowerCase() === "r" && (mode === "playing" || mode === "paused" || mode === "gameover")) {
    e.preventDefault();
    restartRun();
    return;
  }

  if (e.key === "Escape" && (mode === "shop" || mode === "achievements")) {
    e.preventDefault();
    openMenu();
    return;
  }

  if (mode === "menu" && (e.key === " " || e.key === "Enter")) {
    if (e.repeat) return;
    startGame();
    return;
  }

  if (mode === "paused" && (e.key === " " || e.key === "Enter")) {
    if (e.repeat) return;
    resumeGame();
    return;
  }

  if (mode === "playing" && (e.key === " " || e.key === "ArrowUp")) {
    if (e.repeat) return;
    flap();
    return;
  }

  if (mode === "playing" && (e.key === "ArrowDown" || e.key.toLowerCase() === "s")) {
    setDiveHeld(true);
    return;
  }

  if (mode === "gameover" && (e.key === " " || e.key === "Enter")) {
    if (e.repeat) return;
    restartRun();
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
    setDiveHeld(false);
  }
});

window.addEventListener("blur", () => {
  persistProgress();
  if (mode === "playing" && runStarted && !isGameOver) {
    pauseGame();
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    persistProgress();
  }

  if (document.hidden && mode === "playing" && runStarted && !isGameOver) {
    pauseGame();
  }
});

window.addEventListener("pagehide", persistProgress);
window.addEventListener("beforeunload", persistProgress);

canvas.addEventListener(
  "pointerdown",
  (e) => {
    e.preventDefault();

    if (mode === "menu") {
      startGame();
      return;
    }

    if (mode === "achievements" || mode === "shop") return;
    if (mode === "paused") return;

    if (mode === "gameover") {
      restartRun();
      return;
    }

    if (mode === "playing") {
      flap();
    }
  },
  { passive: false }
);

overlay.addEventListener("pointerdown", (e) => {
  if (mode === "gameover" && e.target === overlay) {
    restartRun();
  }
});

// Buttons
btnPlay.addEventListener("click", startGame);
btnShop.addEventListener("click", openShop);
btnAchievements.addEventListener("click", openAchievements);

btnSound.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  saveSoundSetting();
  updateSoundButton();
  showToast(`Sound ${soundEnabled ? "On" : "Off"}`);

  if (soundEnabled) {
    playSound("power");
  }
});

if (btnMusic) {
  btnMusic.addEventListener("click", () => {
    musicEnabled = !musicEnabled;
    saveMusicSetting();
    updateMusicButton();

    if (musicEnabled) {
      playMusic();
      showToast("Music On");
    } else {
      stopMusic();
      showToast("Music Off");
    }
  });
}

if (btnEffects) {
  btnEffects.addEventListener("click", () => {
    visualEffectsEnabled = !visualEffectsEnabled;
    saveEffectsSetting();
    updateEffectsButton();
    showToast(`Effects ${visualEffectsEnabled ? "On" : "Lean"}`);
  });
}

if (btnTapFlash) {
  btnTapFlash.addEventListener("click", () => {
    tapFlashEnabled = !tapFlashEnabled;
    saveTapFlashSetting();
    updateTapFlashButton();
    showToast(`Tap Flash ${tapFlashEnabled ? "On" : "Off"}`);
  });
}

if (btnResetBest) {
  btnResetBest.addEventListener("click", () => {
    const confirmation = confirmReset(resetBestConfirmUntil, "Tap Reset Best again to confirm.");
    resetBestConfirmUntil = confirmation.confirmUntil;

    if (!confirmation.confirmed) return;

    highScore = 0;
    expeditionBests = {};
    saveHighScore();
    saveExpeditionBests();
    updateUI();
    showToast("Best scores reset.");
  });
}

btnAchBack.addEventListener("click", openMenu);
btnShopBack.addEventListener("click", openMenu);

btnAchReset.addEventListener("click", () => {
  const confirmation = confirmReset(resetAchievementsConfirmUntil, "Tap Reset again to confirm.");
  resetAchievementsConfirmUntil = confirmation.confirmUntil;

  if (!confirmation.confirmed) return;

  unlocked = {};
  saveAchievements();
  renderAchievementsList();
  showToast("Trophies reset.");
});

restartBtn.addEventListener("click", () => {
  if (mode === "playing" || mode === "paused") {
    startGame();
  }
});

pauseBtn.addEventListener("click", togglePause);
if (diveBtn) {
  diveBtn.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    setDiveHeld(true);
    diveBtn.setPointerCapture?.(event.pointerId);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((type) => {
    diveBtn.addEventListener(type, () => setDiveHeld(false));
  });
}
btnResume.addEventListener("click", resumeGame);
btnPauseRestart.addEventListener("click", restartRun);
btnPauseMenu.addEventListener("click", openMenu);

playAgainBtn.addEventListener("click", restartRun);
btnMenu.addEventListener("click", openMenu);

// -------------------- Boot --------------------
updateUI();
renderAchievementsList();
renderShopList();
setMode("menu");
gameLoop();

window.ArcadeUX.onPreferences(() => {
  updateMusicButton();
  if (mode === "playing" && window.ArcadeUX.musicAllowed()) playMusic();
  else stopMusic();
});

window.ArcadeUX.registerGame({
  active: () => mode === "playing" || mode === "paused",
  paused: () => mode === "paused",
  pause: value => value ? pauseGame() : resumeGame(),
  label: () => activeExpedition().name,
  modes: {
    current: () => selectedExpedition,
    select: chooseExpedition,
    options: EXPEDITIONS.map(({ id, name, desc }) => [id, name, desc])
  }
});
