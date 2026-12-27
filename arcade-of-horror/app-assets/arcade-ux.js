(() => {
  "use strict";
  const key = "aoh:preferences:v1";
  const defaults = { effects: true, music: true, vibration: true, reduceMotion: false, reduceFlashes: false, shortSwipe: false, hidePad: false, dimControls: false, vivid: false, largeButtons: false, swapSides: false, volume: 1, effectsVolume: 1, musicVolume: 1 };
  const volumeFields = [["volume", "Master volume"], ["musicVolume", "Music volume"], ["effectsVolume", "Effects volume"]];
  const systemMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  function readPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      const result = { ...defaults };
      for (const name of Object.keys(defaults)) if (typeof saved?.[name] === typeof defaults[name]) result[name] = saved[name];
      for (const [name] of volumeFields) result[name] = Number.isFinite(result[name]) ? Math.max(0, Math.min(1, result[name])) : 1;
      return result;
    } catch { return { ...defaults }; }
  }
  let preferences = readPreferences();
  const listeners = new Set();
  const gains = new Map();
  const media = new Map();
  const motionReduced = () => preferences.reduceMotion || Boolean(systemMotion?.matches);
  const effectsVolume = base => preferences.effects ? base * preferences.volume * preferences.effectsVolume : 0;
  const musicVolume = base => preferences.music ? base * preferences.volume * preferences.musicVolume : 0;
  const musicAllowed = () => musicVolume(1) > 0;
  function applyPreferences() {
    document.documentElement.classList.toggle("aoh-reduced-motion", motionReduced());
    document.documentElement.classList.toggle("aoh-large-buttons", preferences.largeButtons);
    document.documentElement.classList.toggle("aoh-swap-sides", preferences.swapSides);
    document.documentElement.classList.toggle("aoh-short-swipe", preferences.shortSwipe);
    document.documentElement.classList.toggle("aoh-no-pad", preferences.hidePad);
    document.documentElement.classList.toggle("aoh-dim", preferences.dimControls);
    document.documentElement.classList.toggle("aoh-vivid", preferences.vivid);
    for (const [gain, base] of gains) gain.gain.value = effectsVolume(base());
    for (const [track, options] of media) {
      track.volume = musicVolume(options.volume());
      track.muted = options.muted() || !preferences.music;
    }
    document.querySelectorAll("[data-aoh-preference]").forEach(input => {
      const name = input.dataset.aohPreference;
      if (input.type === "range") input.value = String(Math.round(preferences[name] * 100));
      else input.checked = preferences[name];
    });
    document.querySelectorAll("[data-aoh-volume]").forEach(output => {
      output.textContent = Math.round(preferences[output.dataset.aohVolume] * 100) + "%";
    });
    listeners.forEach(listener => listener(preferences));
  }
  function updatePreferences(next) {
    const previous = preferences;
    preferences = { ...preferences, ...next };
    try { localStorage.setItem(key, JSON.stringify(preferences)); }
    catch { preferences = previous; throw new Error("Settings could not be saved. Your previous preferences are still active."); }
    applyPreferences();
  }
  let cabinetControls = null;
  let objective=0, extra=false, started=false, stage=false, settled=false;
  function advance(n=objective+1,bonus=false){
    if(!stage || settled) return;
    started=true; objective=Math.max(objective,Math.floor(n)); extra ||= bonus;
    window.parent.arcadeHall.progress(gameId,objective,extra);
  }
  function abandon(){
    if(stage && started && !settled){ settled=true;window.parent.arcadeHall.forfeit(); }
  }
  let backgroundCount = 0;
  window.ArcadeUX = {
    advance, inProgress:()=>!!(cabinetControls?.active()||cabinetControls?.inRun?.()),
    registerGame(controls) { cabinetControls = controls; },
    confirmExit(leave, retry=false) {
      if (!cabinetControls?.active() && !cabinetControls?.inRun?.()) return false;
      if (dialog.open && dialog.dataset.exitPrompt) return true;
      if (dialog.open) closeDialog();
      if (cabinetControls.active()) cabinetControls.pause(true);
      openDialog(retry?"Restart this run?":"Leave this run?");
      dialog.dataset.exitPrompt = "true";
      restoreDialogContent = () => { delete dialog.dataset.exitPrompt; };
      const keep = button("Keep playing", () => {
        closeDialog();
        if (cabinetControls.active()) cabinetControls.pause(false);
        focusGame();
      }, "aoh-primary");
      content.append(element("p",stage && started?"Leaving costs one Gauntlet life.":retry?"Your current run will end. A new run may use a daily boost.":"Leaving ends your current run."),keep,button(retry?"Restart":"Leave run",()=>{closeDialog();abandon();leave()}));
      keep.focus();
      return true;
    },
    focusPlay() { requestAnimationFrame(focusPlay); },
    back() {
      if (closeTopLayer()) return true;
      const resultTitle = game && document.querySelector(resultTitleButtons[gameId]);
      if (isVisible(resultTitle)) { resultTitle.click(); return true; }
      if (!cabinetControls?.active() || !cabinetControls.paused()) return false;
      cabinetControls.pause(false);
      return true;
    },
    drawMarker(context, x, y, radius, color) {
      context.save();
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.strokeStyle = "#07080c";
      context.lineWidth = 5;
      context.stroke();
      context.strokeStyle = color;
      context.lineWidth = 2;
      context.stroke();
      context.restore();
    },
    motionReduced,
    flashesReduced: () => preferences.reduceFlashes || motionReduced(),
    effectsAllowed: () => effectsVolume(1) > 0,
    effectsVolume, musicVolume,
    musicAllowed,
    musicToggle(control, enabled, muted = false) {
      const blocked = !musicAllowed();
      control.textContent = blocked ? "Music: Muted by arcade" : enabled ? (muted ? "Music: On (muted)" : "Music: On") : "Music: Off";
      control.disabled = blocked;
      control.setAttribute("aria-pressed", String(enabled && !blocked));
    },
    trackMetrics,
    vibrate(pattern) { if (preferences.vibration) { try { navigator.vibrate?.(pattern); } catch {} } },
    onPreferences(listener) { listeners.add(listener); listener(preferences); },
    effectsGain(gain, base) { gains.set(gain, typeof base === "function" ? base : () => base); gain.gain.value = effectsVolume(gains.get(gain)()); },
    musicTrack(track, options) { media.set(track, options); track.volume = musicVolume(options.volume()); track.muted = options.muted() || !preferences.music; },
    loopMusic(source, { volume, playing, rate = () => 1 }) {
      const track = new Audio(source);
      track.loop = true;
      track.preload = "none";
      window.ArcadeUX.musicTrack(track, { volume: () => volume, muted: () => false });
      function sync() {
        if (!playing() || !musicAllowed() || document.hidden) {
          track.pause();
          return;
        }
        track.playbackRate = rate();
        if (track.paused) track.play().catch(() => {});
      }
      window.ArcadeUX.onPreferences(sync);
      document.addEventListener("visibilitychange", sync);
      window.addEventListener("pagehide", () => track.pause());
      return {
        sync,
        restart() {
          track.currentTime = 0;
          sync();
        }
      };
    },
    result: showResult,
    clearResult,
    trophy(row, earned, progress, trophy) {
      row.dataset.aohEarned = String(Boolean(earned));
      if (trophy) {
        row.dataset.aohGoal = trophy.id;
        row.dataset.aohGoalText = trophy.desc;
      }
      if (!progress || !Number.isFinite(progress.current) || !(progress.target > 0)) return;
      trackMetrics({ [progress.metric]: progress.current });
      const target = progress.target;
      const current = earned ? target : Math.max(0, Math.min(target, Math.floor(peaks[progress.metric] || 0)));
      row.dataset.aohRatio = String(current / target);
      const description = document.createElement("span");
      description.className = "aoh-trophy-progress";
      description.textContent = (progress.scope || "Best attempt") + ": " + current.toLocaleString() + " / " + target.toLocaleString();
      const bar = document.createElement("progress");
      bar.max = target; bar.value = current;
      bar.setAttribute("aria-label", description.textContent);
      description.append(bar); row.append(description);
    }
  };
  systemMotion?.addEventListener?.("change", applyPreferences);
  window.addEventListener("storage", event => { if (event.key === key || event.key === null) { preferences = readPreferences(); applyPreferences(); } });
  applyPreferences();

  const games = {
    "blood-tunnel": { name: "Blood Tunnel", mount: "#title-screen .title-panel", start: "#start-game", list: "#trophy-list", steps: [
      ["Stay in the open lane", "Move with Left/Right, A/D, drag, or the side buttons. Watch the tunnel edges before they close."],
      ["Fire in short bursts", "Hold Fire or J to shoot. Release it to cool down before the heat meter fills. Space or Dash crosses dangerous gaps."],
      ["Choose your risk", "Complete the displayed rite and collect ichor. Start with Clean Blood before trying higher-risk pacts."] ] },
    "bone-breaker": { name: "Bone Breaker", mount: "#title-screen .title-panel", start: "#title-start", list: "#trophy-list", steps: [
      ["Aim before launching", "Drag, move the mouse, or use arrows or A/D to aim. Tap, click, or press Space to launch. Switch to button controls in Settings or Pause."],
      ["Charge Soulfire", "Breaking bricks fills the ritual meter. Press E when it is full for a piercing volley. Ward pickups protect a missed ball."],
      ["Clear the graveyard", "Clear six levels, complete bounties, and choose relics between waves. Gravekeeper is the balanced first vow."] ] },
    "flappy-bat": { name: "Flappy Bat", mount: "#menu .menu-panel", start: "#btn-play", list: "#ach-list", steps: [
      ["Find a steady rhythm", "Tap, click, Space, or Up to flap. Small, regular corrections help you line up with the next opening."],
      ["Correct your flight", "Hold Down/S or Dive to descend faster. Shields can save a crash; slow-time relics give you room to react."],
      ["Build your next best", "Pass pillars and collect coins. Close calls add rewards, but a safe flight is the best way to learn each expedition."] ] },
    "graveyard-crossing": { name: "Graveyard Crossing", mount: "#quickMenu .quick-menu-panel", start: "#quickMenu [data-action=start]", list: "#trophyList", steps: [
      ["Cross one lane at a time", "Use arrows, WASD, swipes, or the D-pad. Pause on safe ground and look at the next lane before moving."],
      ["Seal the graves", "Reach the graves at the top when the route is safe. Watch moving traffic and use floating platforms to cross water."],
      ["Check the night rules", "Pause to see the current curse, time left, and optional bonus rite."] ] },
    "hell-climb": { name: "Hell Climb", mount: "#mainMenu .menu-panel-content", start: "#playBtn, #hellPlayBtn", list: "#trophyList", steps: [
      ["Steer your next landing", "Use arrows, A/D, touch arrows, or optional tilt. Land on platforms to bounce upward. Begin with Classic."],
      ["Read the platform colors", "Stone is safe. Blue platforms drift, bone crumbles, purple vanishes, and orange launches you. Plan the next landing early."],
      ["Break through danger", "Space, Shoot, or tap-fire attacks void maws. Collect souls and finish rites to grow your build between climbs."] ] },
    "horror-snake": { name: "Serpent Sin", mount: "#menuPanel", start: "#startBtn", list: "#trophyList", steps: [
      ["Start with Classic", "Steer with arrows, WASD, Q/E turns, swipes, or the D-pad. Eat brains to grow; keep an escape lane beside your body."],
      ["Leave room to turn", "Avoid walls and your own coils. Make wider routes as the serpent grows instead of chasing a pickup into a tight corner."],
      ["Explore the other pacts", "Haunted and Nightmare add omens, rituals, relics, and mutations. Try them after learning the Classic rhythm."] ] },
    "undead-arena": { name: "Undead Arena", mount: "#titleScreen .title-panel", start: "#startRun", list: "#trophyList", steps: [
      ["Keep moving", "Move with WASD, arrows, or the D-pad. Circle around groups and leave a gap to escape through."],
      ["Fire and dash", "On touch screens, hold Fire to aim at nearby enemies. On a laptop, aim with your mouse. Use Dash, Shift, or E to escape."],
      ["Prepare for the next wave", "Pick an upgrade between waves and switch weapons when ammo runs low. Turn on the manual aim pad in Pause whenever you want it."] ] },
    "void-invaders": { name: "Void Invaders", mount: "#title-screen .title-panel", start: "#start-game, #start-endless", list: "#trophies-list", steps: [
      ["Defend your lane", "Move with Left/Right, A/D, drag, or side buttons. Shoot with Space, J, or Fire. On touch, turn on Drag + autofire to steer and shoot with one thumb."],
      ["Know your pickups", "D: double shot. R: rapid fire. S: shield. T: time snare. B: void bomb. +: extra life. Hold Shift for precise movement."],
      ["Build at the docks", "Choose a starter upgrade after sector 1. Full dock services open after sector 3. Leave room to dodge before chasing graze bonuses."] ] }
  };
  const gameId = location.pathname.split("/").filter(Boolean).find(part => Object.hasOwn(games, part));
  const game = games[gameId];
  if(game && window!==window.parent){
    try {stage=!!window.parent.arcadeHall?.isStage(gameId)} catch {}
  }
  if(stage){
    // A fresh, disposable cabinet save keeps upgrades and boosts out of competitive runs.
    const shared=window.localStorage, scratch=new Map();
    const persistent=k=>k===key || k.startsWith("aoh:keys:");
    Object.defineProperty(window,"localStorage",{configurable:true,value:{
      getItem:k=>persistent(k)?shared.getItem(k):scratch.get(k)??null,
      setItem:(k,v)=>persistent(k)?shared.setItem(k,v):scratch.set(k,String(v)),
      removeItem:k=>persistent(k)?shared.removeItem(k):scratch.delete(k),
      key:i=>Array.from(scratch.keys())[i]??null,get length(){return scratch.size}
    }});
    if(window.ArcadeDailyRewards) window.ArcadeDailyRewards.consumeBoost=()=>null;
  }
  const horizontal = [["Left", "ArrowLeft"], ["Right", "ArrowRight"]];
  const directions = [...horizontal, ["Up", "ArrowUp"], ["Down", "ArrowDown"]];
  function actionKeys() {
    switch (gameId) {
      case "blood-tunnel": return [...directions, ["Fire", "KeyJ"], ["Dash", "Space"]];
      case "bone-breaker": return [...horizontal, ["Launch", "Space"], ["Soulfire", "KeyE"]];
      case "flappy-bat": return [["Flap", "Space"], ["Dive", "ArrowDown"]];
      case "hell-climb": return [...horizontal, ["Shoot", "Space"]];
      case "undead-arena": return [...directions, ["Fire", "Space"], ["Dash", "KeyE"]];
      case "void-invaders": return [...horizontal, ["Fire", "Space"]];
      default: return directions;
    }
  }
  const bindingKey = "aoh:keys:" + gameId;
  const spareKeys = Array.from("AZXCVBDFGHIJKLNUWY", letter => "Key" + letter);
  const keyName = code => code.startsWith("Arrow") ? code.slice(5) + " arrow" : code.replace(/^Key/, "");
  function readBindings() {
    const result = {};
    try {
      const saved = JSON.parse(localStorage.getItem(bindingKey));
      for (const [, code] of actionKeys()) {
        const value = saved?.[code];
        if (spareKeys.includes(value) && !Object.values(result).includes(value) &&
            !actionKeys().some(([, other]) => other === value)) result[code] = value;
      }
    } catch {}
    return result;
  }
  let bindings = readBindings();
  window.addEventListener("storage", event => {
    if (!event.key || event.key === bindingKey) bindings = readBindings();
  });
  const routedEvents = new WeakSet();
  function routeKey(event) {
    if (!game || routedEvents.has(event) || !cabinetControls?.active() || cabinetControls.paused() ||
        dialog?.open || event.metaKey || event.ctrlKey || event.altKey ||
        event.target.closest?.("input,textarea,select,[contenteditable=true]")) return;
    const code = Object.keys(bindings).find(key => bindings[key] === event.code);
    if (!code && !bindings[event.code]) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!code) return;
    const key = code === "Space" ? " " : code.startsWith("Key") ? code.slice(3).toLowerCase() : code;
    const translated = new KeyboardEvent(event.type, { code, key, repeat: event.repeat, bubbles: true, cancelable: true });
    routedEvents.add(translated);
    document.dispatchEvent(translated);
  }
  window.addEventListener("keydown", routeKey, true);
  window.addEventListener("keyup", routeKey, true);

  function renderKeySettings(status) {
    bindings = readBindings();
    const group = element("details");
    group.append(element("summary", "Keyboard controls"));
    const actions = actionKeys();
    const selects = [];
    function refresh() {
      for (const [code, select] of selects) {
        select.value = bindings[code] || code;
        for (const option of select.options) option.disabled = option.value !== select.value && Object.values(bindings).includes(option.value);
      }
    }
    for (const [action, code] of actions) {
      const label = element("label", action);
      const select = element("select");
      select.setAttribute("aria-label", action);
      for (const choice of [code, ...spareKeys.filter(key => !actions.some(([, native]) => native === key))]) {
        select.add(new Option(keyName(choice), choice));
      }
      selects.push([code, select]);
      select.addEventListener("change", () => {
        const next = { ...bindings };
        if (select.value === code) delete next[code];
        else next[code] = select.value;
        try { localStorage.setItem(bindingKey, JSON.stringify(next)); bindings = next; status.textContent = "Controls saved."; }
        catch { status.textContent = "Controls could not be saved."; }
        refresh();
      });
      label.append(select);
      group.append(label);
    }
    refresh();
    content.append(group);
  }
  const trophyControls = {
    "blood-tunnel": ["#trophies-toggle", "#trophies-toggle"], "bone-breaker": ["#close-trophies", "#title-trophies, #trophies"],
    "flappy-bat": ["#btn-ach-back", "#btn-achievements"], "graveyard-crossing": ["#closeTrophies", "#quickTrophiesBtn"],
    "hell-climb": ["#closeTrophies", "#menuTrophyBtn"], "horror-snake": ["#trophiesBtn", "#trophiesBtn"],
    "undead-arena": ["#closeTrophies", "#trophiesBtn"], "void-invaders": ["#trophies-toggle", "#trophies-toggle"]
  };
  const pausePanels = {
    "blood-tunnel": "#pause-menu .overlay-buttons",
    "bone-breaker": "#pauseMenu .aoh-run-actions",
    "flappy-bat": "#pause-overlay .menu-actions",
    "graveyard-crossing": "#pauseMenu .aoh-run-actions",
    "hell-climb": "#pauseOverlay .menu-actions",
    "horror-snake": "#overlay .overlay-card",
    "undead-arena": "#pauseOverlay .modal",
    "void-invaders": "#pause-menu .pause-buttons"
  };
  const cabinetPanels = {
    "blood-tunnel": [["#shop-card", "#shop-toggle"]],
    "flappy-bat": [["#shop", "#btn-shop-back"]],
    "hell-climb": [["#shopOverlay", "#closeShop"]]
  };
  const resultTitleButtons = {
    "blood-tunnel": "#back-title",
    "bone-breaker": "#game-title",
    "flappy-bat": "#btn-menu",
    "graveyard-crossing": "#crossingResult [data-action=title]",
    "hell-climb": "#gameOverMenuBtn",
    "horror-snake": "#overlay:not(:has(#restartPaused:not([hidden]))) #gameTitleBtn",
    "undead-arena": "#resultGameTitle",
    "void-invaders": "#back-title"
  };
  const resultLayouts = {
    "blood-tunnel": ["#overlay .panel", "#play-again", "#final-score, #final-summary"],
    "bone-breaker": ["#overlay .panel", "#play-again", "#score-summary, #overlay-copy"],
    "flappy-bat": ["#overlay .card", "#play-again", "#final-score, #final-best, #death-cause"],
    "graveyard-crossing": ["#crossingResult .aoh-pause-card", "[data-action=start]", ""],
    "hell-climb": ["#overlay .panel", "#playAgain", "#final, #resultLine"],
    "horror-snake": ["#overlay .overlay-card", "#startBtn", ""],
    "undead-arena": ["#overlay .modal", "#playAgain", "#finalScore, #finalBest, #lastHitCause"],
    "void-invaders": ["#overlay .panel", "#play-again", "#final-score, #final-best-score"]
  };
  const goalOrder = {
    "blood-tunnel": ["depth_250", "score_100", "dash_10", "depth_500", "score_250", "dash_hit", "depth_1000"],
    "bone-breaker": ["first_shatter", "bone_pile", "ritual_spark", "bounty_claimed", "relic_bearer", "perfect_wave", "chain_five"],
    "flappy-bat": ["night_flight", "coin_haunt", "crypt_runner", "moving_maze", "coin_crypt", "streak_coins_10"],
    "graveyard-crossing": ["first_step", "ward_lit", "seal_all", "night_2", "rite_one", "untouched", "night_4"],
    "hell-climb": ["ash_boots", "pit_scout", "bone_harvester", "chain_rhythm", "furnace_bound", "mist_rider", "void_touched"],
    "horror-snake": ["first_feed", "brain_10", "first_seal", "relic_one", "brain_25", "streak_5", "three_seals", "escape"],
    "undead-arena": ["first_blood", "dash_5", "ten_down", "level_2", "first_boss", "pickup_5", "fifty_down"],
    "void-invaders": ["first-power", "chain-eight", "graze-25", "arsenal", "wave-six", "power-20", "power-35"]
  };
  const peaksKey = "aoh:trophy-progress:" + gameId;
  let peaks = Object.create(null);
  try {
    const saved = JSON.parse(localStorage.getItem(peaksKey) || "{}");
    for (const [metric, value] of Object.entries(saved || {})) if (/^[a-zA-Z][a-zA-Z0-9]*$/.test(metric) && Number.isFinite(value) && value >= 0 && value <= 1e12) peaks[metric] = value;
  } catch {}
  let peaksTimer = 0;
  function savePeaks() {
    clearTimeout(peaksTimer); peaksTimer = 0;
    if (!game) return;
    try { localStorage.setItem(peaksKey, JSON.stringify(peaks)); } catch {}
  }
  function trackMetrics(values) {
    let changed = false;
    for (const [metric, value] of Object.entries(values)) {
      if (/^[a-zA-Z][a-zA-Z0-9]*$/.test(metric) && Number.isFinite(value) && value > (peaks[metric] || 0) && value <= 1e12) {
        peaks[metric] = value; changed = true;
      }
    }
    if (changed && !peaksTimer) peaksTimer = setTimeout(savePeaks, 1000);
  }
  window.addEventListener("pagehide", () => { if (peaksTimer) savePeaks(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && peaksTimer) savePeaks(); });
  let dialog, content, titlePlay, restoreDialogContent;
  function element(tag, text, className) {
    const result = document.createElement(tag);
    if (text !== undefined) result.textContent = text;
    if (className) result.className = className;
    return result;
  }
  function button(text, action, className) {
    const result = element("button", text, className);
    result.type = "button"; result.addEventListener("click", action); return result;
  }
  function openDialog(title) {
    if (dialog.open) closeDialog();
    content.replaceChildren(element("h2", title));
    content.firstChild.id = "aoh-dialog-title";
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function closeDialog() {
    const restore = restoreDialogContent;
    restoreDialogContent = null;
    dialog.close();
    restore?.();
  }
  function guide() {
    openDialog("How to play " + game.name);
    const back = button("Back", closeDialog);
    content.append(back);
    const touch=matchMedia("(pointer:coarse)").matches;
    const mobile={
      "hell-climb":"Hold either arrow to steer. Shoot at maws. // marks fragile platforms.",
      "flappy-bat":"Tap the flight area repeatedly. Hold Dive to drop quickly.",
      "blood-tunnel":"Drag to steer. Hold Fire with another thumb. Shoot marked hazards for points. Dash through danger.",
      "void-invaders":"Hold Fire and steer with the arrows, or enable Drag + autofire for one thumb.",
      "horror-snake":"Swipe or press a direction. The bright ring marks your head.",
      "bone-breaker":"Drag to aim, tap to launch and slide to catch. Tap Soulfire at 100%.",
      "undead-arena":"Turn sideways. Slide between arrows to move diagonally. Hold Fire to use aim assist. Tap Dash to escape.",
      "graveyard-crossing":"Tap an arrow for each hop. Land on mint edges in the river and follow the gold arrows in traffic."
    };
    const keys=actionKeys().map(([a,k])=>a+" · "+keyName(bindings[k]||k)).join("  /  ");
    content.append(element("p",touch?mobile[gameId]:keys,"control-summary"));
    const tip = {
      "hell-climb": "Aim for the center stripe. Every fourth perfect landing pays souls, with larger payouts at eight and sixteen.",
      "flappy-bat": "Follow the bell-tower steps and the catacomb dips. Three daring moves in a row earn bonus coins.",
      "void-invaders": "Watch the front rank for staggered formations. Every eighth kill in a chain earns extra salvage and surge.",
      "bone-breaker": "When one brick remains, return the ball on the glowing center strip to lock on. Blood Moon changes the first three boards.",
      "blood-tunnel": "Graze three hazards to vent heat and reset Dash. Watch the heat gauge below your ship.",
      "undead-arena": "Follow edge arrows to spot incoming enemies. Five quick kills restore Dash and trigger a burst of Overdrive.",
      "horror-snake": "Haunted runs give you 1.5 extra seconds every fourth pickup in a chain. Short swipes are available in Settings.",
      "graveyard-crossing": "Seal two graves in a row for an eight-second refill on the second. Check headlights and river currents each night."
};
    content.append(element("p",tip[gameId],"hall-earned"));
    for (const [heading, copy] of game.steps) {
      content.append(element("h3", heading), element("p", copy));
    }
    back.focus();
  }
  function isVisible(control) {
    return Boolean(control?.getClientRects().length && getComputedStyle(control).visibility !== "hidden");
  }
  function focusPlay() {
    if (isVisible(titlePlay)) titlePlay.focus({ preventScroll: true });
  }
  function focusGame() {
    const canvas = document.querySelector(".aoh-fit-canvas");
    if (canvas) {
      if (!canvas.hasAttribute("tabindex")) canvas.tabIndex = -1;
      canvas.focus({ preventScroll: true });
    }
  }
  function closeTopLayer() {
    const dialogs = document.querySelectorAll("dialog[open]");
    if (dialogs.length) {
      const top = dialogs[dialogs.length - 1];
      if (top === dialog) closeDialog();
      else top.close();
      return true;
    }
    if (!game) return false;
    const trophies = document.querySelector(game.list);
    if (isVisible(trophies)) {
      trophies.previousElementSibling.querySelector(".aoh-trophy-close").click();
      return true;
    }
    if (isVisible(document.querySelector(".daily-reward"))) {
      window.ArcadeDailyRewards?.closePanel();
      document.querySelector(".daily-reward-trigger")?.focus();
      return true;
    }
    for (const [panel, close] of cabinetPanels[gameId] || []) {
      if (isVisible(document.querySelector(panel))) {
        document.querySelector(close).click();
        return true;
      }
    }
    const back = document.querySelector(".aoh-menu-expanded > .aoh-menu-back");
    if (!isVisible(back)) return false;
    back.click();
    return true;
  }
  function chooseMode(play, updateLabel) {
    const modes = cabinetControls.modes;
    openDialog("Choose mode");
    const options = element("div", undefined, "aoh-mode-options");
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", "Game modes");
    const back = button("Back", closeDialog);
    const actions = element("div", undefined, "aoh-actions aoh-mode-actions");
    const playMode = button("Play", () => { closeDialog(); play(); }, "aoh-primary");
    const controls = modes.options.map(([id, name, description]) => {
      const choice = button(undefined, () => {
        modes.select(id);
        sync();
        updateLabel();
      });
      choice.append(element("strong", name), element("span", description));
      options.append(choice);
      return choice;
    });
    function sync() {
      modes.options.forEach(([id], index) => controls[index].setAttribute("aria-pressed", String(id === modes.current())));
      playMode.textContent = "Play · " + cabinetControls.label();
    }
    sync();
    content.append(back, options);
    const pactPicker = ["blood-tunnel", "hell-climb"].includes(gameId) && document.querySelector(game.mount + " .mode-foldout");
    if (pactPicker) {
      const marker = document.createComment("Pact picker");
      pactPicker.before(marker);
      content.append(pactPicker);
      restoreDialogContent = () => marker.replaceWith(pactPicker);
    }
    actions.append(playMode);
    content.append(actions);
    back.focus({ preventScroll: true });
  }
  function showTitleTrophies(trigger) {
    const list = document.querySelector(game.list);
    const tools = list.previousElementSibling;
    const featured = tools.previousElementSibling;
    const [close, open] = trophyControls[gameId];
    document.querySelector(open.split(",")[0]).click();
    openDialog("Trophies");
    const marker = document.createComment("Trophy list");
    featured.before(marker);
    content.append(featured, tools, list);
    restoreDialogContent = () => {
      marker.replaceWith(featured, tools, list);
      document.querySelector(close).click();
      trigger.focus({ preventScroll: true });
    };
    tools.querySelector(".aoh-trophy-close").focus();
  }
  function settings() {
    openDialog("Arcade settings");
    content.append(element("p", "These preferences apply to all eight cabinets. Each game's own sound and control options still apply."));
    const status = element("p", "", "aoh-status"); status.setAttribute("role", "status");
    const fields = [["effects", "Sound effects"], ["music", "Music"], ["vibration", "Vibration"], ["reduceMotion", "Reduced motion"], ["reduceFlashes", "Reduced flashes"]];
    if(!game || gameId === "horror-snake") fields.push(["shortSwipe","Serpent Sin · Short swipes"],["hidePad","Serpent Sin · Swipe only"]);
    fields.push(["largeButtons", "Large touch buttons"], ["dimControls","Translucent touch buttons"], ["vivid","High contrast playfield"]);
    if (!game || ["bone-breaker", "void-invaders", "blood-tunnel", "undead-arena", "hell-climb"].includes(gameId)) fields.push(["swapSides", "Actions on the left"]);
    for (const [name, title] of fields) {
      const label = element("label", title), input = element("input");
      input.type = "checkbox"; input.checked = preferences[name]; input.dataset.aohPreference = name;
      input.addEventListener("change", () => { try { updatePreferences({ [name]: input.checked }); status.textContent = "Preferences saved."; } catch (error) { input.checked = preferences[name]; status.textContent = error.message; } });
      label.append(input); content.append(label);
    }
    for (const [name, title] of volumeFields) {
      const label = element("label", title);
      const slider = element("input");
      const value = element("output", Math.round(preferences[name] * 100) + "%");
      slider.type = "range";
      slider.min = "0";
      slider.max = "100";
      slider.value = String(Math.round(preferences[name] * 100));
      slider.dataset.aohPreference = name;
      value.dataset.aohVolume = name;
      slider.setAttribute("aria-label", title);
      slider.addEventListener("input", () => {
        try { updatePreferences({ [name]: Number(slider.value) / 100 }); }
        catch (error) { slider.value = String(Math.round(preferences[name] * 100)); status.textContent = error.message; }
      });
      label.append(slider, value);
      content.append(label);
    }
    content.append(element("p", "Your device's reduced-motion preference is also respected. Reduced flashes suppresses full-screen flashes; gameplay warning markers remain visible."));
    content.append(status);
    if (game) {
      renderKeySettings(status);
      const cabinetOptions = {
        "blood-tunnel": ["#sound-toggle"],
        "bone-breaker": ["#title-sound-toggle", "#bone-control-mode", "#auto-launch"],
        "flappy-bat": ["#btn-sound", "#btn-music", "#btn-effects", "#btn-tap-flash"],
        "graveyard-crossing": ["#soundToggle"],
        "hell-climb": ["#menuMuteBtn", "#menuMusicBtn", "#menuTiltBtn"],
        "horror-snake": ["#menuSoundBtn", "#motionBtn"],
        "undead-arena": ["#titleSoundToggle", "#titleAutoAimToggle", "#titleAutoFireToggle", "#titleTouchMode"],
        "void-invaders": ["#sound-toggle", "#music-toggle", "#autofire-toggle"]
      };
      const options = element("div", undefined, "aoh-actions");
      const optionControls = [];
      for (const selector of cabinetOptions[gameId]) {
        const original = document.querySelector(selector);
        if (!original) continue;
        const control = button(original.textContent, () => {
          original.click();
          sync();
        });
        function sync() {
          control.textContent = original.textContent;
          control.disabled = original.disabled;
          control.title = original.title;
          if (original.hasAttribute("aria-pressed")) control.setAttribute("aria-pressed", original.getAttribute("aria-pressed"));
        }
        sync();
        optionControls.push(sync);
        options.append(control);
      }
      const syncOptions = () => optionControls.forEach(sync => sync());
      listeners.add(syncOptions);
      dialog.addEventListener("close", () => listeners.delete(syncOptions), { once: true });
      content.append(element("h3", "Cabinet controls"), options);
    }
    if (game && document.body.classList.contains("aoh-playing")) {
      const details = ["#runGoal", "#runPact", "#run-goal", "#run-pact", "#ritualName", "#ritualGoal", "#modifierLabel", "#modifierText", "#riteLabel", "#riteText", "#bounty"];
      const lines = details.map(selector => document.querySelector(selector)?.textContent.trim()).filter(Boolean);
      if (lines.length) content.append(element("h3", "Current run"), element("p", lines.join("\n"), "aoh-run-details"));
    }
    if (!game) saveTools(content, status);
    else content.append(element("p", "Save export, import, and game reset are available from Settings in the arcade hub."));
    const actions = element("div", undefined, "aoh-actions");
    actions.append(button("Done", closeDialog, "aoh-primary")); content.append(actions);
    content.querySelector("input")?.focus({ preventScroll: true });
  }
  function saveTools(parent, status) {
    const section = element("details"), heading = element("summary", "Save backups and reset"); section.append(heading);
    section.append(element("p", "Export a backup before changing devices or uninstalling. Import replaces local progress and preferences. A previous save is retained on this device so you can undo the last import or reset."));
    const actions = element("div", undefined, "aoh-actions");
    const undo = button("Undo last import/reset", () => run(() => window.ArcadeSave.undo(localStorage), "Previous save restored."));
    try { undo.disabled = !localStorage.getItem(window.ArcadeSave.rollbackKey); } catch { undo.disabled = true; }
    function run(action, message) {
      try {
        action();
        preferences = readPreferences();
        applyPreferences();
        window.dispatchEvent(new Event("arcade-save-changed"));
        status.textContent = message;
        undo.disabled = !localStorage.getItem(window.ArcadeSave.rollbackKey);
      }
      catch (error) { status.textContent = "No change completed: " + error.message; }
    }
      const exportButton = button("Export backup", async () => {
        exportButton.disabled = true;
      try {
        const data = window.ArcadeSave.snapshot(localStorage);
          const json = JSON.stringify(data, null, 2);
          const filename = "ArcadeOfHorror-save-" + new Date().toISOString().slice(0, 10) + ".json";
          if (window.Capacitor?.isNativePlatform()) {
            if (!window.Capacitor.isPluginAvailable("ArcadeSave")) throw new Error("Native export is unavailable in this app version.");
            const plugin = window.Capacitor.Plugins.ArcadeSave || window.Capacitor.registerPlugin("ArcadeSave");
            const result = await plugin.exportSave({ json, filename });
            status.textContent = result.saved ? "Backup saved. Keep the JSON file somewhere safe." : "Export canceled. Your progress is unchanged.";
            return;
          }
          const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
          const link = element("a"); link.href = url; link.download = filename;
        document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
        status.textContent = "Backup prepared. Keep the downloaded JSON file somewhere safe.";
        } catch (error) { status.textContent = "Backup failed: " + error.message; }
        finally { exportButton.disabled = false; }
      });
      actions.append(exportButton, undo);
    section.append(actions);
    const fileLabel = element("label", "Choose backup to import"), file = element("input");
    file.type = "file"; file.accept = ".json,application/json"; fileLabel.append(file); section.append(fileLabel);
    let pending = null, importRequest = 0;
    const importButton = button("Replace progress from backup", () => {
      if (!pending) return;
      run(() => window.ArcadeSave.restore(localStorage, pending), "Backup imported. Undo is available until the next import or reset.");
      pending = null; importButton.disabled = true; file.value = "";
    });
    importButton.disabled = true;
    file.addEventListener("change", async () => {
      const request = ++importRequest;
      pending = null; importButton.disabled = true;
      const selected = file.files?.[0]; if (!selected) return;
      try {
        if (selected.size > 1000000) throw new Error("Choose a backup smaller than 1 MB.");
        const parsed = JSON.parse(await selected.text());
        if (request !== importRequest) return;
        const data = window.ArcadeSave.validate(parsed);
        pending = parsed; importButton.disabled = false;
        status.textContent = "Backup checked: " + Object.keys(data).length + " save entries. Select Replace progress from backup to confirm replacement of your local saves and preferences.";
      } catch (error) { if (request === importRequest) status.textContent = "Import rejected: " + error.message; }
    });
    section.append(importButton, element("h3", "Reset one cabinet"));
    const select = element("select"); select.setAttribute("aria-label", "Cabinet to reset");
    select.append(element("option", "Choose a cabinet")); select.firstChild.value = "";
    for (const [id, config] of Object.entries(games)) { const option = element("option", config.name); option.value = id; select.append(option); }
    section.append(select);
    let reviewing = "";
    const reset = button("Review cabinet reset", () => {
      const id = select.value; if (!Object.hasOwn(games, id)) { status.textContent = "Choose a cabinet first."; return; }
      if (reviewing !== id) {
        reviewing = id; reset.textContent = "Confirm reset: " + games[id].name;
        status.textContent = "This clears only " + games[id].name + " scores, trophies, upgrades, cabinet preferences, and daily rewards. Other cabinets and shared settings stay saved. Select Confirm reset to continue.";
        return;
      }
      run(() => window.ArcadeSave.resetGame(localStorage, id), games[id].name + " reset. Undo is available.");
      reviewing = ""; reset.textContent = "Review cabinet reset";
    });
    select.addEventListener("change", () => { reviewing = ""; reset.textContent = "Review cabinet reset"; });
    section.append(reset); parent.append(section);
  }
  function nextGoals(list) {
    const rows = new Map(Array.from(list?.children || [], row => [row.dataset.aohGoal, row]));
    let ids = goalOrder[gameId];
    if (gameId === "horror-snake" && cabinetControls?.label() === "Classic") {
      ids = ids.filter(id => ["first_feed", "brain_10", "brain_25"].includes(id));
    }
    if (gameId === "void-invaders" && cabinetControls?.label() === "Endless Rift") {
      ids = ids.filter(id => id !== "wave-six");
    }
    return ids.map(id => rows.get(id)).filter(row => row?.dataset.aohEarned === "false").slice(0, 3);
  }
  let restoreRetry;
  function showResult({ reason, value, best, label = "Score", goal = "Beat your personal best." }) {
    const [mount, retry, legacy] = resultLayouts[gameId];
    const panel = document.querySelector(mount);
    if (!panel) return;
    const repeated = !!panel.querySelector(".aoh-run-result");
    clearResult();
    const current = Math.floor(value); if(stage && gameId==="hell-climb") advance(current);
    const previous = Math.floor(best);
    const format = number => number.toLocaleString();
    const comparison = current > previous
      ? (previous > 0 ? format(current - previous) + " above your previous best" : "New personal best")
      : current < previous ? format(previous - current) + " short of your best" : current > 0 ? "Best matched" : "";
    const result = element("section", undefined, "aoh-run-result");
    result.setAttribute("aria-label", "Run summary");
    const metrics = element("p", undefined, "aoh-result-metrics");
    metrics.append(element("strong", label + " " + format(current)), element("span", "Best " + format(Math.max(previous, current))));
    const recommended = nextGoals(document.querySelector(game.list))[0];
    const target = element("p", undefined, "aoh-result-goal");
    target.append(element("strong", "Next goal"), document.createTextNode(recommended?.dataset.aohGoalText || goal));
    result.append(element("p", reason, "aoh-result-reason"), metrics);
    if (comparison) result.append(element("p", comparison));
    if (!repeated) {
      try { window.parent.arcadeHall?.finish(gameId,current,result,objective,extra); settled=true; } catch {}
    }
    if(stage){
      const done=button("Return to arcade",()=>window.parent.arcadeHall.home());
      result.append(element("p","Gauntlet · Cabinet saves unchanged"),done);
    } else result.append(target);
    const tryAgain = panel.querySelector(retry);
    if(stage && tryAgain){tryAgain.hidden=true;tryAgain.style.setProperty("display","none","important")}
    if (tryAgain && !stage) {
      const marker = document.createComment("Retry");
      tryAgain.before(marker);
      tryAgain.classList.add("aoh-result-retry");
      result.append(tryAgain);
      restoreRetry = () => {
        marker.replaceWith(tryAgain);
        tryAgain.classList.remove("aoh-result-retry");
      };
    }
    if(!stage){
      const details=panel.querySelectorAll("#run-daily,#run-medal,#run-rank,#run-summary,#final-recap");
      if(details.length){
        panel.classList.remove("show-stats");
        const toggle=button("Run details",()=>{
          const open=panel.classList.toggle("show-stats");
          toggle.textContent=open?"Hide details":"Run details";toggle.setAttribute("aria-expanded",String(open));
        });
        toggle.setAttribute("aria-expanded","false");
        result.append(toggle);
      }
    }
    panel.firstElementChild.after(result);
    panel.classList.add("aoh-result-panel");
    if (legacy) {
      for (const control of panel.querySelectorAll(legacy)) {
        (control.matches("span") ? control.parentElement : control).classList.add("aoh-result-legacy");
      }
    }
  }
  function clearResult() {
    const panel = document.querySelector(resultLayouts[gameId]?.[0] || ".aoh-result-panel");
    if (!panel?.classList.contains("aoh-result-panel")) return;
    restoreRetry?.();
    restoreRetry = null;
    panel.classList.remove("aoh-result-panel");
    panel.querySelector(".aoh-run-result")?.remove();
  }
  function enhanceTrophies(list) {
    if (!list) return;
    const tools = element("div", undefined, "aoh-trophy-tools");
    const featured = element("section", undefined, "aoh-featured-goals");
    const recommendations = element("ol");
    featured.append(element("h3", "Next goals"), recommendations);
    tools.setAttribute("role", "group"); tools.setAttribute("aria-label", "Trophy filters and close");
    const output = element("output"); output.setAttribute("aria-live", "polite");
    let filter = "all";
    const filters = [["all", "All"], ["unearned", "Unearned"], ["earned", "Earned"], ["closest", "Near completion"]];
    function apply() {
      const rows = Array.from(list.children).filter(row => row.hasAttribute("data-aoh-earned"));
      const recommended = nextGoals(list);
      featured.hidden = recommended.length === 0;
      recommendations.replaceChildren(...recommended.map(row => {
        const item = element("li", row.dataset.aohGoalText);
        const progress = row.querySelector("progress");
        if (progress?.value > 0) item.append(element("small", progress.value.toLocaleString() + " / " + progress.max.toLocaleString()));
        return item;
      }));
      rows.forEach((row, index) => { if (!row.hasAttribute("data-aoh-order")) row.dataset.aohOrder = String(index); });
      let shown = 0;
      for (const row of rows) {
        const earned = row.dataset.aohEarned === "true";
        const ratio = Number(row.dataset.aohRatio || 0);
        const visible = filter === "all" || (filter === "earned" ? earned : filter === "unearned" ? !earned : !earned && ratio > 0);
        row.hidden = !visible; if (visible) shown++;
      }
      const sorted = [...rows].sort((a, b) => filter === "closest" ? Number(b.dataset.aohRatio || 0) - Number(a.dataset.aohRatio || 0) || Number(a.dataset.aohOrder) - Number(b.dataset.aohOrder) : Number(a.dataset.aohOrder) - Number(b.dataset.aohOrder));
      if (sorted.some((row, index) => row !== rows[index])) list.replaceChildren(...sorted);
      output.textContent = shown ? shown + " of " + rows.length + " trophies shown" : filter === "closest" ? "No tracked progress yet. Start a run or choose All to browse the goals." : "No trophies in this filter yet.";
      tools.querySelectorAll("button[data-filter]").forEach(control => control.setAttribute("aria-pressed", String(control.dataset.filter === filter)));
    }
    for (const [id, title] of filters) { const control = button(title, () => { filter = id; apply(); }); control.dataset.filter = id; tools.append(control); }
    function closeTrophies() {
      if (dialog.contains(list)) { closeDialog(); return; }
      const controls = trophyControls[gameId];
      document.querySelector(controls[0])?.click();
      Array.from(document.querySelectorAll(controls[1])).find(control => control.getClientRects().length)?.focus({ preventScroll: true });
    }
    tools.prepend(button("Back", closeTrophies, "aoh-trophy-close"));
    tools.append(output); list.before(featured, tools);
    new MutationObserver(apply).observe(list, { childList: true }); apply();
  }
  function fitGameplay() {
    const layouts = {
      "blood-tunnel": { title: "#title-screen", hud: ".hud", controls: ".mobile-controls", split: true },
      "bone-breaker": { title: "#title-screen", hud: ".hud", controls: "#bone-button-controls", touchAction: "#soulfire" },
      "flappy-bat": { title: "#menu", hud: ".hud", touchAction: "#dive" },
      "graveyard-crossing": { title: "#quickMenu", hud: ".utility-actions", controls: ".touch-controls", side: true },
      "hell-climb": { title: "#mainMenu", hud: ".hud", controls: ".mobile-controls" },
      "horror-snake": { title: "#overlay.title-screen", hud: ".hud", controls: ".mobile-controls", side: true },
      "undead-arena": { title: "#titleScreen", hud: ".hud", controls: ".touch-controls", arena: true },
      "void-invaders": { title: "#title-screen", hud: ".hud", controls: ".mobile-controls", split: true }
    };
    const layout = layouts[gameId];
    const canvas = document.querySelector(gameId === "horror-snake" || gameId === "graveyard-crossing" ? "#gameCanvas" : "#game");
    const hud = document.querySelector(layout.hud);
    const controls = layout.controls && document.querySelector(layout.controls);
    const touchAction = layout.touchAction && document.querySelector(layout.touchAction);
    const touchActionHome = touchAction?.parentElement;
    if (!canvas || !hud) return;
    document.body.dataset.aohGame = gameId;
    canvas.classList.add("aoh-fit-canvas");
    hud.classList.add("aoh-fit-hud");
    controls?.classList.add("aoh-fit-controls");
    for (let parent = canvas.parentElement; parent && parent !== document.body; parent = parent.parentElement) parent.classList.add("aoh-fit-parent");
    const runSettings = button("Settings", () => {
      const openedAt = backgroundCount;
      const resume = cabinetControls && !cabinetControls.paused() && cabinetControls.active();
      if (resume) cabinetControls.pause(true);
      settings();
      dialog.addEventListener("close", () => {
        if (resume && openedAt === backgroundCount && !dialog.open && !document.hidden && cabinetControls.active()) cabinetControls.pause(false);
      }, { once: true });
    }, "aoh-run-settings");
    document.body.append(runSettings);
    let scheduled = false;
    let pauseSeen = false;
    const pauseActions = document.querySelector(pausePanels[gameId]);
    const legend = element("aside", undefined, "hall-legend");
    document.body.append(legend);
    const keyHint = element("p", "", "aoh-key-hint");
    pauseActions.append(keyHint);
    const setClass = (name, enabled) => {
      if (document.body.classList.contains(name) !== enabled) document.body.classList.toggle(name, enabled);
    };
    const setSize = (name, value) => {
      const next = Math.round(value) + "px";
      if (document.body.style.getPropertyValue(name) !== next) document.body.style.setProperty(name, next);
    };
    function fit() {
      scheduled = false;
      const title = document.querySelector(layout.title);
      const playing = !title || !title.getClientRects().length || getComputedStyle(title).visibility === "hidden";
      setClass("aoh-playing", playing);
      const touch = matchMedia("(pointer: coarse)").matches || (navigator.maxTouchPoints > 0 && !matchMedia("(hover: hover) and (pointer: fine)").matches);
      const width = document.documentElement.clientWidth;
      const height = Math.round(window.visualViewport?.height || innerHeight);
      const landscape = width > height;
      setClass("aoh-touch", touch);
      setClass("aoh-landscape", landscape);
      if (touchAction) {
        const parent = touch && playing ? document.body : touchActionHome;
        if (touchAction.parentElement !== parent) parent.append(touchAction);
      }
      const showSettings = playing && Boolean(cabinetControls?.active());
      if(stage && showSettings && !started) advance(0);
      if(stage && settled && showSettings && !document.querySelector(".aoh-run-result")){window.parent.arcadeHall.home();return;}
      setClass("run-live",showSettings);
      setClass("run-paused",showSettings && cabinetControls.paused());
      if (runSettings.hidden === showSettings) runSettings.hidden = !showSettings;
      const paused = playing && showSettings && cabinetControls.paused() && isVisible(pauseActions);
      if (keyHint.hidden !== (!paused || touch)) keyHint.hidden = !paused || touch;
      if (!keyHint.hidden) {
        const hint = actionKeys().map(([action, code]) => `${action} (${keyName(bindings[code] || code)})`).join(" · ");
        if (keyHint.textContent !== hint) keyHint.textContent = hint;
      }
      if (paused && !pauseSeen && !dialog.open && !isVisible(document.querySelector(game.list))) {
        [...pauseActions.querySelectorAll("button")].find(control => isVisible(control) && control.textContent.trim() === "Resume")?.focus();
      } else if (!paused && pauseSeen && playing && pauseActions?.contains(document.activeElement)) {
        focusGame();
      }
      pauseSeen = paused;
      if (!playing) return;
      window.ArcadeDailyRewards?.closePanel();
      const sideHud = layout.arena && touch && width>=760 && height>=310 && landscape && !preferences.largeButtons;
      setClass("arena-rails",!!sideHud);
      const top = sideHud?5:Math.max(48, hud.getBoundingClientRect().bottom + 4);
      let left = 5, right = 5, bottom = 4;
      if (controls && !controls.hidden && !(preferences.hidePad && gameId === "horror-snake") && (touch || isVisible(controls))) {
        if (landscape && gameId === "hell-climb" && touch && width >= 620) { bottom=controls.getBoundingClientRect().height+8; }
        else if (landscape && layout.arena && touch) { left = right = preferences.largeButtons ? 184 : 152; }
        else if (landscape && layout.split && touch) { left = right = 124; }
        else if (landscape && layout.side) left = preferences.largeButtons ? 194 : 174;
        else bottom = controls.getBoundingClientRect().height + 8;
      }
      if (touchAction && touch) {
        if (landscape) left = right = 92;
        else bottom += touchAction.getBoundingClientRect().height + 8;
      }
      const availableWidth = Math.max(1, width - left - right);
      const availableHeight = Math.max(1, height - top - bottom);
      const ratio = canvas.width / canvas.height;
      const canvasHeight = Math.min(availableHeight, availableWidth / ratio);
      const canvasWidth = canvasHeight * ratio;
      const showLegend = !touch && width - canvasWidth > 434 && height > 480;
      legend.hidden = !showLegend;
      if(showLegend){
        const text = actionKeys().map(([action, code]) => action+"  ·  "+keyName(bindings[code] || code)).join("\n");
        if(legend.textContent !== text) legend.textContent = text;
      }
      setSize("--aoh-canvas-width", canvasWidth);
      setSize("--aoh-canvas-height", canvasHeight);
      setSize("--aoh-canvas-left", left + (availableWidth - canvasWidth) / 2);
      setSize("--aoh-canvas-top", top + (availableHeight - canvasHeight) / 2);
      setSize("--aoh-hud-bottom", top);
    }
    function schedule() {
      if (!scheduled) { scheduled = true; requestAnimationFrame(fit); }
    }
    new MutationObserver(schedule).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["hidden", "class", "aria-hidden"] });
    const resize = new ResizeObserver(schedule);
    resize.observe(hud);
    if (controls) resize.observe(controls);
    if (touchAction) resize.observe(touchAction);
    window.addEventListener("resize", schedule);
    window.ArcadeUX.onPreferences(schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    document.addEventListener("click", schedule);
    document.addEventListener("keyup", schedule);
    fit();
  }

  function simplifyMenu() {
    const mount = document.querySelector(gameId === "horror-snake" ? "#overlay .overlay-card" : game.mount);
    const start = document.querySelector(game.start);
    if (!mount || !start) return;
    if (gameId === "void-invaders") {
      for (const selector of [".title-stats", "#controls-card", "#trophies-card"]) mount.append(document.querySelector("#title-screen " + selector));
    }
    const artwork = { "blood-tunnel": "Assets/mainbackground.webp", "bone-breaker": "Assets/titlecard.webp", "flappy-bat": "assets/titlescreen.webp" }[gameId] || "assets/titlecard.webp";
    const art = element("img", undefined, "aoh-menu-art");
    art.src = artwork; art.alt = "";
    const home = element("div", undefined, "aoh-menu-home");
    home.append(element("h1", game.name));
    const play = () => { start.click(); focusGame(); };
    titlePlay = button("Play", play, "aoh-primary");
    const modeLabel = element("p", undefined, "aoh-mode-label");
    function updatePlayLabel() {
      const label = cabinetControls?.label?.() || "";
      if (modeLabel.textContent !== label) modeLabel.textContent = label;
    }
    document.addEventListener("click", () => queueMicrotask(updatePlayLabel));
    updatePlayLabel();
    const more = button("Extras", () => {
      mount.classList.add("aoh-menu-expanded"); mount.scrollTop = 0; back.focus({ preventScroll: true });
    });
    const help = button("How to play", guide);
    const preferences = button("Settings", settings);
    const trophies = button("Trophies", () => showTitleTrophies(trophies));
    const links = element("div", undefined, "aoh-menu-links");
    if (cabinetControls?.modes) links.append(button("Change mode", () => chooseMode(play, updatePlayLabel)));
    links.append(trophies, help, more, preferences);
    const brief = element("p", game.name, "hall-brief");
    try { brief.textContent = window.parent.arcadeHall?.brief(gameId) || ""; } catch { brief.textContent=""; }
    if(stage){
      links.replaceChildren(help,preferences);
      document.body.classList.add("stage-run");
    }
    home.append(brief,titlePlay, modeLabel, links);
    const back = button("Back", () => {
      window.ArcadeDailyRewards?.closePanel();
      mount.classList.remove("aoh-menu-expanded"); mount.scrollTop = 0; more.focus({ preventScroll: true });
    }, "aoh-menu-back");
    const duplicates = game.start + ", " + trophyControls[gameId][1].split(",")[0] + ", .mode-foldout, #controls-toggle, #mode-toggle, #menuModeBtn";
    mount.querySelectorAll(duplicates).forEach(control => { control.dataset.aohTitleDuplicate = ""; });
    mount.querySelectorAll("details").forEach(details => {
      if (details.querySelector("summary")?.textContent.trim().toLowerCase() === "instructions") details.dataset.aohTitleDuplicate = "";
    });
    const pauseHelp = button("How to play", guide, "aoh-pause-help");
    if(window.parent!==window && window.parent.arcadeHall){
      const leave=button("Exit to arcade",()=>window.ArcadeUX.confirmExit(window.parent.arcadeHall.home),"aoh-pause-help leave-cabinet");
      document.querySelector(pausePanels[gameId])?.append(leave);
    }
    const pauseGroup=document.querySelector(pausePanels[gameId]);
    pauseGroup?.classList.add("pause-group");
    pauseGroup?.append(pauseHelp);
    mount.prepend(back); mount.append(art, home);
    // Serpent Sin reuses its overlay for pause, mutations, and results.
    // Apply the title layout only while its actual title state is active.
    const sync = () => {
      const title = gameId !== "horror-snake" || mount.parentElement.classList.contains("title-screen");
      mount.classList.toggle("aoh-menu-surface", title);
      if (!title) mount.classList.remove("aoh-menu-expanded");
    };
    sync();
    if (gameId === "horror-snake") new MutationObserver(sync).observe(mount.parentElement, { attributes: true, attributeFilter: ["class"] });
  }
  document.addEventListener("DOMContentLoaded", () => {
    dialog = element("dialog", undefined, "aoh-dialog"); dialog.id = "aoh-dialog"; dialog.setAttribute("aria-labelledby", "aoh-dialog-title");
    content = element("div"); dialog.append(content); document.body.append(dialog);
    dialog.addEventListener("cancel", event => { event.preventDefault(); closeDialog(); });
    dialog.addEventListener("keydown", event => event.stopPropagation());
    dialog.addEventListener("keyup", event => event.stopPropagation());
    const mount = document.querySelector(game?.mount || ".hero-actions");
    if (mount) {
      const tools = element("div", undefined, game ? "aoh-tools" : "aoh-tools aoh-lobby-tools");
      if (!game) tools.append(button("Arcade settings", settings));
      const daily = game && document.querySelector(".daily-reward-trigger");
      if (daily) tools.append(daily);
      mount.append(tools);
    }
    if (game) {
      const backgroundPause = () => {
        backgroundCount++;
        if (cabinetControls?.active() && !cabinetControls.paused()) cabinetControls.pause(true);
      };
      window.addEventListener("pagehide", backgroundPause);
      document.addEventListener("visibilitychange", () => { if (document.hidden) backgroundPause(); });
      window.addEventListener("pagehide",abandon);
      if(stage){
        window.addEventListener("keydown",e=>{
          if(settled && !e.target.closest?.(".aoh-run-result") && ["Space","Enter","KeyR"].includes(e.code)){e.preventDefault();e.stopImmediatePropagation()}
        },true);
      }
      let approved=false;
      window.addEventListener("click",e=>{
        const control=e.target.closest?.("button");
        if(!control || approved || dialog.open) return;
        const action=control.innerText.trim();
        if(!/^(retry|restart|main menu|quit|return to menu|new run|play again)$/i.test(action)) return;
        if(stage && settled){e.preventDefault();e.stopImmediatePropagation();window.parent.arcadeHall.home();return}
        if(!window.ArcadeUX.inProgress()) return;
        e.preventDefault(); e.stopImmediatePropagation();
        const retry=/retry|restart|new run/i.test(action);
        window.ArcadeUX.confirmExit(()=>{
          if(stage) return window.parent.arcadeHall.home();
          approved=true;try{control.click()}finally{approved=false}
        },retry && !stage);
      },true);
      window.addEventListener("keydown",e=>{
        if(dialog.open || !window.ArcadeUX.inProgress() || e.ctrlKey||e.altKey||e.metaKey) return;
        if((e.code==="KeyR" || (gameId==="flappy-bat" && e.code==="KeyM")) && !Object.values(bindings).includes(e.code)){
          e.preventDefault();e.stopImmediatePropagation();
          if(!cabinetControls.paused()) cabinetControls.pause(true);
        }
      },true);
      simplifyMenu();
      fitGameplay();
      enhanceTrophies(document.querySelector(game.list));
      if (window !== window.top && location.origin !== "null") {
        window.parent.postMessage({ type: "arcade-cabinet-ready", cabinet: gameId }, location.origin);
      }
      if (window === window.top) focusPlay();
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !event.repeat && closeTopLayer()) {
          event.preventDefault(); event.stopImmediatePropagation();
        }
      }, true);
    }
  });
})();
