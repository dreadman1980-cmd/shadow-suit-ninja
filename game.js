/* ============================================================================
   SHADOW SUIT: ROOFTOP BLADE
   4-Chapter Side-Scrolling Storyline 2D Mobile & Desktop Ninja Action Game
   Starring M.Wilder & Valeena
   ============================================================================ */
(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const hpFillEl = document.getElementById("hp-fill");
  const chiFillEl = document.getElementById("chi-fill");
  const waveBadgeEl = document.getElementById("wave-badge");
  const scoreReadoutEl = document.getElementById("score-readout");
  const stageTrackFillEl = document.getElementById("stage-track-fill");
  const comboBoxEl = document.getElementById("combo-box");
  const comboCountEl = document.getElementById("combo-count");
  const comboMoveEl = document.getElementById("combo-move");

  const bossHudEl = document.getElementById("boss-hud");
  const bossTitleEl = document.getElementById("boss-title");
  const bossHpTextEl = document.getElementById("boss-hp-text");
  const bossFillEl = document.getElementById("boss-fill");

  const waveBannerEl = document.getElementById("wave-banner");
  const waveBannerTitleEl = document.getElementById("wave-banner-title");
  const waveBannerSubEl = document.getElementById("wave-banner-sub");
  const goIndicatorEl = document.getElementById("go-indicator");

  const btnComms = document.getElementById("btn-comms");
  const commsToastEl = document.getElementById("comms-toast");
  const commsToastImg = document.getElementById("comms-toast-img");
  const commsToastSpeakerEl = document.getElementById("comms-toast-speaker");
  const commsToastTextEl = document.getElementById("comms-toast-text");

  const dialogueOverlay = document.getElementById("dialogue-overlay");
  const dialogueCard = document.getElementById("dialogue-card");
  const dialoguePortraitImg = document.getElementById("dialogue-portrait-img");
  const dialogueSpeakerEl = document.getElementById("dialogue-speaker");
  const dialogueChannelEl = document.getElementById("dialogue-channel");
  const dialogueProgressEl = document.getElementById("dialogue-progress");
  const dialogueTextEl = document.getElementById("dialogue-text");
  const btnDialogueSkip = document.getElementById("btn-dialogue-skip");

  const overlaySplash = document.getElementById("overlay-splash");
  const overlayCharacter = document.getElementById("overlay-character");
  const overlayTitle = document.getElementById("overlay-title");
  const overlayPause = document.getElementById("overlay-pause");
  const overlayStageClear = document.getElementById("overlay-stageclear");
  const overlayGameOver = document.getElementById("overlay-gameover");

  const charHeroStageEl = document.getElementById("char-hero-stage");
  const charPoseBadgeEl = document.getElementById("char-pose-badge");
  const charHpBadgeEl = document.getElementById("char-hp-badge");
  const charFullbodyImg = document.getElementById("char-fullbody-img");
  const charShieldFxEl = document.getElementById("char-shield-fx");
  const charWeaponCardEl = document.getElementById("char-weapon-card");
  const charWeaponIconEl = document.getElementById("char-weapon-icon");
  const charWeaponNameEl = document.getElementById("char-weapon-name");
  const charWeaponPerkEl = document.getElementById("char-weapon-perk");
  const charNameEl = document.getElementById("char-name");
  const charRoleEl = document.getElementById("char-role");
  const charBioEl = document.getElementById("char-bio");
  const charStatsGridEl = document.getElementById("char-stats-grid");
  const charSkillsListEl = document.getElementById("char-skills-list");
  const charRosterStripEl = document.getElementById("char-roster-strip");
  const btnCharToStages = document.getElementById("btn-char-to-stages");
  const btnCharPlay = document.getElementById("btn-char-play");
  const tabCharFighters = document.getElementById("tab-char-fighters");
  const tabCharStages = document.getElementById("tab-char-stages");
  const tabStagesFighters = document.getElementById("tab-stages-fighters");
  const tabStagesChapters = document.getElementById("tab-stages-chapters");
  const btnOpenCharScreen = document.getElementById("btn-open-char-screen");
  const btnFightersPause = document.getElementById("btn-fighters-pause");

  const fighterGridEl = document.getElementById("fighter-grid");
  const fighterActiveLabelEl = document.getElementById("fighter-active-label");
  const fighterComboTipEl = document.getElementById("fighter-combo-tip");
  const hudAvatarImg = document.getElementById("hud-avatar-img");
  const stageGridEl = document.getElementById("stage-grid");
  const campaignProgressEl = document.getElementById("campaign-progress");
  const titleBestScoreEl = document.getElementById("title-best-score");
  const titleBestWaveEl = document.getElementById("title-best-wave");
  const pauseStageLabelEl = document.getElementById("pause-stage-label");

  const scKickerEl = document.getElementById("sc-kicker");
  const scTitleEl = document.getElementById("sc-title");
  const scScoreEl = document.getElementById("sc-score");
  const scKillsEl = document.getElementById("sc-kills");
  const scComboEl = document.getElementById("sc-combo");
  const scRankEl = document.getElementById("sc-rank");
  const scRankDescEl = document.getElementById("sc-rank-desc");

  const goStageLabelEl = document.getElementById("go-stage-label");
  const goScoreEl = document.getElementById("go-score");
  const goWaveEl = document.getElementById("go-wave");
  const goKillsEl = document.getElementById("go-kills");
  const goRankEl = document.getElementById("go-rank");
  const goRankDescEl = document.getElementById("go-rank-desc");

  const touchControlsEl = document.getElementById("touch-controls");
  const kbHintEl = document.getElementById("kb-hint");
  const dpadZone = document.getElementById("dpad-zone");
  const btnUp = document.getElementById("btn-up");
  const btnDown = document.getElementById("btn-down");
  const btnLeft = document.getElementById("btn-left");
  const btnRight = document.getElementById("btn-right");
  const btnJump = document.getElementById("btn-jump");
  const btnSlash = document.getElementById("btn-slash");
  const btnStar = document.getElementById("btn-star");
  const btnStarLabel = btnStar ? btnStar.querySelector("span") : null;
  const btnDash = document.getElementById("btn-dash");
  const btnBlock = document.getElementById("btn-block");

  const btnStart = document.getElementById("btn-start");
  const btnResume = document.getElementById("btn-resume");
  const btnRestartPause = document.getElementById("btn-restart-pause");
  const btnStagesPause = document.getElementById("btn-stages-pause");
  const btnNextStage = document.getElementById("btn-next-stage");
  const btnReplayClear = document.getElementById("btn-replay-clear");
  const btnStagesClear = document.getElementById("btn-stages-clear");
  const btnRetry = document.getElementById("btn-retry");
  const btnStagesGameOver = document.getElementById("btn-stages-gameover");
  const btnPause = document.getElementById("btn-pause");
  const btnMute = document.getElementById("btn-mute");
  const btnTouchToggle = document.getElementById("btn-touch-toggle");
  const iconSoundOn = document.getElementById("icon-sound-on");
  const iconSoundOff = document.getElementById("icon-sound-off");

  // --------------------------------------------------------------------------
  // Playable Ninja Roster: M.Wilder & Valeena
  // --------------------------------------------------------------------------
  const SKILL_ICONS = {
    slash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 4.5L9.5 14.5M14.5 19.5L4.5 9.5M20 4l-6 1-8 8 4 4 8-8 2-5z"/></svg>`,
    ranged: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2zm0 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>`,
    dash: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="13.5,2 4.5,13.5 11.2,13.5 9.8,22 19.5,10.2 12.8,10.2"/></svg>`,
    block: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5L4.5 5.8v5.5c0 4.9 3.2 9.2 7.5 10.5 4.3-1.3 7.5-5.6 7.5-10.5V5.8L12 2.5z"/><path d="M12 6.5v11"/></svg>`,
    special: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.8 3.2 5 5.7 5 9a5 5 0 1 1-10 0c0-2 1-4.1 2.4-6 .4 1.6 1.2 2.5 2.1 2.8-.2-2 .1-3.9.5-5.8z"/></svg>`,
  };

  const FIGHTERS = [
    {
      index: 0,
      id: "shadow_suit",
      name: "M.Wilder",
      role: "Precision Striker",
      bio: "Urban shinobi in an armored black shadow suit. Excels at high-speed rooftop mobility, razor-clean iaido chains, and counter-parries.",
      weapon: "Katana & Shuriken",
      weaponName: "Shadow Katana & 4-Point Shuriken",
      weaponPerk: "Fast recovery frames, 405 top speed & lethal Shadow Cut dash.",
      weaponSvg: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M27 5L11 21"/><path d="M27 5l-5 1-11 11 4 4 11-11 1-5z" fill="rgba(86,232,255,0.22)"/><path d="M9 19l4 4M5 27l5-5"/><path d="M23 20l1.4 3.6L28 25l-3.6 1.4L23 30l-1.4-3.6L18 25l3.6-1.4L23 20z" fill="currentColor" stroke="none"/></svg>`,
      trait: "100 HP • 5-Hit & Crouch Iaido",
      activeLabel: "M.WILDER • 5-HIT & CROUCH",
      comboTipHtml: "<strong>M.Wilder Combos:</strong> 5x Iaido &bull; &darr;+Slash &times;3 Shadow Fang &bull; &darr;+Dash Slide &bull; &uarr;+Slash/&uarr;+Star Specials",
      portraitKey: "hero_portrait",
      cardClass: "",
      spritePrefix: "ninja",
      maxHp: 100,
      speed: 405,
      reachBonus: 4,
      slashDmg: [22, 26, 18, 34, 54],
      slashColor: "#56e8ff",
      finisherColor: "#f5a453",
      rangedKind: "shuriken",
      rangedLabel: "Star",
      rangedCost: 16,
      rangedDmg: 24,
      rangedPierce: 0,
      dashDmg: 34,
      dashCallout: "SHADOW CUT!",
      dashColor: "#56e8ff",
      afterimageTint: "shadow",
      stats: [
        { label: "Health", value: "100", pct: 86 },
        { label: "Speed", value: "96", pct: 96 },
        { label: "Combo", value: "96", pct: 96 },
      ],
      skills: [
        {
          name: "5-Hit Moonlight Iaido",
          kind: "slash",
          input: "Slash ×5",
          tag: "54 DMG",
          isDmg: true,
          pose: "slash1",
          poseLabel: "MOONLIGHT IAIDO!",
          desc: "Iaido Draw → Sky Lift → Twin Cross (2x) → 360° Phantom Spin → 54 dmg finisher launching a piercing Cyan Blade Wave.",
        },
        {
          name: "Crouch 3x & Shadow Slide",
          kind: "special",
          input: "↓ + Slash ×3 / ↓ + Dash",
          tag: "48 DMG",
          isDmg: true,
          pose: "slash2",
          poseLabel: "RISING SHADOW FANG!",
          desc: "Duck under kunai! Chain Low Sweep → Shadow Knee Cut → Rising Shadow Fang launcher + Wave, or ↓+Dash to Shadow Slide (36 dmg).",
        },
        {
          name: "Thunder Rise & Lightning Fang",
          kind: "special",
          input: "↑ + Slash / Dash → Slash",
          tag: "46 DMG",
          isDmg: true,
          pose: "slash2",
          poseLabel: "THUNDER DRAGON RISE!",
          desc: "Anti-air ↑+Slash spiral or Dash→Slash uppercut launching enemies skyward directly into your Air 3x & Shadow Drop.",
        },
        {
          name: "Sky / Ground Shuriken Specials",
          kind: "ranged",
          input: "↑/↓ + Star / Slash → Star",
          tag: "16 CHI",
          isDmg: false,
          pose: "throw",
          poseLabel: "SKY SHURIKEN FAN!",
          desc: "↑+Star fires a 3-way anti-air spread, ↓+Star skims twin piercing ground stars, and Slash→Star unleashes a 3x volley!",
        },
        {
          name: "Guard, Parry & Iaido Counter",
          kind: "block",
          input: "Parry → Slash",
          tag: "56 DMG",
          isDmg: true,
          pose: "block",
          poseLabel: "IAIDO COUNTER!",
          desc: "Block attacks or tap on impact to Perfect Parry, then press Slash to unleash a 56 dmg Iaido Counter Wave!",
        },
      ],
    },
    {
      index: 1,
      id: "crimson_fan",
      name: "Valeena",
      role: "Combo Brawler",
      bio: "Fearless crimson kunoichi armed with bladed war fans. Dominates crowds with 5-hit vortex chains, crouching dragon lifts, and blazing shockwaves.",
      weapon: "Blossom War Fan",
      weaponName: "Crimson Blossom War Fan",
      weaponPerk: "+15 HP, wider melee reach, piercing fans & 5-hit flame combos.",
      weaponSvg: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 25L5 11A16 16 0 0 1 27 11L16 25z" fill="rgba(255,93,85,0.34)"/><path d="M16 25V7M16 25L10.5 8.8M16 25L21.5 8.8"/><circle cx="16" cy="26" r="2.2" fill="currentColor" stroke="none"/></svg>`,
      trait: "115 HP • 5-Hit & Crouch Combos",
      activeLabel: "VALEENA • 5-HIT & CROUCH",
      comboTipHtml: "<strong>Valeena Combos:</strong> 5x Tempest &bull; &darr;+Slash &times;3 Dragon Lift &bull; &darr;+Dash Slide &bull; &uarr;+Slash/&uarr;+Fan Specials",
      portraitKey: "hero2_portrait",
      cardClass: "fighter-crimson",
      spritePrefix: "kunoichi",
      maxHp: 115,
      speed: 392,
      reachBonus: 16,
      slashDmg: [24, 28, 18, 34, 52],
      slashColor: "#ff5d55",
      finisherColor: "#ffe17d",
      rangedKind: "fan",
      rangedLabel: "Fan",
      rangedCost: 18,
      rangedDmg: 28,
      rangedPierce: 1,
      dashDmg: 38,
      dashCallout: "BLAZE CUT!",
      dashColor: "#ff5d55",
      afterimageTint: "crimson",
      stats: [
        { label: "Health", value: "115", pct: 100 },
        { label: "Speed", value: "90", pct: 90 },
        { label: "Combo", value: "99", pct: 99 },
      ],
      skills: [
        {
          name: "5-Hit Blossom Tempest",
          kind: "slash",
          input: "Slash ×5",
          tag: "52 DMG",
          isDmg: true,
          pose: "slash1",
          poseLabel: "CRIMSON TEMPEST!",
          desc: "Sweep → Lift → Twin X-Flurry → 360° Cyclone Spin → 52 dmg Tempest finisher launching a piercing Flame Wave.",
        },
        {
          name: "Crouch 3x & Crimson Slide",
          kind: "special",
          input: "↓ + Slash ×3 / ↓ + Dash",
          tag: "48 DMG",
          isDmg: true,
          pose: "slash2",
          poseLabel: "BLOSSOM DRAGON LIFT!",
          desc: "Duck under kunai! Chain Low Petal Sweep → Crimson Cross → Blossom Dragon Lift launcher + Wave, or ↓+Dash to Crimson Slide (40 dmg).",
        },
        {
          name: "Phoenix Spiral & Uppercut",
          kind: "special",
          input: "↑ + Slash / Dash → Slash",
          tag: "46 DMG",
          isDmg: true,
          pose: "slash2",
          poseLabel: "PHOENIX SPIRAL RISE!",
          desc: "Anti-air ↑+Slash spiral or Dash→Slash flame uppercut launching enemies skyward for Air 3x & Meteor Slam.",
        },
        {
          name: "Sky / Ground Fan Specials",
          kind: "ranged",
          input: "↑/↓ + Fan / Slash → Fan",
          tag: "18 CHI",
          isDmg: false,
          pose: "throw",
          poseLabel: "SKY BLOSSOM VOLLEY!",
          desc: "↑+Fan fires an upward 3-fan anti-air spread, ↓+Fan skims twin floor-hugging war fans, and Slash→Fan cancels into a 3x volley!",
        },
        {
          name: "Guard, Parry & Crimson Counter",
          kind: "block",
          input: "Parry → Slash",
          tag: "56 DMG",
          isDmg: true,
          pose: "block",
          poseLabel: "CRIMSON COUNTER!",
          desc: "Block attacks or tap on impact to Perfect Parry, then press Slash to unleash a 56 dmg Crimson Counter Wave!",
        },
      ],
    },
  ];

  // --------------------------------------------------------------------------
  // 6 Extended Side-Scrolling Storyline Chapters / Boards (5,200px - 6,200px, 6 Zones each)
  // --------------------------------------------------------------------------
  const GROUND_Y = 562;
  const WORLD_H = 660;
  const GRAVITY = 1720;

  const STAGES = [
    {
      index: 0,
      id: "dusk_rooftop",
      num: 1,
      name: "Dusk Rooftop",
      fullName: "Chapter 1: Ambush at Sundown",
      difficulty: "Normal",
      diffClass: "diff-normal",
      mechanic: "5.2km Skyline • 6 Zones",
      bgKey: "skyline_bg",
      theme: "rooftop",
      worldW: 5200,
      wallL: 52,
      wallR: 5148,
      bossName: "ONI SHOGUN",
      enemyScale: 1.0,
      bossHp: 280,
      skyGrad: ["#4c6282", "#879bb5", "#d8a88d", "#252f44"],
      floorColors: ["#5c6a82", "#3b475d", "#1f2738", "#131926"],
      copingColor: "#8a99b3",
      railTopColor: "#8e9fb8",
      railMidColor: "#64758f",
      moteColors: ["#ffd29d", "#56e8ff"],
      weather: "embers",
      introDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "partner", text: "Valeena, you copy? Syndicate Squad just locked down all six rooftop sectors across the penthouse skyline!" },
              { speaker: "hero", text: "Loud and clear, M.Wilder. Grunts, drones, and riot shields? Putting a bounty on us was their first mistake." },
              { speaker: "partner", text: "I'm tracking Oni Shogun on the far East Helipad. Cut through the Syndicate patrols—I've got your overwatch on comms." },
              { speaker: "hero", text: "Keep the channel open and try to keep up with my combo counter!" },
            ]
          : [
              { speaker: "partner", text: "M.Wilder, comms check! Syndicate Squad patrol teams just sealed all six rooftop blocks." },
              { speaker: "hero", text: "I read you, Valeena. Shock-baton Grunts and Tech Overwatch drones are already sweeping the terrace." },
              { speaker: "partner", text: "Oni Shogun's waiting on the far east deck—I'll feed you live intel on every squad commander along the way." },
              { speaker: "hero", text: "Copy that. Moving east—watch my six." },
            ],
      outroDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "hero", text: "Oni Shogun's down and the whole rooftop Syndicate Squad is out cold, Wilder! He dropped an encrypted rail pass." },
              { speaker: "partner", text: "Nice work, Valeena. I just triangulated the transponder—it pings straight to the Neon Subway viaduct." },
              { speaker: "hero", text: "Then I'm catching the midnight express. Meet you on comms underground!" },
            ]
          : [
              { speaker: "hero", text: "Helipad's clear, Valeena. Pulled an encrypted rail transponder off Oni Shogun." },
              { speaker: "partner", text: "Running a trace now... got it! The Syndicate's weapons train crosses the Neon Subway viaduct at midnight." },
              { speaker: "hero", text: "Heading down to the tracks now. Keep those eyes sharp." },
            ],
      platforms: [
        // Zone 1: Penthouse Terrace (0..1040)
        { x: 180, y: 452, w: 230, h: 16, style: "hvac" },
        { x: 520, y: 405, w: 300, h: 14, style: "catwalk" },
        { x: 320, y: 295, w: 220, h: 14, style: "overlook" },
        { x: 860, y: 446, w: 200, h: 16, style: "hvac" },
        // Zone 2: Skywalk Crossing (1040..1900)
        { x: 1160, y: 432, w: 260, h: 14, style: "catwalk" },
        { x: 1470, y: 342, w: 240, h: 14, style: "overlook" },
        { x: 1620, y: 454, w: 240, h: 16, style: "hvac" },
        { x: 1230, y: 246, w: 210, h: 14, style: "catwalk" },
        // Zone 3: Shadow Relay Deck (1900..2740)
        { x: 2010, y: 444, w: 240, h: 16, style: "hvac" },
        { x: 2300, y: 382, w: 300, h: 14, style: "catwalk" },
        { x: 2100, y: 274, w: 220, h: 14, style: "catwalk" },
        { x: 2480, y: 242, w: 220, h: 14, style: "overlook" },
        // Zone 4: Water-Tower Ridge (2740..3560)
        { x: 2840, y: 448, w: 240, h: 16, style: "hvac" },
        { x: 3140, y: 368, w: 290, h: 14, style: "catwalk" },
        { x: 2930, y: 256, w: 220, h: 14, style: "overlook" },
        { x: 3340, y: 448, w: 210, h: 16, style: "hvac" },
        // Zone 5: Helipad Vanguard (3560..4340)
        { x: 3660, y: 436, w: 260, h: 14, style: "catwalk" },
        { x: 3960, y: 348, w: 280, h: 14, style: "overlook" },
        { x: 3740, y: 238, w: 220, h: 14, style: "catwalk" },
        { x: 4130, y: 448, w: 210, h: 16, style: "hvac" },
        // Zone 6: Oni Shogun Boss Deck (4340..5148)
        { x: 4420, y: 448, w: 220, h: 16, style: "hvac" },
        { x: 4880, y: 448, w: 220, h: 16, style: "hvac" },
        { x: 4610, y: 340, w: 290, h: 14, style: "overlook" },
      ],
      pillars: [],
      steamVents: [],
      teslaPads: [],
      lightningEnabled: false,
      stagePickups: [
        { x: 1010, y: GROUND_Y - 22, kind: "chi" },
        { x: 1590, y: 312, kind: "heart" },
        { x: 2590, y: 212, kind: "chi" },
        { x: 3040, y: 226, kind: "heart" },
        { x: 4100, y: 318, kind: "heart" },
        { x: 4320, y: GROUND_Y - 22, kind: "chi" },
      ],
      zones: [
        {
          title: "PENTHOUSE TERRACE",
          triggerX: 220,
          lockL: 52,
          lockR: 1060,
          queue: ["grunt", "ronin", "grunt", "overwatch"],
        },
        {
          title: "SKYWALK CROSSING",
          triggerX: 1180,
          lockL: 1000,
          lockR: 1920,
          queue: ["grunt", "overwatch", "ronin", "kunai", "grunt"],
          dialogue: (f) => [
            { speaker: "villain", name: "SYNDICATE GRUNT", portrait: "portrait_grunt", text: "Target spotted on the skywalk! Charge shock batons—Overwatch, pin 'em down with SMG fire!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Hold Down to duck straight under those Overwatch SMG bursts, Valeena—then Crimson Slide right into them!"
                  : "Watch those high SMG bursts, Wilder! Duck low for a DUCK DODGE bonus and sweep their legs!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Ducking laser fire is my warm-up, Wilder. Watch this!"
                  : "Got it, Valeena. Closing the gap now.",
            },
          ],
        },
        {
          title: "SHADOW RELAY DECK",
          triggerX: 2020,
          lockL: 1860,
          lockR: 2760,
          queue: ["cybershadow", "grunt", "overwatch", "cybershadow", "ronin"],
          dialogue: (f) => [
            { speaker: "villain", name: "CYBER-SHADOW", portrait: "portrait_cybershadow", text: `You think you own the night, ${f.name}? My twin Cyber-Kamas cut faster than light.` },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Fast stealth signature on radar, Valeena! Cyber-Shadow dashes hard—keep Block ready for a Perfect Parry!"
                  : "Careful, Wilder—that's a Syndicate Cyber-Shadow! Watch the cyan flash before he dashes!",
            },
          ],
        },
        {
          title: "WATER-TOWER RIDGE",
          triggerX: 2860,
          lockL: 2700,
          lockR: 3580,
          queue: ["enforcer", "grunt", "overwatch", "kunai", "ronin"],
          dialogue: (f) => [
            { speaker: "villain", name: "HEAVY ENFORCER", portrait: "portrait_enforcer", text: "Riot Shield locked! Kinetic Hammer armed! Nobody crosses this ridge in one piece!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "His Energy Shield deflects standing frontal hits, Valeena! Use Crouching Sweeps, Low Slide, or flank behind him!"
                  : "Heavy Enforcer ahead, Wilder! Crack his Riot Shield with ↓+Slash sweeps, Shadow Slide, or 5th-hit finishers!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "A walking wall of armor? Time to test my Blossom Dragon Lift!"
                  : "Shields shatter just like steel. Moving in.",
            },
          ],
        },
        {
          title: "HELIPAD VANGUARD",
          triggerX: 3680,
          lockL: 3520,
          lockR: 4360,
          queue: ["cybershadow", "overwatch", "grunt", "ronin", "enforcer", "kunai"],
          dialogue: (f) => [
            { speaker: "villain", name: "TECH OVERWATCH", portrait: "portrait_overwatch", text: "Recon drones online! All remaining squad units, form a kill-box before the helipad!" },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "One last blockade between me and Oni Shogun, Wilder—watch me clear the whole deck!"
                  : "Their whole Syndicate Squad is stacked right before the helipad, Valeena. Breaking through.",
            },
          ],
        },
        {
          title: "ONI SHOGUN SHOWDOWN",
          isBoss: true,
          triggerX: 4440,
          lockL: 4260,
          lockR: 5148,
          queue: ["boss", "grunt", "overwatch", "cybershadow"],
          dialogue: (f) => [
            { speaker: "boss", name: "ONI SHOGUN", text: `You tore through my entire Syndicate Squad, ${f.name}. Your run ends on this deck!` },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Watch his heavy overhead swing, Valeena—parry the glint and punish with Crimson Counter!"
                  : "Heavy armor, Wilder—watch the blade glint, Perfect Parry, and launch him with Iaido Counter!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "All that steel won't save you from my war fan, Shogun. Watch this, Wilder!"
                  : "Copy that, Valeena. Step aside or fall, Shogun.",
            },
          ],
        },
      ],
    },
    {
      index: 1,
      id: "neon_subway",
      num: 2,
      name: "Neon Subway",
      fullName: "Chapter 2: Midnight Express",
      difficulty: "Hard",
      diffClass: "diff-hard",
      mechanic: "5.5km • Steam & Rail Coils",
      bgKey: "bg_neon_subway",
      theme: "subway",
      worldW: 5500,
      wallL: 52,
      wallR: 5448,
      bossName: "CYBER ONI CAPTAIN",
      enemyScale: 1.18,
      bossHp: 365,
      skyGrad: ["#19213a", "#26365e", "#2d4c69", "#121826"],
      floorColors: ["#48556e", "#2d384d", "#18202f", "#0e131e"],
      copingColor: "#22c7e5",
      railTopColor: "#5c7094",
      railMidColor: "#394863",
      moteColors: ["#56e8ff", "#ff8e53"],
      weather: "sparks",
      introDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "hero", text: "Made it to the elevated Neon Subway viaduct, M.Wilder. These steam vents are howling!" },
              { speaker: "partner", text: "Use those updrafts to clear the live rail coils, Valeena. Syndicate Squad fortified all six rail blocks before the depot." },
              { speaker: "hero", text: "High voltage, shock batons, and heavy steel—just my style. Stay on my ear, Wilder!" },
            ]
          : [
              { speaker: "hero", text: "Valeena, I'm on the Neon Subway tracks. Syndicate weapons train stretches over five kilometers east." },
              { speaker: "partner", text: "Careful on the rails, Wilder! Ride the steam vents to vault the live coils and drop down with Shadow Drop!" },
              { speaker: "hero", text: "Understood. Cutting straight to the Cyber Oni Captain." },
            ],
      outroDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "hero", text: "Cyber Oni Captain is offline and the midnight train's derailed, Wilder!" },
              { speaker: "partner", text: "Just intercepted his last transmission—the Syndicate's inner council fell back to the Crimson Pagoda." },
              { speaker: "hero", text: "Moonlit rooftops and ancient lanterns? Let's storm their shrine next!" },
            ]
          : [
              { speaker: "hero", text: "Captain's down, Valeena. The entire viaduct is clear." },
              { speaker: "partner", text: "Awesome run, M.Wilder! His signal leads up to the moonlit Crimson Pagoda district—I'll meet you on overwatch there." },
              { speaker: "hero", text: "Moving out. Keep comms hot." },
            ],
      platforms: [
        // Zone 1: West Rail Yard (0..1080)
        { x: 160, y: 452, w: 280, h: 18, style: "train" },
        { x: 560, y: 410, w: 290, h: 15, style: "catwalk" },
        { x: 350, y: 278, w: 250, h: 14, style: "gantry" },
        { x: 900, y: 452, w: 220, h: 18, style: "train" },
        // Zone 2: High-Voltage Viaduct (1080..1980)
        { x: 1240, y: 444, w: 270, h: 18, style: "train" },
        { x: 1560, y: 368, w: 300, h: 15, style: "catwalk" },
        { x: 1340, y: 236, w: 250, h: 14, style: "overlook" },
        { x: 1880, y: 452, w: 210, h: 18, style: "train" },
        // Zone 3: Express Car Rooftops (1980..2860)
        { x: 2160, y: 448, w: 280, h: 18, style: "train" },
        { x: 2510, y: 372, w: 290, h: 15, style: "gantry" },
        { x: 2280, y: 242, w: 240, h: 14, style: "overlook" },
        { x: 2740, y: 452, w: 210, h: 18, style: "train" },
        // Zone 4: Signal Gantry Blockade (2860..3740)
        { x: 3040, y: 424, w: 290, h: 15, style: "catwalk" },
        { x: 3390, y: 334, w: 270, h: 14, style: "gantry" },
        { x: 3150, y: 216, w: 240, h: 14, style: "overlook" },
        { x: 3580, y: 452, w: 210, h: 18, style: "train" },
        // Zone 5: Depot Switchyard (3740..4620)
        { x: 3880, y: 442, w: 280, h: 18, style: "train" },
        { x: 4230, y: 356, w: 300, h: 15, style: "catwalk" },
        { x: 4000, y: 228, w: 240, h: 14, style: "overlook" },
        { x: 4450, y: 452, w: 210, h: 18, style: "train" },
        // Zone 6: Depot Boss Arena (4620..5448)
        { x: 4720, y: 450, w: 240, h: 18, style: "train" },
        { x: 5160, y: 450, w: 240, h: 18, style: "train" },
        { x: 4920, y: 332, w: 280, h: 14, style: "gantry" },
        { x: 4960, y: 206, w: 200, h: 14, style: "overlook" },
      ],
      pillars: [],
      steamVents: [
        { x: 468, y: GROUND_Y, w: 66 },
        { x: 1160, y: GROUND_Y, w: 66 },
        { x: 2080, y: GROUND_Y, w: 66 },
        { x: 2960, y: GROUND_Y, w: 66 },
        { x: 3810, y: GROUND_Y, w: 66 },
        { x: 5020, y: GROUND_Y, w: 66 },
      ],
      teslaPads: [
        { x: 740, y: GROUND_Y, w: 84, phaseOffset: 0.0 },
        { x: 1530, y: GROUND_Y, w: 84, phaseOffset: 1.4 },
        { x: 2450, y: GROUND_Y, w: 84, phaseOffset: 2.8 },
        { x: 3350, y: GROUND_Y, w: 84, phaseOffset: 1.0 },
        { x: 4180, y: GROUND_Y, w: 84, phaseOffset: 2.2 },
      ],
      lightningEnabled: false,
      stagePickups: [
        { x: 1060, y: GROUND_Y - 22, kind: "chi" },
        { x: 1465, y: 206, kind: "heart" },
        { x: 2400, y: 212, kind: "chi" },
        { x: 3270, y: 186, kind: "heart" },
        { x: 4120, y: 198, kind: "heart" },
        { x: 4590, y: GROUND_Y - 22, kind: "chi" },
      ],
      zones: [
        {
          title: "WEST RAIL YARD",
          triggerX: 240,
          lockL: 52,
          lockR: 1120,
          queue: ["grunt", "overwatch", "ronin", "grunt", "kunai"],
        },
        {
          title: "HIGH-VOLTAGE VIADUCT",
          triggerX: 1240,
          lockL: 1080,
          lockR: 2040,
          queue: ["overwatch", "grunt", "ronin", "cybershadow", "overwatch"],
          dialogue: (f) => [
            { speaker: "villain", name: "TECH OVERWATCH", portrait: "portrait_overwatch", text: "Energizing third-rail coils! Recon drone locked onto heat signature—light 'em up!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "They just spiked the track grid, Valeena! Stay on the train roofs and watch for drone bolts from above!"
                  : "Power surge across the viaduct, Wilder! Ride the steam vents and use ↑+Star to snipe Overwatch perches!",
            },
            {
              speaker: "hero",
              text: f.id === "crimson_fan" ? "Got it, Wilder—let's turn up the heat!" : "Read you, Valeena. Pushing through.",
            },
          ],
        },
        {
          title: "EXPRESS CAR ROOFTOPS",
          triggerX: 2160,
          lockL: 2000,
          lockR: 2920,
          queue: ["cybershadow", "cybershadow", "grunt", "kunai", "ronin"],
          dialogue: (f) => [
            { speaker: "villain", name: "CYBER-SHADOW", portrait: "portrait_cybershadow", text: "Two shadows on a speeding rail... nowhere to run, nowhere to hide!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Twin Cyber-Shadows flanking both sides, Valeena—hit 'em with your 360° Cyclone Spin!"
                  : "Double stealth ambush on the train cars, Wilder! Use Phantom Spin when they close in!",
            },
          ],
        },
        {
          title: "SIGNAL GANTRY BLOCKADE",
          triggerX: 3040,
          lockL: 2880,
          lockR: 3780,
          queue: ["enforcer", "overwatch", "grunt", "ronin", "overwatch"],
          dialogue: (f) => [
            { speaker: "villain", name: "HEAVY ENFORCER", portrait: "portrait_enforcer", text: "This gantry stays sealed until the weapons train clears the tunnel! Eat kinetic steel!" },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Hope that riot shield handles a blazing Crimson Slide, big guy!"
                  : "Your blockade ends here. Sliding low!",
            },
          ],
        },
        {
          title: "DEPOT SWITCHYARD",
          triggerX: 3880,
          lockL: 3720,
          lockR: 4660,
          queue: ["cybershadow", "enforcer", "grunt", "overwatch", "ronin", "kunai"],
          dialogue: (f) => [
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "East Depot's right past this switchyard, Valeena! Heavy Enforcer and Cyber-Shadow are holding the gate together!"
                  : "Final rail sector before the Captain, Wilder! Clear the mixed Syndicate guard and top off your Chi!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Let 'em bring the whole squad—I'm warmed up now!"
                  : "Copy that, Valeena. Breaking the switchyard wide open.",
            },
          ],
        },
        {
          title: "CYBER ONI CAPTAIN",
          isBoss: true,
          triggerX: 4740,
          lockL: 4580,
          lockR: 5448,
          queue: ["boss", "overwatch", "cybershadow", "grunt"],
          dialogue: (f) => [
            { speaker: "boss", name: "CYBER ONI CAPTAIN", text: `End of the line, ${f.name}! Nobody hijacks my midnight express.` },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "He's faster than Oni Shogun, Valeena—use Blaze Dash into Phoenix Uppercut when he recovers!"
                  : "Careful, Wilder—Cyber Oni chains shockwaves! Jump the wave and slice back with Lightning Fang!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "I'm not here for a ticket, Captain—I'm shutting your whole line down!"
                  : "Consider this your final stop, Captain.",
            },
          ],
        },
      ],
    },
    {
      index: 2,
      id: "crimson_pagoda",
      num: 3,
      name: "Crimson Pagoda",
      fullName: "Chapter 3: Moonlit Shrine",
      difficulty: "Expert",
      diffClass: "diff-expert",
      mechanic: "5.6km • Wall-Jump Torii",
      bgKey: "bg_crimson_pagoda",
      theme: "pagoda",
      worldW: 5600,
      wallL: 52,
      wallR: 5548,
      bossName: "CRIMSON SHOGUN",
      enemyScale: 1.32,
      bossHp: 445,
      skyGrad: ["#221b33", "#4c2a42", "#8e4249", "#1d1420"],
      floorColors: ["#59464d", "#3c2e36", "#231a22", "#140e14"],
      copingColor: "#c8463e",
      railTopColor: "#c03932",
      railMidColor: "#7c2320",
      moteColors: ["#ffb36b", "#ff758f"],
      weather: "petals",
      introDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "hero", text: "Moonlit lanterns and cherry blossoms... This shrine district feels like home turf, M.Wilder." },
              { speaker: "partner", text: "Don't let the view fool you, Valeena—Syndicate elites and Cyber-Shadows are hiding across all six pagoda terraces." },
              { speaker: "hero", text: "Kick off the Torii pillars and rain war fans from above? Watch how fast a kunoichi clears these roofs!" },
            ]
          : [
              { speaker: "partner", text: "M.Wilder, welcome to the Crimson Pagoda! Six shrine tiers between you and the inner sanctum." },
              { speaker: "hero", text: "Copy, Valeena. Syndicate Grunts and shrine guards are already fanning out beneath the lanterns." },
              { speaker: "partner", text: "Use the tall red Torii pillars to wall-jump straight over Enforcer shields and dive-slam from above!" },
              { speaker: "hero", text: "Moving in. Keep tracking their reinforcements." },
            ],
      outroDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "hero", text: "Crimson Shogun's down, Wilder! The temple belongs to the city again." },
              { speaker: "partner", text: "Look up above the storm clouds, Valeena—Storm Citadel's lightning spire just powered on." },
              { speaker: "hero", text: "Grand Shogun Overlord's calling us out? Tell him we're coming straight to his helipad!" },
            ]
          : [
              { speaker: "hero", text: "Moonlit Sanctum is clear, Valeena. Crimson Shogun won't be standing back up." },
              { speaker: "partner", text: "Look at the sky, Wilder—Storm Citadel's spire is lighting up above the clouds! That's the Overlord's command tower." },
              { speaker: "hero", text: "Then we climb into the storm next. Ready on comms?" },
              { speaker: "partner", text: "Always, Shadow Suit. Let's go!" },
            ],
      platforms: [
        // Zone 1: Outer Lantern Gate (0..1080)
        { x: 150, y: 452, w: 250, h: 16, style: "pagoda", lanterns: true },
        { x: 520, y: 394, w: 290, h: 16, style: "pagoda", lanterns: true },
        { x: 280, y: 284, w: 230, h: 15, style: "pagoda", lanterns: true },
        { x: 870, y: 446, w: 210, h: 16, style: "pagoda", lanterns: true },
        // Zone 2: Twin Torii Courtyard (1080..1980)
        { x: 1190, y: 438, w: 230, h: 16, style: "pagoda", lanterns: true },
        { x: 1520, y: 344, w: 280, h: 16, style: "pagoda", lanterns: true },
        { x: 1300, y: 214, w: 240, h: 15, style: "pagoda", lanterns: true },
        { x: 1850, y: 446, w: 210, h: 16, style: "pagoda", lanterns: true },
        // Zone 3: Blossom Bridge (1980..2880)
        { x: 2140, y: 436, w: 260, h: 16, style: "pagoda", lanterns: true },
        { x: 2470, y: 360, w: 280, h: 16, style: "pagoda", lanterns: true },
        { x: 2240, y: 236, w: 240, h: 15, style: "pagoda", lanterns: true },
        { x: 2740, y: 446, w: 210, h: 16, style: "pagoda", lanterns: true },
        // Zone 4: Bell Tower Terrace (2880..3780)
        { x: 3040, y: 432, w: 250, h: 16, style: "pagoda", lanterns: true },
        { x: 3380, y: 346, w: 290, h: 16, style: "pagoda", lanterns: true },
        { x: 3140, y: 220, w: 240, h: 15, style: "pagoda", lanterns: true },
        { x: 3640, y: 446, w: 210, h: 16, style: "pagoda", lanterns: true },
        // Zone 5: Upper Shrine Eaves (3780..4700)
        { x: 3940, y: 432, w: 250, h: 16, style: "pagoda", lanterns: true },
        { x: 4280, y: 362, w: 280, h: 16, style: "pagoda", lanterns: true },
        { x: 4050, y: 242, w: 230, h: 15, style: "pagoda", lanterns: true },
        { x: 4460, y: 214, w: 220, h: 15, style: "pagoda", lanterns: true },
        // Zone 6: Moonlit Sanctum Boss Roof (4700..5548)
        { x: 4820, y: 448, w: 230, h: 16, style: "pagoda", lanterns: true },
        { x: 5270, y: 448, w: 230, h: 16, style: "pagoda", lanterns: true },
        { x: 5020, y: 328, w: 280, h: 16, style: "pagoda", lanterns: true },
      ],
      pillars: [
        { x: 455, y: 250, w: 28, h: GROUND_Y - 250 },
        { x: 1455, y: 225, w: 28, h: GROUND_Y - 225 },
        { x: 2420, y: 230, w: 28, h: GROUND_Y - 230 },
        { x: 3320, y: 225, w: 28, h: GROUND_Y - 225 },
        { x: 4220, y: 235, w: 28, h: GROUND_Y - 235 },
        { x: 5060, y: 255, w: 28, h: GROUND_Y - 255 },
      ],
      steamVents: [],
      teslaPads: [],
      lightningEnabled: false,
      stagePickups: [
        { x: 1090, y: GROUND_Y - 22, kind: "chi" },
        { x: 1420, y: 184, kind: "heart" },
        { x: 2360, y: 206, kind: "chi" },
        { x: 3260, y: 190, kind: "heart" },
        { x: 4560, y: 184, kind: "heart" },
        { x: 4720, y: GROUND_Y - 22, kind: "chi" },
      ],
      zones: [
        {
          title: "OUTER LANTERN GATE",
          triggerX: 220,
          lockL: 52,
          lockR: 1120,
          queue: ["grunt", "ronin", "overwatch", "grunt", "kunai"],
        },
        {
          title: "TWIN TORII COURTYARD",
          triggerX: 1240,
          lockL: 1080,
          lockR: 2060,
          queue: ["cybershadow", "ronin", "overwatch", "cybershadow", "grunt"],
          dialogue: (f) => [
            { speaker: "villain", name: "CYBER-SHADOW", portrait: "portrait_cybershadow", text: "The blossoms hide our steel, shinobi. Step beneath the Torii and vanish!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Multiple Cyber-Shadows dropping from the lantern eaves, Valeena—watch your flank!"
                  : "Wilder, elite Cyber-Shadows just dropped into the courtyard! Wall-jump the Torii if they box you in!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Perfect! More targets for my 360° Cyclone Spin. Let's dance!"
                  : "I see them, Valeena. Staying airborne and parrying their blades.",
            },
          ],
        },
        {
          title: "BLOSSOM BRIDGE",
          triggerX: 2180,
          lockL: 2020,
          lockR: 2960,
          queue: ["overwatch", "kunai", "grunt", "ronin", "overwatch", "grunt"],
          dialogue: (f) => [
            { speaker: "villain", name: "TECH OVERWATCH", portrait: "portrait_overwatch", text: "Thermal lock confirmed on Blossom Bridge! Drones firing high, Grunts sweeping low!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Crossfire ahead, Valeena—duck the SMG volleys and fire ↑+Fan upward to shred their perimeter!"
                  : "Overwatch team's dug in across the bridge, Wilder! Use ↑+Star anti-air or rush straight through with Shadow Dash!",
            },
          ],
        },
        {
          title: "BELL TOWER TERRACE",
          triggerX: 3080,
          lockL: 2920,
          lockR: 3860,
          queue: ["enforcer", "cybershadow", "ronin", "overwatch", "grunt"],
          dialogue: (f) => [
            { speaker: "villain", name: "HEAVY ENFORCER", portrait: "portrait_enforcer", text: "The Shrine Council ordered zero survivors! Let's see your blades dent my shield!" },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Good thing I can vault straight over your head off these Torii pillars!"
                  : "Heavy shield, slow footing. I'll take the flank.",
            },
          ],
        },
        {
          title: "UPPER SHRINE EAVES",
          triggerX: 3980,
          lockL: 3820,
          lockR: 4760,
          queue: ["cybershadow", "enforcer", "overwatch", "ronin", "kunai", "grunt"],
          dialogue: (f) => [
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Crimson Shogun's sanctum is just past these upper eaves, Valeena! Break through his honor guard!"
                  : "Almost at the Moonlit Sanctum, Wilder! Full Syndicate Squad ahead—build your combo meter!",
            },
          ],
        },
        {
          title: "CRIMSON SHOGUN",
          isBoss: true,
          triggerX: 4860,
          lockL: 4680,
          lockR: 5548,
          queue: ["boss", "cybershadow", "overwatch", "ronin"],
          dialogue: (f) => [
            { speaker: "boss", name: "CRIMSON SHOGUN", text: `You dare spill blood inside the Moonlit Sanctum, ${f.name}?` },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Your Syndicate twisted this temple into a fortress. I'm taking it back!"
                  : "Point me to the Overlord, or meet the same fate as the rest.",
            },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Use the center Torii pillar to break his line of sight, Valeena—then dive-slam him!"
                  : "Don't let him corner you, Wilder—vault the Torii pillar and hit him with Moonlight Iaido!",
            },
          ],
        },
      ],
    },
    {
      index: 3,
      id: "storm_citadel",
      num: 4,
      name: "Storm Citadel",
      fullName: "Chapter 4: Crown of Thunder",
      difficulty: "Master",
      diffClass: "diff-master",
      mechanic: "5.8km Storm Spire • 6 Zones",
      bgKey: "bg_storm_citadel",
      theme: "citadel",
      worldW: 5800,
      wallL: 52,
      wallR: 5748,
      bossName: "GRAND SHOGUN OVERLORD",
      enemyScale: 1.46,
      bossHp: 560,
      skyGrad: ["#141c2c", "#24344d", "#374d68", "#101622"],
      floorColors: ["#4f5b70", "#323c4e", "#1b2230", "#0f141e"],
      copingColor: "#f5b841",
      railTopColor: "#7c8ca6",
      railMidColor: "#4b5870",
      moteColors: ["#8ceeff", "#ffe08a"],
      weather: "rain",
      helipadX: 5270,
      introDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "hero", text: "Above the clouds at last, M.Wilder. Pouring rain, live lightning, and six sectors of the Overlord's elite guard." },
              { speaker: "partner", text: "Static's trying to jam our frequency, Valeena—watch for the vertical warning beams before lightning strikes!" },
              { speaker: "hero", text: "I'll dash right past the thunder, break their Enforcer squads, and meet the Overlord on his summit helipad!" },
            ]
          : [
              { speaker: "partner", text: "M.Wilder, can you hear me through this storm? Storm Citadel's radar is lighting up red across six tower decks!" },
              { speaker: "hero", text: "Loud enough, Valeena. Lightning's striking right across the approach bridge." },
              { speaker: "partner", text: "Shadow Dash straight out of the warning beams and hold Block if you get pinned—Grand Shogun Overlord's waiting at the summit!" },
              { speaker: "hero", text: "On my way. Stay on the line." },
            ],
      outroDialogue: (f) => [
        { speaker: "boss", name: "GRAND SHOGUN OVERLORD", text: "Fool... You think I was the true master? The Shadow Docks fleet is already launching for Emperor Kurogane!" },
        {
          speaker: "partner",
          text:
            f.id === "crimson_fan"
              ? "Valeena! I just picked up an encrypted naval beacon down at the Shadow Docks—he wasn't bluffing!"
              : "Wilder! Radar's going crazy down at Pier 7—the Shadow Docks armada is fueling up right now!",
        },
        {
          speaker: "hero",
          text:
            f.id === "crimson_fan"
              ? "An Emperor behind the Syndicate?! Drop the coordinates, Wilder—no warship leaves our bay tonight!"
              : "Lock the coordinates, Valeena. We're hitting the Shadow Docks before Kurogane slips away.",
        },
      ],
      platforms: [
        // Zone 1: Storm Approach Bridge (0..1120)
        { x: 170, y: 448, w: 260, h: 16, style: "citadel" },
        { x: 540, y: 404, w: 320, h: 15, style: "citadel" },
        { x: 320, y: 286, w: 240, h: 14, style: "gantry" },
        { x: 920, y: 446, w: 220, h: 16, style: "citadel" },
        // Zone 2: Thunder Gauntlet (1120..2040)
        { x: 1260, y: 438, w: 260, h: 16, style: "citadel" },
        { x: 1590, y: 362, w: 300, h: 15, style: "gantry" },
        { x: 1360, y: 234, w: 250, h: 14, style: "overlook" },
        { x: 1900, y: 448, w: 220, h: 16, style: "citadel" },
        // Zone 3: Radar Relay Spire (2040..2980)
        { x: 2220, y: 434, w: 270, h: 16, style: "citadel" },
        { x: 2560, y: 350, w: 290, h: 15, style: "gantry" },
        { x: 2330, y: 222, w: 250, h: 14, style: "overlook" },
        { x: 2820, y: 448, w: 220, h: 16, style: "citadel" },
        // Zone 4: Skybridge Intercept (2980..3920)
        { x: 3160, y: 430, w: 270, h: 16, style: "citadel" },
        { x: 3500, y: 344, w: 290, h: 15, style: "gantry" },
        { x: 3270, y: 218, w: 250, h: 14, style: "overlook" },
        { x: 3760, y: 448, w: 220, h: 16, style: "citadel" },
        // Zone 5: Command Gantry (3920..4840)
        { x: 4080, y: 426, w: 280, h: 15, style: "citadel" },
        { x: 4430, y: 342, w: 290, h: 14, style: "gantry" },
        { x: 4190, y: 214, w: 250, h: 14, style: "overlook" },
        { x: 4650, y: 446, w: 210, h: 16, style: "citadel" },
        // Zone 6: Grand Helipad Finale (4840..5748)
        { x: 4920, y: 444, w: 240, h: 16, style: "citadel" },
        { x: 5420, y: 444, w: 240, h: 16, style: "citadel" },
        { x: 5130, y: 334, w: 310, h: 15, style: "gantry" },
        { x: 5180, y: 202, w: 220, h: 15, style: "overlook" },
      ],
      pillars: [],
      steamVents: [],
      teslaPads: [],
      lightningEnabled: true,
      stagePickups: [
        { x: 1120, y: GROUND_Y - 22, kind: "chi" },
        { x: 1480, y: 204, kind: "heart" },
        { x: 2450, y: 192, kind: "chi" },
        { x: 3390, y: 188, kind: "heart" },
        { x: 4310, y: 184, kind: "heart" },
        { x: 4780, y: GROUND_Y - 22, kind: "chi" },
      ],
      zones: [
        {
          title: "STORM APPROACH BRIDGE",
          triggerX: 240,
          lockL: 52,
          lockR: 1160,
          queue: ["grunt", "overwatch", "ronin", "cybershadow", "grunt"],
        },
        {
          title: "THUNDER GAUNTLET",
          triggerX: 1280,
          lockL: 1120,
          lockR: 2120,
          queue: ["overwatch", "grunt", "cybershadow", "ronin", "overwatch", "kunai"],
          dialogue: (f) => [
            { speaker: "boss", name: "GRAND OVERLORD", text: "Let the storm strike them down! Overwatch, calibrate the weather spire on their position!" },
            { speaker: "villain", name: "TECH OVERWATCH", portrait: "portrait_overwatch", text: "Spire locked! Drones tracking through the rain—nowhere left to step!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Weather array is surging, Valeena—lure their squad into the lightning beams and dash clear!"
                  : "Don't stand still on the deck, Wilder—the Overlord's firing up the storm grid!",
            },
          ],
        },
        {
          title: "RADAR RELAY SPIRE",
          triggerX: 2240,
          lockL: 2080,
          lockR: 3060,
          queue: ["enforcer", "overwatch", "grunt", "cybershadow", "ronin"],
          dialogue: (f) => [
            { speaker: "villain", name: "HEAVY ENFORCER", portrait: "portrait_enforcer", text: "Relay spire's under Heavy Shield lockdown! One kinetic slam and you're off this tower!" },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Let's see how well your armor grounds a lightning bolt, big guy!"
                  : "Your shield won't stop a low sweep or a Shadow Slide.",
            },
          ],
        },
        {
          title: "SKYBRIDGE INTERCEPT",
          triggerX: 3180,
          lockL: 3020,
          lockR: 4000,
          queue: ["cybershadow", "cybershadow", "overwatch", "ronin", "grunt", "kunai"],
          dialogue: (f) => [
            { speaker: "villain", name: "CYBER-SHADOW", portrait: "portrait_cybershadow", text: "Lightning masks our footsteps, intruder. Our twin blades strike before the thunder rolls!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Twin Cyber-Shadows on the skybridge, Valeena—bait their dash, Perfect Parry, and counter!"
                  : "Fast stealth contacts closing from both sides, Wilder! Hold the center and counter their rush!",
            },
          ],
        },
        {
          title: "COMMAND GANTRY",
          triggerX: 4100,
          lockL: 3940,
          lockR: 4860,
          queue: ["enforcer", "cybershadow", "overwatch", "enforcer", "ronin", "grunt"],
          dialogue: (f) => [
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Summit Helipad is straight ahead, Valeena! Two Heavy Enforcers are anchoring the Overlord's command gantry!"
                  : "Final bridge before the summit, Wilder! Break the double-Enforcer line and grab the Heart orb!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Double shields, double the fireworks. Here I go!"
                  : "Copy that, Valeena. Pushing to the helipad.",
            },
          ],
        },
        {
          title: "GRAND SHOGUN OVERLORD",
          isBoss: true,
          triggerX: 4940,
          lockL: 4800,
          lockR: 5748,
          queue: ["boss", "enforcer", "cybershadow", "overwatch", "ronin"],
          dialogue: (f) => [
            { speaker: "boss", name: "GRAND SHOGUN OVERLORD", text: `So you broke through my entire empire, ${f.name}. Face the Crown of Thunder!` },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Everything we trained for, Valeena—parry his blade, cancel into Tempest, and bring him down!"
                  : "Give him everything you've got, Wilder—I've got your back on comms!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Your lightning won't stop my fire. This ends right here on your helipad!"
                  : "No more shadows, Overlord. Tonight your spire falls.",
            },
          ],
        },
      ],
    },
    {
      index: 4,
      id: "shadow_docks",
      num: 5,
      name: "Shadow Docks",
      fullName: "Chapter 5: Harbor Lockdown",
      difficulty: "Legend",
      diffClass: "diff-legend",
      mechanic: "6.0km Port • Coils + Steam",
      bgKey: "bg_shadow_docks",
      theme: "docks",
      worldW: 6000,
      wallL: 52,
      wallR: 5948,
      bossName: "IRON KRAKEN WARLORD",
      enemyScale: 1.56,
      bossHp: 640,
      skyGrad: ["#0e1828", "#172a42", "#22405d", "#0b111c"],
      floorColors: ["#465568", "#2d3848", "#19202c", "#0e131b"],
      copingColor: "#22c7e5",
      railTopColor: "#6f87a3",
      railMidColor: "#3c4c63",
      moteColors: ["#56e8ff", "#ffd29d"],
      weather: "sparks",
      introDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "partner", text: "Valeena, you're inside Pier 7. Six kilometers of armored containers, live arc coils, and Syndicate boarding squads." },
              { speaker: "hero", text: "Nothing a little Blaze Dash and a war fan can't handle, M.Wilder. Where's the Iron Kraken Warlord?" },
              { speaker: "partner", text: "Guarding the flagship at the end of the drydock. Cut through the cranes—I'll jam their harbor alarms from here!" },
              { speaker: "hero", text: "Best partner in the city. Time to sink this smuggling fleet!" },
            ]
          : [
              { speaker: "partner", text: "M.Wilder, welcome to Shadow Docks Pier 7! Iron Kraken Warlord's got all six harbor berths locked down for Kurogane." },
              { speaker: "hero", text: "I see the cargo cranes, Syndicate Grunts, and live arc coils, Valeena. Any bypass?" },
              { speaker: "partner", text: "Use the steam vents to vault over the energized coils—and save a Perfect Parry Counter for the Warlord!" },
              { speaker: "hero", text: "Copy that. Clearing the pier now." },
            ],
      outroDialogue: (f) => [
        { speaker: "boss", name: "IRON KRAKEN WARLORD", text: "Ghh... Even if you take the pier... Emperor Kurogane awaits inside the Obsidian Dojo..." },
        {
          speaker: "partner",
          text:
            f.id === "crimson_fan"
              ? "Harbor fleet's neutralized, Valeena! I've got the volcanic coordinates for the Obsidian Dojo locked in."
              : "Clean takedown, M.Wilder! The Syndicate's ferry route points straight to the volcanic Obsidian Dojo.",
        },
        {
          speaker: "hero",
          text:
            f.id === "crimson_fan"
              ? "Good—I've been waiting to settle the score with the real mastermind. Stay on comms for the finale, Wilder!"
              : "One stronghold left, Valeena. Keep the channel open—we're finishing Emperor Kurogane tonight.",
        },
      ],
      platforms: [
        // Zone 1: Container Pier 7 (0..1120)
        { x: 160, y: 462, w: 280, h: 16, style: "train" },
        { x: 560, y: 416, w: 300, h: 16, style: "train" },
        { x: 350, y: 294, w: 220, h: 14, style: "gantry" },
        { x: 920, y: 454, w: 220, h: 16, style: "hvac" },
        // Zone 2: Crane Gantry Lockdown (1120..2080)
        { x: 1260, y: 444, w: 270, h: 16, style: "train" },
        { x: 1600, y: 350, w: 310, h: 15, style: "gantry" },
        { x: 1360, y: 218, w: 250, h: 14, style: "catwalk" },
        { x: 1920, y: 452, w: 220, h: 16, style: "hvac" },
        // Zone 3: Cargo Vault Deck (2080..3040)
        { x: 2240, y: 442, w: 280, h: 16, style: "train" },
        { x: 2590, y: 344, w: 300, h: 15, style: "gantry" },
        { x: 2350, y: 214, w: 250, h: 14, style: "overlook" },
        { x: 2880, y: 452, w: 220, h: 16, style: "hvac" },
        // Zone 4: High-Voltage Drydock (3040..4020)
        { x: 3220, y: 432, w: 290, h: 16, style: "train" },
        { x: 3580, y: 336, w: 300, h: 15, style: "gantry" },
        { x: 3330, y: 206, w: 250, h: 14, style: "overlook" },
        { x: 3840, y: 452, w: 220, h: 16, style: "hvac" },
        // Zone 5: Armada Boarding Ramp (4020..4980)
        { x: 4180, y: 438, w: 290, h: 16, style: "train" },
        { x: 4540, y: 340, w: 300, h: 15, style: "gantry" },
        { x: 4290, y: 210, w: 250, h: 14, style: "catwalk" },
        { x: 4780, y: 452, w: 220, h: 16, style: "hvac" },
        // Zone 6: Warship Dock Boss Arena (4980..5948)
        { x: 5080, y: 446, w: 250, h: 16, style: "train" },
        { x: 5610, y: 446, w: 250, h: 16, style: "train" },
        { x: 5320, y: 328, w: 320, h: 15, style: "gantry" },
        { x: 5370, y: 198, w: 220, h: 14, style: "catwalk" },
      ],
      pillars: [],
      steamVents: [
        { x: 500, y: GROUND_Y, w: 66 },
        { x: 1540, y: GROUND_Y, w: 66 },
        { x: 2520, y: GROUND_Y, w: 66 },
        { x: 3500, y: GROUND_Y, w: 66 },
        { x: 4460, y: GROUND_Y, w: 66 },
        { x: 5470, y: GROUND_Y, w: 66 },
      ],
      teslaPads: [
        { x: 760, y: GROUND_Y, w: 92, phaseOffset: 0.2 },
        { x: 1780, y: GROUND_Y, w: 94, phaseOffset: 1.5 },
        { x: 2740, y: GROUND_Y, w: 94, phaseOffset: 2.8 },
        { x: 3710, y: GROUND_Y, w: 94, phaseOffset: 1.1 },
        { x: 4660, y: GROUND_Y, w: 94, phaseOffset: 2.4 },
      ],
      lightningEnabled: false,
      stagePickups: [
        { x: 1130, y: GROUND_Y - 22, kind: "chi" },
        { x: 1480, y: 188, kind: "heart" },
        { x: 2475, y: 184, kind: "chi" },
        { x: 3455, y: 176, kind: "heart" },
        { x: 4415, y: 180, kind: "heart" },
        { x: 4930, y: GROUND_Y - 22, kind: "chi" },
      ],
      zones: [
        {
          title: "CONTAINER PIER 7",
          triggerX: 240,
          lockL: 52,
          lockR: 1160,
          queue: ["grunt", "overwatch", "ronin", "grunt", "cybershadow", "kunai"],
        },
        {
          title: "CRANE GANTRY LOCKDOWN",
          triggerX: 1280,
          lockL: 1120,
          lockR: 2140,
          queue: ["overwatch", "grunt", "cybershadow", "ronin", "overwatch", "grunt"],
          dialogue: (f) => [
            { speaker: "villain", name: "SYNDICATE GRUNT", portrait: "portrait_grunt", text: "Warlord's orders: energize the drydock coils and seal the crane gantries! Drop these ninjas into the bay!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Drydock coils just spiked red, Valeena! Ride the steam vents and stay aloft on the cranes!"
                  : "Pier voltage is surging, Wilder! Use the steam pipes to stay off the deck!",
            },
          ],
        },
        {
          title: "CARGO VAULT DECK",
          triggerX: 2260,
          lockL: 2100,
          lockR: 3120,
          queue: ["enforcer", "overwatch", "grunt", "ronin", "cybershadow"],
          dialogue: (f) => [
            { speaker: "villain", name: "HEAVY ENFORCER", portrait: "portrait_enforcer", text: "This weapons shipment is bound for Emperor Kurogane! You aren't touching a single crate!" },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Don't worry—I'm sinking the crates AND your riot shield!"
                  : "Then Kurogane can wait in the dark. Coming through.",
            },
          ],
        },
        {
          title: "HIGH-VOLTAGE DRYDOCK",
          triggerX: 3240,
          lockL: 3080,
          lockR: 4080,
          queue: ["cybershadow", "overwatch", "kunai", "enforcer", "ronin", "grunt"],
          dialogue: (f) => [
            { speaker: "villain", name: "TECH OVERWATCH", portrait: "portrait_overwatch", text: "Harbor drones scrambled! Crossfire matrix online—lock every exit!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Overwatch drones and an Enforcer backing them up, Valeena! Take out the ranged guys first!"
                  : "Heavy crossfire across the drydock, Wilder! Clear the Tech Overwatch units before tackling the Enforcer!",
            },
          ],
        },
        {
          title: "ARMADA BOARDING RAMP",
          triggerX: 4200,
          lockL: 4040,
          lockR: 5000,
          queue: ["enforcer", "cybershadow", "overwatch", "cybershadow", "ronin", "grunt"],
          dialogue: (f) => [
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "That's the flagship ramp straight ahead, Valeena! Iron Kraken's whole Syndicate Squad is stacked on the dock!"
                  : "Last pier before Iron Kraken Warlord, Wilder! Break through their boarding squad!",
            },
          ],
        },
        {
          title: "IRON KRAKEN WARLORD",
          isBoss: true,
          triggerX: 5100,
          lockL: 4960,
          lockR: 5948,
          queue: ["boss", "enforcer", "overwatch", "cybershadow", "grunt"],
          dialogue: (f) => [
            { speaker: "boss", name: "IRON KRAKEN WARLORD", text: `Nobody boards the Syndicate armada alive, ${f.name}! Feel the iron tide!` },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "That harbor armor is thick, Valeena—crack it open with a 5-hit Tempest or Parry Counter!"
                  : "Watch his shockwave slam, Wilder—jump the wave and punish him with Moonlight Iaido!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Big armor just means a bigger target for my war fan, Wilder. Watch this!"
                  : "Understood, Valeena. My blade cuts straight through harbor steel.",
            },
          ],
        },
      ],
    },
    {
      index: 5,
      id: "obsidian_dojo",
      num: 6,
      name: "Obsidian Dojo",
      fullName: "Chapter 6: Heart of the Syndicate",
      difficulty: "Mythic",
      diffClass: "diff-mythic",
      mechanic: "6.2km Finale • Pillars + Storm",
      bgKey: "bg_obsidian_dojo",
      theme: "pagoda",
      worldW: 6200,
      wallL: 52,
      wallR: 6148,
      bossName: "EMPEROR KUROGANE",
      enemyScale: 1.68,
      bossHp: 780,
      skyGrad: ["#190d14", "#33141c", "#54201f", "#12090e"],
      floorColors: ["#40272f", "#2a1820", "#180e14", "#0e080c"],
      copingColor: "#f5b841",
      railTopColor: "#a82428",
      railMidColor: "#5c171b",
      moteColors: ["#ff8c42", "#ffe17d"],
      weather: "embers",
      introDialogue: (f) =>
        f.id === "crimson_fan"
          ? [
              { speaker: "partner", text: "Valeena, you made it inside the volcanic Obsidian Dojo. Six inner halls, dragon pillars, magma vents, and storm lightning." },
              { speaker: "hero", text: "Every district, every Syndicate Squad commander, every boss led straight to this hall, M.Wilder." },
              { speaker: "partner", text: "I'm sealing off Kurogane's escape tunnels from the outside. End his reign—and come back in one piece." },
              { speaker: "hero", text: "Save me a seat on the penthouse roof at sunrise, Wilder. Here I go!" },
            ]
          : [
              { speaker: "partner", text: "M.Wilder, this is it—the innermost sanctum of the Crimson Syndicate! Six fortified chambers to Emperor Kurogane!" },
              { speaker: "hero", text: "I can feel the magma updrafts from here, Valeena. Obsidian pillars and storm lightning ahead." },
              { speaker: "partner", text: "I've cut off Kurogane's outer perimeter—there's nowhere left for him to run. Show him the full Shadow Suit!" },
              { speaker: "hero", text: "Locking in, Valeena. Let's end the Syndicate for good." },
            ],
      outroDialogue: (f) => [
        { speaker: "boss", name: "EMPEROR KUROGANE", text: "Magnificent... Not in a hundred years has a blade matched my Obsidian Guard... The city is yours..." },
        {
          speaker: "partner",
          text:
            f.id === "crimson_fan"
              ? "Valeena! Syndicate signals just went dark across every tower in the city—you actually took down Emperor Kurogane!"
              : "M.Wilder, you did it!! Every Syndicate frequency across the skyline just collapsed!",
        },
        {
          speaker: "hero",
          text:
            f.id === "crimson_fan"
              ? "Couldn't have pulled it off without your overwatch, Wilder. Look—dawn's breaking over the city."
              : "We took them down together, Valeena. The shadow over this skyline is finally lifted.",
        },
        {
          speaker: "partner",
          text:
            f.id === "crimson_fan"
              ? "Race you back to the penthouse roof, Valeena. First one there buys ramen!"
              : "Sunrise looks good on the city, Shadow Suit. Race you back to the rooftop—winner calls the next mission!",
        },
      ],
      platforms: [
        // Zone 1: Magma Gate Approach (0..1140)
        { x: 165, y: 454, w: 260, h: 16, style: "pagoda", lanterns: true },
        { x: 540, y: 392, w: 290, h: 15, style: "pagoda", lanterns: true },
        { x: 320, y: 262, w: 220, h: 14, style: "overlook" },
        { x: 920, y: 446, w: 220, h: 16, style: "pagoda" },
        // Zone 2: Dragon Pillar Hall (1140..2120)
        { x: 1280, y: 440, w: 250, h: 16, style: "pagoda", lanterns: true },
        { x: 1630, y: 344, w: 300, h: 15, style: "pagoda", lanterns: true },
        { x: 1400, y: 214, w: 250, h: 14, style: "overlook" },
        { x: 1960, y: 446, w: 220, h: 16, style: "pagoda" },
        // Zone 3: Forge of Shadows (2120..3120)
        { x: 2290, y: 438, w: 260, h: 16, style: "pagoda", lanterns: true },
        { x: 2640, y: 340, w: 300, h: 15, style: "pagoda", lanterns: true },
        { x: 2410, y: 210, w: 240, h: 14, style: "overlook" },
        { x: 2960, y: 448, w: 220, h: 16, style: "pagoda" },
        // Zone 4: Sanctum of Ember (3120..4120)
        { x: 3290, y: 430, w: 280, h: 16, style: "pagoda", lanterns: true },
        { x: 3650, y: 334, w: 310, h: 15, style: "pagoda", lanterns: true },
        { x: 3410, y: 200, w: 240, h: 14, style: "overlook" },
        { x: 3940, y: 448, w: 220, h: 16, style: "pagoda" },
        // Zone 5: Imperial Honor Guard (4120..5140)
        { x: 4300, y: 434, w: 270, h: 16, style: "pagoda", lanterns: true },
        { x: 4660, y: 336, w: 300, h: 15, style: "pagoda", lanterns: true },
        { x: 4420, y: 204, w: 240, h: 14, style: "overlook" },
        { x: 4940, y: 448, w: 220, h: 16, style: "pagoda" },
        // Zone 6: Emperor's Obsidian Throne (5140..6148)
        { x: 5240, y: 442, w: 250, h: 16, style: "pagoda", lanterns: true },
        { x: 5800, y: 442, w: 250, h: 16, style: "pagoda", lanterns: true },
        { x: 5480, y: 326, w: 320, h: 15, style: "pagoda", lanterns: true },
        { x: 5530, y: 196, w: 220, h: 14, style: "overlook" },
      ],
      pillars: [
        { x: 1555, y: 225, w: 38, h: GROUND_Y - 225 },
        { x: 2565, y: 220, w: 38, h: GROUND_Y - 220 },
        { x: 3575, y: 215, w: 38, h: GROUND_Y - 215 },
        { x: 4585, y: 220, w: 38, h: GROUND_Y - 220 },
        { x: 5620, y: 255, w: 38, h: GROUND_Y - 255 },
      ],
      steamVents: [
        { x: 860, y: GROUND_Y, w: 66 },
        { x: 2210, y: GROUND_Y, w: 66 },
        { x: 3210, y: GROUND_Y, w: 66 },
        { x: 4220, y: GROUND_Y, w: 66 },
        { x: 5370, y: GROUND_Y, w: 66 },
      ],
      teslaPads: [],
      lightningEnabled: true,
      stagePickups: [
        { x: 1140, y: GROUND_Y - 22, kind: "chi" },
        { x: 1525, y: 184, kind: "heart" },
        { x: 2530, y: 180, kind: "chi" },
        { x: 3530, y: 170, kind: "heart" },
        { x: 4540, y: 174, kind: "heart" },
        { x: 5060, y: GROUND_Y - 22, kind: "heart" },
        { x: 5110, y: GROUND_Y - 22, kind: "chi" },
      ],
      zones: [
        {
          title: "MAGMA GATE APPROACH",
          triggerX: 250,
          lockL: 52,
          lockR: 1180,
          queue: ["grunt", "cybershadow", "overwatch", "ronin", "grunt", "kunai"],
        },
        {
          title: "DRAGON PILLAR HALL",
          triggerX: 1320,
          lockL: 1160,
          lockR: 2180,
          queue: ["enforcer", "cybershadow", "overwatch", "ronin", "grunt", "cybershadow"],
          dialogue: (f) => [
            { speaker: "boss", name: "EMPEROR KUROGANE", text: "Show them the true fury of the Obsidian Guard! Leave no shadow standing!" },
            { speaker: "villain", name: "CYBER-SHADOW", portrait: "portrait_cybershadow", text: "By the Emperor's decree—your legacy ends inside the Dragon Hall!" },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Obsidian elites inbound, Valeena—wall-jump the dragon pillars and stay ahead of the lightning!"
                  : "Kurogane's personal guard is rushing the hall, Wilder! Keep those combos flowing!",
            },
          ],
        },
        {
          title: "FORGE OF SHADOWS",
          triggerX: 2320,
          lockL: 2160,
          lockR: 3180,
          queue: ["enforcer", "overwatch", "grunt", "cybershadow", "enforcer", "ronin"],
          dialogue: (f) => [
            { speaker: "villain", name: "HEAVY ENFORCER", portrait: "portrait_enforcer", text: "Every cyber-blade and riot shield in this city was forged right here—and we'll bury you in it!" },
            { speaker: "villain", name: "TECH OVERWATCH", portrait: "portrait_overwatch", text: "Dual Enforcers up front, Recon Drones high! Lock all firing arcs!" },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Then let's melt this forge down to ash, Wilder!"
                  : "Two Enforcers and Overwatch support—breaking their formation now.",
            },
          ],
        },
        {
          title: "SANCTUM OF EMBER",
          triggerX: 3320,
          lockL: 3160,
          lockR: 4180,
          queue: ["cybershadow", "overwatch", "ronin", "kunai", "enforcer", "cybershadow", "grunt"],
          dialogue: (f) => [
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "Halfway through Kurogane's inner dojo, Valeena! Thermal vents are active—use them to dodge ground shockwaves!"
                  : "You're tearing right through the Sanctum, Wilder! Stay sharp—his inner assassins are closing fast!",
            },
          ],
        },
        {
          title: "IMPERIAL HONOR GUARD",
          triggerX: 4320,
          lockL: 4160,
          lockR: 5160,
          queue: ["enforcer", "cybershadow", "overwatch", "enforcer", "ronin", "cybershadow"],
          dialogue: (f) => [
            { speaker: "villain", name: "SYNDICATE GRUNT", portrait: "portrait_grunt", text: "All Syndicate Squad veterans—form the final wall before the Obsidian Throne! Do not yield!" },
            { speaker: "villain", name: "TECH OVERWATCH", portrait: "portrait_overwatch", text: "Maximum power to every drone and kinetic shield! Stop them here!" },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Last line of defense before Kurogane, Wilder. Time to unleash everything!"
                  : "One final wall between us and the Emperor, Valeena. Breaking straight through.",
            },
          ],
        },
        {
          title: "EMPEROR KUROGANE",
          isBoss: true,
          triggerX: 5260,
          lockL: 5120,
          lockR: 6148,
          queue: ["boss", "enforcer", "cybershadow", "overwatch", "ronin", "grunt"],
          dialogue: (f) => [
            { speaker: "boss", name: "EMPEROR KUROGANE", text: `Five strongholds and my entire Syndicate Squad fallen... Now stand before the Sovereign of Obsidian, ${f.name}!` },
            {
              speaker: "partner",
              text:
                f.id === "crimson_fan"
                  ? "This is the final fight, Valeena! Watch his blade glint, parry everything, and unleash Crimson Tempest!"
                  : "End of the line, M.Wilder! Combine your 5-hit Moonlight Iaido with Parry Counters—finish him!",
            },
            {
              speaker: "hero",
              text:
                f.id === "crimson_fan"
                  ? "Every petal, every flame, every combo leads right here. Let's dance, Emperor!"
                  : "No more proxies, Kurogane. Draw your blade and face the Shadow Suit!",
            },
          ],
        },
      ],
    },
  ];

  // --------------------------------------------------------------------------
  // Sprite & Image Loader
  // --------------------------------------------------------------------------
  const ASSET_KEYS = [
    "skyline_bg",
    "bg_neon_subway",
    "bg_crimson_pagoda",
    "bg_storm_citadel",
    "bg_shadow_docks",
    "bg_obsidian_dojo",
    "ninja_idle",
    "ninja_run1",
    "ninja_run2",
    "ninja_run3",
    "ninja_run4",
    "ninja_jump",
    "ninja_slash1",
    "ninja_slash2",
    "ninja_throw",
    "ninja_dash",
    "kunoichi_idle",
    "kunoichi_run1",
    "kunoichi_run2",
    "kunoichi_run3",
    "kunoichi_run4",
    "kunoichi_jump",
    "kunoichi_slash1",
    "kunoichi_slash2",
    "kunoichi_throw",
    "kunoichi_dash",
    "enemy_ronin_idle",
    "enemy_ronin_run1",
    "enemy_ronin_run2",
    "enemy_ronin_windup",
    "enemy_ronin_atk",
    "enemy_kunai",
    "enemy_kunai_run1",
    "enemy_kunai_run2",
    "enemy_kunai_atk",
    "enemy_boss",
    "enemy_boss_run",
    "enemy_boss_run2",
    "enemy_boss_windup",
    "enemy_boss_atk",
    "enemy_boss_slam",
    "enemy_boss_fan",
    "enemy_grunt_idle",
    "enemy_grunt_run1",
    "enemy_grunt_run2",
    "enemy_grunt_atk",
    "enemy_grunt_atk2",
    "enemy_grunt_shoot",
    "enemy_cybershadow_idle",
    "enemy_cybershadow_run1",
    "enemy_cybershadow_run2",
    "enemy_cybershadow_windup",
    "enemy_cybershadow_atk",
    "enemy_cybershadow_jump",
    "enemy_enforcer_idle",
    "enemy_enforcer_run1",
    "enemy_enforcer_run2",
    "enemy_enforcer_atk",
    "enemy_enforcer_bash",
    "enemy_enforcer_slam",
    "enemy_overwatch_idle",
    "enemy_overwatch_run1",
    "enemy_overwatch_run2",
    "enemy_overwatch_atk",
    "portrait_grunt",
    "portrait_cybershadow",
    "portrait_enforcer",
    "portrait_overwatch",
  ];

  const sprites = {};

  function getAssetUrl(key) {
    const inlineMap = window.INLINE_ASSETS || null;
    return inlineMap && inlineMap[key] ? inlineMap[key] : `./assets/${key}.webp`;
  }

  function loadAssets() {
    ASSET_KEYS.forEach((key) => {
      const img = new Image();
      img.src = getAssetUrl(key);
      sprites[key] = img;
    });
  }

  const SPRITE_META = {
    ninja_idle: { h: 108, offsetX: 8 },
    ninja_run1: { h: 106, offsetX: 4 },
    ninja_run2: { h: 106, offsetX: 4 },
    ninja_run3: { h: 106, offsetX: 4 },
    ninja_run4: { h: 106, offsetX: 4 },
    ninja_jump: { h: 100, offsetX: 0 },
    ninja_slash1: { h: 112, offsetX: 28 },
    ninja_slash2: { h: 118, offsetX: 12 },
    ninja_throw: { h: 108, offsetX: 10 },
    ninja_dash: { h: 98, offsetX: -12 },
    kunoichi_idle: { h: 108, offsetX: 6 },
    kunoichi_run1: { h: 106, offsetX: 6 },
    kunoichi_run2: { h: 106, offsetX: 6 },
    kunoichi_run3: { h: 106, offsetX: 6 },
    kunoichi_run4: { h: 106, offsetX: 6 },
    kunoichi_jump: { h: 100, offsetX: 4 },
    kunoichi_slash1: { h: 110, offsetX: 20 },
    kunoichi_slash2: { h: 118, offsetX: 8 },
    kunoichi_throw: { h: 108, offsetX: 12 },
    kunoichi_dash: { h: 100, offsetX: -8 },
    enemy_ronin_idle: { h: 108, offsetX: 4 },
    enemy_ronin_run1: { h: 106, offsetX: 4 },
    enemy_ronin_run2: { h: 106, offsetX: 4 },
    enemy_ronin_windup: { h: 118, offsetX: 2 },
    enemy_ronin_atk: { h: 106, offsetX: 22 },
    enemy_kunai: { h: 104, offsetX: 14 },
    enemy_kunai_run1: { h: 104, offsetX: 4 },
    enemy_kunai_run2: { h: 104, offsetX: 4 },
    enemy_kunai_atk: { h: 104, offsetX: 18 },
    enemy_boss: { h: 144, offsetX: 14 },
    enemy_boss_run: { h: 144, offsetX: 14 },
    enemy_boss_run2: { h: 144, offsetX: 10 },
    enemy_boss_windup: { h: 160, offsetX: 8 },
    enemy_boss_atk: { h: 146, offsetX: 30 },
    enemy_boss_slam: { h: 146, offsetX: 18 },
    enemy_boss_fan: { h: 144, offsetX: 16 },
    enemy_grunt_idle: { h: 106, offsetX: 6 },
    enemy_grunt_run1: { h: 104, offsetX: 4 },
    enemy_grunt_run2: { h: 104, offsetX: 4 },
    enemy_grunt_atk: { h: 116, offsetX: 10 },
    enemy_grunt_atk2: { h: 104, offsetX: 20 },
    enemy_grunt_shoot: { h: 106, offsetX: 16 },
    enemy_cybershadow_idle: { h: 106, offsetX: 4 },
    enemy_cybershadow_run1: { h: 104, offsetX: 4 },
    enemy_cybershadow_run2: { h: 104, offsetX: 4 },
    enemy_cybershadow_windup: { h: 102, offsetX: 6 },
    enemy_cybershadow_atk: { h: 110, offsetX: 18 },
    enemy_cybershadow_jump: { h: 104, offsetX: 2 },
    enemy_enforcer_idle: { h: 128, offsetX: 10 },
    enemy_enforcer_run1: { h: 126, offsetX: 8 },
    enemy_enforcer_run2: { h: 126, offsetX: 8 },
    enemy_enforcer_atk: { h: 140, offsetX: 8 },
    enemy_enforcer_bash: { h: 126, offsetX: 14 },
    enemy_enforcer_slam: { h: 128, offsetX: 20 },
    enemy_overwatch_idle: { h: 112, offsetX: 4 },
    enemy_overwatch_run1: { h: 112, offsetX: 4 },
    enemy_overwatch_run2: { h: 112, offsetX: 4 },
    enemy_overwatch_atk: { h: 114, offsetX: 12 },
  };

  // --------------------------------------------------------------------------
  // Procedural Web Audio Synthesizer
  // --------------------------------------------------------------------------
  const SFX = {
    ctx: null,
    muted: false,
    ensure() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    noise(duration, filterFreq, q, gainVal, type = "bandpass") {
      const ac = this.ensure();
      if (!ac) return;
      const len = Math.max(1, Math.floor(ac.sampleRate * duration));
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource();
      src.buffer = buf;
      const filter = ac.createBiquadFilter();
      filter.type = type;
      filter.frequency.setValueAtTime(filterFreq, ac.currentTime);
      filter.frequency.exponentialRampToValueAtTime(Math.max(100, filterFreq * 0.28), ac.currentTime + duration);
      filter.Q.value = q;
      const g = ac.createGain();
      g.gain.setValueAtTime(gainVal, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
      src.connect(filter).connect(g).connect(ac.destination);
      src.start();
    },
    tone(freqStart, freqEnd, duration, type, gainVal) {
      const ac = this.ensure();
      if (!ac) return;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), ac.currentTime + duration);
      g.gain.setValueAtTime(gainVal, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
      osc.connect(g).connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + duration + 0.01);
    },
    slash(step) {
      this.noise(0.11, 1500 + step * 350, 2.2, 0.22, "bandpass");
      this.tone(420 + step * 90, 170, 0.08, "triangle", 0.08);
    },
    hit(heavy) {
      this.tone(heavy ? 170 : 210, 48, heavy ? 0.14 : 0.09, "sawtooth", heavy ? 0.18 : 0.12);
      this.noise(0.07, 900, 1.0, heavy ? 0.2 : 0.13, "lowpass");
    },
    parry() {
      this.tone(1760, 2400, 0.16, "triangle", 0.18);
      this.tone(2640, 1980, 0.22, "sine", 0.14);
      this.noise(0.06, 4200, 4.0, 0.14, "bandpass");
    },
    guardUp() {
      this.tone(420, 620, 0.055, "triangle", 0.065);
    },
    block() {
      this.tone(680, 260, 0.11, "triangle", 0.16);
      this.tone(1240, 880, 0.09, "sine", 0.11);
      this.noise(0.07, 2600, 3.2, 0.18, "bandpass");
    },
    guardBreak() {
      this.tone(280, 68, 0.28, "sawtooth", 0.2);
      this.noise(0.18, 950, 1.5, 0.22, "bandpass");
    },
    shuriken() {
      this.noise(0.08, 3400, 3.5, 0.15, "highpass");
      this.tone(920, 420, 0.07, "sine", 0.09);
    },
    dash() {
      this.noise(0.16, 1100, 1.4, 0.24, "bandpass");
      this.tone(540, 140, 0.16, "sawtooth", 0.1);
    },
    jump(isDouble) {
      this.tone(isDouble ? 360 : 210, isDouble ? 680 : 410, 0.1, "sine", 0.1);
    },
    steam() {
      this.noise(0.24, 2200, 1.1, 0.2, "highpass");
      this.tone(280, 740, 0.18, "sine", 0.12);
    },
    zap() {
      this.noise(0.14, 2800, 2.0, 0.18, "bandpass");
      this.tone(920, 220, 0.14, "sawtooth", 0.14);
    },
    thunder() {
      this.noise(0.42, 650, 0.8, 0.28, "lowpass");
      this.tone(160, 42, 0.36, "sawtooth", 0.18);
    },
    hurt() {
      this.tone(160, 55, 0.2, "sawtooth", 0.2);
      this.noise(0.12, 480, 1.2, 0.18, "lowpass");
    },
    pickup() {
      const ac = this.ensure();
      if (!ac) return;
      this.tone(587, 880, 0.1, "triangle", 0.13);
      setTimeout(() => this.tone(880, 1175, 0.14, "triangle", 0.13), 75);
    },
    waveClear() {
      this.tone(440, 440, 0.11, "triangle", 0.12);
      setTimeout(() => this.tone(554, 554, 0.11, "triangle", 0.12), 95);
      setTimeout(() => this.tone(659, 880, 0.22, "triangle", 0.14), 190);
    },
    stageClear() {
      this.tone(523, 523, 0.12, "triangle", 0.14);
      setTimeout(() => this.tone(659, 659, 0.12, "triangle", 0.14), 100);
      setTimeout(() => this.tone(784, 784, 0.12, "triangle", 0.15), 200);
      setTimeout(() => this.tone(1046, 1046, 0.34, "triangle", 0.18), 310);
    },
    bossWarn() {
      this.tone(110, 82, 0.42, "sawtooth", 0.18);
      setTimeout(() => this.tone(110, 74, 0.5, "sawtooth", 0.2), 260);
    },
    blip() {
      this.tone(660, 780, 0.045, "triangle", 0.07);
    },
    comms() {
      this.tone(920, 1180, 0.055, "sine", 0.08);
      setTimeout(() => this.tone(1240, 1480, 0.06, "triangle", 0.07), 58);
    },
  };

  // --------------------------------------------------------------------------
  // Persistent Progress & Fighter Selection
  // --------------------------------------------------------------------------
  let progress = { stages: {} };
  const RANK_ORDER = { C: 1, B: 2, A: 3, S: 4 };

  function loadProgress() {
    try {
      const raw = localStorage.getItem("shadow_suit_stage_progress_v2");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && parsed.stages) progress = parsed;
      }
    } catch (_) {}
  }

  function saveStageResult(stageId, score, rank, cleared) {
    const cur = progress.stages[stageId] || { bestScore: 0, bestRank: null, cleared: false };
    if (score > cur.bestScore) cur.bestScore = score;
    if (cleared) cur.cleared = true;
    if (rank && (!cur.bestRank || (RANK_ORDER[rank] || 0) > (RANK_ORDER[cur.bestRank] || 0))) {
      cur.bestRank = rank;
    }
    progress.stages[stageId] = cur;
    try {
      localStorage.setItem("shadow_suit_stage_progress_v2", JSON.stringify(progress));
    } catch (_) {}
    renderStageSelector();
  }

  function getCampaignSummary() {
    let totalBest = 0;
    let clearedCount = 0;
    STAGES.forEach((st) => {
      const rec = progress.stages[st.id];
      if (rec) {
        totalBest += rec.bestScore || 0;
        if (rec.cleared) clearedCount++;
      }
    });
    return { totalBest, clearedCount };
  }

  // --------------------------------------------------------------------------
  // Fighter Select & Stage Select UI Rendering
  // --------------------------------------------------------------------------
  let selectedFighterIndex = 0;
  let currentFighter = FIGHTERS[0];
  let selectedStageIndex = 0;
  let currentStage = STAGES[0];

  function loadSelectedFighter() {
    try {
      const saved = parseInt(localStorage.getItem("shadow_suit_fighter_idx") || "0", 10);
      if (saved >= 0 && saved < FIGHTERS.length) {
        selectedFighterIndex = saved;
        currentFighter = FIGHTERS[saved];
      }
    } catch (_) {}
  }

  function applyFighterChrome() {
    const f = currentFighter;
    if (hudAvatarImg) {
      hudAvatarImg.src = getAssetUrl(f.portraitKey);
      hudAvatarImg.alt = `${f.name} Portrait`;
    }
    if (btnStarLabel) btnStarLabel.textContent = f.rangedLabel;
    if (fighterActiveLabelEl) {
      fighterActiveLabelEl.textContent = f.activeLabel;
      fighterActiveLabelEl.style.color = f.id === "crimson_fan" ? "#ff7b75" : "var(--chi-cyan-hi)";
    }
    if (fighterComboTipEl && f.comboTipHtml) {
      fighterComboTipEl.innerHTML = f.comboTipHtml;
      fighterComboTipEl.classList.toggle("crimson", f.id === "crimson_fan");
    }
  }

  let activePreviewSkillIdx = -1;

  function applyShowcasePose(pose, label, animatePop = false) {
    if (!charFullbodyImg) return;
    const f = currentFighter;
    const isBlock = pose === "block";
    const spritePose = isBlock ? "idle" : pose || "idle";
    charFullbodyImg.src = getAssetUrl(`${f.spritePrefix}_${spritePose}`);
    charFullbodyImg.alt = `${f.name} — ${label || "Ready Stance"}`;
    if (charPoseBadgeEl) charPoseBadgeEl.textContent = label || "READY STANCE";
    if (charShieldFxEl) charShieldFxEl.classList.toggle("visible", isBlock);

    if (animatePop) {
      charFullbodyImg.classList.remove("pose-pop");
      void charFullbodyImg.offsetWidth;
      charFullbodyImg.classList.add("pose-pop");
    } else {
      charFullbodyImg.classList.remove("pose-pop");
    }
  }

  function renderCharacterScreen() {
    const f = currentFighter;
    const isCrimson = f.id === "crimson_fan";
    activePreviewSkillIdx = -1;

    if (charHeroStageEl) charHeroStageEl.classList.toggle("theme-crimson", isCrimson);
    if (charWeaponCardEl) charWeaponCardEl.classList.toggle("theme-crimson", isCrimson);
    if (charHpBadgeEl) charHpBadgeEl.textContent = `${f.maxHp} HP`;
    applyShowcasePose("idle", "READY STANCE", false);

    if (charWeaponIconEl) charWeaponIconEl.innerHTML = f.weaponSvg || "";
    if (charWeaponNameEl) charWeaponNameEl.textContent = f.weaponName || f.weapon;
    if (charWeaponPerkEl) charWeaponPerkEl.textContent = f.weaponPerk || f.trait;

    if (charNameEl) charNameEl.textContent = f.name;
    if (charRoleEl) {
      charRoleEl.textContent = f.role || f.weapon;
      charRoleEl.classList.toggle("theme-crimson", isCrimson);
    }
    if (charBioEl) charBioEl.textContent = f.bio || "";

    if (charStatsGridEl && f.stats) {
      charStatsGridEl.innerHTML = f.stats
        .map(
          (st) => `
          <div class="char-stat-item">
            <div class="char-stat-top">
              <span>${st.label}</span>
              <strong>${st.value}</strong>
            </div>
            <div class="char-stat-track">
              <div class="char-stat-fill${isCrimson ? " fill-crimson" : ""}" style="width: ${st.pct}%"></div>
            </div>
          </div>`
        )
        .join("");
    }

    if (charSkillsListEl && f.skills) {
      charSkillsListEl.innerHTML = "";
      f.skills.forEach((sk, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `char-skill-card${isCrimson ? " theme-crimson" : ""}`;
        btn.setAttribute("role", "listitem");
        btn.dataset.skillIndex = String(idx);
        btn.innerHTML = `
          <div class="char-skill-icon kind-${sk.kind}">${SKILL_ICONS[sk.kind] || SKILL_ICONS.slash}</div>
          <div class="char-skill-body">
            <div class="char-skill-top">
              <span class="char-skill-name">${sk.name}</span>
              <span class="char-skill-tags">
                <span class="skill-input-tag">${sk.input}</span>
                <span class="skill-cost-tag${sk.isDmg ? " cost-dmg" : ""}">${sk.tag}</span>
              </span>
            </div>
            <div class="char-skill-desc">${sk.desc}</div>
          </div>
        `;
        btn.addEventListener("click", () => {
          SFX.ensure();
          const alreadyActive = activePreviewSkillIdx === idx;
          charSkillsListEl.querySelectorAll(".char-skill-card").forEach((el) => el.classList.remove("active"));
          if (alreadyActive) {
            activePreviewSkillIdx = -1;
            applyShowcasePose("idle", "READY STANCE", true);
            SFX.blip();
          } else {
            activePreviewSkillIdx = idx;
            btn.classList.add("active");
            applyShowcasePose(sk.pose, sk.poseLabel, true);
            if (sk.kind === "block") SFX.block();
            else if (sk.kind === "dash") SFX.dash();
            else if (sk.kind === "ranged") SFX.shuriken();
            else SFX.slash(idx + 1);
          }
        });
        charSkillsListEl.appendChild(btn);
      });
    }

    if (charRosterStripEl) {
      charRosterStripEl.innerHTML = "";
      FIGHTERS.forEach((fighter, idx) => {
        const isSelected = idx === selectedFighterIndex;
        const card = document.createElement("button");
        card.type = "button";
        card.className = `fighter-card ${fighter.cardClass}${isSelected ? " selected" : ""}`;
        card.setAttribute("role", "radio");
        card.setAttribute("aria-checked", String(isSelected));
        card.dataset.fighterId = fighter.id;
        card.innerHTML = `
          <div class="fighter-thumb">
            <img src="${getAssetUrl(fighter.portraitKey)}" alt="${fighter.name}" />
          </div>
          <div class="fighter-meta">
            <div class="fighter-name">${fighter.name}</div>
            <div class="fighter-weapon">${fighter.weapon}</div>
            <div class="fighter-trait">${fighter.trait}</div>
          </div>
        `;
        card.addEventListener("click", () => {
          SFX.ensure();
          SFX.blip();
          selectFighter(idx);
        });
        charRosterStripEl.appendChild(card);
      });
    }

    const activeSt = STAGES[selectedStageIndex];
    if (btnCharPlay && activeSt) {
      btnCharPlay.textContent = `Play Ch ${activeSt.num} • ${f.name}`;
    }
  }

  function selectFighter(idx) {
    selectedFighterIndex = Math.max(0, Math.min(FIGHTERS.length - 1, idx));
    currentFighter = FIGHTERS[selectedFighterIndex];
    try {
      localStorage.setItem("shadow_suit_fighter_idx", String(selectedFighterIndex));
    } catch (_) {}
    applyFighterChrome();
    if (mode === "title") state = createFreshState(currentStage, currentFighter);
    renderFighterSelector();
    renderCharacterScreen();
  }

  function renderFighterSelector() {
    applyFighterChrome();
    if (!fighterGridEl) return;
    fighterGridEl.innerHTML = "";
    FIGHTERS.forEach((f, idx) => {
      const isSelected = idx === selectedFighterIndex;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `fighter-card ${f.cardClass}${isSelected ? " selected" : ""}`;
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(isSelected));
      card.dataset.fighterId = f.id;
      card.innerHTML = `
        <div class="fighter-thumb">
          <img src="${getAssetUrl(f.portraitKey)}" alt="${f.name}" />
        </div>
        <div class="fighter-meta">
          <div class="fighter-name">${f.name}</div>
          <div class="fighter-weapon">${f.weapon}</div>
          <div class="fighter-trait">${f.trait}</div>
        </div>
      `;
      card.addEventListener("click", () => {
        SFX.ensure();
        selectFighter(idx);
      });
      fighterGridEl.appendChild(card);
    });
  }

  function selectStage(idx) {
    selectedStageIndex = Math.max(0, Math.min(STAGES.length - 1, idx));
    currentStage = STAGES[selectedStageIndex];
    if (mode === "title") state = createFreshState(currentStage, currentFighter);
    renderStageSelector();
  }

  function renderStageSelector() {
    const summary = getCampaignSummary();
    campaignProgressEl.textContent = `${summary.clearedCount} / ${STAGES.length} CLEARED`;
    titleBestScoreEl.textContent = summary.totalBest.toLocaleString();
    titleBestWaveEl.textContent = `${summary.clearedCount} / ${STAGES.length}`;

    const activeSt = STAGES[selectedStageIndex];
    btnStart.textContent = `Start Chapter ${activeSt.num}: ${activeSt.name}`;
    if (btnCharPlay) btnCharPlay.textContent = `Play Ch ${activeSt.num} • ${currentFighter.name}`;

    stageGridEl.innerHTML = "";
    STAGES.forEach((st, idx) => {
      const rec = progress.stages[st.id];
      const isSelected = idx === selectedStageIndex;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "stage-card" + (isSelected ? " selected" : "");
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(isSelected));
      card.dataset.stageIndex = String(idx);

      const rankBadge = rec && rec.cleared
        ? `<span class="stage-rank-tag">★ ${rec.bestRank || "B"}</span>`
        : `<span class="stage-rank-tag unplayed">NEW</span>`;

      card.innerHTML = `
        <div class="stage-thumb">
          <img src="${getAssetUrl(st.bgKey)}" alt="${st.fullName}" />
          <span class="stage-num-tag">CH ${st.num}</span>
          ${rankBadge}
        </div>
        <div class="stage-info">
          <div class="stage-name">${st.name}</div>
          <div class="stage-mechanic">${st.mechanic}</div>
          <div class="stage-foot">
            <span class="diff-pill ${st.diffClass}">${st.difficulty}</span>
            <span class="stage-waves-lbl">${st.zones.length} Zones</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => {
        SFX.ensure();
        selectStage(idx);
      });
      stageGridEl.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // Story Dialogue & Dual-Character Comms Engine (M.Wilder <-> Valeena)
  // --------------------------------------------------------------------------
  let dialogueQueue = [];
  let dialogueTotalLines = 0;
  let dialogueLineIndex = 0;
  let dialogueCallback = null;
  let commsToastTimer = 0;
  let commsToastCooldown = 0;
  let commsCallCounter = 0;

  function getPartnerFighter(activeFighter) {
    const cur = activeFighter || (state && state.fighter) || FIGHTERS[selectedFighterIndex] || FIGHTERS[0];
    return cur.id === "crimson_fan" ? FIGHTERS[0] : FIGHTERS[1];
  }

  function hideCommsToast() {
    commsToastTimer = 0;
    if (commsToastEl) commsToastEl.classList.add("hidden");
  }

  function showCommsToast(text, duration = 3.2, force = false) {
    if (!commsToastEl || !state || mode !== "playing") return;
    if (!force && commsToastCooldown > 0) return;
    const partner = getPartnerFighter(state.fighter);
    const isPartnerValeena = partner.id === "crimson_fan";
    commsToastImg.src = getAssetUrl(partner.portraitKey);
    commsToastSpeakerEl.textContent = partner.name;
    commsToastTextEl.textContent = text;
    commsToastEl.classList.remove("hidden", "speaker-mwilder", "speaker-valeena");
    commsToastEl.classList.add(isPartnerValeena ? "speaker-valeena" : "speaker-mwilder");
    commsToastTimer = duration;
    commsToastCooldown = force ? 2.6 : 6.2;
    SFX.comms();
  }

  function updateCommsToast(dt) {
    if (commsToastCooldown > 0) commsToastCooldown -= dt;
    if (commsToastTimer > 0) {
      commsToastTimer -= dt;
      if (commsToastTimer <= 0 && commsToastEl) {
        commsToastEl.classList.add("hidden");
      }
    }
  }

  function playDialogue(lines, onDone) {
    if (!lines || lines.length === 0) {
      if (onDone) onDone();
      return;
    }
    hideCommsToast();
    dialogueQueue = lines.slice();
    dialogueTotalLines = dialogueQueue.length;
    dialogueLineIndex = 0;
    dialogueCallback = onDone || null;
    mode = "dialogue";
    input.left = false;
    input.right = false;
    input.up = false;
    input.down = false;
    input.block = false;
    input.blockJustPressed = false;
    btnLeft.classList.remove("pressed");
    btnRight.classList.remove("pressed");
    if (btnUp) btnUp.classList.remove("pressed");
    if (btnDown) btnDown.classList.remove("pressed");
    if (btnBlock) {
      btnBlock.classList.remove("pressed");
      btnBlock.classList.remove("blocking");
    }
    kbHintEl.style.visibility = "hidden";
    showNextDialogueLine();
  }

  function showNextDialogueLine() {
    if (dialogueQueue.length === 0) {
      closeDialogue();
      return;
    }
    const line = dialogueQueue.shift();
    dialogueLineIndex++;
    const active = state.fighter;
    const partner = getPartnerFighter(active);
    const sp = line.speaker || "hero";

    let portraitKey = active.portraitKey;
    let speakerName = active.name;
    let isBoss = false;
    let isPartner = false;
    let isValeenaSpeaker = active.id === "crimson_fan";
    let channelHtml = "ON FIELD";
    let isComms = false;

    if (sp === "boss" || sp === "villain") {
      isBoss = true;
      portraitKey = line.portrait || "boss_portrait";
      speakerName = line.name || state.stage.bossName;
      channelHtml = line.channel || (line.portrait ? "SYNDICATE SQUAD" : "HOSTILE SIGNAL");
    } else if (sp === "partner") {
      isPartner = true;
      isComms = true;
      portraitKey = partner.portraitKey;
      speakerName = line.name || partner.name;
      isValeenaSpeaker = partner.id === "crimson_fan";
      channelHtml = `<span class="comms-bars" aria-hidden="true"><i></i><i></i><i></i></span>COMMS LINK`;
    } else if (sp === "mwilder" || sp === "valeena") {
      const targetFighter = sp === "valeena" ? FIGHTERS[1] : FIGHTERS[0];
      isPartner = targetFighter.id !== active.id;
      isComms = isPartner || Boolean(line.comms);
      portraitKey = targetFighter.portraitKey;
      speakerName = line.name || targetFighter.name;
      isValeenaSpeaker = targetFighter.id === "crimson_fan";
      channelHtml = isComms
        ? `<span class="comms-bars" aria-hidden="true"><i></i><i></i><i></i></span>COMMS LINK`
        : "ON FIELD";
    } else {
      // speaker === "hero"
      isComms = Boolean(line.comms);
      channelHtml = isComms
        ? `<span class="comms-bars" aria-hidden="true"><i></i><i></i><i></i></span>COMMS LINK`
        : "ON FIELD";
    }

    dialogueCard.classList.remove("speaker-boss", "speaker-partner", "speaker-comms", "speaker-mwilder", "speaker-valeena");
    if (isBoss) {
      dialogueCard.classList.add("speaker-boss");
    } else {
      dialogueCard.classList.add(isValeenaSpeaker ? "speaker-valeena" : "speaker-mwilder");
      if (isPartner) dialogueCard.classList.add("speaker-partner");
      if (isComms) dialogueCard.classList.add("speaker-comms");
    }

    dialoguePortraitImg.src = getAssetUrl(portraitKey);
    dialogueSpeakerEl.textContent = speakerName;
    if (dialogueChannelEl) dialogueChannelEl.innerHTML = channelHtml;
    if (dialogueProgressEl) dialogueProgressEl.textContent = `${dialogueLineIndex} / ${dialogueTotalLines}`;
    dialogueTextEl.textContent = line.text;
    dialogueOverlay.classList.remove("hidden");

    if (isComms) SFX.comms();
    else SFX.blip();
  }

  function closeDialogue() {
    dialogueQueue = [];
    dialogueOverlay.classList.add("hidden");
    kbHintEl.style.visibility = "";
    const cb = dialogueCallback;
    dialogueCallback = null;
    if (mode === "dialogue") mode = "playing";
    if (cb) cb();
  }

  function openPartnerCommsCall() {
    if (mode !== "playing" || !state) return;
    const f = state.fighter;
    const st = state.stage;
    const p = state.player;
    const isVal = f.id === "crimson_fan";
    const bossActive = state.enemies.some((e) => !e.dead && e.type === "boss");
    const lowHp = p.hp <= p.maxHp * 0.4;
    commsCallCounter++;

    let lines;
    if (bossActive) {
      lines = isVal
        ? [
            { speaker: "hero", text: `M.Wilder, ${st.bossName} hits like a freight train! Any weak spots?` },
            { speaker: "partner", text: `Watch the bright blade glint right before they swing, Valeena. Tap Block for a Perfect Parry, then hit Slash for Crimson Counter!` },
            { speaker: "hero", text: "Parry into Crimson Counter—got it. Watch this!" },
          ]
        : [
            { speaker: "hero", text: `Valeena, ${st.bossName} is pressuring hard. Read me the opening.` },
            { speaker: "partner", text: "Wait for their blade glint, Wilder! Perfect Parry stuns them wide open—follow straight into Iaido Counter or a 5-hit Moonlight chain!" },
            { speaker: "hero", text: "Copy that. Closing the distance now." },
          ];
    } else if (lowHp) {
      lines = isVal
        ? [
            { speaker: "partner", text: "Valeena, your vitals are dropping! Pull back behind Block and check the upper platforms for Heart pickups." },
            { speaker: "hero", text: "Relax, Wilder—a few scratches won't slow me down. I'll grab the next heal and finish this zone." },
          ]
        : [
            { speaker: "partner", text: "Wilder, your armor's taking heavy hits! Hold Block to absorb sword swings and look high for Heart orbs!" },
            { speaker: "hero", text: "Understood, Valeena. Tightening my guard and resetting tempo." },
          ];
    } else {
      const stageTips = {
        dusk_rooftop: isVal
          ? [
              { speaker: "hero", text: "Comms check, M.Wilder—how's the east helipad looking from your perch?" },
              { speaker: "partner", text: "Heavy ronin patrols and kunai scouts ahead. Dash into Slash for Phoenix Uppercut to launch them off the catwalks." },
              { speaker: "hero", text: "Already warming up the war fan. Stay on overwatch!" },
            ]
          : [
              { speaker: "hero", text: "Valeena, status on the penthouse roofline ahead?" },
              { speaker: "partner", text: "Kunai snipers on the upper catwalks! Remember you can Dash→Slash into Lightning Fang or cancel Slash→Star for a 3-shuriken spread!" },
              { speaker: "hero", text: "Loud and clear. Cutting straight to the helipad." },
            ],
        neon_subway: isVal
          ? [
              { speaker: "hero", text: "These subway rail coils are buzzing loud, Wilder. Got a read on the timing?" },
              { speaker: "partner", text: "They cycle every few seconds. Ride the steam vents to stay above the live tracks and drop down with Meteor Dive." },
              { speaker: "hero", text: "Air superiority it is. Thanks for the eyes!" },
            ]
          : [
              { speaker: "hero", text: "Valeena, checking in from the Neon Subway viaduct." },
              { speaker: "partner", text: "Watch the sparking third-rail pads, Wilder! Use the steam vents for free lift and drop a Shadow Slam right on their heads." },
              { speaker: "hero", text: "Good call. Moving on the Cyber Oni Captain." },
            ],
        crimson_pagoda: isVal
          ? [
              { speaker: "partner", text: "You're flying through the pagoda courtyard, Valeena. Use the crimson Torii pillars to wall-jump above the kunai volleys." },
              { speaker: "hero", text: "You know I love the high ground, Wilder. Meet you at the Moonlit Sanctum!" },
            ]
          : [
              { speaker: "partner", text: "Shrine guards are boxing you in, Wilder! Kick off the red Torii pillars and chain your 3-hit air combo." },
              { speaker: "hero", text: "Copy, Valeena. Taking the upper eaves now." },
            ],
        storm_citadel: isVal
          ? [
              { speaker: "hero", text: "Lightning's striking right on the bridge, Wilder—barely missed my boots!" },
              { speaker: "partner", text: "Track the bright warning column on the deck and Blaze Dash clear. Hold the line—the Overlord's right ahead." },
            ]
          : [
              { speaker: "hero", text: "Visibility's rough up here in the storm, Valeena." },
              { speaker: "partner", text: "I'm tracking every lightning surge on radar—dash out of the vertical strike beams and keep pushing to the summit helipad!" },
            ],
        shadow_docks: isVal
          ? [
              { speaker: "hero", text: "Harbor security's cranking voltage through the drydock, Wilder!" },
              { speaker: "partner", text: "Use the container stacks and steam pipes to flank them. Iron Kraken Warlord's heavy—save a Parry Counter for his charge." },
            ]
          : [
              { speaker: "hero", text: "Valeena, Pier 7 is crawling with Syndicate troops." },
              { speaker: "partner", text: "Clear the crane gantry with your 360° Phantom Spin, Wilder. Keep that combo meter climbing—I've got the harbor exit covered!" },
            ],
        obsidian_dojo: isVal
          ? [
              { speaker: "partner", text: "Heat sensors are spiking off the charts, Valeena. Are you holding up inside the Obsidian Dojo?" },
              { speaker: "hero", text: "It's hot, loud, and Emperor Kurogane's whole guard is here—just how I like it. Stay on the line till he's down!" },
            ]
          : [
              { speaker: "partner", text: "This is the final stronghold, Wilder—pillars, thermal vents, and storm strikes all at once!" },
              { speaker: "hero", text: "We didn't fight through five districts to stop now, Valeena. Ending Kurogane tonight." },
            ],
      };

      const banterAlt = isVal
        ? [
            { speaker: "hero", text: "Hey Wilder, still keeping count of who's faster?" },
            { speaker: "partner", text: "Finish the mission first, Valeena—we'll compare combo ranks on the skyline afterward." },
          ]
        : [
            { speaker: "hero", text: "Valeena, comms check. Signal still crisp?" },
            { speaker: "partner", text: "Five by five, Shadow Suit! Keep chaining those 5-hit Moonlight Iaidos and make it look effortless." },
          ];

      lines = commsCallCounter % 2 === 1 && stageTips[st.id] ? stageTips[st.id] : banterAlt;
    }

    playDialogue(lines);
  }

  dialogueOverlay.addEventListener("click", (e) => {
    if (e.target === btnDialogueSkip) return;
    if (mode === "dialogue") showNextDialogueLine();
  });
  btnDialogueSkip.addEventListener("click", (e) => {
    e.stopPropagation();
    if (mode === "dialogue") closeDialogue();
  });
  if (btnComms) {
    btnComms.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.ensure();
      openPartnerCommsCall();
    });
  }

  // --------------------------------------------------------------------------
  // Ambient Weather Particles (Per-Stage)
  // --------------------------------------------------------------------------
  function createAmbientParticles(st) {
    const count = st.weather === "rain" ? 90 : 54;
    return Array.from({ length: count }, () => {
      if (st.weather === "rain") {
        return {
          x: Math.random() * st.worldW,
          y: Math.random() * GROUND_Y,
          vx: -180,
          vy: 760 + Math.random() * 240,
          len: 14 + Math.random() * 14,
          alpha: 0.25 + Math.random() * 0.35,
          kind: "rain",
        };
      }
      return {
        x: Math.random() * st.worldW,
        y: 60 + Math.random() * (GROUND_Y - 80),
        r: st.weather === "petals" ? 2.5 + Math.random() * 2.5 : 1.3 + Math.random() * 2.2,
        vx: -16 - Math.random() * 24,
        vy: st.weather === "petals" ? 18 + Math.random() * 22 : -6 + Math.random() * 14,
        alpha: 0.26 + Math.random() * 0.45,
        hue: st.moteColors[Math.random() > 0.45 ? 0 : 1],
        rot: Math.random() * Math.PI * 2,
        kind: st.weather,
      };
    });
  }

  // --------------------------------------------------------------------------
  // Game State (Long Side-Scrolling Story Stage)
  // --------------------------------------------------------------------------
  let mode = "title"; // "title" | "dialogue" | "playing" | "paused" | "stageclear" | "gameover"
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;

  const input = {
    left: false,
    right: false,
    up: false,
    down: false,
    block: false,
    blockJustPressed: false,
    jumpBuffer: 0,
    slashBuffer: 0,
    starBuffer: 0,
    dashBuffer: 0,
  };

  let state = null;

  function createFreshState(stageObj, fighterObj) {
    const st = stageObj || STAGES[selectedStageIndex];
    const f = fighterObj || FIGHTERS[selectedFighterIndex];
    const startX = st.wallL + 95;
    const initScale = viewH > viewW ? Math.max(0.76, Math.min(1.12, viewW / 460)) : Math.max(0.72, Math.min(1.22, viewH / 565));
    const initHalfW = (viewW / initScale) * 0.5;
    const initCamX = Math.max(st.wallL + initHalfW - 22, startX + 160);
    return {
      stage: st,
      fighter: f,
      time: 0,
      hitStop: 0,
      shakeMag: 0,
      shakeX: 0,
      shakeY: 0,
      skyFlash: 0,
      score: 0,
      kills: 0,
      parries: 0,
      combo: 0,
      maxCombo: 0,
      comboTimer: 0,
      // Side-scrolling story zone progression
      zoneIndex: 0,
      zoneState: "travel", // "travel" | "combat" | "clearing" | "done"
      activeMinX: st.wallL,
      activeMaxX: st.zones[0].lockR,
      waveQueue: [],
      spawnCooldown: 0.7,
      zoneClearDelay: 0,
      bannerTimer: 0,
      camX: initCamX,
      camY: GROUND_Y - 190,
      ambient: createAmbientParticles(st),
      teslaStates: st.teslaPads.map((pad) => ({
        x: pad.x,
        y: pad.y,
        w: pad.w,
        timer: pad.phaseOffset,
        phase: "idle",
      })),
      steamCooldowns: st.steamVents.map(() => 0),
      lightningTimer: st.lightningEnabled ? 3.2 : 999,
      lightningStrikes: [],
      player: {
        x: startX,
        y: GROUND_Y - 88,
        w: 40,
        h: 88,
        vx: 0,
        vy: 0,
        facing: 1,
        hp: f.maxHp,
        maxHp: f.maxHp,
        chi: 100,
        maxChi: 100,
        onGround: true,
        onPlatform: false,
        crouching: false,
        sliding: false,
        crouchStep: 0,
        crouchWindow: 0,
        coyoteTimer: 0,
        jumpsLeft: 2,
        wallSlide: 0,
        dropThroughTimer: 0,
        runAnim: 0,
        attackTimer: 0,
        attackDuration: 0,
        attackStep: 0,
        attackKind: "normal",
        flurryTimer: 0,
        airComboStep: 0,
        meteorDiving: false,
        postDashWindow: 0,
        lastMoveName: "",
        lastMoveTimer: 0,
        comboWindow: 0,
        attackHitIds: new Set(),
        slashCooldown: 0,
        throwTimer: 0,
        throwCooldown: 0,
        dashTimer: 0,
        dashCooldown: 0,
        dashHitIds: new Set(),
        invulnTimer: 0,
        hurtTimer: 0,
        afterimageTick: 0,
        blocking: false,
        guardEnergy: 100,
        maxGuard: 100,
        parryWindow: 0,
        counterWindow: 0,
        guardBreakTimer: 0,
        blockFlashTimer: 0,
        landSquash: 0,
        jumpStretch: 0,
      },
      enemies: [],
      projectiles: [],
      slashArcs: [],
      shockwaves: [],
      afterimages: [],
      particles: [],
      floatTexts: [],
      pickups: (st.stagePickups || []).map((pk) => ({
        x: pk.x,
        y: pk.y,
        vy: 0,
        kind: pk.kind,
        life: 9999, // Persistent mid-stage supply pickups!
        bob: Math.random() * 6,
        staticFloat: true,
      })),
      nextEntityId: 1,
    };
  }

  // --------------------------------------------------------------------------
  // Zone & Story Flow
  // --------------------------------------------------------------------------
  function showBanner(title, sub, duration = 2.0) {
    waveBannerTitleEl.textContent = title;
    waveBannerSubEl.textContent = sub;
    waveBannerEl.classList.add("show");
    state.bannerTimer = duration;
  }

  function updateWaveBadgeText() {
    const st = state.stage;
    const totalZ = st.zones.length;
    const curZNum = Math.min(totalZ, state.zoneIndex + 1);
    const isNarrow = viewW <= 440;
    const zCfg = st.zones[Math.min(totalZ - 1, state.zoneIndex)] || {};
    if (zCfg.isBoss && state.zoneState === "combat") {
      waveBadgeEl.textContent = isNarrow ? `CH${st.num} • BOSS` : `CHAPTER ${st.num} • BOSS`;
      waveBadgeEl.classList.add("boss-wave");
    } else {
      waveBadgeEl.textContent = isNarrow
        ? `CH${st.num} • Z${curZNum}/${totalZ}`
        : `CH ${st.num} • ZONE ${curZNum}/${totalZ}`;
      waveBadgeEl.classList.remove("boss-wave");
    }
  }

  function triggerZoneEncounter(zIdx) {
    const st = state.stage;
    const zone = st.zones[zIdx];
    state.zoneState = "combat";
    state.activeMinX = zone.lockL;
    state.activeMaxX = zone.lockR;
    state.waveQueue = zone.queue.slice();
    state.spawnCooldown = 0.45;
    goIndicatorEl.classList.remove("visible");
    updateWaveBadgeText();

    const beginFight = () => {
      if (zone.isBoss) {
        showBanner(`CHAPTER ${st.num} BOSS`, zone.title, 2.2);
        SFX.bossWarn();
      } else {
        showBanner(`ZONE ${zIdx + 1}/${st.zones.length}`, zone.title, 1.8);
      }
    };

    if (zone.dialogue) {
      playDialogue(zone.dialogue(state.fighter), beginFight);
    } else {
      beginFight();
    }
  }

  function spawnEnemy(type) {
    const st = state.stage;
    const p = state.player;
    const minX = state.activeMinX;
    const maxX = state.activeMaxX;
    const zoneCenter = (minX + maxX) / 2;

    // Spawn inside active locked combat zone, away from player's immediate body
    let sx = Math.random() < 0.65 ? maxX - 80 - Math.random() * 140 : minX + 45 + Math.random() * 140;
    if (Math.abs(sx - p.x) < 220) {
      sx = p.x < zoneCenter ? maxX - 110 : minX + 70;
    }
    if (type === "boss") {
      sx = Math.max(minX + 120, Math.min(maxX - 140, p.x < zoneCenter ? maxX - 150 : minX + 140));
    }

    // Keep spawns clear of inner Torii pillars
    for (let i = 0; i < st.pillars.length; i++) {
      const pil = st.pillars[i];
      if (sx + 60 > pil.x && sx < pil.x + pil.w + 20) {
        sx = pil.x + pil.w + 35 < maxX - 70 ? pil.x + pil.w + 35 : pil.x - 85;
      }
    }

    let sy = type === "kunai" || type === "overwatch" ? 210 : 120;
    if (type === "boss" || type === "enforcer") sy = 150;

    const waveScale = st.enemyScale * (1 + state.zoneIndex * 0.08);
    const isBoss = type === "boss";
    const isEnforcer = type === "enforcer";
    const isCyberShadow = type === "cybershadow";
    const isOverwatch = type === "overwatch";
    const isGrunt = type === "grunt";
    const isKunai = type === "kunai";
    const maxHp = isBoss
      ? st.bossHp
      : isEnforcer
      ? Math.round(156 * waveScale)
      : isCyberShadow
      ? Math.round(78 * waveScale)
      : isOverwatch
      ? Math.round(74 * waveScale)
      : isGrunt
      ? Math.round(64 * waveScale)
      : isKunai
      ? Math.round(48 * waveScale)
      : Math.round(62 * waveScale);

    const enemy = {
      id: state.nextEntityId++,
      type,
      x: sx,
      y: sy,
      w: isBoss ? 62 : isEnforcer ? 58 : isCyberShadow ? 40 : 42,
      h: isBoss ? 118 : isEnforcer ? 112 : isCyberShadow ? 86 : 88,
      vx: 0,
      vy: 0,
      facing: sx > p.x ? -1 : 1,
      hp: maxHp,
      maxHp,
      onGround: false,
      state: "chase",
      stateTimer: 0.4 + Math.random() * 0.35,
      attackKind: "melee",
      attackHitDone: false,
      flashTimer: 0,
      shieldFlashTimer: 0,
      shieldBrokenTimer: 0,
      stealthTimer: isCyberShadow ? 1.4 : 0,
      stealthCooldown: isCyberShadow ? 2.4 : 0,
      overclockTimer: 0,
      supportBeamTimer: 0,
      supportTargetId: null,
      supportCooldown: isOverwatch ? 1.8 : 0,
      evadeCooldown: 0.9,
      stepDustTimer: 0,
      bossPhase2: false,
      spinDir: 1,
      burstShotsLeft: 0,
      burstTimer: 0,
      hazardCooldown: 0,
      aiCooldown: 0.5 + Math.random() * 0.4,
      jumpCooldown: 0.9,
      animT: Math.random() * 6,
    };

    state.enemies.push(enemy);
    const spawnColor = isBoss
      ? "#ff5247"
      : isEnforcer
      ? "#f5b841"
      : isCyberShadow || isOverwatch
      ? "#56e8ff"
      : isGrunt
      ? "#ffe17d"
      : "#a8b7d4";
    spawnBurst(sx + enemy.w / 2, sy + enemy.h / 2, spawnColor, isBoss ? 18 : isEnforcer ? 15 : 10);
  }

  // --------------------------------------------------------------------------
  // VFX & Floating Callouts
  // --------------------------------------------------------------------------
  function addShake(mag) {
    state.shakeMag = Math.max(state.shakeMag, mag);
  }

  function spawnBurst(x, y, color, count = 10, speed = 260) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.3 + Math.random() * 0.85) * speed;
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        r: 2 + Math.random() * 3.5,
        color,
        life: 0.25 + Math.random() * 0.3,
        maxLife: 0.55,
        grav: 520,
      });
    }
  }

  function spawnDust(x, y, dir = 0) {
    for (let i = 0; i < 5; i++) {
      state.particles.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y - 2,
        vx: -dir * (40 + Math.random() * 80) + (Math.random() - 0.5) * 55,
        vy: -20 - Math.random() * 55,
        r: 2.5 + Math.random() * 3.5,
        color: "#cad4e5",
        life: 0.22 + Math.random() * 0.16,
        maxLife: 0.38,
        grav: 90,
      });
    }
  }

  function spawnFloatText(x, y, text, color = "#ffd29d", size = 16) {
    state.floatTexts.push({
      x,
      y,
      text,
      color,
      size,
      vy: -62,
      life: 0.72,
      maxLife: 0.72,
    });
  }

  function addCombo(amount = 1) {
    const prev = state.combo;
    state.combo += amount;
    if (state.combo > state.maxCombo) state.maxCombo = state.combo;
    state.comboTimer = 3.0;
    const isVal = state.fighter.id === "crimson_fan";
    if (prev < 8 && state.combo >= 8) {
      showCommsToast(
        isVal
          ? "8-hit chain, Valeena! Clean war-fan work—keep the pressure on."
          : "8-hit streak, M.Wilder! That Shadow Katana is on fire!"
      );
    } else if (prev < 16 && state.combo >= 16) {
      showCommsToast(
        isVal
          ? "16x combo! You're tearing right through their whole squad, Valeena."
          : "16 hits straight, Wilder?! Save a few for me!"
      );
    }
  }

  // --------------------------------------------------------------------------
  // Player Actions
  // --------------------------------------------------------------------------
  function tryJump() {
    const p = state.player;
    if (p.dashTimer > 0) return false;

    if (input.down && p.onPlatform) {
      p.dropThroughTimer = 0.22;
      p.onGround = false;
      p.onPlatform = false;
      p.y += 6;
      p.vy = 140;
      return true;
    }

    if (!p.onGround && p.wallSlide !== 0) {
      p.vy = -660;
      p.vx = -p.wallSlide * 440;
      p.facing = -p.wallSlide;
      p.wallSlide = 0;
      p.jumpsLeft = 1;
      p.jumpStretch = 0.14;
      SFX.jump(true);
      spawnBurst(p.x + p.w / 2, p.y + p.h * 0.55, state.fighter.slashColor, 8, 200);
      return true;
    }

    if (p.onGround || p.coyoteTimer > 0) {
      p.vy = -665;
      p.onGround = false;
      p.onPlatform = false;
      p.coyoteTimer = 0;
      p.jumpsLeft = 1;
      p.jumpStretch = 0.14;
      SFX.jump(false);
      spawnDust(p.x + p.w / 2, p.y + p.h, 0);
      return true;
    }

    if (p.jumpsLeft > 0) {
      p.vy = -610;
      p.jumpsLeft--;
      p.jumpStretch = 0.14;
      SFX.jump(true);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        state.particles.push({
          x: p.x + p.w / 2,
          y: p.y + p.h - 10,
          vx: Math.cos(a) * 165,
          vy: Math.sin(a) * 42,
          r: 2.8,
          color: state.fighter.slashColor,
          life: 0.22,
          maxLife: 0.22,
          grav: 0,
        });
      }
      return true;
    }
    return false;
  }

  function setMoveCallout(name) {
    state.player.lastMoveName = name;
    state.player.lastMoveTimer = 1.45;
  }

  function trySlash() {
    const p = state.player;
    const f = state.fighter;
    const isValeena = f.id === "crimson_fan";
    const mainCol = isValeena ? "#ff5d55" : "#56e8ff";
    const subCol = isValeena ? "#ff758f" : "#8ceeff";
    const finCol = "#ffe17d";
    const waveCol = isValeena ? "crimson" : "cyan";

    if (p.hurtTimer > 0.12) return false;

    // SPECIAL 0 (BOTH NINJAS): Perfect Parry -> Slash unleashes devastating COUNTER-STRIKE!
    if (p.counterWindow > 0 && p.dashTimer <= 0 && !p.meteorDiving) {
      p.counterWindow = 0;
      p.attackStep = 5;
      p.attackKind = "counter";
      p.attackDuration = 0.28;
      p.attackTimer = 0.28;
      p.slashCooldown = 0.22;
      p.comboWindow = 0.72;
      p.invulnTimer = Math.max(p.invulnTimer, 0.3);
      p.attackHitIds.clear();
      p.vx = p.facing * 390;
      const moveTitle = isValeena ? "CRIMSON COUNTER!" : "IAIDO COUNTER!";
      setMoveCallout(moveTitle);
      SFX.slash(4);
      SFX.parry();
      addShake(9);
      spawnBurst(p.x + p.w / 2 + p.facing * 42, p.y + p.h * 0.42, finCol, 18, 320);
      spawnBurst(p.x + p.w / 2 + p.facing * 42, p.y + p.h * 0.42, mainCol, 16, 280);
      spawnFloatText(p.x + p.w / 2, p.y - 14, moveTitle, finCol, 19);
      state.slashArcs.push({
        x: p.x + p.w / 2 + p.facing * 54,
        y: p.y + p.h * 0.42,
        facing: p.facing,
        radius: 96,
        step: 5,
        style: "cross",
        life: 0.25,
        maxLife: 0.25,
        color: mainCol,
      });
      state.shockwaves.push({
        owner: "player",
        color: waveCol,
        x: p.x + p.w / 2 + p.facing * 46,
        y: p.y + p.h,
        vx: p.facing * 620,
        life: 0.75,
        w: 46,
        h: 54,
        dmg: 36,
        hitIds: new Set(),
      });
      return true;
    }

    // SPECIAL 1 (BOTH NINJAS): Dash / Low Slide -> Slash cancels directly into RISING UPPERCUT LAUNCHER!
    if (p.dashTimer > 0 || p.postDashWindow > 0) {
      p.dashTimer = 0;
      p.sliding = false;
      p.crouching = false;
      p.postDashWindow = 0;
      p.attackStep = 2;
      p.attackKind = "uppercut";
      p.attackDuration = 0.28;
      p.attackTimer = 0.28;
      p.slashCooldown = 0.22;
      p.comboWindow = 0.68;
      p.attackHitIds.clear();
      p.vy = -595;
      p.vx = p.facing * 265;
      p.onGround = false;
      p.jumpsLeft = Math.max(p.jumpsLeft, 1);
      p.airComboStep = 0;
      const moveTitle = isValeena ? "PHOENIX UPPERCUT!" : "LIGHTNING FANG!";
      setMoveCallout(moveTitle);
      SFX.slash(3);
      SFX.jump(true);
      addShake(5);
      spawnBurst(p.x + p.w / 2, p.y + p.h * 0.6, mainCol, 14, 280);
      spawnBurst(p.x + p.w / 2, p.y + p.h * 0.5, finCol, 10, 240);
      spawnFloatText(p.x + p.w / 2, p.y - 10, moveTitle, finCol, 16);
      state.slashArcs.push({
        x: p.x + p.w / 2 + p.facing * 32,
        y: p.y + p.h * 0.35,
        facing: p.facing,
        radius: 82,
        step: 3,
        style: "spiral",
        life: 0.24,
        maxLife: 0.24,
        color: mainCol,
      });
      return true;
    }

    if (p.slashCooldown > 0 || p.dashTimer > 0 || p.meteorDiving) return false;

    // SPECIAL 2 (BOTH NINJAS): UP + SLASH unleashes Anti-Air Rising Spiral Special!
    if (input.up && (p.onGround || p.vy < 120)) {
      p.crouching = false;
      p.attackStep = 4;
      p.attackKind = "up_special";
      p.attackDuration = 0.27;
      p.attackTimer = 0.27;
      p.slashCooldown = 0.26;
      p.comboWindow = 0.7;
      p.attackHitIds.clear();
      p.vy = -565;
      p.vx = p.facing * 180;
      p.onGround = false;
      p.jumpsLeft = Math.max(p.jumpsLeft, 1);
      p.airComboStep = 1;
      const upName = isValeena ? "PHOENIX SPIRAL RISE!" : "THUNDER DRAGON RISE!";
      setMoveCallout(upName);
      SFX.slash(4);
      SFX.jump(true);
      addShake(6);
      spawnBurst(p.x + p.w / 2, p.y + p.h * 0.5, mainCol, 16, 290);
      spawnBurst(p.x + p.w / 2, p.y + p.h * 0.4, finCol, 12, 250);
      spawnFloatText(p.x + p.w / 2, p.y - 14, upName, finCol, 17);
      state.slashArcs.push({
        x: p.x + p.w / 2 + p.facing * 24,
        y: p.y + p.h * 0.25,
        facing: p.facing,
        radius: 88,
        step: 4,
        style: "spiral",
        life: 0.25,
        maxLife: 0.25,
        color: mainCol,
      });
      return true;
    }

    // SPECIAL 3 (BOTH NINJAS): CROUCHING 3-HIT COMBO CHAIN (Down + Slash x3!)
    // Hit 1: Low Sweep -> Hit 2: Low Cross Cut -> Hit 3: Rising Dragon Launcher + Ground Wave!
    if (p.onGround && (input.down || p.crouching)) {
      const cStep = p.crouchWindow > 0 ? (p.crouchStep % 3) + 1 : 1;
      p.crouchStep = cStep;
      p.crouchWindow = 0.74;
      p.comboWindow = 0.68;
      p.attackHitIds.clear();

      if (cStep === 1) {
        p.attackStep = 1;
        p.attackKind = "crouch_sweep";
        p.attackDuration = 0.19;
        p.attackTimer = 0.19;
        p.slashCooldown = 0.145;
        p.vx = p.facing * 220;
        setMoveCallout(isValeena ? "LOW PETAL SWEEP" : "LOW KATANA SWEEP");
        SFX.slash(1);
        spawnDust(p.x + p.w / 2 + p.facing * 20, p.y + p.h, p.facing);
        state.slashArcs.push({
          x: p.x + p.w / 2 + p.facing * 48,
          y: p.y + p.h - 14,
          facing: p.facing,
          radius: 76,
          step: 1,
          style: "arc",
          life: 0.17,
          maxLife: 0.17,
          color: mainCol,
        });
      } else if (cStep === 2) {
        p.attackStep = 3;
        p.attackKind = "crouch_cross";
        p.attackDuration = 0.22;
        p.attackTimer = 0.22;
        p.slashCooldown = 0.165;
        p.vx = p.facing * 270;
        setMoveCallout(isValeena ? "CRIMSON LOW CROSS" : "SHADOW KNEE CUT");
        SFX.slash(2);
        spawnBurst(p.x + p.w / 2 + p.facing * 38, p.y + p.h - 18, subCol, 10, 210);
        state.slashArcs.push({
          x: p.x + p.w / 2 + p.facing * 52,
          y: p.y + p.h - 18,
          facing: p.facing,
          radius: 82,
          step: 3,
          style: "cross",
          life: 0.2,
          maxLife: 0.2,
          color: subCol,
        });
      } else {
        // Hit 3 Crouching Finisher: Explodes up from crouch into a Sky-High Launcher + Shockwave!
        p.crouching = false;
        p.attackStep = 5;
        p.attackKind = "crouch_launch";
        p.attackDuration = 0.28;
        p.attackTimer = 0.28;
        p.slashCooldown = 0.26;
        p.vx = p.facing * 250;
        p.vy = -530;
        p.onGround = false;
        p.jumpsLeft = Math.max(p.jumpsLeft, 1);
        p.airComboStep = 0;
        const launchName = isValeena ? "BLOSSOM DRAGON LIFT!" : "RISING SHADOW FANG!";
        setMoveCallout(launchName);
        SFX.slash(4);
        SFX.jump(true);
        addShake(7);
        spawnBurst(p.x + p.w / 2 + p.facing * 32, p.y + p.h - 10, finCol, 16, 300);
        spawnBurst(p.x + p.w / 2 + p.facing * 32, p.y + p.h - 16, mainCol, 14, 260);
        spawnFloatText(p.x + p.w / 2, p.y - 12, launchName, finCol, 18);
        state.slashArcs.push({
          x: p.x + p.w / 2 + p.facing * 38,
          y: p.y + p.h * 0.3,
          facing: p.facing,
          radius: 90,
          step: 5,
          style: "spiral",
          life: 0.25,
          maxLife: 0.25,
          color: mainCol,
        });
        state.shockwaves.push({
          owner: "player",
          color: waveCol,
          x: p.x + p.w / 2 + p.facing * 38,
          y: p.y + p.h,
          vx: p.facing * 520,
          life: 0.62,
          w: 40,
          h: 44,
          dmg: 28,
          hitIds: new Set(),
        });
      }
      return true;
    }

    // AERIAL 3-HIT COMBO (BOTH NINJAS: Air Sweep -> 360° Air Spin -> METEOR DIVE / SHADOW DROP)
    if (!p.onGround) {
      const airStep = input.down ? 3 : p.airComboStep + 1;
      p.airComboStep = Math.min(3, airStep);
      p.attackHitIds.clear();
      p.comboWindow = 0.62;

      if (airStep >= 3) {
        p.attackStep = 5;
        p.attackKind = "meteor";
        p.meteorDiving = true;
        p.attackDuration = 0.55;
        p.attackTimer = 0.55;
        p.slashCooldown = 0.3;
        p.vx = p.facing * 350;
        p.vy = 880;
        const diveName = isValeena ? "METEOR DIVE!" : "SHADOW DROP!";
        setMoveCallout(diveName);
        SFX.dash();
        spawnBurst(p.x + p.w / 2, p.y + p.h * 0.5, mainCol, 12, 240);
        spawnFloatText(p.x + p.w / 2, p.y - 8, diveName, finCol, 16);
        return true;
      }

      if (airStep === 2) {
        p.attackStep = 4;
        p.attackKind = "air_spin";
        p.attackDuration = 0.22;
        p.attackTimer = 0.22;
        p.slashCooldown = 0.18;
        p.vy = Math.min(p.vy, -190);
        setMoveCallout(isValeena ? "BLOSSOM WHIRLWIND" : "GALE SPIN SLASH");
        SFX.slash(3);
        spawnBurst(p.x + p.w / 2, p.y + p.h * 0.45, subCol, 10, 220);
        state.slashArcs.push({
          x: p.x + p.w / 2,
          y: p.y + p.h * 0.48,
          facing: p.facing,
          radius: 82,
          step: 4,
          style: "ring",
          life: 0.22,
          maxLife: 0.22,
          color: mainCol,
        });
        return true;
      }

      p.attackStep = 1;
      p.attackKind = "normal";
      p.attackDuration = 0.19;
      p.attackTimer = 0.19;
      p.slashCooldown = 0.15;
      p.vy = Math.min(p.vy, -160);
      setMoveCallout(isValeena ? "SKY FAN SWEEP" : "CRESCENT AIR CUT");
      SFX.slash(1);
      state.slashArcs.push({
        x: p.x + p.w / 2 + p.facing * 46,
        y: p.y + p.h * 0.44,
        facing: p.facing,
        radius: 74,
        step: 1,
        style: "arc",
        life: 0.17,
        maxLife: 0.17,
        color: mainCol,
      });
      return true;
    }

    // 5-HIT GROUND COMBO CHAIN (BOTH M.WILDER & VALEENA!)
    const step = p.comboWindow > 0 ? (p.attackStep % 5) + 1 : 1;
    p.attackStep = step;
    p.attackHitIds.clear();
    p.comboWindow = 0.68;

    if (step === 1) {
      p.attackKind = "normal";
      p.attackDuration = 0.18;
      p.attackTimer = 0.18;
      p.slashCooldown = 0.135;
      p.vx = p.facing * 190;
      setMoveCallout(isValeena ? "BLOSSOM SWEEP" : "IAIDO DRAW");
      SFX.slash(1);
      state.slashArcs.push({
        x: p.x + p.w / 2 + p.facing * 46,
        y: p.y + p.h * 0.44,
        facing: p.facing,
        radius: 72,
        step: 1,
        style: "arc",
        life: 0.16,
        maxLife: 0.16,
        color: mainCol,
      });
    } else if (step === 2) {
      p.attackKind = "lift";
      p.attackDuration = 0.19;
      p.attackTimer = 0.19;
      p.slashCooldown = 0.145;
      p.vx = p.facing * 215;
      setMoveCallout(isValeena ? "RISING CRESCENT" : "SKY FANG LIFT");
      SFX.slash(2);
      state.slashArcs.push({
        x: p.x + p.w / 2 + p.facing * 48,
        y: p.y + p.h * 0.38,
        facing: p.facing,
        radius: 78,
        step: 2,
        style: "arc",
        life: 0.18,
        maxLife: 0.18,
        color: subCol,
      });
    } else if (step === 3) {
      // Double-hit X-Slash Flurry!
      p.attackKind = "flurry";
      p.attackDuration = 0.24;
      p.attackTimer = 0.24;
      p.flurryTimer = 0.095;
      p.slashCooldown = 0.185;
      p.vx = p.facing * 245;
      setMoveCallout(isValeena ? "TWIN FAN FLURRY" : "TWIN SHADOW CROSS");
      SFX.slash(2);
      state.slashArcs.push({
        x: p.x + p.w / 2 + p.facing * 50,
        y: p.y + p.h * 0.42,
        facing: p.facing,
        radius: 78,
        step: 3,
        style: "cross",
        life: 0.2,
        maxLife: 0.2,
        color: mainCol,
      });
    } else if (step === 4) {
      // 360° Spin Slash hitting front & back!
      p.attackKind = "cyclone";
      p.attackDuration = 0.24;
      p.attackTimer = 0.24;
      p.slashCooldown = 0.19;
      p.vx = p.facing * 265;
      setMoveCallout(isValeena ? "CYCLONE SPIN!" : "PHANTOM SPIN!");
      SFX.slash(3);
      spawnBurst(p.x + p.w / 2, p.y + p.h * 0.48, subCol, 14, 240);
      state.slashArcs.push({
        x: p.x + p.w / 2,
        y: p.y + p.h * 0.48,
        facing: p.facing,
        radius: 88,
        step: 4,
        style: "ring",
        life: 0.24,
        maxLife: 0.24,
        color: mainCol,
      });
    } else {
      // Hit 5 Finisher: CRIMSON TEMPEST / MOONLIGHT IAIDO + Piercing Energy Wave!
      p.attackKind = "tempest";
      p.attackDuration = 0.28;
      p.attackTimer = 0.28;
      p.slashCooldown = 0.29;
      p.vx = p.facing * 355;
      setMoveCallout(isValeena ? "CRIMSON TEMPEST!" : "MOONLIGHT IAIDO!");
      SFX.slash(4);
      addShake(7);
      spawnBurst(p.x + p.w / 2 + p.facing * 48, p.y + p.h * 0.42, finCol, 16, 290);
      spawnBurst(p.x + p.w / 2 + p.facing * 48, p.y + p.h * 0.42, mainCol, 14, 260);
      state.slashArcs.push({
        x: p.x + p.w / 2 + p.facing * 56,
        y: p.y + p.h * 0.42,
        facing: p.facing,
        radius: 96,
        step: 5,
        style: "arc",
        life: 0.24,
        maxLife: 0.24,
        color: isValeena ? finCol : mainCol,
      });
      state.shockwaves.push({
        owner: "player",
        color: waveCol,
        x: p.x + p.w / 2 + p.facing * 42,
        y: p.y + p.h,
        vx: p.facing * 575,
        life: 0.72,
        w: 44,
        h: 52,
        dmg: 32,
        hitIds: new Set(),
      });
    }
    spawnBurst(p.x + p.w / 2 + p.facing * 42, p.y + p.h * 0.42, subCol, 5, 160);
    return true;
  }

  function tryShuriken() {
    const p = state.player;
    const f = state.fighter;
    const isValeena = f.id === "crimson_fan";
    const COST = f.rangedCost;
    if (p.throwCooldown > 0 || p.dashTimer > 0 || p.chi < COST) return false;
    p.chi -= COST;
    p.throwTimer = 0.18;
    p.throwCooldown = 0.25;

    // UP + STAR/FAN: Anti-Air 3-Way Upward Spread to snipe overhead platforms!
    if (input.up) {
      const moveName = isValeena ? "SKY BLOSSOM VOLLEY!" : "SKY SHURIKEN FAN!";
      const col = isValeena ? "#ff758f" : "#56e8ff";
      setMoveCallout(moveName);
      spawnFloatText(p.x + p.w / 2, p.y - 12, isValeena ? "SKY VOLLEY!" : "SKY FAN!", col, 16);
      spawnBurst(p.x + p.w / 2 + p.facing * 18, p.y + 8, "#ffe17d", 10, 220);
      [-0.45, -0.82, -1.18].forEach((ang) => {
        const spd = isValeena ? 720 : 790;
        state.projectiles.push({
          id: state.nextEntityId++,
          owner: "player",
          kind: f.rangedKind,
          x: p.x + p.w / 2 + p.facing * 18,
          y: p.y + 12,
          vx: Math.cos(ang) * spd * p.facing,
          vy: Math.sin(ang) * spd,
          r: isValeena ? 16 : 13,
          rot: 0,
          dmg: isValeena ? 22 : 21,
          pierceLeft: 1,
          hitIds: new Set(),
          life: 1.4,
          parried: false,
        });
      });
      SFX.shuriken();
      SFX.slash(2);
      return true;
    }

    // DOWN / CROUCH + STAR/FAN: Ground-Skimming Low Piercing Twin Projectile!
    if (p.onGround && (input.down || p.crouching)) {
      const moveName = isValeena ? "SKIMMING WAR FAN!" : "GROUND SHURIKEN!";
      const col = isValeena ? "#ff758f" : "#56e8ff";
      setMoveCallout(moveName);
      spawnFloatText(p.x + p.w / 2, p.y - 8, isValeena ? "LOW FAN!" : "LOW STAR!", col, 15);
      spawnDust(p.x + p.w / 2 + p.facing * 24, p.y + p.h, p.facing);
      [0, 1].forEach((idx) => {
        const spd = (isValeena ? 740 : 810) + idx * 95;
        state.projectiles.push({
          id: state.nextEntityId++,
          owner: "player",
          kind: f.rangedKind,
          x: p.x + p.w / 2 + p.facing * (28 + idx * 18),
          y: p.y + p.h - 18,
          vx: p.facing * spd,
          vy: 0,
          r: isValeena ? 17 : 13,
          rot: 0,
          dmg: isValeena ? 24 : 22,
          pierceLeft: 2,
          hitIds: new Set(),
          life: 1.45,
          parried: false,
        });
      });
      SFX.shuriken();
      return true;
    }

    // COMBO CANCEL (BOTH NINJAS): Slash -> Star / Fan unleashes 3-PROJECTILE SPREAD VOLLEY!
    if (p.comboWindow > 0) {
      p.comboWindow = 0.45;
      const moveName = isValeena ? "BLOSSOM FAN VOLLEY!" : "TRIPLE SHURIKEN FAN!";
      const floatLbl = isValeena ? "FAN VOLLEY!" : "3x SHURIKEN!";
      const col = isValeena ? "#ff758f" : "#56e8ff";
      setMoveCallout(moveName);
      spawnFloatText(p.x + p.w / 2, p.y - 10, floatLbl, col, 16);
      spawnBurst(p.x + p.w / 2 + p.facing * 28, p.y + p.h * 0.38, "#ffe17d", 10, 210);
      [-0.19, 0, 0.19].forEach((ang) => {
        const spd = isValeena ? 710 : 770;
        state.projectiles.push({
          id: state.nextEntityId++,
          owner: "player",
          kind: f.rangedKind,
          x: p.x + p.w / 2 + p.facing * 32,
          y: p.y + p.h * 0.38,
          vx: Math.cos(ang) * spd * p.facing,
          vy: Math.sin(ang) * spd,
          r: isValeena ? 16 : 13,
          rot: 0,
          dmg: isValeena ? 22 : 20,
          pierceLeft: 1,
          hitIds: new Set(),
          life: 1.45,
          parried: false,
        });
      });
      SFX.shuriken();
      SFX.slash(2);
      return true;
    }

    state.projectiles.push({
      id: state.nextEntityId++,
      owner: "player",
      kind: f.rangedKind,
      x: p.x + p.w / 2 + p.facing * 32,
      y: p.y + p.h * 0.38,
      vx: p.facing * (f.rangedKind === "fan" ? 730 : 790),
      vy: 0,
      r: f.rangedKind === "fan" ? 17 : 13,
      rot: 0,
      dmg: f.rangedDmg,
      pierceLeft: f.rangedPierce,
      hitIds: new Set(),
      life: 1.55,
      parried: false,
    });
    SFX.shuriken();
    return true;
  }

  function tryDash() {
    const p = state.player;
    const f = state.fighter;
    const isSlide = p.onGround && (input.down || p.crouching);
    const COST = isSlide ? 22 : 28;
    if (p.dashCooldown > 0 || p.dashTimer > 0 || p.chi < COST) return false;
    p.chi -= COST;
    p.sliding = isSlide;
    p.dashTimer = isSlide ? 0.24 : 0.19;
    p.postDashWindow = 0.26;
    p.dashCooldown = isSlide ? 0.34 : 0.38;
    p.invulnTimer = Math.max(p.invulnTimer, isSlide ? 0.28 : 0.26);
    p.meteorDiving = false;
    p.vx = p.facing * (isSlide ? 790 : 880);
    p.vy = 0;
    p.dashHitIds.clear();
    p.afterimageTick = 0;
    if (isSlide) {
      const slideName = f.id === "crimson_fan" ? "CRIMSON SLIDE!" : "SHADOW SLIDE!";
      setMoveCallout(slideName);
      spawnFloatText(p.x + p.w / 2, p.y - 6, slideName, f.dashColor, 15);
      spawnDust(p.x + p.w / 2, p.y + p.h, p.facing);
    } else {
      setMoveCallout(f.id === "crimson_fan" ? "BLAZE RUSH" : "SHADOW DASH");
    }

    SFX.dash();
    addShake(4);
    spawnBurst(p.x + p.w / 2, p.y + (isSlide ? p.h - 14 : p.h * 0.5), f.dashColor, 12, 260);
    return true;
  }

  // --------------------------------------------------------------------------
  // Damage & Collision Helpers
  // --------------------------------------------------------------------------
  function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  function damageEnemy(enemy, dmg, knockDir, label = null, labelColor = "#ffd29d", isHeavy = false) {
    const p = state.player;
    const cx = enemy.x + enemy.w / 2;
    const cy = enemy.y + enemy.h * 0.35;

    // Breaking Cyber-Shadow's optical stealth cloak on hit!
    if (enemy.type === "cybershadow" && enemy.stealthTimer > 0) {
      enemy.stealthTimer = 0;
      enemy.stealthCooldown = 3.2;
      spawnBurst(cx, cy, "#56e8ff", 12, 240);
      spawnFloatText(cx, cy - 30, "CLOAK BROKEN!", "#56e8ff", 15);
    }

    // Heavy Enforcer Energy Riot Shield blocks frontal light standing attacks while shield is intact!
    // Bypass & SHATTER via Crouching Sweeps, Low Ninja Slide, behind-the-back flanks, Heavy Finishers, or Parry Counters!
    let finalDmg = dmg;
    let finalLabel = label;
    let finalColor = labelColor;
    let shieldBlocked = false;
    const shieldActive =
      enemy.type === "enforcer" &&
      enemy.shieldBrokenTimer <= 0 &&
      (enemy.state === "chase" || enemy.state === "windup" || (enemy.state === "attack" && enemy.attackKind === "shield_bash"));
    if (shieldActive) {
      const hitFromFront = knockDir !== 0 && Math.sign(knockDir) === -enemy.facing;
      const bypassLow = p && (p.crouching || p.sliding);
      if (hitFromFront && !isHeavy && !bypassLow) {
        shieldBlocked = true;
        finalDmg = Math.max(6, Math.round(dmg * 0.45));
        enemy.shieldFlashTimer = 0.24;
        finalLabel = `SHIELDED ${finalDmg}`;
        finalColor = "#56e8ff";
      } else if (hitFromFront && (isHeavy || bypassLow)) {
        enemy.shieldFlashTimer = 0.3;
        enemy.shieldBrokenTimer = 3.2;
        spawnBurst(cx + enemy.facing * 26, cy, "#56e8ff", 16, 290);
        spawnFloatText(cx, cy - 34, "SHIELD BREAK!", "#56e8ff", 17);
        SFX.guardBreak();
        if (!finalLabel) {
          finalLabel = bypassLow ? `LOW BREAK ${finalDmg}!` : `SHIELD CRUSH ${finalDmg}!`;
          finalColor = "#ffe17d";
        }
      }
    }

    enemy.hp -= finalDmg;
    enemy.flashTimer = shieldBlocked ? 0.06 : 0.12;
    addCombo(1);
    const mult = 1 + Math.min(3, Math.floor(state.combo / 5) * 0.25);

    // Chapter Boss Phase 2 enrage at <= 50% HP!
    if (enemy.type === "boss" && !enemy.bossPhase2 && enemy.hp > 0 && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.bossPhase2 = true;
      addShake(9);
      SFX.bossWarn();
      spawnBurst(cx, cy, "#ff3b2f", 24, 340);
      spawnBurst(cx, cy, "#ffe17d", 16, 290);
      spawnFloatText(cx, enemy.y - 26, "PHASE 2 ENRAGE!", "#ffe17d", 20);
    }

    if (enemy.type === "boss") {
      enemy.vx += knockDir * 70;
    } else if (enemy.type === "enforcer") {
      if (shieldBlocked) {
        enemy.vx += knockDir * 55;
      } else if (isHeavy || enemy.shieldBrokenTimer > 0) {
        enemy.vx = knockDir * (isHeavy ? 210 : 140);
        enemy.vy = isHeavy ? -145 : -85;
        enemy.state = "hurt";
        enemy.stateTimer = isHeavy ? 0.3 : 0.18;
      } else {
        enemy.vx += knockDir * 95;
      }
    } else {
      enemy.vx = knockDir * (isHeavy ? 320 : 210);
      enemy.vy = isHeavy ? -240 : -140;
      enemy.state = "hurt";
      enemy.stateTimer = isHeavy ? 0.32 : 0.2;
    }

    if (shieldBlocked) {
      spawnBurst(cx + enemy.facing * 26, cy, "#56e8ff", 10, 220);
      SFX.block();
    } else {
      spawnBurst(cx, cy, isHeavy ? "#f5a453" : "#ff4d4d", isHeavy ? 14 : 9, isHeavy ? 320 : 230);
      SFX.hit(isHeavy);
    }
    spawnFloatText(cx, cy - 16, finalLabel || `${finalDmg}`, finalColor, isHeavy ? 19 : 15);
    state.hitStop = Math.max(state.hitStop, isHeavy ? 0.055 : 0.032);
    addShake(isHeavy ? 7 : 3.5);

    if (enemy.hp <= 0) {
      enemy.dead = true;
      state.kills++;
      const basePts =
        enemy.type === "boss"
          ? 1500
          : enemy.type === "enforcer"
          ? 380
          : enemy.type === "cybershadow"
          ? 220
          : enemy.type === "overwatch"
          ? 210
          : enemy.type === "kunai"
          ? 180
          : enemy.type === "grunt"
          ? 150
          : 140;
      state.score += Math.round(basePts * mult);
      spawnBurst(cx, enemy.y + enemy.h * 0.5, "#ff5d55", enemy.type === "boss" ? 36 : enemy.type === "enforcer" ? 26 : 18, 360);
      spawnBurst(cx, enemy.y + enemy.h * 0.5, "#ffd29d", enemy.type === "boss" ? 22 : enemy.type === "enforcer" ? 14 : 8, 280);
      addShake(enemy.type === "boss" ? 14 : enemy.type === "enforcer" ? 9 : 6);
      state.hitStop = Math.max(state.hitStop, enemy.type === "boss" ? 0.11 : enemy.type === "enforcer" ? 0.075 : 0.05);

      if (enemy.type === "boss") {
        spawnFloatText(cx, cy - 30, `${state.stage.bossName} DEFEATED!`, "#ffd29d", 20);
        spawnPickup(cx - 24, enemy.y + enemy.h - 24, "heart");
        spawnPickup(cx + 24, enemy.y + enemy.h - 24, "chi");
      } else if (enemy.type === "enforcer") {
        spawnFloatText(cx, cy - 26, "ENFORCER DOWN!", "#ffe17d", 18);
        if (Math.random() < 0.65) {
          const kind = state.player.hp < state.player.maxHp * 0.72 ? "heart" : "chi";
          spawnPickup(cx, enemy.y + enemy.h - 24, kind);
        }
      } else if (Math.random() < 0.24) {
        const kind = state.player.hp < state.player.maxHp * 0.65 && Math.random() < 0.65 ? "heart" : "chi";
        spawnPickup(cx, enemy.y + enemy.h - 24, kind);
      }
    }
  }

  function triggerGuardBreak(p, knockDir) {
    p.guardEnergy = 0;
    p.guardBreakTimer = 0.72;
    p.blocking = false;
    p.parryWindow = 0;
    p.hurtTimer = 0.3;
    p.vx = knockDir * 250;
    p.vy = -160;
    SFX.guardBreak();
    addShake(7);
    spawnBurst(p.x + p.w / 2, p.y + p.h * 0.45, "#ff5d55", 16, 260);
    spawnFloatText(p.x + p.w / 2, p.y - 16, "GUARD BREAK!", "#ff5d55", 18);
    setMoveCallout("GUARD BROKEN!");
  }

  function damagePlayer(dmg, knockDir, customLabel = null, options = null) {
    const p = state.player;
    if (p.invulnTimer > 0 || p.dashTimer > 0 || mode !== "playing") return "ignored";

    const opts = options || {};
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h * 0.45;

    // Active Block / Perfect Parry interception!
    if (p.blocking && p.guardBreakTimer <= 0) {
      // Face the incoming threat automatically on block impact
      if (knockDir !== 0) p.facing = -Math.sign(knockDir);

      if (opts.isHazard) {
        // Blocking environmental hazards mitigates 60% damage
        const reduced = Math.max(4, Math.round(dmg * 0.4));
        p.hp = Math.max(0, p.hp - reduced);
        p.guardEnergy = Math.max(0, p.guardEnergy - 18);
        p.blockFlashTimer = 0.2;
        p.invulnTimer = 0.65;
        p.vx = knockDir * 200;
        SFX.block();
        addShake(5);
        spawnBurst(cx, cy, "#48d5ab", 12, 230);
        spawnFloatText(cx, p.y - 10, `GUARD -${reduced}`, "#48d5ab", 16);
        setMoveCallout("HAZARD GUARD");
        if (p.guardEnergy <= 0) triggerGuardBreak(p, knockDir);
        if (p.hp <= 0) triggerGameOver();
        return "blocked";
      }

      if (p.parryWindow > 0) {
        // PERFECT PARRY: Zero damage, refills Chi & Guard, opens Counter-Strike window, stuns melee attacker!
        p.parryWindow = 0;
        p.counterWindow = 0.65;
        p.blockFlashTimer = 0.3;
        p.guardEnergy = Math.min(p.maxGuard, p.guardEnergy + 30);
        p.chi = Math.min(p.maxChi, p.chi + 25);
        p.invulnTimer = Math.max(p.invulnTimer, 0.32);
        state.parries++;
        state.score += 180;
        addCombo(2);
        setMoveCallout("PERFECT PARRY!");
        SFX.parry();
        state.hitStop = 0.07;
        addShake(7);
        spawnBurst(cx + p.facing * 24, cy, "#ffe17d", 18, 320);
        spawnBurst(cx + p.facing * 24, cy, "#56e8ff", 12, 260);
        spawnFloatText(cx, p.y - 14, "PARRY! COUNTER READY!", "#ffe17d", 19);
        showCommsToast(
          state.fighter.id === "crimson_fan"
            ? "Textbook parry, Valeena! Tap Slash now for Crimson Counter!"
            : "Clean parry, Wilder! Counter window's wide open—strike!"
        );

        if (opts.sourceEnemy && !opts.sourceEnemy.dead) {
          const e = opts.sourceEnemy;
          e.flashTimer = 0.24;
          e.state = "hurt";
          e.stateTimer = e.type === "boss" ? 0.55 : 0.9;
          e.vx = -knockDir * (e.type === "boss" ? 190 : 310);
          if (e.type !== "boss") e.vy = -160;
          if (e.type === "enforcer") {
            e.shieldBrokenTimer = 3.5;
            spawnBurst(e.x + e.w / 2, e.y + e.h * 0.45, "#56e8ff", 18, 300);
            spawnFloatText(e.x + e.w / 2, e.y - 24, "SHIELD SHATTERED!", "#56e8ff", 17);
          }
        }
        return "parried";
      }

      // NORMAL BLOCK: Zero HP damage, drains Guard meter + slight pushback
      const guardCost = opts.isHeavy ? 34 : 22;
      p.guardEnergy = Math.max(0, p.guardEnergy - guardCost);
      p.blockFlashTimer = 0.18;
      p.vx = knockDir * (opts.isHeavy ? 250 : 185);
      p.invulnTimer = Math.max(p.invulnTimer, 0.2);
      SFX.block();
      addShake(4);
      state.hitStop = 0.032;
      spawnBurst(cx + p.facing * 22, cy, "#48d5ab", 12, 240);
      spawnBurst(cx + p.facing * 22, cy, "#ffffff", 6, 190);
      spawnFloatText(cx, p.y - 10, "BLOCK!", "#48d5ab", 17);
      setMoveCallout("GUARD BLOCK");
      if (p.guardEnergy <= 0) triggerGuardBreak(p, knockDir);
      return "blocked";
    }

    p.hp = Math.max(0, p.hp - dmg);
    p.invulnTimer = 0.85;
    p.hurtTimer = 0.22;
    p.blocking = false;
    p.vx = knockDir * 290;
    p.vy = -240;
    state.combo = 0;
    state.comboTimer = 0;

    SFX.hurt();
    addShake(9);
    state.hitStop = 0.05;
    spawnBurst(cx, cy, "#e62e2d", 14, 270);
    spawnFloatText(cx, p.y - 8, customLabel || `-${dmg}`, "#ff5d55", 18);

    if (p.hp <= 0) {
      triggerGameOver();
    } else if (p.hp <= p.maxHp * 0.35) {
      showCommsToast(
        state.fighter.id === "crimson_fan"
          ? "Watch your guard, Valeena! Vitals are low—use Block and grab a Heart orb!"
          : "Armor's taking heavy fire, Wilder! Hold Block and look for a Heart pickup!"
      );
    }
    return "hit";
  }

  function spawnPickup(x, y, kind) {
    state.pickups.push({
      x,
      y,
      vy: -240,
      kind,
      life: 14.0,
      bob: Math.random() * 6,
      staticFloat: false,
    });
  }

  // --------------------------------------------------------------------------
  // Physics Helper (Active Zone Bounds + Platforms + Inner Wall-Jump Pillars)
  // --------------------------------------------------------------------------
  function moveEntityWithPlatforms(ent, dt, canDropThrough = false, minBound = null, maxBound = null) {
    const st = state.stage;
    const leftLim = minBound !== null ? minBound : st.wallL;
    const rightLim = maxBound !== null ? maxBound : st.wallR;
    const prevX = ent.x;
    const prevBottom = ent.y + ent.h;

    ent.x += ent.vx * dt;
    ent.y += ent.vy * dt;

    let hitWall = 0;
    if (ent.x < leftLim) {
      ent.x = leftLim;
      ent.vx = 0;
      hitWall = -1;
    } else if (ent.x + ent.w > rightLim) {
      ent.x = rightLim - ent.w;
      ent.vx = 0;
      hitWall = 1;
    }

    ent.onGround = false;
    ent.onPlatform = false;

    for (let i = 0; i < st.pillars.length; i++) {
      const pil = st.pillars[i];
      const overlapsX = ent.x + ent.w > pil.x && ent.x < pil.x + pil.w;
      const overlapsY = ent.y + ent.h > pil.y + 10 && ent.y < pil.y + pil.h;

      if (ent.vy >= 0 && overlapsX && prevBottom <= pil.y + 10 && ent.y + ent.h >= pil.y) {
        ent.y = pil.y - ent.h;
        ent.vy = 0;
        ent.onGround = true;
        ent.onPlatform = true;
      } else if (overlapsX && overlapsY) {
        if (prevX + ent.w <= pil.x + 8) {
          ent.x = pil.x - ent.w;
          ent.vx = 0;
          hitWall = 1;
        } else if (prevX >= pil.x + pil.w - 8) {
          ent.x = pil.x + pil.w;
          ent.vx = 0;
          hitWall = -1;
        }
      }
    }

    if (ent.vy >= 0 && !canDropThrough && !ent.onGround) {
      const nextBottom = ent.y + ent.h;
      for (let i = 0; i < st.platforms.length; i++) {
        const pl = st.platforms[i];
        if (
          ent.x + ent.w - 6 > pl.x &&
          ent.x + 6 < pl.x + pl.w &&
          prevBottom <= pl.y + 8 &&
          nextBottom >= pl.y
        ) {
          ent.y = pl.y - ent.h;
          ent.vy = 0;
          ent.onGround = true;
          ent.onPlatform = true;
          break;
        }
      }
    }

    if (ent.y + ent.h >= GROUND_Y) {
      ent.y = GROUND_Y - ent.h;
      ent.vy = 0;
      ent.onGround = true;
      ent.onPlatform = false;
    }

    return hitWall;
  }

  // --------------------------------------------------------------------------
  // Stage Mechanics (Steam Vents, Rail Coils, Storm Lightning)
  // --------------------------------------------------------------------------
  function updateStageMechanics(dt) {
    const st = state.stage;
    const p = state.player;
    if (state.skyFlash > 0) state.skyFlash = Math.max(0, state.skyFlash - dt * 2.6);

    for (let i = 0; i < st.steamVents.length; i++) {
      const vent = st.steamVents[i];
      if (state.steamCooldowns[i] > 0) state.steamCooldowns[i] -= dt;
      if (Math.abs(vent.x - state.camX) < 700 && Math.random() < dt * 10) {
        state.particles.push({
          x: vent.x + Math.random() * vent.w,
          y: vent.y - 4,
          vx: (Math.random() - 0.5) * 24,
          vy: -130 - Math.random() * 90,
          r: 3 + Math.random() * 3.5,
          color: "rgba(210, 245, 255, 0.85)",
          life: 0.35,
          maxLife: 0.35,
          grav: -40,
        });
      }
      if (
        state.steamCooldowns[i] <= 0 &&
        p.dashTimer <= 0 &&
        rectsOverlap(p.x, p.y + p.h - 24, p.w, 26, vent.x + 4, vent.y - 26, vent.w - 8, 28)
      ) {
        state.steamCooldowns[i] = 0.55;
        p.vy = -890;
        p.onGround = false;
        p.jumpsLeft = 1;
        SFX.steam();
        spawnBurst(vent.x + vent.w / 2, vent.y - 10, "#9df2ff", 14, 240);
        spawnFloatText(p.x + p.w / 2, p.y - 8, "STEAM BOOST!", "#56e8ff", 15);
      }
    }

    for (let i = 0; i < state.teslaStates.length; i++) {
      const pad = state.teslaStates[i];
      pad.timer = (pad.timer + dt) % 5.6;
      if (pad.timer < 3.2) pad.phase = "idle";
      else if (pad.timer < 4.3) pad.phase = "warn";
      else {
        if (pad.phase !== "active" && Math.abs(pad.x - state.camX) < 550) SFX.zap();
        pad.phase = "active";
      }

      if (pad.phase === "active") {
        if (Math.abs(pad.x - state.camX) < 600 && Math.random() < dt * 20) {
          state.particles.push({
            x: pad.x + Math.random() * pad.w,
            y: pad.y - 6 - Math.random() * 26,
            vx: (Math.random() - 0.5) * 140,
            vy: -90 - Math.random() * 90,
            r: 2.2,
            color: "#ffe17d",
            life: 0.2,
            maxLife: 0.2,
            grav: 300,
          });
        }
        if (rectsOverlap(p.x + 4, p.y + p.h - 24, p.w - 8, 24, pad.x + 6, pad.y - 30, pad.w - 12, 30)) {
          damagePlayer(14, p.facing * -1, "SHOCKED!", { isHazard: true });
        }
        for (let j = 0; j < state.enemies.length; j++) {
          const e = state.enemies[j];
          if (!e.dead && e.hazardCooldown <= 0 && rectsOverlap(e.x, e.y + e.h - 24, e.w, 24, pad.x + 4, pad.y - 30, pad.w - 8, 30)) {
            e.hazardCooldown = 0.7;
            damageEnemy(e, 20, -e.facing, "ZAP 20!", "#ffe17d", false);
          }
        }
      }
    }

    if (st.lightningEnabled) {
      state.lightningTimer -= dt;
      if (state.lightningTimer <= 0) {
        state.lightningTimer = 3.5 + Math.random() * 2.0;
        let lx = p.x + p.w / 2 + (Math.random() - 0.5) * 260;
        lx = Math.max(state.activeMinX + 60, Math.min(state.activeMaxX - 60, lx));
        state.lightningStrikes.push({
          x: lx,
          w: 58,
          state: "warn",
          timer: 1.35,
          hitPlayer: false,
          hitEnemyIds: new Set(),
        });
      }

      for (let i = state.lightningStrikes.length - 1; i >= 0; i--) {
        const ls = state.lightningStrikes[i];
        ls.timer -= dt;
        if (ls.state === "warn" && ls.timer <= 0) {
          ls.state = "strike";
          ls.timer = 0.26;
          state.skyFlash = 0.75;
          addShake(11);
          SFX.thunder();
          spawnBurst(ls.x, GROUND_Y - 10, "#8ceeff", 22, 340);
          spawnBurst(ls.x, GROUND_Y - 10, "#ffffff", 12, 260);
        } else if (ls.state === "strike") {
          const half = ls.w / 2;
          if (!ls.hitPlayer && rectsOverlap(ls.x - half, 0, ls.w, GROUND_Y, p.x + 6, p.y + 8, p.w - 12, p.h - 10)) {
            ls.hitPlayer = true;
            damagePlayer(18, p.x + p.w / 2 < ls.x ? -1 : 1, "LIGHTNING!", { isHazard: true });
          }
          for (let j = 0; j < state.enemies.length; j++) {
            const e = state.enemies[j];
            if (!e.dead && !ls.hitEnemyIds.has(e.id) && rectsOverlap(ls.x - half, 0, ls.w, GROUND_Y, e.x, e.y, e.w, e.h)) {
              ls.hitEnemyIds.add(e.id);
              damageEnemy(e, 45, e.x + e.w / 2 < ls.x ? -1 : 1, "SMITE 45!", "#8ceeff", true);
            }
          }
          if (ls.timer <= 0) state.lightningStrikes.splice(i, 1);
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Core Simulation Update
  // --------------------------------------------------------------------------
  function update(dt) {
    if (mode !== "playing") return;
    state.time += dt;

    if (state.bannerTimer > 0) {
      state.bannerTimer -= dt;
      if (state.bannerTimer <= 0) waveBannerEl.classList.remove("show");
    }

    if (state.hitStop > 0) {
      state.hitStop -= dt;
      updateShake(dt);
      return;
    }

    updatePlayer(dt);
    updateEnemies(dt);
    updateProjectiles(dt);
    updateShockwaves(dt);
    updateStageMechanics(dt);
    updatePickups(dt);
    updateParticlesAndFX(dt);
    updateZoneProgression(dt);
    updateCommsToast(dt);
    updateCamera(dt);
    updateShake(dt);
    syncHUD();
  }

  function updateShake(dt) {
    if (state.shakeMag > 0.2) {
      state.shakeX = (Math.random() - 0.5) * 2 * state.shakeMag;
      state.shakeY = (Math.random() - 0.5) * 2 * state.shakeMag;
      state.shakeMag *= Math.pow(0.001, dt);
    } else {
      state.shakeMag = 0;
      state.shakeX = 0;
      state.shakeY = 0;
    }
  }

  function updatePlayer(dt) {
    const p = state.player;
    const f = state.fighter;
    p.chi = Math.min(p.maxChi, p.chi + 15 * dt);

    if (p.coyoteTimer > 0) p.coyoteTimer -= dt;
    if (p.dropThroughTimer > 0) p.dropThroughTimer -= dt;
    if (p.attackTimer > 0) p.attackTimer -= dt;
    if (p.comboWindow > 0) p.comboWindow -= dt;
    if (p.crouchWindow > 0) p.crouchWindow -= dt;
    if (p.slashCooldown > 0) p.slashCooldown -= dt;
    if (p.throwTimer > 0) p.throwTimer -= dt;
    if (p.throwCooldown > 0) p.throwCooldown -= dt;
    if (p.dashCooldown > 0) p.dashCooldown -= dt;
    if (p.postDashWindow > 0) p.postDashWindow -= dt;
    if (p.invulnTimer > 0) p.invulnTimer -= dt;
    if (p.hurtTimer > 0) p.hurtTimer -= dt;
    if (p.parryWindow > 0) p.parryWindow -= dt;
    if (p.counterWindow > 0) p.counterWindow -= dt;
    if (p.guardBreakTimer > 0) p.guardBreakTimer -= dt;
    if (p.blockFlashTimer > 0) p.blockFlashTimer -= dt;
    if (p.landSquash > 0) p.landSquash = Math.max(0, p.landSquash - dt);
    if (p.jumpStretch > 0) p.jumpStretch = Math.max(0, p.jumpStretch - dt);
    if (p.lastMoveTimer > 0) {
      p.lastMoveTimer -= dt;
      if (p.lastMoveTimer <= 0) p.lastMoveName = "";
    }

    // Hit 3 Double-Hit Flurry (M.Wilder Twin Shadow Cross / Valeena Twin Fan Flurry)
    if (p.flurryTimer > 0) {
      p.flurryTimer -= dt;
      if (p.flurryTimer <= 0 && p.attackKind === "flurry" && p.attackTimer > 0) {
        p.attackHitIds.clear();
        SFX.slash(3);
        state.slashArcs.push({
          x: p.x + p.w / 2 + p.facing * 54,
          y: p.y + p.h * 0.42,
          facing: p.facing,
          radius: 82,
          step: 2,
          style: "arc",
          life: 0.16,
          maxLife: 0.16,
          color: f.id === "crimson_fan" ? "#ffe17d" : "#56e8ff",
        });
      }
    }

    if (input.jumpBuffer > 0) input.jumpBuffer -= dt;
    if (input.slashBuffer > 0) input.slashBuffer -= dt;
    if (input.starBuffer > 0) input.starBuffer -= dt;
    if (input.dashBuffer > 0) input.dashBuffer -= dt;

    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) state.combo = 0;
    }

    // Fresh Block press opens a 0.21s Perfect Parry window and cancels attack recovery cleanly
    if (input.blockJustPressed) {
      input.blockJustPressed = false;
      if (p.guardBreakTimer <= 0 && p.dashTimer <= 0 && p.hurtTimer <= 0.08 && !p.meteorDiving) {
        if (p.attackTimer < 0.14) p.attackTimer = 0;
        p.parryWindow = 0.21;
        SFX.guardUp();
      }
    }

    if (input.dashBuffer > 0 && tryDash()) {
      input.dashBuffer = 0;
      p.blocking = false;
    }
    if (input.jumpBuffer > 0 && tryJump()) {
      input.jumpBuffer = 0;
      p.blocking = false;
    }
    if (input.slashBuffer > 0 && trySlash()) {
      input.slashBuffer = 0;
      p.blocking = false;
    }
    if (input.starBuffer > 0 && tryShuriken()) {
      input.starBuffer = 0;
      p.blocking = false;
    }

    const canBlock =
      input.block &&
      p.guardBreakTimer <= 0 &&
      p.dashTimer <= 0 &&
      p.hurtTimer <= 0 &&
      p.attackTimer <= 0.04 &&
      !p.meteorDiving;
    p.blocking = Boolean(canBlock);

    if (p.blocking) {
      p.guardEnergy = Math.max(8, p.guardEnergy - 4 * dt);
    } else {
      const regenRate = p.guardBreakTimer > 0 ? 28 : 34;
      p.guardEnergy = Math.min(p.maxGuard, p.guardEnergy + regenRate * dt);
    }

    const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);

    // Duck / Crouch & Low Slide Hitbox Management (keeps feet anchored to floor!)
    if (p.dashTimer <= 0) p.sliding = false;
    const isRisingAtk =
      p.attackTimer > 0 &&
      (p.attackKind === "uppercut" || p.attackKind === "crouch_launch" || p.attackKind === "up_special");
    const wantCrouch = p.onGround && !p.meteorDiving && p.hurtTimer <= 0 && !isRisingAtk && (p.sliding || input.down);
    p.crouching = Boolean(wantCrouch && !p.sliding);
    const targetH = p.crouching || p.sliding ? 54 : 88;
    if (p.h !== targetH) {
      const footY = p.y + p.h;
      p.h = targetH;
      p.y = footY - targetH;
    }

    if (p.dashTimer > 0) {
      p.dashTimer -= dt;
      p.vy = 0;
      p.afterimageTick -= dt;
      if (p.afterimageTick <= 0) {
        p.afterimageTick = 0.032;
        state.afterimages.push({
          spriteKey: `${f.spritePrefix}_dash`,
          tint: f.afterimageTint,
          x: p.x + p.w / 2,
          y: p.y + p.h,
          facing: p.facing,
          life: 0.22,
          maxLife: 0.22,
        });
        if (p.sliding) spawnDust(p.x + p.w / 2 - p.facing * 14, p.y + p.h, p.facing);
      }
      const dashBox = { x: p.x - 12, y: p.y + 4, w: p.w + 26, h: p.h - 6 };
      for (let i = 0; i < state.enemies.length; i++) {
        const e = state.enemies[i];
        if (!e.dead && !p.dashHitIds.has(e.id) && rectsOverlap(dashBox.x, dashBox.y, dashBox.w, dashBox.h, e.x, e.y, e.w, e.h)) {
          p.dashHitIds.add(e.id);
          if (p.sliding) {
            const sDmg = f.id === "crimson_fan" ? 40 : 36;
            damageEnemy(e, sDmg, p.facing, `SLIDE ${sDmg}!`, f.dashColor, true);
            if (e.type !== "boss") e.vy = -310;
          } else {
            damageEnemy(e, f.dashDmg, p.facing, f.dashCallout, f.dashColor, true);
          }
        }
      }
    } else if (p.meteorDiving) {
      // Fighter-themed Dive Slam trail (Shadow Drop cyan vs Meteor Dive crimson)
      const isVal = f.id === "crimson_fan";
      p.afterimageTick -= dt;
      if (p.afterimageTick <= 0) {
        p.afterimageTick = 0.035;
        state.afterimages.push({
          spriteKey: `${f.spritePrefix}_dash`,
          tint: isVal ? "crimson" : "shadow",
          x: p.x + p.w / 2,
          y: p.y + p.h,
          facing: p.facing,
          life: 0.18,
          maxLife: 0.18,
        });
        spawnBurst(p.x + p.w / 2, p.y + p.h * 0.6, isVal ? "#ff5d55" : "#56e8ff", 2, 130);
      }
      p.vy = Math.min(980, p.vy + GRAVITY * 0.6 * dt);
    } else {
      const maxSpeed = p.blocking
        ? f.speed * 0.28
        : p.crouching
        ? f.speed * 0.48
        : f.speed;
      const accel = p.onGround ? 3100 : 2100;
      const friction = p.onGround ? (p.blocking || p.crouching ? 3600 : 2800) : 900;

      if (p.hurtTimer <= 0) {
        if (moveDir !== 0) {
          p.facing = moveDir;
          if (p.attackTimer <= 0.04) {
            p.vx += moveDir * accel * dt;
            if (Math.abs(p.vx) > maxSpeed) p.vx = moveDir * maxSpeed;
          }
        } else {
          if (Math.abs(p.vx) <= friction * dt) p.vx = 0;
          else p.vx -= Math.sign(p.vx) * friction * dt;
        }
      }

      p.vy += GRAVITY * dt;
      if (p.vy > 980) p.vy = 980;
    }

    const wasGround = p.onGround;
    const hitWall = moveEntityWithPlatforms(p, dt, p.dropThroughTimer > 0, state.activeMinX, state.activeMaxX);

    if (p.onGround) {
      p.coyoteTimer = 0.11;
      p.jumpsLeft = 2;
      p.wallSlide = 0;
      p.airComboStep = 0;

      // DIVE LANDING SLAM (M.Wilder SHADOW SLAM! / Valeena METEOR SLAM!)
      if (p.meteorDiving) {
        p.meteorDiving = false;
        p.attackTimer = 0;
        p.vx = 0;
        const isVal = f.id === "crimson_fan";
        const cx = p.x + p.w / 2;
        const footY = p.y + p.h;
        const slamName = isVal ? "METEOR SLAM!" : "SHADOW SLAM!";
        const slamColor = isVal ? "#ff5d55" : "#56e8ff";
        const waveCol = isVal ? "crimson" : "cyan";
        setMoveCallout(slamName);
        SFX.hit(true);
        SFX.thunder();
        addShake(11);
        spawnBurst(cx, footY - 8, slamColor, 24, 340);
        spawnBurst(cx, footY - 8, "#ffe17d", 16, 280);
        spawnFloatText(cx, p.y - 12, slamName, "#ffe17d", 20);
        // AoE Slam damage around landing zone
        for (let i = 0; i < state.enemies.length; i++) {
          const e = state.enemies[i];
          if (!e.dead && Math.abs((e.x + e.w / 2) - cx) < 165 && Math.abs((e.y + e.h) - footY) < 90) {
            const dir = e.x + e.w / 2 >= cx ? 1 : -1;
            damageEnemy(e, 44, dir, isVal ? "METEOR 44!" : "SHADOW 44!", "#ffe17d", true);
            if (e.type !== "boss") e.vy = -340;
          }
        }
        // Twin friendly shockwaves outward!
        state.shockwaves.push(
          { owner: "player", color: waveCol, x: cx - 22, y: footY, vx: -460, life: 0.55, w: 38, h: 44, dmg: 26, hitIds: new Set() },
          { owner: "player", color: waveCol, x: cx + 22, y: footY, vx: 460, life: 0.55, w: 38, h: 44, dmg: 26, hitIds: new Set() }
        );
      }

      if (!wasGround) {
        p.landSquash = 0.13;
        spawnDust(p.x + p.w / 2, p.y + p.h, 0);
      }
      if (Math.abs(p.vx) > 25 && p.dashTimer <= 0) {
        p.runAnim += dt * (4.8 + Math.abs(p.vx) * 0.024);
        if (Math.abs(p.vx) > 120 && Math.random() < dt * 7.5) {
          spawnDust(p.x + p.w / 2 - p.facing * 12, p.y + p.h, p.facing);
        }
      }
    } else {
      if (hitWall !== 0 && p.vy > 40 && ((hitWall === -1 && input.left) || (hitWall === 1 && input.right))) {
        p.wallSlide = hitWall;
        p.vy = Math.min(p.vy, 145);
        if (Math.random() < dt * 14) {
          spawnDust(hitWall === -1 ? p.x + 2 : p.x + p.w - 2, p.y + p.h * 0.5, 0);
        }
      } else {
        p.wallSlide = 0;
      }
    }

    if (p.attackTimer > 0.03) {
      const isVal = f.id === "crimson_fan";
      const is360 = p.attackKind === "cyclone" || p.attackKind === "air_spin";
      const isTempest = p.attackKind === "tempest";
      const isUppercut = p.attackKind === "uppercut";
      const isUpSpec = p.attackKind === "up_special";
      const isCrouchLaunch = p.attackKind === "crouch_launch";
      const isCrouchLow = p.attackKind === "crouch_sweep" || p.attackKind === "crouch_cross";
      const isCounter = p.attackKind === "counter";
      const isRisingHit = isUppercut || isUpSpec || isCrouchLaunch;
      const reach = is360
        ? p.w + 158
        : (isCounter ? 122 : isTempest || isCrouchLaunch ? 114 : isCrouchLow ? 102 : p.attackStep === 3 ? 98 : 84) + f.reachBonus;
      const sx = is360
        ? p.x - 79
        : p.facing === 1
        ? p.x + p.w * 0.35
        : p.x + p.w * 0.65 - reach;
      const sy = isRisingHit ? p.y - 30 : isCrouchLow ? p.y + 4 : p.y - 8;
      const sh = isRisingHit ? p.h + 36 : isCrouchLow ? p.h + 6 : p.h + 10;

      for (let i = 0; i < state.enemies.length; i++) {
        const e = state.enemies[i];
        if (!e.dead && !p.attackHitIds.has(e.id) && rectsOverlap(sx, sy, reach, sh, e.x, e.y, e.w, e.h)) {
          p.attackHitIds.add(e.id);
          const knockDir = is360 ? (e.x + e.w / 2 >= p.x + p.w / 2 ? 1 : -1) : p.facing;
          let dmg = f.slashDmg[Math.min(f.slashDmg.length - 1, Math.max(0, p.attackStep - 1))];
          let isFinisher = isTempest || isCounter || isRisingHit;
          let label = isFinisher ? `CRIT ${dmg}!` : null;
          let col = isFinisher ? f.finisherColor : "#ffffff";

          if (isCounter) {
            dmg = 56;
            isFinisher = true;
            label = "COUNTER 56!";
            col = "#ffe17d";
          } else if (isCrouchLaunch) {
            dmg = 48;
            isFinisher = true;
            label = isVal ? "DRAGON 48!" : "FANG 48!";
            col = "#ffe17d";
          } else if (isUpSpec) {
            dmg = 44;
            isFinisher = true;
            label = isVal ? "SPIRAL 44!" : "THUNDER 44!";
            col = isVal ? "#ffe17d" : "#56e8ff";
          } else if (isUppercut) {
            dmg = 46;
            isFinisher = true;
            label = isVal ? "PHOENIX 46!" : "LIGHTNING 46!";
            col = isVal ? "#ffe17d" : "#56e8ff";
          } else if (p.attackKind === "crouch_sweep") {
            dmg = 24;
            label = "SWEEP 24";
            col = isVal ? "#ff758f" : "#56e8ff";
          } else if (p.attackKind === "crouch_cross") {
            dmg = 30;
            label = "LOW CUT 30";
            col = isVal ? "#ff758f" : "#56e8ff";
          } else if (isTempest) {
            dmg = isVal ? 52 : 54;
            label = isVal ? "TEMPEST 52!" : "IAIDO 54!";
            col = "#ffe17d";
          } else if (is360) {
            dmg = p.attackKind === "air_spin" ? 32 : 34;
            label = `SPIN ${dmg}`;
            col = isVal ? "#ff758f" : "#56e8ff";
          } else if (p.attackKind === "meteor") {
            dmg = 26;
            label = isVal ? "DIVE 26" : "DROP 26";
            col = isVal ? "#ff758f" : "#56e8ff";
          }

          p.chi = Math.min(p.maxChi, p.chi + (isCounter ? 20 : isTempest || isCrouchLaunch ? 18 : isFinisher ? 14 : 9));
          damageEnemy(e, dmg, knockDir, label, col, isFinisher);

          // Aerial juggle launch on Crouching Launcher, Up-Special, Uppercut, Lift, and Parry Counter-Strike!
          if (e.type !== "boss") {
            if (isCrouchLaunch) e.vy = -510;
            else if (isUpSpec) e.vy = -490;
            else if (isUppercut) e.vy = -460;
            else if (isCounter) e.vy = -310;
            else if (p.attackKind === "lift" || p.attackKind === "crouch_sweep") e.vy = -250;
          }
        }
      }

      for (let i = 0; i < state.projectiles.length; i++) {
        const pr = state.projectiles[i];
        if (pr.owner === "enemy" && rectsOverlap(sx, sy, reach, sh, pr.x - pr.r, pr.y - pr.r, pr.r * 2, pr.r * 2)) {
          pr.owner = "player";
          pr.parried = true;
          pr.vx = -pr.vx * 1.55;
          pr.vy = -pr.vy * 0.5;
          pr.dmg = 46;
          pr.life = 1.6;
          p.chi = Math.min(p.maxChi, p.chi + 22);
          state.parries++;
          state.score += 120;
          addCombo(2);
          SFX.parry();
          state.hitStop = 0.055;
          addShake(6);
          spawnBurst(pr.x, pr.y, "#56e8ff", 14, 300);
          spawnBurst(pr.x, pr.y, "#ffffff", 8, 220);
          spawnFloatText(pr.x, pr.y - 18, "PARRY!", "#56e8ff", 20);
        }
      }
    }
  }

  function updateEnemies(dt) {
    const st = state.stage;
    const p = state.player;
    const px = p.x + p.w / 2;
    const py = p.y + p.h / 2;

    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (e.dead) {
        state.enemies.splice(i, 1);
        continue;
      }

      const overclockMult = e.overclockTimer > 0 ? 1.24 : 1.0;
      e.animT += dt * 9 * overclockMult;
      if (e.runAnim === undefined) e.runAnim = Math.random() * 4;
      if (e.onGround && Math.abs(e.vx) > 35) {
        e.runAnim += dt * (4.4 + Math.abs(e.vx) * 0.022) * overclockMult;
        e.stepDustTimer = (e.stepDustTimer || 0) - dt;
        if (e.stepDustTimer <= 0) {
          e.stepDustTimer = e.type === "enforcer" ? 0.34 : 0.24;
          spawnDust(e.x + e.w / 2, e.y + e.h, Math.sign(e.vx) || e.facing);
          if (e.type === "enforcer") addShake(1.2);
        }
      }
      if (e.flashTimer > 0) e.flashTimer -= dt;
      if (e.shieldFlashTimer > 0) e.shieldFlashTimer -= dt;
      if (e.shieldBrokenTimer > 0) e.shieldBrokenTimer -= dt;
      if (e.stealthTimer > 0) {
        e.stealthTimer -= dt;
        if (Math.random() < dt * 9) {
          state.particles.push({
            x: e.x + Math.random() * e.w,
            y: e.y + Math.random() * e.h,
            vx: -e.vx * 0.15,
            vy: -20 - Math.random() * 30,
            r: 2.0,
            color: "rgba(86, 232, 255, 0.7)",
            life: 0.22,
            maxLife: 0.22,
            grav: 0,
          });
        }
      }
      if (e.stealthCooldown > 0) e.stealthCooldown -= dt;
      if (e.overclockTimer > 0) {
        e.overclockTimer -= dt;
        if (Math.random() < dt * 10) {
          state.particles.push({
            x: e.x + Math.random() * e.w,
            y: e.y + e.h * (0.2 + Math.random() * 0.7),
            vx: (Math.random() - 0.5) * 35,
            vy: -50 - Math.random() * 45,
            r: 2.2,
            color: "#56e8ff",
            life: 0.24,
            maxLife: 0.24,
            grav: 0,
          });
        }
      }
      if (e.supportBeamTimer > 0) e.supportBeamTimer -= dt;
      if (e.supportCooldown > 0) e.supportCooldown -= dt;
      if (e.evadeCooldown > 0) e.evadeCooldown -= dt;
      if (e.hazardCooldown > 0) e.hazardCooldown -= dt;
      if (e.aiCooldown > 0) e.aiCooldown -= dt * overclockMult;
      if (e.jumpCooldown > 0) e.jumpCooldown -= dt;

      const ex = e.x + e.w / 2;
      const ey = e.y + e.h / 2;
      const dx = px - ex;
      const dy = py - ey;
      const distX = Math.abs(dx);

      if (e.state === "hurt") {
        e.stateTimer -= dt;
        e.vx *= Math.pow(0.02, dt);
        if (e.stateTimer <= 0) e.state = "chase";
      } else if (e.state === "evade") {
        // Agile Ninja Backflip (Cyber-Shadow & Kunai Sniper)
        e.stateTimer -= dt;
        if (e.type === "kunai" && !e.attackHitDone && e.stateTimer < 0.28) {
          // Kunai Sniper throws an airborne 2-kunai spread mid-backflip!
          e.attackHitDone = true;
          const baseAng = Math.atan2(py - (e.y + e.h * 0.4), px - ex);
          [-0.14, 0.14].forEach((off) => {
            const a = baseAng + off;
            const spd = 470 + st.index * 30;
            state.projectiles.push({
              id: state.nextEntityId++,
              owner: "enemy",
              kind: "kunai",
              x: ex + e.facing * 20,
              y: e.y + e.h * 0.4,
              vx: Math.cos(a) * spd,
              vy: Math.sin(a) * spd,
              r: 10,
              rot: a,
              dmg: 12,
              life: 2.3,
              parried: false,
            });
          });
          SFX.shuriken();
        }
        if (e.stateTimer <= 0 || (e.onGround && e.stateTimer < 0.24)) {
          e.state = "chase";
          e.aiCooldown = 0.28;
        }
      } else if (e.state === "windup") {
        e.stateTimer -= dt;
        e.vx *= Math.pow(0.005, dt);
        e.facing = dx >= 0 ? 1 : -1;
        if (e.stateTimer <= 0) {
          e.state = "attack";
          e.attackHitDone = false;
          if (e.type === "ronin") {
            const isIaido = e.attackKind === "iaido_lunge";
            e.stateTimer = isIaido ? 0.3 : 0.27;
            e.vx = e.facing * (isIaido ? 520 + st.index * 24 : 400 + st.index * 22);
            e.swingStep = (e.swingStep || 0) === 1 ? 2 : 1;
            SFX.slash(isIaido ? 3 : e.swingStep);
            if (isIaido) {
              state.afterimages.push({
                spriteKey: "enemy_ronin_atk",
                x: ex,
                y: e.y + e.h,
                facing: e.facing,
                life: 0.22,
                maxLife: 0.22,
                tint: "crimson",
              });
            }
            state.slashArcs.push({
              x: ex + e.facing * 44,
              y: e.y + e.h * 0.44,
              facing: e.facing,
              radius: isIaido ? 76 : 68,
              step: e.swingStep,
              style: "arc",
              life: 0.2,
              maxLife: 0.2,
              color: "#ff3b3b",
            });
            spawnBurst(ex + e.facing * 44, e.y + e.h * 0.44, "#ff6b63", isIaido ? 10 : 6, 190);
          } else if (e.type === "grunt") {
            if (e.attackKind === "sidearm_shot") {
              // Syndicate Grunt: Tactical Sidearm pistol shot (duckable or parryable!)
              e.stateTimer = 0.26;
              const shotY = e.y + 30;
              const spd = 590 + st.index * 28;
              state.projectiles.push({
                id: state.nextEntityId++,
                owner: "enemy",
                kind: "bullet",
                x: ex + e.facing * 28,
                y: shotY,
                vx: e.facing * spd,
                vy: 0,
                r: 8,
                rot: e.facing === 1 ? 0 : Math.PI,
                dmg: 12,
                life: 2.0,
                parried: false,
              });
              spawnBurst(ex + e.facing * 32, shotY, "#ffe17d", 7, 175);
              SFX.shuriken();
            } else {
              // Syndicate Grunt: Electric Shock Baton strike!
              e.stateTimer = 0.26;
              e.vx = e.facing * (360 + st.index * 20);
              e.swingStep = (e.swingStep || 0) === 1 ? 2 : 1;
              SFX.zap();
              state.slashArcs.push({
                x: ex + e.facing * 38,
                y: e.y + e.h * 0.45,
                facing: e.facing,
                radius: 64,
                step: e.swingStep,
                style: "arc",
                life: 0.2,
                maxLife: 0.2,
                color: "#ffe17d",
              });
              spawnBurst(ex + e.facing * 42, e.y + e.h * 0.45, "#ffe17d", 9, 210);
              spawnBurst(ex + e.facing * 42, e.y + e.h * 0.45, "#56e8ff", 6, 170);
            }
          } else if (e.type === "cybershadow") {
            // Break stealth cloak on strike with dramatic cyan burst!
            if (e.stealthTimer > 0) {
              e.stealthTimer = 0;
              e.stealthCooldown = 3.0;
              spawnBurst(ex, ey, "#56e8ff", 12, 230);
            }
            if (e.attackKind === "blink_slash") {
              // Shadow Blink Ambush: teleport swiftly alongside/behind player with 3 cyan afterimages!
              const startX = ex;
              const targetX = Math.max(
                state.activeMinX + 24,
                Math.min(state.activeMaxX - e.w - 24, px + (dx >= 0 ? 54 : -54 - e.w))
              );
              for (let k = 0; k < 3; k++) {
                const f = k / 3;
                state.afterimages.push({
                  spriteKey: "enemy_cybershadow_atk",
                  x: startX + (targetX + e.w / 2 - startX) * f,
                  y: e.y + e.h,
                  facing: e.facing,
                  life: 0.22 + k * 0.04,
                  maxLife: 0.3,
                  tint: "shadow",
                });
              }
              spawnBurst(startX, ey, "#56e8ff", 12, 220);
              e.x = targetX;
              e.facing = px - (e.x + e.w / 2) >= 0 ? 1 : -1;
              e.vx = e.facing * 260;
              e.stateTimer = 0.28;
              SFX.dash();
              SFX.slash(3);
              state.slashArcs.push({
                x: e.x + e.w / 2 + e.facing * 40,
                y: e.y + e.h * 0.44,
                facing: e.facing,
                radius: 78,
                step: 3,
                style: "cross",
                life: 0.24,
                maxLife: 0.24,
                color: "#56e8ff",
              });
              spawnBurst(e.x + e.w / 2 + e.facing * 36, e.y + e.h * 0.44, "#56e8ff", 12, 250);
            } else {
              // High-speed Dual Cyber-Kama Dash X-Slash!
              e.stateTimer = 0.28;
              e.vx = e.facing * (540 + st.index * 26);
              SFX.dash();
              SFX.slash(3);
              state.afterimages.push({
                spriteKey: "enemy_cybershadow_atk",
                x: ex,
                y: e.y + e.h,
                facing: e.facing,
                life: 0.22,
                maxLife: 0.22,
                tint: "shadow",
              });
              state.slashArcs.push({
                x: ex + e.facing * 44,
                y: e.y + e.h * 0.44,
                facing: e.facing,
                radius: 74,
                step: 3,
                style: "cross",
                life: 0.22,
                maxLife: 0.22,
                color: "#56e8ff",
              });
              spawnBurst(ex + e.facing * 46, e.y + e.h * 0.44, "#56e8ff", 10, 230);
            }
          } else if (e.type === "enforcer") {
            // Heavy Enforcer: Riot Shield Bash, Kinetic Hammer Crush, or Seismic Kinetic Slam!
            if (e.attackKind === "shield_bash") {
              e.stateTimer = 0.36;
              e.vx = e.facing * (410 + st.index * 16);
              e.shieldFlashTimer = 0.36;
              SFX.dash();
              SFX.block();
              addShake(5);
              spawnBurst(ex + e.facing * 34, ey, "#56e8ff", 14, 250);
              spawnDust(ex, e.y + e.h, e.facing);
            } else if (e.attackKind === "hammer_slam") {
              e.stateTimer = 0.38;
              addShake(10);
              SFX.hit(true);
              spawnBurst(ex + e.facing * 38, e.y + e.h, "#f5b841", 18, 300);
              spawnBurst(ex + e.facing * 38, e.y + e.h, "#56e8ff", 10, 230);
              spawnDust(ex + e.facing * 34, e.y + e.h, e.facing);
              const swSpd = 395 + st.index * 20;
              state.shockwaves.push({
                x: ex + e.facing * 32,
                y: e.y + e.h,
                vx: e.facing * swSpd,
                life: 1.4,
                w: 38,
                h: 38,
                dmg: 18,
              });
            } else {
              e.stateTimer = 0.32;
              e.vx = e.facing * (270 + st.index * 16);
              SFX.hit(true);
              addShake(7);
              state.slashArcs.push({
                x: ex + e.facing * 52,
                y: e.y + e.h * 0.48,
                facing: e.facing,
                radius: 94,
                step: 5,
                style: "arc",
                life: 0.24,
                maxLife: 0.24,
                color: "#f5b841",
              });
              spawnBurst(ex + e.facing * 58, e.y + e.h * 0.5, "#ffe17d", 12, 250);
            }
          } else if (e.type === "overwatch") {
            // Tech Overwatch: 3-Round SMG Burst, 2-Round Recon Drone Volley, OR Tactical Ally Overclock!
            if (e.attackKind === "drone_buff") {
              e.stateTimer = 0.36;
              e.supportCooldown = 6.5;
              const ally = state.enemies.find(
                (o) => !o.dead && o.id !== e.id && o.type !== "overwatch" && o.overclockTimer <= 0.5
              );
              if (ally) {
                ally.overclockTimer = 5.0;
                e.supportTargetId = ally.id;
                e.supportBeamTimer = 0.85;
                SFX.comms();
                spawnBurst(ally.x + ally.w / 2, ally.y + ally.h * 0.45, "#56e8ff", 14, 240);
                spawnFloatText(ally.x + ally.w / 2, ally.y - 18, "OVERCLOCK!", "#56e8ff", 15);
              }
            } else if (e.attackKind === "drone_shot") {
              e.stateTimer = 0.34;
              e.burstShotsLeft = 2;
              e.burstTimer = 0;
            } else {
              e.stateTimer = 0.38;
              e.burstShotsLeft = 3;
              e.burstTimer = 0;
            }
          } else if (e.type === "kunai") {
            e.stateTimer = 0.22;
            const ang = Math.atan2(py - (e.y + e.h * 0.38), px - ex);
            const spd = 490 + st.index * 35;
            state.projectiles.push({
              id: state.nextEntityId++,
              owner: "enemy",
              kind: "kunai",
              x: ex + e.facing * 26,
              y: e.y + e.h * 0.38,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              r: 11,
              rot: ang,
              dmg: 14,
              life: 2.6,
              parried: false,
            });
            SFX.shuriken();
          } else if (e.type === "boss") {
            if (e.attackKind === "cleave" || e.attackKind === "charge") {
              const isCharge = e.attackKind === "charge";
              e.stateTimer = isCharge ? 0.36 : 0.32;
              e.vx = e.facing * (isCharge ? 560 + st.index * 32 : 340 + st.index * 20);
              SFX.slash(4);
              addShake(isCharge ? 6 : 8);
              if (isCharge) {
                state.afterimages.push({
                  spriteKey: "enemy_boss_atk",
                  x: ex,
                  y: e.y + e.h,
                  facing: e.facing,
                  life: 0.24,
                  maxLife: 0.24,
                  tint: "crimson",
                });
              }
              state.slashArcs.push({
                x: ex + e.facing * 64,
                y: e.y + e.h * 0.46,
                facing: e.facing,
                radius: 108,
                step: 5,
                style: "arc",
                life: 0.26,
                maxLife: 0.26,
                color: "#ff3b2f",
              });
              spawnBurst(ex + e.facing * 72, e.y + e.h * 0.48, "#ffe17d", 12, 240);
              spawnBurst(ex + e.facing * 72, e.y + e.h * 0.48, "#ff3b2f", 10, 210);
            } else if (e.attackKind === "slam") {
              e.stateTimer = 0.36;
              e.vy = -210;
              addShake(11);
              SFX.hit(true);
              spawnBurst(ex, e.y + e.h, "#f5a453", 20, 310);
              const swSpd = (e.bossPhase2 ? 470 : 420) + st.index * 25;
              state.shockwaves.push(
                { x: ex - 20, y: e.y + e.h, vx: -swSpd, life: 1.5, w: 34, h: 38, dmg: 18 },
                { x: ex + 20, y: e.y + e.h, vx: swSpd, life: 1.5, w: 34, h: 38, dmg: 18 }
              );
            } else {
              e.stateTimer = 0.3;
              e.vx = -e.facing * 180; // Graceful shinobi backstep while fanning kunai!
              const baseAng = Math.atan2(py - (e.y + e.h * 0.42), px - ex);
              const spread = st.index >= 3 || e.bossPhase2 ? [-0.3, -0.15, 0, 0.15, 0.3] : [-0.22, 0, 0.22];
              spread.forEach((offset) => {
                const a = baseAng + offset;
                state.projectiles.push({
                  id: state.nextEntityId++,
                  owner: "enemy",
                  kind: "kunai",
                  x: ex + e.facing * 32,
                  y: e.y + e.h * 0.42,
                  vx: Math.cos(a) * (510 + st.index * 24),
                  vy: Math.sin(a) * (510 + st.index * 24),
                  r: 12,
                  rot: a,
                  dmg: 15,
                  life: 2.6,
                  parried: false,
                });
              });
              SFX.shuriken();
            }
          }
        }
      } else if (e.state === "attack") {
        e.stateTimer -= dt;
        const keepMomentum =
          (e.type === "enforcer" && e.attackKind === "shield_bash") ||
          (e.type === "boss" && e.attackKind === "charge");
        e.vx *= Math.pow(keepMomentum ? 0.45 : 0.08, dt);

        // Tech Overwatch sequential 3-round SMG burst OR 2-round Recon Drone plasma volley!
        if (e.type === "overwatch" && e.burstShotsLeft > 0) {
          e.burstTimer -= dt;
          if (e.burstTimer <= 0) {
            e.burstShotsLeft--;
            if (e.attackKind === "drone_shot") {
              e.burstTimer = 0.15;
              const droneX = ex + e.facing * 18;
              const droneY = e.y - 8;
              const ang = Math.atan2(py - droneY, px - droneX);
              const spd = 470 + st.index * 26;
              state.projectiles.push({
                id: state.nextEntityId++,
                owner: "enemy",
                kind: "drone_bolt",
                x: droneX,
                y: droneY,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                r: 10,
                rot: ang,
                dmg: 12,
                life: 2.5,
                parried: false,
              });
              spawnBurst(droneX, droneY, "#56e8ff", 7, 170);
              SFX.zap();
            } else {
              e.burstTimer = 0.105;
              const spd = 570 + st.index * 26;
              const shotY = e.y + 30; // Standing chest/head level -> ducking clears cleanly underneath!
              state.projectiles.push({
                id: state.nextEntityId++,
                owner: "enemy",
                kind: "laser",
                x: ex + e.facing * 32,
                y: shotY,
                vx: e.facing * spd,
                vy: 0,
                r: 9,
                rot: e.facing === 1 ? 0 : Math.PI,
                dmg: 10,
                life: 2.2,
                parried: false,
              });
              spawnBurst(ex + e.facing * 34, shotY, "#ffb347", 5, 145);
              SFX.shuriken();
            }
          }
        }

        const isBossSword = e.type === "boss" && (e.attackKind === "charge" || e.attackKind === "cleave");
        const isEnforcerHit = e.type === "enforcer" && (e.attackKind === "hammer_cleave" || e.attackKind === "shield_bash");
        const isGruntMelee = e.type === "grunt" && e.attackKind !== "sidearm_shot";
        const isMeleeAttacker =
          e.type === "ronin" || isGruntMelee || e.type === "cybershadow" || isEnforcerHit || isBossSword;
        if (isMeleeAttacker && !e.attackHitDone) {
          const reach =
            e.type === "boss"
              ? 112
              : e.type === "enforcer"
              ? e.attackKind === "shield_bash"
                ? 76
                : 98
              : e.type === "cybershadow"
              ? 84
              : e.type === "grunt"
              ? 74
              : 78;
          const hx = e.facing === 1 ? e.x + e.w * 0.35 : e.x + e.w * 0.65 - reach;
          if (rectsOverlap(hx, e.y + 4, reach, e.h - 6, p.x, p.y, p.w, p.h)) {
            e.attackHitDone = true;
            const atkDmg =
              e.type === "boss"
                ? 22
                : e.type === "enforcer"
                ? e.attackKind === "shield_bash"
                  ? 16
                  : 21
                : e.type === "cybershadow"
                ? 15
                : e.type === "grunt"
                ? 13
                : 14;
            damagePlayer(atkDmg, e.facing, e.attackKind === "shield_bash" ? "SHIELD BASH!" : null, {
              sourceEnemy: e,
              isHeavy: e.type === "boss" || e.type === "enforcer",
            });
          }
        }

        if (e.stateTimer <= 0) {
          // Ronin, Cyber-Shadow, and Shock-Baton Grunt can chain a rapid 2nd combo strike!
          if (
            (e.type === "ronin" || e.type === "cybershadow" || (e.type === "grunt" && e.attackKind !== "sidearm_shot")) &&
            !e.chainedSwing &&
            distX < 120 &&
            Math.abs(dy) < 84 &&
            Math.random() < (e.type === "cybershadow" ? 0.45 : e.type === "grunt" ? 0.3 : 0.34) + st.index * 0.05
          ) {
            e.chainedSwing = true;
            e.attackKind = e.type === "cybershadow" ? "kama_slash" : e.type === "grunt" ? "baton_strike" : "katana_slash";
            e.state = "windup";
            e.stateTimer = e.type === "cybershadow" ? 0.18 : 0.22;
          } else if (e.type === "cybershadow" && e.onGround && e.evadeCooldown <= 0 && Math.random() < 0.48) {
            // Agile Skirmisher Acrobatic Backflip Evade after combo!
            e.chainedSwing = false;
            e.state = "evade";
            e.stateTimer = 0.44;
            e.evadeCooldown = 2.6;
            e.spinDir = -e.facing;
            e.vx = -e.facing * 330;
            e.vy = -510;
            e.onGround = false;
            spawnDust(ex, e.y + e.h, -e.facing);
            SFX.jump();
          } else {
            e.chainedSwing = false;
            e.state = "recover";
            e.stateTimer =
              e.type === "boss"
                ? Math.max(0.26, (e.bossPhase2 ? 0.38 : 0.48) - st.index * 0.04)
                : e.type === "enforcer"
                ? 0.5
                : e.type === "cybershadow"
                ? 0.26
                : 0.36;
          }
        }
      } else if (e.state === "recover") {
        e.stateTimer -= dt;
        e.vx *= Math.pow(0.02, dt);
        if (e.stateTimer <= 0) {
          e.state = "chase";
          e.aiCooldown =
            e.type === "boss"
              ? Math.max(0.28, (e.bossPhase2 ? 0.38 : 0.48) - st.index * 0.04)
              : e.type === "enforcer"
              ? 0.55 + Math.random() * 0.28
              : e.type === "cybershadow"
              ? 0.26 + Math.random() * 0.24
              : 0.35 + Math.random() * 0.32;
        }
      } else {
        e.facing = dx >= 0 ? 1 : -1;
        const stealthBoost = e.type === "cybershadow" && e.stealthTimer > 0 ? 1.22 : 1.0;
        const phase2Boost = e.type === "boss" && e.bossPhase2 ? 1.15 : 1.0;
        const speed =
          (e.type === "boss"
            ? 225 + st.index * 16
            : e.type === "enforcer"
            ? 148 + st.index * 10
            : e.type === "cybershadow"
            ? 315 + st.index * 18
            : e.type === "overwatch"
            ? 205 + st.index * 10
            : e.type === "grunt"
            ? 232 + st.index * 15
            : e.type === "kunai"
            ? 215
            : 245 + st.index * 18) *
          overclockMult *
          stealthBoost *
          phase2Boost;

        if (e.type === "kunai") {
          // Kunai Sniper: Agile Back-Vault with Airborne 2-Kunai Fan when player closes in!
          if (distX < 125 && e.onGround && e.evadeCooldown <= 0) {
            e.state = "evade";
            e.stateTimer = 0.48;
            e.attackHitDone = false;
            e.evadeCooldown = 2.8;
            e.spinDir = -e.facing;
            e.vx = -e.facing * 310;
            e.vy = -520;
            e.onGround = false;
            spawnDust(ex, e.y + e.h, -e.facing);
            SFX.jump();
          } else if (distX < 190) {
            e.vx = -e.facing * speed;
          } else if (distX > 420) {
            e.vx = e.facing * speed;
          } else {
            e.vx *= Math.pow(0.05, dt);
            if (e.aiCooldown <= 0) {
              e.attackKind = "kunai_throw";
              e.stateTimer = Math.max(0.32, 0.42 - st.index * 0.02);
              e.state = "windup";
            }
          }
        } else if (e.type === "overwatch") {
          // Tech Overwatch: Tactical Strafe Kiting + Ally Overclock Support + SMG / Recon Drone!
          const hasUnbuffedAlly =
            e.supportCooldown <= 0 &&
            state.enemies.some((o) => !o.dead && o.id !== e.id && o.type !== "overwatch" && o.overclockTimer <= 0.5);
          if (distX < 200) e.vx = -e.facing * speed;
          else if (distX > 450) e.vx = e.facing * speed;
          else {
            e.vx *= Math.pow(0.05, dt);
            if (e.aiCooldown <= 0) {
              if (hasUnbuffedAlly && Math.random() < 0.36) {
                e.attackKind = "drone_buff";
                e.stateTimer = 0.32;
              } else {
                e.attackKind = Math.random() < 0.54 ? "smg_burst" : "drone_shot";
                e.stateTimer = Math.max(0.34, 0.44 - st.index * 0.015);
              }
              e.state = "windup";
            }
          }
        } else if (e.type === "grunt") {
          // Syndicate Grunt: Shock Baton close combat + Tactical Sidearm shot at mid-range!
          if (distX > 92) {
            e.vx = e.facing * speed;
            if (distX >= 165 && distX <= 340 && Math.abs(dy) < 62 && e.aiCooldown <= 0 && Math.random() < 0.04) {
              e.attackKind = "sidearm_shot";
              e.chainedSwing = false;
              e.state = "windup";
              e.stateTimer = 0.38;
            }
          } else {
            e.vx *= Math.pow(0.06, dt);
            if (e.aiCooldown <= 0 && Math.abs(dy) < 92) {
              e.attackKind = "baton_strike";
              e.chainedSwing = false;
              e.state = "windup";
              e.stateTimer = Math.max(0.28, 0.34 - st.index * 0.015);
            }
          }
        } else if (e.type === "ronin") {
          // Syndicate Ronin: Iaido Lunge Draw from mid-range + 2-hit Katana Combo up close!
          if (distX > 98) {
            e.vx = e.facing * speed;
            if (distX >= 120 && distX <= 205 && Math.abs(dy) < 76 && e.aiCooldown <= 0 && Math.random() < 0.05) {
              e.attackKind = "iaido_lunge";
              e.chainedSwing = false;
              e.state = "windup";
              e.stateTimer = 0.34;
            }
          } else {
            e.vx *= Math.pow(0.06, dt);
            if (e.aiCooldown <= 0 && Math.abs(dy) < 92) {
              e.attackKind = "katana_slash";
              e.chainedSwing = false;
              e.state = "windup";
              e.stateTimer = Math.max(0.28, 0.36 - st.index * 0.015);
            }
          }
        } else if (e.type === "cybershadow") {
          // Cyber-Shadow: Activate Optical Stealth Cloak when closing from range!
          if (e.stealthTimer <= 0 && e.stealthCooldown <= 0 && distX > 155) {
            e.stealthTimer = 2.6;
            e.stealthCooldown = 5.2;
            spawnBurst(ex, ey, "#56e8ff", 9, 175);
            SFX.blip();
          }
          if (distX > 115) {
            e.vx = e.facing * speed;
            if (distX < 285 && Math.abs(dy) < 90 && e.aiCooldown <= 0) {
              e.chainedSwing = false;
              e.attackKind = distX > 150 && Math.random() < 0.56 ? "blink_slash" : "kama_slash";
              e.state = "windup";
              e.stateTimer = e.attackKind === "blink_slash" ? 0.3 : 0.24;
            }
          } else {
            e.vx *= Math.pow(0.06, dt);
            if (e.aiCooldown <= 0 && Math.abs(dy) < 92) {
              e.chainedSwing = false;
              e.attackKind = "kama_slash";
              e.state = "windup";
              e.stateTimer = 0.23;
            }
          }
        } else if (e.type === "enforcer") {
          if (distX > 114) e.vx = e.facing * speed;
          else e.vx *= Math.pow(0.05, dt);
          if (e.aiCooldown <= 0 && Math.abs(dy) < 115) {
            const roll = Math.random();
            if (distX < 138 && roll < 0.5) {
              e.attackKind = "hammer_cleave";
              e.stateTimer = 0.46;
              e.state = "windup";
            } else if (e.shieldBrokenTimer <= 0 && distX >= 100 && distX < 245 && roll < 0.78) {
              e.attackKind = "shield_bash";
              e.stateTimer = 0.42;
              e.state = "windup";
            } else if (distX < 285) {
              e.attackKind = "hammer_slam";
              e.stateTimer = 0.52;
              e.state = "windup";
            }
          }
        } else if (e.type === "boss") {
          if (distX > 128) e.vx = e.facing * speed;
          else e.vx *= Math.pow(0.05, dt);
          if (e.aiCooldown <= 0) {
            const roll = Math.random();
            if (distX < 155 && roll < 0.45) {
              e.attackKind = "cleave";
              e.stateTimer = e.bossPhase2 ? 0.38 : 0.44;
            } else if (distX < 260 && roll < 0.72) {
              e.attackKind = "charge";
              e.stateTimer = e.bossPhase2 ? 0.38 : 0.44;
            } else if (roll < 0.88) {
              e.attackKind = "slam";
              e.stateTimer = e.bossPhase2 ? 0.44 : 0.5;
            } else {
              e.attackKind = "fan";
              e.stateTimer = 0.44;
            }
            e.state = "windup";
          }
        }

        if (e.type !== "enforcer" && e.onGround && dy < -95 && distX < 340 && e.jumpCooldown <= 0) {
          e.vy = e.type === "cybershadow" ? -710 : -660;
          e.onGround = false;
          e.jumpCooldown = e.type === "cybershadow" ? 1.15 : 1.5 + Math.random() * 0.7;
        }
      }

      e.vy += GRAVITY * dt;
      if (e.vy > 960) e.vy = 960;
      const blockedWall = moveEntityWithPlatforms(e, dt, false, state.activeMinX, state.activeMaxX);
      if (blockedWall !== 0 && e.onGround && e.jumpCooldown <= 0) {
        e.vy = -650;
        e.onGround = false;
        e.jumpCooldown = 1.1;
      }
    }

    for (let i = 0; i < state.enemies.length; i++) {
      const a = state.enemies[i];
      for (let j = i + 1; j < state.enemies.length; j++) {
        const b = state.enemies[j];
        if (Math.abs(a.y - b.y) < 52) {
          const dx = a.x + a.w / 2 - (b.x + b.w / 2);
          const minSep = (a.w + b.w) * 0.55;
          if (Math.abs(dx) < minSep) {
            const push = (minSep - Math.abs(dx)) * 3.2 * dt;
            const dir = dx >= 0 ? 1 : -1;
            a.x = Math.min(state.activeMaxX - a.w, Math.max(state.activeMinX, a.x + dir * push));
            b.x = Math.min(state.activeMaxX - b.w, Math.max(state.activeMinX, b.x - dir * push));
          }
        }
      }
    }
  }

  function updateProjectiles(dt) {
    const st = state.stage;
    const p = state.player;
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const pr = state.projectiles[i];
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      pr.life -= dt;
      if (pr.kind === "shuriken") pr.rot += dt * 24;
      else if (pr.kind === "fan") pr.rot += dt * 18 * Math.sign(pr.vx || 1);

      let remove =
        pr.life <= 0 ||
        pr.x < state.activeMinX - 40 ||
        pr.x > state.activeMaxX + 40 ||
        pr.y > GROUND_Y + 10 ||
        pr.y < 0;

      if (!remove) {
        for (let k = 0; k < st.pillars.length; k++) {
          const pil = st.pillars[k];
          if (rectsOverlap(pr.x - pr.r * 0.6, pr.y - pr.r * 0.6, pr.r * 1.2, pr.r * 1.2, pil.x, pil.y, pil.w, pil.h)) {
            remove = true;
            break;
          }
        }
      }

      if (!remove && pr.owner === "player") {
        for (let j = 0; j < state.enemies.length; j++) {
          const e = state.enemies[j];
          const alreadyHit = pr.hitIds && pr.hitIds.has(e.id);
          if (!e.dead && !alreadyHit && rectsOverlap(pr.x - pr.r, pr.y - pr.r, pr.r * 2, pr.r * 2, e.x, e.y, e.w, e.h)) {
            if (pr.hitIds) pr.hitIds.add(e.id);
            damageEnemy(
              e,
              pr.dmg,
              Math.sign(pr.vx) || 1,
              pr.parried ? `DEFLECT ${pr.dmg}!` : pr.kind === "fan" ? `FAN ${pr.dmg}` : null,
              pr.parried ? "#56e8ff" : pr.kind === "fan" ? "#ff758f" : "#ffd29d",
              pr.parried
            );
            if (pr.pierceLeft && pr.pierceLeft > 0) {
              pr.pierceLeft--;
            } else {
              remove = true;
              break;
            }
          }
        }
      } else if (!remove && pr.owner === "enemy") {
        const hitBoxExpand = p.blocking && p.guardBreakTimer <= 0 ? 12 : 0;
        if (
          rectsOverlap(
            pr.x - pr.r,
            pr.y - pr.r,
            pr.r * 2,
            pr.r * 2,
            p.x + 4 - hitBoxExpand,
            p.y + 4,
            p.w - 8 + hitBoxExpand * 2,
            p.h - 8
          )
        ) {
          if (p.blocking && p.guardBreakTimer <= 0 && p.dashTimer <= 0) {
            const incomingDir = Math.sign(pr.vx) || 1;
            p.facing = -incomingDir;
            if (p.parryWindow > 0) {
              // PERFECT PARRY reflects kunai straight back at double power!
              pr.owner = "player";
              pr.parried = true;
              pr.vx = -pr.vx * 1.65;
              pr.vy = -pr.vy * 0.45;
              pr.dmg = 52;
              pr.life = 1.65;
              p.parryWindow = 0;
              p.counterWindow = 0.65;
              p.blockFlashTimer = 0.3;
              p.guardEnergy = Math.min(p.maxGuard, p.guardEnergy + 25);
              p.chi = Math.min(p.maxChi, p.chi + 25);
              state.parries++;
              state.score += 150;
              addCombo(2);
              setMoveCallout("PERFECT PARRY!");
              SFX.parry();
              state.hitStop = 0.06;
              addShake(6);
              spawnBurst(pr.x, pr.y, "#ffe17d", 16, 310);
              spawnBurst(pr.x, pr.y, "#56e8ff", 10, 240);
              spawnFloatText(pr.x, pr.y - 18, "PARRY! COUNTER READY!", "#ffe17d", 19);
            } else {
              // Normal Block deflects/destroys projectile for 0 HP damage
              p.guardEnergy = Math.max(0, p.guardEnergy - 14);
              p.blockFlashTimer = 0.16;
              p.vx += incomingDir * 85;
              SFX.block();
              addShake(3);
              spawnBurst(pr.x, pr.y, "#48d5ab", 10, 220);
              spawnBurst(pr.x, pr.y, "#ffffff", 6, 170);
              spawnFloatText(p.x + p.w / 2, p.y - 10, "BLOCK!", "#48d5ab", 16);
              setMoveCallout("KUNAI BLOCK");
              if (p.guardEnergy <= 0) triggerGuardBreak(p, incomingDir);
              remove = true;
            }
          } else {
            damagePlayer(pr.dmg, Math.sign(pr.vx) || 1);
            remove = true;
          }
        } else if (
          (p.crouching || p.sliding) &&
          !pr.duckDodged &&
          rectsOverlap(pr.x - pr.r, pr.y - pr.r, pr.r * 2, pr.r * 2, p.x, p.y - 36, p.w, 36)
        ) {
          pr.duckDodged = true;
          p.chi = Math.min(p.maxChi, p.chi + 10);
          state.score += 50;
          spawnFloatText(p.x + p.w / 2, p.y - 26, "DUCK DODGE!", "#56e8ff", 15);
          SFX.blip();
        }
      }

      if (remove) {
        const col = pr.kind === "fan" ? "#ff5d55" : pr.owner === "player" ? "#56e8ff" : "#ff7b54";
        spawnBurst(pr.x, pr.y, col, 6, 150);
        state.projectiles.splice(i, 1);
      }
    }
  }

  function updateShockwaves(dt) {
    const p = state.player;
    for (let i = state.shockwaves.length - 1; i >= 0; i--) {
      const sw = state.shockwaves[i];
      sw.x += sw.vx * dt;
      sw.life -= dt;
      let consumed = false;
      if (sw.owner === "player") {
        const isCyan = sw.color === "cyan";
        for (let j = 0; j < state.enemies.length; j++) {
          const e = state.enemies[j];
          const hitAlready = sw.hitIds && sw.hitIds.has(e.id);
          if (!e.dead && !hitAlready && rectsOverlap(sw.x - sw.w / 2, sw.y - sw.h, sw.w, sw.h, e.x, e.y, e.w, e.h)) {
            if (sw.hitIds) sw.hitIds.add(e.id);
            damageEnemy(
              e,
              sw.dmg,
              Math.sign(sw.vx) || 1,
              isCyan ? `BLADE ${sw.dmg}!` : `FLAME ${sw.dmg}!`,
              isCyan ? "#56e8ff" : "#ffe17d",
              true
            );
          }
        }
      } else {
        if (rectsOverlap(sw.x - sw.w / 2, sw.y - sw.h, sw.w, sw.h, p.x + 4, p.y + 8, p.w - 8, p.h - 8)) {
          const res = damagePlayer(sw.dmg, Math.sign(sw.vx) || 1, null, { isShockwave: true, isHeavy: true });
          if (res === "blocked" || res === "parried") consumed = true;
        }
      }
      if (consumed || sw.life <= 0 || sw.x < state.activeMinX || sw.x > state.activeMaxX) {
        state.shockwaves.splice(i, 1);
      }
    }
  }

  function updatePickups(dt) {
    const p = state.player;
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const pk = state.pickups[i];
      pk.bob += dt * 5;
      if (!pk.staticFloat) {
        pk.life -= dt;
        pk.vy += 900 * dt;
        pk.y += pk.vy * dt;
        if (pk.y > GROUND_Y - 16) {
          pk.y = GROUND_Y - 16;
          pk.vy = 0;
        }
      }
      if (rectsOverlap(pk.x - 18, pk.y - 18, 36, 36, p.x - 6, p.y - 6, p.w + 12, p.h + 12)) {
        SFX.pickup();
        if (pk.kind === "heart") {
          p.hp = Math.min(p.maxHp, p.hp + 30);
          spawnFloatText(pk.x, pk.y - 16, "+30 HP", "#ff5d55", 17);
          spawnBurst(pk.x, pk.y, "#ff5d55", 10, 180);
        } else {
          p.chi = p.maxChi;
          spawnFloatText(pk.x, pk.y - 16, "MAX CHI!", "#56e8ff", 17);
          spawnBurst(pk.x, pk.y, "#56e8ff", 10, 180);
        }
        state.pickups.splice(i, 1);
        continue;
      }
      if (pk.life <= 0) state.pickups.splice(i, 1);
    }
  }

  function updateParticlesAndFX(dt) {
    const st = state.stage;
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life -= dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += pt.grav * dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.slashArcs.length - 1; i >= 0; i--) {
      state.slashArcs[i].life -= dt;
      if (state.slashArcs[i].life <= 0) state.slashArcs.splice(i, 1);
    }
    for (let i = state.afterimages.length - 1; i >= 0; i--) {
      state.afterimages[i].life -= dt;
      if (state.afterimages[i].life <= 0) state.afterimages.splice(i, 1);
    }
    for (let i = state.floatTexts.length - 1; i >= 0; i--) {
      const ft = state.floatTexts[i];
      ft.life -= dt;
      ft.y += ft.vy * dt;
      ft.vy *= 0.94;
      if (ft.life <= 0) state.floatTexts.splice(i, 1);
    }

    for (let i = 0; i < state.ambient.length; i++) {
      const m = state.ambient[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.kind === "rain") {
        if (m.y > GROUND_Y) {
          m.y = -20;
          m.x = Math.random() * (st.worldW + 200);
        }
        if (m.x < 0) m.x += st.worldW;
      } else {
        if (m.rot !== undefined) m.rot += dt * 2.2;
        if (m.x < 0) m.x = st.worldW;
        if (m.y < 50) m.y = GROUND_Y - 30;
        if (m.y > GROUND_Y - 14) m.y = 55;
      }
    }
  }

  function updateZoneProgression(dt) {
    const st = state.stage;
    const p = state.player;
    const curZone = st.zones[state.zoneIndex];
    if (!curZone) return;

    if (state.zoneState === "travel") {
      // Advance forward until reaching the next ambush trigger!
      if (p.x + p.w / 2 >= curZone.triggerX) {
        triggerZoneEncounter(state.zoneIndex);
      }
    } else if (state.zoneState === "combat") {
      const maxConcurrent = Math.min(5, 3 + Math.floor(st.index * 0.5) + Math.floor(state.zoneIndex * 0.5));
      if (state.waveQueue.length > 0 && state.enemies.length < maxConcurrent) {
        state.spawnCooldown -= dt;
        if (state.spawnCooldown <= 0) {
          const nextType = state.waveQueue.shift();
          spawnEnemy(nextType);
          state.spawnCooldown = Math.max(0.55, 1.35 - st.index * 0.1 - state.zoneIndex * 0.05);
        }
      } else if (state.waveQueue.length === 0 && state.enemies.length === 0) {
        const isFinalZone = state.zoneIndex >= st.zones.length - 1;
        state.score += 300 * (state.zoneIndex + 1) + st.index * 150;

        if (isFinalZone) {
          state.zoneState = "clearing";
          state.zoneClearDelay = 1.25;
          SFX.stageClear();
          showBanner(`CHAPTER ${st.num} CLEARED!`, st.name.toUpperCase(), 1.5);
        } else {
          // Unlock path forward to next story zone!
          p.hp = Math.min(p.maxHp, p.hp + 18);
          state.zoneIndex++;
          const nextZone = st.zones[state.zoneIndex];
          state.zoneState = "travel";
          state.activeMinX = Math.max(st.wallL, curZone.lockL);
          state.activeMaxX = nextZone.lockR;
          SFX.waveClear();
          showBanner(`ZONE ${state.zoneIndex} CLEARED!`, "ADVANCE RIGHT → (+18 HP)", 1.55);
          goIndicatorEl.classList.add("visible");
          updateWaveBadgeText();
          const isVal = state.fighter.id === "crimson_fan";
          showCommsToast(
            nextZone.isBoss
              ? isVal
                ? `Sector clear, Valeena! ${st.bossName} is waiting straight ahead—get ready!`
                : `Area clear, M.Wilder! ${st.bossName}'s signal is dead ahead—showtime!`
              : isVal
              ? `Sector clear, Valeena! Move east—${nextZone.title} is up next.`
              : `Clean sweep, Wilder! Push east toward ${nextZone.title}.`,
            3.6,
            true
          );
        }
      }
    } else if (state.zoneState === "clearing") {
      state.zoneClearDelay -= dt;
      if (state.zoneClearDelay <= 0) {
        state.zoneState = "done";
        if (st.outroDialogue) {
          playDialogue(st.outroDialogue(state.fighter), triggerStageClear);
        } else {
          triggerStageClear();
        }
      }
    }
  }

  function getCameraScale() {
    const isPortrait = viewH > viewW;
    if (isPortrait) return Math.max(0.76, Math.min(1.12, viewW / 460));
    return Math.max(0.72, Math.min(1.22, viewH / 565));
  }

  function updateCamera(dt) {
    const st = state.stage;
    const p = state.player;
    const scale = getCameraScale();
    const halfVisW = (viewW / scale) * 0.5;
    const halfVisH = (viewH / scale) * 0.5;

    const lookAhead = p.facing * 85;
    let targetX = p.x + p.w / 2 + lookAhead;
    const bottomReserve = viewW < 900 ? 74 : 26;
    let targetY = p.y + p.h * 0.35 + bottomReserve;

    const camMin = Math.max(st.wallL, state.zoneState === "combat" ? state.activeMinX - 24 : st.wallL) + halfVisW;
    const camMax = Math.min(st.worldW, state.zoneState === "combat" ? state.activeMaxX + 24 : st.worldW) - halfVisW;

    if (camMin >= camMax) {
      targetX = (state.activeMinX + state.activeMaxX) / 2;
    } else {
      targetX = Math.max(camMin, Math.min(camMax, targetX));
    }

    const minY = halfVisH;
    const maxY = WORLD_H - halfVisH + (viewW < 900 ? 95 : 15);
    targetY = Math.max(minY, Math.min(Math.max(minY, maxY), targetY));

    const smooth = 1 - Math.exp(-8.5 * dt);
    state.camX += (targetX - state.camX) * smooth;
    state.camY += (targetY - state.camY) * smooth;
  }

  // --------------------------------------------------------------------------
  // HUD Sync
  // --------------------------------------------------------------------------
  function syncHUD() {
    const p = state.player;
    const st = state.stage;
    hpFillEl.style.width = `${Math.max(0, (p.hp / p.maxHp) * 100)}%`;
    chiFillEl.style.width = `${Math.max(0, (p.chi / p.maxChi) * 100)}%`;
    scoreReadoutEl.textContent = `SCORE: ${String(state.score).padStart(5, "0")}`;

    // Stage progress track (0% start -> 100% end of chapter)
    const pct = Math.max(0, Math.min(100, ((p.x - st.wallL) / (st.wallR - st.wallL - 80)) * 100));
    if (stageTrackFillEl) stageTrackFillEl.style.width = `${pct.toFixed(1)}%`;

    if (state.combo >= 2 || p.lastMoveName) {
      comboBoxEl.classList.add("active");
      comboCountEl.textContent = state.combo >= 2 ? `${state.combo}x` : "";
      comboCountEl.style.display = state.combo >= 2 ? "block" : "none";
      if (comboMoveEl) comboMoveEl.textContent = p.lastMoveName || "";
    } else {
      comboBoxEl.classList.remove("active");
      if (comboMoveEl) comboMoveEl.textContent = "";
    }

    btnStar.classList.toggle("low-chi", p.chi < state.fighter.rangedCost);
    btnDash.classList.toggle("low-chi", p.chi < 28);
    if (btnBlock) {
      btnBlock.classList.toggle("blocking", p.blocking);
      btnBlock.classList.toggle("low-chi", p.guardBreakTimer > 0);
    }

    const boss = state.enemies.find((e) => e.type === "boss" && !e.dead);
    if (boss) {
      bossHudEl.classList.add("visible");
      const bpct = Math.max(0, Math.round((boss.hp / boss.maxHp) * 100));
      bossFillEl.style.width = `${bpct}%`;
      bossHpTextEl.textContent = `${bpct}%`;
      bossTitleEl.textContent = `${st.bossName} • CH ${st.num}`;
    } else {
      bossHudEl.classList.remove("visible");
    }
  }

  // --------------------------------------------------------------------------
  // Rendering (Seamless Repeating Parallax + 4,000px Side-Scrolling Boards)
  // --------------------------------------------------------------------------
  function render() {
    ctx.save();
    ctx.scale(dpr, dpr);

    drawSkylineBackdrop();

    const scale = getCameraScale();
    ctx.save();
    ctx.translate(viewW / 2 + state.shakeX, viewH / 2 + state.shakeY);
    ctx.scale(scale, scale);
    ctx.translate(-state.camX, -state.camY);

    drawStageEnvironment();
    drawStageHazardsBack();
    drawZoneBarriers();
    drawPickups();
    drawAfterimages();
    drawEnemies();
    drawPlayer();
    drawSlashArcs();
    drawProjectiles();
    drawShockwaves();
    drawStageHazardsFront();
    drawParticles();
    drawFloatTexts();

    ctx.restore();

    if (state.skyFlash > 0) {
      ctx.fillStyle = `rgba(180, 238, 255, ${state.skyFlash * 0.35})`;
      ctx.fillRect(0, 0, viewW, viewH);
    }

    ctx.restore();
  }

  function drawSkylineBackdrop() {
    const st = state.stage;
    const grad = ctx.createLinearGradient(0, 0, 0, viewH);
    grad.addColorStop(0, st.skyGrad[0]);
    grad.addColorStop(0.42, st.skyGrad[1]);
    grad.addColorStop(0.72, st.skyGrad[2]);
    grad.addColorStop(1, st.skyGrad[3]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, viewW, viewH);

    const bg = sprites[st.bgKey];
    if (bg && bg.complete && bg.naturalWidth > 0) {
      // Seamless mirrored horizontal tiling for smooth long-stage parallax!
      const imgRatio = bg.naturalWidth / bg.naturalHeight;
      let drawH = viewH;
      let drawW = drawH * imgRatio;
      if (drawW < viewW * 0.85) {
        drawW = viewW;
        drawH = drawW / imgRatio;
      }
      const oy = Math.min(0, (viewH - drawH) * 0.5);
      const scroll = (state.camX * 0.22) % (drawW * 2);
      const startTile = Math.floor(scroll / drawW);

      for (let t = startTile - 1; t <= startTile + 2; t++) {
        const dx = t * drawW - scroll;
        if (dx > viewW + 2 || dx + drawW < -2) continue;
        const mirrored = ((t % 2) + 2) % 2 === 1;
        ctx.save();
        if (mirrored) {
          ctx.translate(dx + drawW, oy);
          ctx.scale(-1, 1);
          ctx.drawImage(bg, 0, 0, drawW + 1, drawH);
        } else {
          ctx.drawImage(bg, dx, oy, drawW + 1, drawH);
        }
        ctx.restore();
      }

      const vig = ctx.createLinearGradient(0, 0, 0, viewH);
      vig.addColorStop(0, "rgba(12, 18, 30, 0.24)");
      vig.addColorStop(0.55, "rgba(12, 18, 30, 0.1)");
      vig.addColorStop(1, "rgba(12, 18, 30, 0.44)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, viewW, viewH);
    }
  }

  function drawStageEnvironment() {
    const st = state.stage;
    const visL = state.camX - 900;
    const visR = state.camX + 900;

    // 1. Ambient weather particles (culled to visible slice)
    for (let i = 0; i < state.ambient.length; i++) {
      const m = state.ambient[i];
      if (m.x < visL || m.x > visR) continue;
      ctx.globalAlpha = m.alpha;
      if (m.kind === "rain") {
        ctx.strokeStyle = "#b8e6ff";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - 4, m.y + m.len);
        ctx.stroke();
      } else if (m.kind === "petals") {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.rot || 0);
        ctx.fillStyle = m.hue;
        ctx.beginPath();
        ctx.ellipse(0, 0, m.r * 1.4, m.r * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = m.hue;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // 2. Stage-Themed Background Balcony / Viaduct / Pagoda Railing
    const railTop = GROUND_Y - 58;
    const railMid = GROUND_Y - 26;
    const railL = Math.max(st.wallL, visL);
    const railR = Math.min(st.wallR, visR);
    ctx.save();
    ctx.fillStyle = st.theme === "pagoda" ? "rgba(140, 32, 32, 0.14)" : "rgba(148, 173, 206, 0.12)";
    ctx.fillRect(railL, railTop + 8, railR - railL, GROUND_Y - railTop - 8);

    const postStep = st.theme === "pagoda" ? 78 : 92;
    const firstPost = Math.max(st.wallL, Math.floor(railL / postStep) * postStep);
    for (let x = firstPost; x <= railR; x += postStep) {
      ctx.fillStyle = st.railMidColor;
      ctx.fillRect(x - 4, railTop, 8, GROUND_Y - railTop);
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 4, railTop, 8, GROUND_Y - railTop);
      if (st.theme === "pagoda") {
        ctx.fillStyle = "#f5b841";
        ctx.fillRect(x - 5, railTop - 4, 10, 4);
      }
    }
    [railTop, railMid].forEach((ry, idx) => {
      const rh = idx === 0 ? 9 : 6;
      ctx.fillStyle = idx === 0 ? st.railTopColor : st.railMidColor;
      ctx.fillRect(railL, ry, railR - railL, rh);
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 2;
      ctx.strokeRect(railL, ry, railR - railL, rh);
    });
    ctx.restore();

    // Story Zone Checkpoint Markers painted along the railing!
    for (let z = 1; z < st.zones.length; z++) {
      const zx = st.zones[z].triggerX;
      if (zx < visL || zx > visR) continue;
      const reached = state.zoneIndex >= z;
      ctx.save();
      ctx.fillStyle = st.zones[z].isBoss ? "#c82224" : reached ? "#22c7e5" : "#4b5b78";
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 2;
      ctx.fillRect(zx - 3, GROUND_Y - 110, 6, 110);
      ctx.strokeRect(zx - 3, GROUND_Y - 110, 6, 110);
      // Flag / signpost top
      ctx.fillRect(zx + 3, GROUND_Y - 108, 46, 20);
      ctx.strokeRect(zx + 3, GROUND_Y - 108, 46, 20);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 10px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(st.zones[z].isBoss ? "BOSS" : `Z${z + 1}`, zx + 26, GROUND_Y - 94);
      ctx.restore();
    }

    // 3. Outer Parapet Walls
    [
      { x: -600, w: st.wallL + 600, innerX: st.wallL - 8, gripX: st.wallL - 6 },
      { x: st.wallR, w: 660, innerX: st.wallR, gripX: st.wallR + 2 },
    ].forEach((wall) => {
      if (wall.x + wall.w < visL || wall.x > visR) return;
      const wallH = GROUND_Y + 1100;
      ctx.fillStyle = st.theme === "pagoda" ? "#341e26" : "#242d3e";
      ctx.fillRect(wall.x, 86, wall.w, wallH);
      ctx.fillStyle = st.theme === "pagoda" ? "#8c2d2d" : "#485873";
      ctx.fillRect(wall.innerX, 86, 8, GROUND_Y - 86);
      ctx.fillStyle = st.copingColor;
      ctx.fillRect(wall.x, 86, wall.w, 10);
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 3;
      ctx.strokeRect(wall.x, 86, wall.w, wallH);
      ctx.fillStyle = st.theme === "pagoda" ? "rgba(255, 200, 105, 0.45)" : "rgba(86, 232, 255, 0.38)";
      for (let sy = 152; sy < GROUND_Y - 40; sy += 64) {
        ctx.fillRect(wall.gripX, sy, 4, 24);
      }
    });

    // 4. Inner Wall-Jump Pillars (Crimson Pagoda Torii & Obsidian Dojo Cyber-Dragon Pillars)
    const isObsidian = st.id === "obsidian_dojo";
    for (let i = 0; i < st.pillars.length; i++) {
      const pil = st.pillars[i];
      if (pil.x + pil.w < visL || pil.x > visR) continue;
      const pGrad = ctx.createLinearGradient(pil.x, 0, pil.x + pil.w, 0);
      if (isObsidian) {
        pGrad.addColorStop(0, "#1d1a26");
        pGrad.addColorStop(0.45, "#383145");
        pGrad.addColorStop(1, "#14111c");
      } else {
        pGrad.addColorStop(0, "#7c1d1f");
        pGrad.addColorStop(0.4, "#c93832");
        pGrad.addColorStop(1, "#5c1417");
      }
      ctx.fillStyle = pGrad;
      ctx.fillRect(pil.x, pil.y, pil.w, pil.h);
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(pil.x, pil.y, pil.w, pil.h);

      // Glowing cyber-circuit energy trace along Obsidian / Pagoda pillar center
      ctx.save();
      const circuitGlow = 0.65 + Math.sin(state.time * 3.2 + i) * 0.25;
      ctx.strokeStyle = isObsidian
        ? `rgba(255, 168, 56, ${circuitGlow})`
        : `rgba(255, 214, 118, ${circuitGlow * 0.65})`;
      ctx.lineWidth = isObsidian ? 2.2 : 1.6;
      const midX = pil.x + pil.w / 2;
      ctx.beginPath();
      ctx.moveTo(midX, pil.y + 26);
      ctx.lineTo(midX, GROUND_Y - 28);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#1f2433";
      ctx.fillRect(pil.x - 8, pil.y - 6, pil.w + 16, 10);
      ctx.strokeRect(pil.x - 8, pil.y - 6, pil.w + 16, 10);
      ctx.fillStyle = isObsidian ? "#ff9b38" : "#f5b841";
      ctx.fillRect(pil.x - 2, pil.y + 18, pil.w + 4, 6);
      ctx.fillRect(pil.x - 2, GROUND_Y - 26, pil.w + 4, 8);
      ctx.fillStyle = isObsidian ? "rgba(255, 174, 72, 0.72)" : "rgba(255, 224, 138, 0.58)";
      for (let gy = pil.y + 54; gy < GROUND_Y - 45; gy += 56) {
        ctx.fillRect(pil.x + 2, gy, 3, 20);
        ctx.fillRect(pil.x + pil.w - 5, gy, 3, 20);
      }
    }

    // 5. Multi-Tier Platforms (Unified Cyber-Graphic-Novel Model Across All 6 Stages)
    for (let i = 0; i < st.platforms.length; i++) {
      const pl = st.platforms[i];
      if (pl.x + pl.w < visL || pl.x > visR) continue;
      if (pl.style === "pagoda") {
        const subH = 8;
        // Draped ornamental cords / cables underneath
        ctx.save();
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2;
        const sag = 13 + Math.sin(state.time * 1.5 + i) * 1.5;
        ctx.beginPath();
        ctx.moveTo(pl.x + 20, pl.y + pl.h + subH - 1);
        ctx.quadraticCurveTo(pl.x + pl.w * 0.5, pl.y + pl.h + subH + sag, pl.x + pl.w - 20, pl.y + pl.h + subH - 1);
        ctx.stroke();
        ctx.strokeStyle = isObsidian ? "rgba(255, 166, 66, 0.35)" : "rgba(245, 184, 65, 0.35)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();

        // Ornate carved beam under-frame
        ctx.fillStyle = isObsidian ? "#1c1724" : "#2b1c26";
        ctx.fillRect(pl.x + 8, pl.y + pl.h, pl.w - 16, subH);
        ctx.strokeStyle = isObsidian ? "rgba(255, 152, 56, 0.55)" : "rgba(245, 184, 65, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let tx = pl.x + 14; tx < pl.x + pl.w - 20; tx += 26) {
          ctx.moveTo(tx, pl.y + pl.h);
          ctx.lineTo(tx + 13, pl.y + pl.h + subH);
          ctx.lineTo(tx + 26, pl.y + pl.h);
        }
        ctx.stroke();
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2;
        ctx.strokeRect(pl.x + 8, pl.y + pl.h, pl.w - 16, subH);

        // Main lacquered / obsidian-cyber deck
        const g = ctx.createLinearGradient(0, pl.y, 0, pl.y + pl.h);
        if (isObsidian) {
          g.addColorStop(0, "#4a3142");
          g.addColorStop(1, "#1e1421");
        } else {
          g.addColorStop(0, "#d4463d");
          g.addColorStop(1, "#6b1b1d");
        }
        ctx.fillStyle = g;
        ctx.fillRect(pl.x, pl.y, pl.w, pl.h);

        // Top gold / molten-amber rim
        ctx.fillStyle = isObsidian ? "#ffaa44" : "#f5b841";
        ctx.fillRect(pl.x + 2, pl.y + 1, pl.w - 4, 3);

        // End cyber-trim caps & glowing center circuit dashes
        ctx.fillStyle = isObsidian ? "rgba(255, 162, 56, 0.72)" : "rgba(255, 214, 118, 0.65)";
        for (let rx = pl.x + 22; rx < pl.x + pl.w - 24; rx += 32) {
          ctx.fillRect(rx, pl.y + 8, 12, 3);
        }

        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(pl.x, pl.y, pl.w, pl.h);

        // Mounted Glowing End Shrine Beacons on Top Corners
        const bPulse = 0.74 + Math.sin(state.time * 3.8 + i * 1.1) * 0.26;
        [pl.x + 12, pl.x + pl.w - 12].forEach((bx) => {
          const by = pl.y - 5;
          ctx.save();
          const glow = ctx.createRadialGradient(bx, by - 2, 1, bx, by - 2, 18);
          if (isObsidian) {
            glow.addColorStop(0, `rgba(255, 152, 48, ${0.7 * bPulse})`);
            glow.addColorStop(0.5, `rgba(255, 72, 42, ${0.3 * bPulse})`);
            glow.addColorStop(1, "rgba(255, 72, 42, 0)");
          } else {
            glow.addColorStop(0, `rgba(255, 208, 96, ${0.68 * bPulse})`);
            glow.addColorStop(0.5, `rgba(255, 128, 64, ${0.26 * bPulse})`);
            glow.addColorStop(1, "rgba(255, 128, 64, 0)");
          }
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(bx, by - 2, 18, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#2b1d28";
          ctx.strokeStyle = "#111622";
          ctx.lineWidth = 1.6;
          ctx.fillRect(bx - 5, pl.y - 3, 10, 4);
          ctx.strokeRect(bx - 5, pl.y - 3, 10, 4);

          ctx.fillStyle = isObsidian ? "#ff7733" : "#ffbe4f";
          ctx.beginPath();
          ctx.arc(bx, pl.y - 4, 4.2, Math.PI, 0);
          ctx.lineTo(bx + 4.2, pl.y - 3);
          ctx.lineTo(bx - 4.2, pl.y - 3);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#fff1c7";
          ctx.beginPath();
          ctx.arc(bx - 0.8, pl.y - 5.2, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        if (pl.lanterns) {
          const sway = Math.sin(state.time * 2.4 + i) * 3;
          [pl.x + 18, pl.x + pl.w - 18].forEach((lx) => {
            ctx.strokeStyle = "#111622";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(lx, pl.y + pl.h + subH);
            ctx.lineTo(lx + sway, pl.y + pl.h + subH + 10);
            ctx.stroke();

            ctx.fillStyle = isObsidian ? "rgba(255, 140, 56, 0.28)" : "rgba(255, 196, 102, 0.26)";
            ctx.beginPath();
            ctx.arc(lx + sway, pl.y + pl.h + subH + 18, 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = isObsidian ? "#ff9e44" : "#ffbe63";
            ctx.strokeStyle = "#111622";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.ellipse(lx + sway, pl.y + pl.h + subH + 18, 6.5, 9, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          });
        }
      } else {
        const trussH = 9;
        // Draped hanging power cables underneath truss
        ctx.save();
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2.2;
        const sag1 = 16 + Math.sin(state.time * 1.4 + i) * 1.5;
        const sag2 = 20 + Math.cos(state.time * 1.2 + i) * 1.5;
        ctx.beginPath();
        ctx.moveTo(pl.x + 22, pl.y + pl.h + trussH - 1);
        ctx.quadraticCurveTo(pl.x + pl.w * 0.28, pl.y + pl.h + trussH + sag1, pl.x + pl.w * 0.48, pl.y + pl.h + trussH - 1);
        ctx.moveTo(pl.x + pl.w * 0.52, pl.y + pl.h + trussH - 1);
        ctx.quadraticCurveTo(pl.x + pl.w * 0.74, pl.y + pl.h + trussH + sag2, pl.x + pl.w - 22, pl.y + pl.h + trussH - 1);
        ctx.stroke();
        ctx.strokeStyle =
          st.theme === "subway" || st.theme === "docks"
            ? "rgba(86, 232, 255, 0.36)"
            : "rgba(120, 146, 178, 0.32)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();

        // Steel lattice truss under-frame
        ctx.fillStyle = "#171f2e";
        ctx.fillRect(pl.x + 8, pl.y + pl.h, pl.w - 16, trussH);
        ctx.strokeStyle =
          pl.style === "train" || st.theme === "subway" || st.theme === "docks"
            ? "#29b7d6"
            : st.theme === "citadel"
            ? "#5c88b8"
            : "#44546e";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let tx = pl.x + 12; tx < pl.x + pl.w - 20; tx += 22) {
          ctx.moveTo(tx, pl.y + pl.h);
          ctx.lineTo(tx + 11, pl.y + pl.h + trussH);
          ctx.lineTo(tx + 22, pl.y + pl.h);
        }
        ctx.stroke();
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2;
        ctx.strokeRect(pl.x + 8, pl.y + pl.h, pl.w - 16, trussH);

        // Main steel deck body
        const pGrad = ctx.createLinearGradient(0, pl.y, 0, pl.y + pl.h);
        if (pl.style === "train") {
          pGrad.addColorStop(0, "#6c84a8");
          pGrad.addColorStop(1, "#2a3852");
        } else if (pl.style === "citadel") {
          pGrad.addColorStop(0, "#7687a3");
          pGrad.addColorStop(1, "#2e394d");
        } else if (pl.style === "overlook") {
          pGrad.addColorStop(0, "#d4a472");
          pGrad.addColorStop(1, "#5c4d57");
        } else if (pl.style === "hvac") {
          pGrad.addColorStop(0, "#7e90ad");
          pGrad.addColorStop(1, "#37445c");
        } else {
          pGrad.addColorStop(0, "#7284a1");
          pGrad.addColorStop(1, "#2d394e");
        }
        ctx.fillStyle = pGrad;
        ctx.fillRect(pl.x, pl.y, pl.w, pl.h);

        // Top metallic specular rim
        ctx.fillStyle =
          pl.style === "overlook" || pl.style === "citadel"
            ? "#ffe0a8"
            : pl.style === "train"
            ? "#6ef0ff"
            : "#c7d6ea";
        ctx.fillRect(pl.x + 2, pl.y + 1, pl.w - 4, 3);

        // Yellow-and-black diagonal hazard warning stripes on both ends
        ctx.save();
        const stripeW = Math.min(34, Math.floor(pl.w * 0.18));
        [pl.x + 2, pl.x + pl.w - stripeW - 2].forEach((sx) => {
          ctx.save();
          ctx.beginPath();
          ctx.rect(sx, pl.y + 5, stripeW, pl.h - 7);
          ctx.clip();
          ctx.fillStyle = "#e0b33a";
          ctx.fillRect(sx, pl.y + 5, stripeW, pl.h - 7);
          ctx.fillStyle = "#19202e";
          for (let hx = sx - 12; hx < sx + stripeW + 12; hx += 10) {
            ctx.beginPath();
            ctx.moveTo(hx, pl.y + pl.h);
            ctx.lineTo(hx + 5, pl.y + pl.h);
            ctx.lineTo(hx + 11, pl.y + 4);
            ctx.lineTo(hx + 6, pl.y + 4);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        });
        ctx.restore();

        // Center rivets / recessed steel vents
        ctx.fillStyle = "#1e2738";
        for (let rx = pl.x + stripeW + 14; rx < pl.x + pl.w - stripeW - 14; rx += 28) {
          ctx.fillRect(rx, pl.y + 7, 10, 4);
        }

        // Crisp dark ink outline
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(pl.x, pl.y, pl.w, pl.h);

        // Glowing Red Warning Beacons mounted on both ends of platform
        const beaconPulse = 0.72 + Math.sin(state.time * 4.2 + i * 1.3) * 0.28;
        [pl.x + 12, pl.x + pl.w - 12].forEach((bx) => {
          const by = pl.y - 5;
          ctx.save();
          // Soft outer red-orange bloom
          const glow = ctx.createRadialGradient(bx, by - 2, 1, bx, by - 2, 18);
          glow.addColorStop(0, `rgba(255, 82, 56, ${0.65 * beaconPulse})`);
          glow.addColorStop(0.45, `rgba(255, 48, 38, ${0.28 * beaconPulse})`);
          glow.addColorStop(1, "rgba(255, 48, 38, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(bx, by - 2, 18, 0, Math.PI * 2);
          ctx.fill();

          // Metallic pedestal base
          ctx.fillStyle = "#2b354a";
          ctx.strokeStyle = "#111622";
          ctx.lineWidth = 1.6;
          ctx.fillRect(bx - 5, pl.y - 3, 10, 4);
          ctx.strokeRect(bx - 5, pl.y - 3, 10, 4);

          // Red glowing beacon dome
          ctx.fillStyle = "#ff453a";
          ctx.beginPath();
          ctx.arc(bx, pl.y - 4, 4.2, Math.PI, 0);
          ctx.lineTo(bx + 4.2, pl.y - 3);
          ctx.lineTo(bx - 4.2, pl.y - 3);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Bright hot core glint
          ctx.fillStyle = "#ffd9b3";
          ctx.beginPath();
          ctx.arc(bx - 0.8, pl.y - 5.2, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
    }

    // 6. Main Stage Deck Floor + Ambient Steam Grates + Detailed Building Under-Facade
    const floorGrad = ctx.createLinearGradient(0, GROUND_Y, 0, GROUND_Y + 260);
    floorGrad.addColorStop(0, st.floorColors[0]);
    floorGrad.addColorStop(0.24, st.floorColors[1]);
    floorGrad.addColorStop(0.6, st.floorColors[2]);
    floorGrad.addColorStop(1, st.floorColors[3]);
    ctx.fillStyle = floorGrad;
    ctx.fillRect(visL - 100, GROUND_Y, visR - visL + 200, 1200);

    // Sunlit / themed coping ledge
    ctx.fillStyle = st.copingColor;
    ctx.fillRect(railL, GROUND_Y, railR - railL, 7);
    ctx.fillStyle = "rgba(255, 232, 194, 0.28)";
    ctx.fillRect(railL, GROUND_Y + 1, railR - railL, 2);

    // Helipad "H" Deck Marking on Stage 4 Boss Arena (and Stage 1 East Deck)
    if (st.helipadX && Math.abs(st.helipadX - state.camX) < 850) {
      const hx = st.helipadX;
      ctx.save();
      ctx.strokeStyle = "rgba(245, 184, 65, 0.45)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(hx, GROUND_Y + 54, 155, 28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(245, 184, 65, 0.55)";
      ctx.font = "900 36px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("H", hx, GROUND_Y + 66);
      ctx.restore();
    }

    // Perspective concrete tile seams (culled)
    ctx.strokeStyle = "rgba(17, 22, 34, 0.55)";
    ctx.lineWidth = 2;
    const firstTile = Math.max(st.wallL, Math.floor(railL / 88) * 88);
    for (let tx = firstTile; tx <= railR; tx += 88) {
      ctx.beginPath();
      ctx.moveTo(tx, GROUND_Y + 7);
      ctx.lineTo(tx - 26, GROUND_Y + 110);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(railL, GROUND_Y + 46);
    ctx.lineTo(railR, GROUND_Y + 46);
    ctx.stroke();

    // Ambient Floor Exhaust / Incense / Magma Grates + Soft Rising Wisps (All 6 Stages)
    const ventStep = 360;
    const firstVent = Math.max(st.wallL + 160, Math.floor(railL / ventStep) * ventStep + 180);
    for (let vx = firstVent; vx <= railR - 80; vx += ventStep) {
      const vy = GROUND_Y + 18;
      ctx.save();
      // Slanted perspective grate
      ctx.fillStyle = isObsidian ? "#241114" : st.theme === "pagoda" ? "#26161e" : "#182030";
      ctx.strokeStyle = "#0e131e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(vx - 28, vy);
      ctx.lineTo(vx + 28, vy);
      ctx.lineTo(vx + 22, vy + 18);
      ctx.lineTo(vx - 34, vy + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing magma / neon under-glow inside grate for Obsidian & Subway/Docks
      if (isObsidian) {
        ctx.fillStyle = "rgba(255, 118, 36, 0.42)";
        ctx.fillRect(vx - 22, vy + 4, 42, 10);
      } else if (st.theme === "subway" || st.theme === "docks") {
        ctx.fillStyle = "rgba(56, 232, 255, 0.16)";
        ctx.fillRect(vx - 22, vy + 4, 42, 10);
      }

      // Grate slats
      ctx.strokeStyle = isObsidian ? "#5c353a" : st.theme === "pagoda" ? "#6b474f" : "#4d5e78";
      ctx.lineWidth = 1.6;
      for (let sl = -20; sl <= 18; sl += 9) {
        ctx.beginPath();
        ctx.moveTo(vx + sl, vy + 2);
        ctx.lineTo(vx + sl - 5, vy + 16);
        ctx.stroke();
      }
      // Soft rising translucent steam / incense / volcanic ember puffs
      const puffRgb = isObsidian
        ? "255, 158, 72"
        : st.theme === "pagoda"
        ? "255, 224, 198"
        : st.theme === "subway" || st.theme === "docks"
        ? "182, 240, 255"
        : "232, 244, 255";
      for (let puff = 0; puff < 4; puff++) {
        const cycle = (state.time * 0.45 + puff * 0.25 + (vx % 7) * 0.13) % 1;
        const px = vx + Math.sin(cycle * Math.PI * 2 + puff) * 14 + cycle * 12;
        const py = vy - cycle * 88;
        const rad = 12 + cycle * 24;
        const alpha = Math.sin(cycle * Math.PI) * (isObsidian ? 0.24 : 0.2);
        const sg = ctx.createRadialGradient(px, py, 2, px, py, rad);
        sg.addColorStop(0, `rgba(${puffRgb}, ${alpha})`);
        sg.addColorStop(1, `rgba(${puffRgb}, 0)`);
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Heavy Cornice Ledge & Detailed Stage-Themed Under-Facade (All 6 Stages)
    const corniceY = GROUND_Y + 112;
    ctx.fillStyle = isObsidian ? "#2c1a24" : st.theme === "pagoda" ? "#45212a" : "#2e394f";
    ctx.fillRect(visL - 100, corniceY, visR - visL + 200, 14);
    ctx.fillStyle = isObsidian
      ? "rgba(255, 168, 72, 0.24)"
      : st.theme === "pagoda"
      ? "rgba(245, 184, 65, 0.22)"
      : "rgba(180, 204, 232, 0.16)";
    ctx.fillRect(visL - 100, corniceY + 1, visR - visL + 200, 3);
    ctx.strokeStyle = "#111622";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(visL - 100, corniceY);
    ctx.lineTo(visR + 100, corniceY);
    ctx.moveTo(visL - 100, corniceY + 14);
    ctx.lineTo(visR + 100, corniceY + 14);
    ctx.stroke();

    // Horizontal utility pipe / energy conduit running below the cornice
    const pipeY = corniceY + 26;
    ctx.fillStyle = isObsidian ? "#301920" : st.theme === "pagoda" ? "#4d232b" : "#242e42";
    ctx.fillRect(visL - 100, pipeY, visR - visL + 200, 8);
    ctx.fillStyle = isObsidian
      ? "rgba(255, 152, 56, 0.45)"
      : st.theme === "subway" || st.theme === "docks"
      ? "rgba(86, 232, 255, 0.38)"
      : st.theme === "pagoda"
      ? "rgba(245, 184, 65, 0.28)"
      : "rgba(148, 178, 214, 0.18)";
    ctx.fillRect(visL - 100, pipeY + 2, visR - visL + 200, 2.5);
    ctx.strokeStyle = "#111622";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(visL - 100, pipeY, visR - visL + 200, 8);

    // Stage-themed facade vertical seams + architectural units + clamps
    const firstPanel = Math.max(st.wallL, Math.floor(railL / 130) * 130);
    for (let bx = firstPanel; bx <= railR; bx += 130) {
      ctx.strokeStyle = "rgba(11, 15, 24, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx, corniceY + 14);
      ctx.lineTo(bx, corniceY + 520);
      ctx.stroke();

      // Pipe / beam clamp bracket
      ctx.fillStyle = isObsidian ? "#4a2c38" : st.theme === "pagoda" ? "#7a2c2e" : "#3c4b66";
      ctx.fillRect(bx - 3, pipeY - 2, 6, 12);
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(bx - 3, pipeY - 2, 6, 12);

      if (Math.floor(bx / 130) % 2 === 0) {
        const ax = bx + 26;
        const ay = corniceY + 46;
        const aw = 74;
        const ah = 48;
        ctx.save();
        if (isObsidian) {
          // Volcanic Obsidian Cyber-Furnace Vent with Molten-Gold Glow
          ctx.fillStyle = "#1f141e";
          ctx.strokeStyle = "#0b070c";
          ctx.lineWidth = 2;
          ctx.fillRect(ax, ay, aw, ah);
          ctx.strokeRect(ax, ay, aw, ah);

          const mPulse = 0.55 + Math.sin(state.time * 3.1 + bx * 0.02) * 0.25;
          const mGrad = ctx.createLinearGradient(ax, ay + ah, ax, ay);
          mGrad.addColorStop(0, `rgba(255, 112, 34, ${mPulse})`);
          mGrad.addColorStop(1, `rgba(255, 200, 82, ${mPulse * 0.55})`);
          ctx.fillStyle = mGrad;
          ctx.fillRect(ax + 6, ay + 8, aw - 12, ah - 16);

          // Heavy obsidian blast bars across the magma vent
          ctx.fillStyle = "#1b111b";
          for (let bar = ax + 14; bar < ax + aw - 10; bar += 14) {
            ctx.fillRect(bar, ay + 6, 5, ah - 12);
          }
          ctx.fillStyle = "#ffaa44";
          ctx.fillRect(ax + 3, ay + 2, aw - 6, 2.5);
        } else if (st.theme === "pagoda") {
          // Crimson Pagoda Warm Illuminated Shoji Lattice Window
          ctx.fillStyle = "#3a1b24";
          ctx.strokeStyle = "#110a10";
          ctx.lineWidth = 2;
          ctx.fillRect(ax, ay, aw, ah);
          ctx.strokeRect(ax, ay, aw, ah);

          const wGrad = ctx.createLinearGradient(ax, ay, ax, ay + ah);
          wGrad.addColorStop(0, "rgba(255, 214, 128, 0.42)");
          wGrad.addColorStop(1, "rgba(255, 146, 78, 0.26)");
          ctx.fillStyle = wGrad;
          ctx.fillRect(ax + 5, ay + 6, aw - 10, ah - 12);

          // Shoji wooden lattice grid
          ctx.strokeStyle = "#2b1218";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(ax + aw * 0.35, ay + 6);
          ctx.lineTo(ax + aw * 0.35, ay + ah - 6);
          ctx.moveTo(ax + aw * 0.65, ay + 6);
          ctx.lineTo(ax + aw * 0.65, ay + ah - 6);
          ctx.moveTo(ax + 5, ay + ah * 0.5);
          ctx.lineTo(ax + aw - 5, ay + ah * 0.5);
          ctx.stroke();

          ctx.fillStyle = "#f5b841";
          ctx.fillRect(ax + 2, ay + 2, aw - 4, 2.5);
        } else {
          // Industrial AC Condenser Unit (Dusk Rooftop, Neon Subway, Storm Citadel, Shadow Docks)
          ctx.fillStyle = "#263044";
          ctx.strokeStyle = "#0e131e";
          ctx.lineWidth = 2;
          ctx.fillRect(ax, ay, aw, ah);
          ctx.strokeRect(ax, ay, aw, ah);

          // Top highlight lip
          ctx.fillStyle = st.theme === "subway" || st.theme === "docks" ? "#3b5f7a" : "#3f4f6b";
          ctx.fillRect(ax + 2, ay + 2, aw - 4, 4);

          // Circular fan grille
          const fx = ax + 26;
          const fy = ay + 26;
          ctx.fillStyle = "#131926";
          ctx.beginPath();
          ctx.arc(fx, fy, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#3a4963";
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Fan crossbars & hub
          ctx.beginPath();
          ctx.moveTo(fx - 13, fy);
          ctx.lineTo(fx + 13, fy);
          ctx.moveTo(fx, fy - 13);
          ctx.lineTo(fx, fy + 13);
          ctx.stroke();
          ctx.fillStyle = "#4d5e7a";
          ctx.beginPath();
          ctx.arc(fx, fy, 4, 0, Math.PI * 2);
          ctx.fill();

          // Side ventilation louvers
          ctx.fillStyle = "#151c29";
          for (let ly = ay + 12; ly <= ay + 36; ly += 7) {
            ctx.fillRect(ax + 48, ly, 18, 3.5);
          }

          // Subtle glowing cyber status LED on condenser unit
          ctx.fillStyle = st.theme === "subway" || st.theme === "docks" ? "#56e8ff" : "#ff5d55";
          ctx.beginPath();
          ctx.arc(ax + aw - 7, ay + 8, 2, 0, Math.PI * 2);
          ctx.fill();

          // Mounting L-brackets beneath unit
          ctx.fillStyle = "#1b2333";
          ctx.fillRect(ax + 8, ay + ah, 6, 12);
          ctx.fillRect(ax + aw - 14, ay + ah, 6, 12);
        }
        ctx.restore();
      }
    }

    ctx.strokeStyle = "#111622";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(railL, GROUND_Y);
    ctx.lineTo(railR, GROUND_Y);
    ctx.stroke();
  }

  function drawZoneBarriers() {
    if (state.zoneState !== "combat") return;
    const st = state.stage;
    const pulse = 0.3 + Math.abs(Math.sin(state.time * 6)) * 0.35;
    [state.activeMinX, state.activeMaxX].forEach((bx) => {
      if (bx <= st.wallL + 4 || bx >= st.wallR - 4) return;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 93, 85, ${pulse})`;
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.moveTo(bx, 110);
      ctx.lineTo(bx, GROUND_Y);
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawStageHazardsBack() {
    const st = state.stage;
    const visL = state.camX - 850;
    const visR = state.camX + 850;

    for (let i = 0; i < st.steamVents.length; i++) {
      const v = st.steamVents[i];
      if (v.x + v.w < visL || v.x > visR) continue;
      ctx.save();
      ctx.fillStyle = "#1d2a3d";
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 2.5;
      ctx.fillRect(v.x, v.y - 10, v.w, 12);
      ctx.strokeRect(v.x, v.y - 10, v.w, 12);
      ctx.fillStyle = "#56e8ff";
      ctx.fillRect(v.x + 6, v.y - 6, v.w - 12, 4);
      const lift = (state.time * 24) % 18;
      ctx.strokeStyle = "rgba(86, 232, 255, 0.65)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(v.x + v.w / 2 - 10, v.y - 16 - lift);
      ctx.lineTo(v.x + v.w / 2, v.y - 24 - lift);
      ctx.lineTo(v.x + v.w / 2 + 10, v.y - 16 - lift);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = 0; i < state.teslaStates.length; i++) {
      const pad = state.teslaStates[i];
      if (pad.x + pad.w < visL || pad.x > visR) continue;
      ctx.save();
      ctx.fillStyle = pad.phase === "active" ? "#ffe17d" : pad.phase === "warn" ? "#d97724" : "#2d384d";
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 2.5;
      ctx.fillRect(pad.x, pad.y - 9, pad.w, 11);
      ctx.strokeRect(pad.x, pad.y - 9, pad.w, 11);

      if (pad.phase === "warn") {
        const a = 0.35 + Math.abs(Math.sin(state.time * 18)) * 0.45;
        ctx.fillStyle = `rgba(255, 200, 75, ${a})`;
        ctx.fillRect(pad.x + 4, pad.y - 26, pad.w - 8, 17);
      } else if (pad.phase === "active") {
        ctx.strokeStyle = "#56e8ff";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(pad.x + 6, pad.y - 10);
        for (let sx = pad.x + 16; sx < pad.x + pad.w - 6; sx += 14) {
          ctx.lineTo(sx, pad.y - 14 - Math.random() * 20);
        }
        ctx.lineTo(pad.x + pad.w - 6, pad.y - 10);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawStageHazardsFront() {
    for (let i = 0; i < state.lightningStrikes.length; i++) {
      const ls = state.lightningStrikes[i];
      ctx.save();
      if (ls.state === "warn") {
        const pulse = 0.25 + Math.abs(Math.sin(state.time * 16)) * 0.4;
        const beamGrad = ctx.createLinearGradient(ls.x - ls.w / 2, 0, ls.x + ls.w / 2, 0);
        beamGrad.addColorStop(0, "rgba(86, 232, 255, 0)");
        beamGrad.addColorStop(0.5, `rgba(140, 238, 255, ${pulse * 0.6})`);
        beamGrad.addColorStop(1, "rgba(86, 232, 255, 0)");
        ctx.fillStyle = beamGrad;
        ctx.fillRect(ls.x - ls.w / 2, 0, ls.w, GROUND_Y);

        ctx.strokeStyle = "#8ceeff";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(ls.x, GROUND_Y + 2, ls.w * 0.55, 9, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#ffe17d";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 3;
        ctx.font = "900 18px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.strokeText("⚡", ls.x, GROUND_Y - 18);
        ctx.fillText("⚡", ls.x, GROUND_Y - 18);
      } else {
        ctx.fillStyle = "rgba(140, 238, 255, 0.35)";
        ctx.fillRect(ls.x - ls.w * 0.6, 0, ls.w * 1.2, GROUND_Y);

        ctx.strokeStyle = "#56e8ff";
        ctx.lineWidth = 11;
        ctx.beginPath();
        let bx = ls.x;
        ctx.moveTo(bx, 0);
        for (let by = 45; by < GROUND_Y; by += 48) {
          bx = ls.x + (Math.random() - 0.5) * 36;
          ctx.lineTo(bx, by);
        }
        ctx.lineTo(ls.x, GROUND_Y);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 4;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawSpriteEntity(key, centerX, footY, facing, opts = {}) {
    const img = sprites[key];
    const meta = SPRITE_META[key] || { h: 108, offsetX: 0 };
    const drawH = opts.h || meta.h;

    if (!img || !img.complete || img.naturalWidth === 0) {
      ctx.fillStyle = "#141821";
      ctx.fillRect(centerX - 20, footY - drawH, 40, drawH);
      return;
    }

    const drawW = (img.naturalWidth / img.naturalHeight) * drawH;
    ctx.save();
    ctx.translate(centerX, footY);
    if (opts.bobY) ctx.translate(0, opts.bobY);
    const sx = (opts.scaleX || 1) * facing;
    const sy = opts.scaleY || 1;
    ctx.scale(sx, sy);
    if (opts.rotation) ctx.rotate(opts.rotation);
    if (opts.alpha !== undefined) ctx.globalAlpha = opts.alpha;
    if (opts.tint === "flash") {
      ctx.filter = "brightness(2.4) contrast(1.1)";
    } else if (opts.tint === "shadow") {
      ctx.filter = "brightness(0.55) sepia(1) hue-rotate(155deg) saturate(4.5)";
    } else if (opts.tint === "crimson") {
      ctx.filter = "brightness(0.75) sepia(1) hue-rotate(-32deg) saturate(5.2)";
    }
    const ox = (opts.offsetX !== undefined ? opts.offsetX : meta.offsetX) - drawW / 2;
    ctx.drawImage(img, ox, -drawH + 4, drawW, drawH);
    ctx.restore();
  }

  function drawGroundShadow(cx, footY, radiusX) {
    const st = state.stage;
    let surfY = GROUND_Y;
    for (let i = 0; i < st.platforms.length; i++) {
      const pl = st.platforms[i];
      if (cx > pl.x && cx < pl.x + pl.w && footY <= pl.y + 6 && pl.y < surfY) surfY = pl.y;
    }
    const dist = Math.max(0, surfY - footY);
    const factor = Math.max(0.25, 1 - dist / 260);
    ctx.save();
    ctx.fillStyle = `rgba(10, 14, 22, ${0.42 * factor})`;
    ctx.beginPath();
    ctx.ellipse(cx, surfY + 2, radiusX * factor, 6.5 * factor, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawAfterimages() {
    for (let i = 0; i < state.afterimages.length; i++) {
      const ai = state.afterimages[i];
      const a = (ai.life / ai.maxLife) * 0.55;
      drawSpriteEntity(ai.spriteKey, ai.x, ai.y, ai.facing, { alpha: a, tint: ai.tint || "shadow" });
    }
  }

  function drawPlayer() {
    const p = state.player;
    const prefix = state.fighter.spritePrefix;
    const isValeena = state.fighter.id === "crimson_fan";
    const cx = p.x + p.w / 2;
    const footY = p.y + p.h;
    drawGroundShadow(cx, footY, p.sliding ? 34 : p.crouching ? 30 : 26);

    let pose = "idle";
    let bobY = 0;
    let rotation = 0;
    let scaleX = 1;
    let scaleY = 1;

    if (p.dashTimer > 0 && p.sliding) {
      pose = "dash";
      bobY = 6;
      rotation = -0.22;
      scaleX = 1.24;
      scaleY = 0.66;
    } else if (p.dashTimer > 0 || p.meteorDiving) {
      pose = "dash";
      rotation = p.meteorDiving ? 0.32 : 0.09;
      scaleX = 1.08;
      scaleY = 0.94;
    } else if (p.attackTimer > 0) {
      const isRising = p.attackKind === "uppercut" || p.attackKind === "crouch_launch" || p.attackKind === "up_special";
      const isLowAtk = p.attackKind === "crouch_sweep" || p.attackKind === "crouch_cross";
      pose =
        p.attackStep === 2 || p.attackStep === 4 || isRising || p.attackKind === "air_spin" || p.attackKind === "crouch_cross"
          ? "slash2"
          : "slash1";
      const atkFrac = p.attackDuration > 0 ? p.attackTimer / p.attackDuration : 0.5;
      if (isLowAtk) {
        bobY = 5;
        rotation = 0.16 * atkFrac + 0.06;
        scaleX = 1.18 + 0.06 * atkFrac;
        scaleY = 0.68;
      } else if (isRising) {
        rotation = -0.14 * atkFrac;
        scaleX = 0.96;
        scaleY = 1.08 + 0.05 * atkFrac;
      } else {
        rotation = 0.08 * atkFrac;
        scaleX = 1 + 0.06 * atkFrac;
        scaleY = 1 - 0.03 * atkFrac;
      }
    } else if (p.throwTimer > 0) {
      pose = "throw";
      if (p.crouching) {
        bobY = 5;
        rotation = 0.12;
        scaleX = 1.14;
        scaleY = 0.69;
      } else {
        rotation = input.up ? -0.14 : 0.06;
      }
    } else if (p.blocking) {
      pose = p.onGround ? "idle" : "jump";
      bobY = p.crouching ? 6 : 3;
      rotation = p.crouching ? 0.06 : -0.04;
      scaleX = p.crouching ? 1.14 : 1.04;
      scaleY = p.crouching ? 0.7 : 0.95;
    } else if (!p.onGround) {
      pose = "jump";
      // Dynamic airborne pitch: knees tucked rising -> leaning forward descending
      rotation = p.vy < -120 ? -0.09 : p.vy > 180 ? 0.1 : 0;
    } else if (p.crouching) {
      // Sleek low ninja crouch / stalk stance (ducks under kunai!)
      if (Math.abs(p.vx) > 22) {
        const frame = Math.floor(p.runAnim) % 4;
        pose = `run${frame + 1}`;
        bobY = 5 + (frame === 1 || frame === 3 ? -1.5 : 0.8);
        rotation = 0.16;
      } else {
        pose = "idle";
        bobY = 5 + Math.sin(state.time * 4.2) * 0.9;
        rotation = 0.11;
      }
      scaleX = 1.14;
      scaleY = 0.68;
    } else if (Math.abs(p.vx) > 35) {
      // Full 4-frame alternating arm-and-leg running stride (Contact A -> Passing A -> Contact B -> Passing B)
      const frame = Math.floor(p.runAnim) % 4;
      pose = `run${frame + 1}`;
      const speedFrac = Math.min(1, Math.abs(p.vx) / Math.max(1, state.fighter.speed));
      bobY = frame === 1 || frame === 3 ? -3.8 * speedFrac : 0.5;
      rotation = 0.055 * speedFrac;
    } else {
      // Subtle athletic idle breathing
      const breath = Math.sin(state.time * 3.6);
      bobY = breath * 1.4;
      scaleY = 1 + breath * 0.015;
      scaleX = 1 - breath * 0.01;
    }

    // Apply tactile jump takeoff stretch & landing knee-bend squash
    if (p.jumpStretch > 0) {
      const jt = p.jumpStretch / 0.14;
      scaleX *= 1 - 0.09 * jt;
      scaleY *= 1 + 0.1 * jt;
    } else if (p.landSquash > 0 && p.onGround) {
      const lt = p.landSquash / 0.13;
      scaleX *= 1 + 0.11 * lt;
      scaleY *= 1 - 0.1 * lt;
    }

    const key = `${prefix}_${pose}`;
    const blinkAlpha = p.invulnTimer > 0 && p.dashTimer <= 0 && !p.blocking && Math.floor(state.time * 22) % 2 === 0 ? 0.45 : 1;

    drawSpriteEntity(key, cx, footY, p.facing, {
      bobY,
      rotation,
      scaleX,
      scaleY,
      alpha: blinkAlpha,
      tint: p.hurtTimer > 0.1 ? "flash" : null,
    });

    // Cel-shaded Guard Shield Barrier when Blocking!
    if (p.blocking) {
      const isParryFlash = p.parryWindow > 0;
      const isImpactFlash = p.blockFlashTimer > 0;
      const shieldColor = isParryFlash
        ? "#ffe17d"
        : isValeena
        ? "#ff6b63"
        : "#48d5ab";
      const shieldGlow = isParryFlash
        ? "rgba(255, 225, 125, 0.34)"
        : isValeena
        ? "rgba(255, 93, 85, 0.24)"
        : "rgba(72, 213, 171, 0.26)";
      const pulse = 1 + Math.sin(state.time * 18) * 0.04;

      ctx.save();
      ctx.translate(cx + p.facing * 12, p.y + p.h * 0.46);
      ctx.scale(p.facing * pulse, pulse);

      // Soft inner barrier fill
      ctx.fillStyle = isImpactFlash ? "rgba(255, 255, 255, 0.42)" : shieldGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 50, -Math.PI * 0.43, Math.PI * 0.43);
      ctx.quadraticCurveTo(10, 0, Math.cos(-Math.PI * 0.43) * 50, Math.sin(-Math.PI * 0.43) * 50);
      ctx.closePath();
      ctx.fill();

      // Comic ink outer edge
      ctx.strokeStyle = "#111622";
      ctx.lineWidth = 7.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, 50, -Math.PI * 0.43, Math.PI * 0.43);
      ctx.stroke();

      // Primary glowing shield arc
      ctx.strokeStyle = isImpactFlash ? "#ffffff" : shieldColor;
      ctx.lineWidth = isParryFlash ? 5.2 : 4.2;
      ctx.beginPath();
      ctx.arc(0, 0, 50, -Math.PI * 0.43, Math.PI * 0.43);
      ctx.stroke();

      // Inner specular highlight & parry chevrons
      ctx.strokeStyle = isParryFlash ? "#ffffff" : "#d9fff4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 44, -Math.PI * 0.32, Math.PI * 0.32);
      ctx.stroke();

      ctx.restore();
    }

    // Compact Guard Meter beneath feet while blocking or recharging
    if (p.blocking || p.guardEnergy < p.maxGuard - 1 || p.guardBreakTimer > 0) {
      const bw = 48;
      const bx = cx - bw / 2;
      const by = footY + 8;
      const frac = Math.max(0, Math.min(1, p.guardEnergy / p.maxGuard));
      ctx.save();
      ctx.fillStyle = "#111622";
      ctx.fillRect(bx - 1.5, by - 1.5, bw + 3, 7);
      ctx.fillStyle = "#2b3549";
      ctx.fillRect(bx, by, bw, 4);
      ctx.fillStyle =
        p.guardBreakTimer > 0
          ? "#ff4d4d"
          : p.parryWindow > 0
          ? "#ffe17d"
          : frac < 0.3
          ? "#f5a453"
          : "#48d5ab";
      ctx.fillRect(bx, by, bw * frac, 4);
      ctx.restore();
    }
  }

  function drawBladeGlint(x, y, radius, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -radius);
    ctx.lineTo(radius * 0.24, -radius * 0.24);
    ctx.lineTo(radius, 0);
    ctx.lineTo(radius * 0.24, radius * 0.24);
    ctx.lineTo(0, radius);
    ctx.lineTo(-radius * 0.24, radius * 0.24);
    ctx.lineTo(-radius, 0);
    ctx.lineTo(-radius * 0.24, -radius * 0.24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawEnemies() {
    const p = state.player;
    const px = p.x + p.w / 2;
    const py = p.y + p.h / 2;

    for (let i = 0; i < state.enemies.length; i++) {
      const e = state.enemies[i];
      const cx = e.x + e.w / 2;
      const footY = e.y + e.h;
      const isCloaked = e.type === "cybershadow" && e.stealthTimer > 0;
      if (!isCloaked) {
        drawGroundShadow(cx, footY, e.type === "boss" ? 38 : e.type === "enforcer" ? 34 : 25);
      }

      // Boss Phase 2 pulsing crimson-gold battle aura under feet
      if (e.type === "boss" && e.bossPhase2) {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 195, 72, ${0.42 + Math.sin(state.time * 12) * 0.2})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(cx, footY, 44 + Math.sin(state.time * 10) * 4, 10, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Tech Overwatch Ally Overclock Aura!
      if (e.overclockTimer > 0) {
        ctx.save();
        ctx.strokeStyle = `rgba(86, 232, 255, ${0.55 + Math.sin(state.time * 16) * 0.22})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(cx, footY, 30 + Math.sin(state.time * 14) * 3, 8, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const isMoving = e.onGround && Math.abs(e.vx) > 35;
      const strideFrame = Math.floor(e.runAnim || 0) % 2;
      const stride4 = Math.floor(e.runAnim || 0) % 4;

      let key = "enemy_ronin_idle";
      let bobY = Math.sin(e.animT * 0.45) * 1.4;
      let rotation = 0;
      let scaleX = 1;
      let scaleY = 1;
      let alpha = 1;
      let tint = e.flashTimer > 0 ? "flash" : null;

      if (e.type === "boss") {
        // Chapter Boss: full alternating samurai sprint (run <-> run2) + overhead windup -> cleave / slam / kunai fan!
        if (e.state === "windup") {
          key = "enemy_boss_windup";
          rotation = e.attackKind === "charge" ? 0.08 : -0.07;
          scaleY = e.attackKind === "charge" ? 0.94 : 1.05;
          bobY = e.attackKind === "charge" ? 4 : 0;
        } else if (e.state === "attack") {
          if (e.attackKind === "slam") {
            key = "enemy_boss_slam";
            rotation = 0.05;
            scaleX = 1.05;
            scaleY = 0.96;
            bobY = 3;
          } else if (e.attackKind === "fan") {
            key = "enemy_boss_fan";
            rotation = -0.06;
            scaleX = 1.04;
            bobY = 0;
          } else {
            key = "enemy_boss_atk";
            rotation = 0.09;
            scaleX = 1.06;
            scaleY = 0.95;
            bobY = 2;
          }
        } else if (isMoving) {
          key = stride4 === 0 ? "enemy_boss_run" : stride4 === 2 ? "enemy_boss_run2" : "enemy_boss";
          bobY = stride4 === 0 || stride4 === 2 ? -4.2 : 0.6;
          rotation = 0.045;
        } else {
          key = "enemy_boss";
        }
      } else if (e.type === "enforcer") {
        // Heavy Enforcer: heavy stomping march (run1/run2) + Shield Bash bull-charge + raised hammer windup -> crushing slam!
        if (e.attackKind === "shield_bash" && (e.state === "windup" || e.state === "attack")) {
          key = "enemy_enforcer_bash";
          rotation = e.state === "windup" ? -0.04 : 0.09;
          scaleX = e.state === "attack" ? 1.07 : 1.0;
          scaleY = e.state === "attack" ? 0.95 : 0.98;
          bobY = 2;
        } else if (e.state === "windup") {
          key = "enemy_enforcer_atk";
          rotation = -0.06;
          scaleY = 1.04;
          bobY = 0;
        } else if (e.state === "attack") {
          key = "enemy_enforcer_slam";
          rotation = 0.06;
          scaleX = 1.06;
          scaleY = 0.96;
          bobY = 3;
        } else if (isMoving) {
          key = stride4 === 0 ? "enemy_enforcer_run1" : stride4 === 2 ? "enemy_enforcer_run2" : "enemy_enforcer_idle";
          bobY = stride4 === 0 || stride4 === 2 ? -3.4 : 0.8;
          rotation = 0.035;
        } else {
          key = "enemy_enforcer_idle";
        }
      } else if (e.type === "cybershadow") {
        // Cyber-Shadow: agile alternating sprint (run1/run2), stealth crouch windup, twin kama X-slash & mid-air jump/backflip!
        if (isCloaked) {
          alpha = 0.28 + Math.sin(state.time * 24) * 0.06;
          if (!tint) tint = "shadow";
        }
        if (e.state === "evade" || !e.onGround) {
          key = "enemy_cybershadow_jump";
          rotation = e.state === "evade" ? -0.26 + Math.sin(state.time * 24) * 0.1 : e.vy < -80 ? -0.08 : 0.08;
          scaleX = 1.0;
          scaleY = 1.0;
          bobY = -2;
        } else if (e.state === "windup") {
          key = "enemy_cybershadow_windup";
          rotation = e.attackKind === "blink_slash" ? 0.08 : -0.05;
          scaleY = 0.96;
          bobY = 2;
        } else if (e.state === "attack") {
          key = "enemy_cybershadow_atk";
          rotation = 0.09;
          scaleX = 1.07;
          scaleY = 0.95;
          bobY = 1;
        } else if (isMoving) {
          key = strideFrame === 0 ? "enemy_cybershadow_run1" : "enemy_cybershadow_run2";
          bobY = strideFrame === 0 ? -4.2 : 0.6;
          rotation = isCloaked ? 0.09 : 0.05;
        } else {
          key = "enemy_cybershadow_idle";
        }
      } else if (e.type === "overwatch") {
        // Tech Overwatch: alternating tactical combat jog (run1/run2) + SMG fire & wrist holo-pad drone command!
        if (e.state === "attack" || e.state === "windup") {
          key = "enemy_overwatch_atk";
          rotation = e.state === "windup" ? -0.03 : 0.03;
          bobY = 0;
        } else if (isMoving) {
          key = strideFrame === 0 ? "enemy_overwatch_run1" : "enemy_overwatch_run2";
          bobY = strideFrame === 0 ? -3.0 : 0.5;
          rotation = Math.sign(e.vx) === e.facing ? 0.04 : -0.04;
        } else {
          key = "enemy_overwatch_idle";
        }
      } else if (e.type === "grunt") {
        // Syndicate Grunt: alternating combat sprint (run1/idle/run2), raised baton windup -> downward lunge slash, OR Sidearm firing!
        if (e.attackKind === "sidearm_shot" && (e.state === "windup" || e.state === "attack")) {
          key = "enemy_grunt_shoot";
          rotation = e.state === "attack" ? -0.04 : 0.02;
          scaleX = e.state === "attack" ? 1.04 : 1.0;
          bobY = 0;
        } else if (e.state === "windup") {
          key = "enemy_grunt_atk";
          rotation = -0.07;
          scaleY = 1.04;
          bobY = 0;
        } else if (e.state === "attack") {
          key = "enemy_grunt_atk2";
          rotation = 0.08;
          scaleX = 1.06;
          scaleY = 0.95;
          bobY = 2;
        } else if (isMoving) {
          key = stride4 === 0 ? "enemy_grunt_run1" : stride4 === 2 ? "enemy_grunt_run2" : "enemy_grunt_idle";
          bobY = stride4 === 0 || stride4 === 2 ? -3.6 : 0.5;
          rotation = 0.05;
        } else {
          key = "enemy_grunt_idle";
        }
      } else if (e.type === "kunai") {
        // Kunai Sniper: alternating ninja sprint (run1/run2) + coiled throw windup -> extended kunai release lunge!
        if (e.state === "evade") {
          key = "enemy_kunai_atk";
          rotation = -0.28 + Math.sin(state.time * 24) * 0.1;
          scaleX = 0.96;
          scaleY = 0.94;
          bobY = -4;
        } else if (e.state === "windup") {
          key = "enemy_kunai";
          rotation = -0.09;
          bobY = 2;
        } else if (e.state === "attack") {
          key = "enemy_kunai_atk";
          rotation = 0.08;
          scaleX = 1.06;
          bobY = 1;
        } else if (isMoving) {
          key = strideFrame === 0 ? "enemy_kunai_run1" : "enemy_kunai_run2";
          bobY = strideFrame === 0 ? -4.0 : 0.6;
          rotation = Math.sign(e.vx) === e.facing ? 0.06 : -0.05;
        } else {
          key = "enemy_kunai";
        }
      } else {
        // Syndicate Ronin: full 2-frame sprint stride -> Iaido crouch / overhead wind-up -> lunging katana slash!
        if (e.state === "windup") {
          key = e.attackKind === "iaido_lunge" ? "enemy_ronin_idle" : "enemy_ronin_windup";
          rotation = e.attackKind === "iaido_lunge" ? 0.14 : -0.08;
          scaleY = e.attackKind === "iaido_lunge" ? 0.9 : 1.05;
          bobY = e.attackKind === "iaido_lunge" ? 5 : 0;
        } else if (e.state === "attack") {
          key = "enemy_ronin_atk";
          rotation = 0.1;
          scaleX = 1.07;
          scaleY = 0.94;
          bobY = 2;
        } else if (isMoving) {
          key = strideFrame === 0 ? "enemy_ronin_run1" : "enemy_ronin_run2";
          bobY = strideFrame === 0 ? -3.8 : 0.5;
          rotation = 0.05;
        } else {
          key = "enemy_ronin_idle";
        }
      }

      if (e.state === "hurt") {
        rotation = -0.14;
      }

      drawSpriteEntity(key, cx, footY, e.facing, {
        bobY,
        rotation,
        scaleX,
        scaleY,
        alpha,
        tint,
      });

      // Cyber-Shadow glowing cyan visor eyes peeking through optical stealth cloak!
      if (isCloaked) {
        ctx.save();
        ctx.fillStyle = "#56e8ff";
        ctx.shadowColor = "#56e8ff";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(cx + e.facing * 8, e.y + 18, 2.6, 0, Math.PI * 2);
        ctx.arc(cx + e.facing * 14, e.y + 18, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Tech Overwatch hovering Recon Drone Scanner Cone + Tactical Ally Overclock Uplink Beam!
      if (e.type === "overwatch") {
        const droneX = cx + e.facing * 18;
        const droneY = e.y - 8;
        if (e.supportBeamTimer > 0 && e.supportTargetId !== null) {
          const ally = state.enemies.find((o) => !o.dead && o.id === e.supportTargetId);
          if (ally) {
            const ax = ally.x + ally.w / 2;
            const ay = ally.y + ally.h * 0.4;
            ctx.save();
            ctx.strokeStyle = "rgba(86, 232, 255, 0.85)";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(droneX, droneY);
            ctx.lineTo(ax, ay);
            ctx.stroke();
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(droneX, droneY);
            ctx.lineTo(ax, ay);
            ctx.stroke();
            ctx.restore();
          }
        } else if (e.state === "chase") {
          // Sweeping cyan recon scanner cone from drone
          const sweep = Math.sin(state.time * 3.5) * 0.16;
          ctx.save();
          ctx.translate(droneX, droneY);
          ctx.scale(e.facing, 1);
          ctx.rotate(sweep);
          const grad = ctx.createLinearGradient(0, 0, 120, 45);
          grad.addColorStop(0, "rgba(86, 232, 255, 0.24)");
          grad.addColorStop(1, "rgba(86, 232, 255, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(130, 12);
          ctx.lineTo(118, 64);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      // Heavy Enforcer active frontal Energy Riot Shield shimmer OR Shield Bash energy ram barrier!
      if (e.type === "enforcer") {
        const isBash = e.attackKind === "shield_bash" && (e.state === "windup" || e.state === "attack");
        if (e.shieldBrokenTimer <= 0 && (e.state === "chase" || e.state === "windup" || isBash || e.shieldFlashTimer > 0)) {
          const sx = cx + e.facing * (isBash ? 38 : 32);
          const sy = e.y + e.h * 0.48;
          const alphaS = isBash ? 0.85 : e.shieldFlashTimer > 0 ? 0.75 : 0.26 + Math.sin(state.time * 7) * 0.06;
          ctx.save();
          ctx.globalAlpha = alphaS;
          ctx.strokeStyle = isBash ? "#d2fbff" : "#56e8ff";
          ctx.fillStyle = isBash ? "rgba(86, 232, 255, 0.38)" : "rgba(86, 232, 255, 0.22)";
          ctx.lineWidth = isBash ? 4.5 : e.shieldFlashTimer > 0 ? 4 : 2.2;
          if (isBash) {
            ctx.translate(cx + e.facing * 20, sy);
            ctx.scale(e.facing, 1);
            ctx.beginPath();
            ctx.arc(0, 0, 48, -Math.PI * 0.44, Math.PI * 0.44);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.roundRect(sx - 6, sy - 36, 12, 72, 6);
            ctx.fill();
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      if (e.state === "windup") {
        // Skill-accurate weapon glint, kinetic charge ring, or laser lock telegraph!
        if (e.type === "grunt" && e.attackKind === "sidearm_shot") {
          // Syndicate Grunt Sidearm red tactical laser sight!
          ctx.save();
          ctx.strokeStyle = "rgba(255, 72, 72, 0.72)";
          ctx.lineWidth = 2;
          ctx.setLineDash([7, 5]);
          ctx.beginPath();
          ctx.moveTo(cx + e.facing * 26, e.y + 30);
          ctx.lineTo(cx + e.facing * 260, e.y + 30);
          ctx.stroke();
          ctx.restore();
        } else if (e.type === "overwatch") {
          if (e.attackKind === "drone_shot") {
            // Recon Drone cyan target-lock beam aimed directly at player!
            const droneX = cx + e.facing * 18;
            const droneY = e.y - 8;
            ctx.save();
            ctx.strokeStyle = "rgba(86, 232, 255, 0.75)";
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 5]);
            ctx.beginPath();
            ctx.moveTo(droneX, droneY);
            ctx.lineTo(px, py);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.strokeStyle = "#56e8ff";
            ctx.beginPath();
            ctx.arc(px, py, 12 + Math.sin(state.time * 30) * 2.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          } else if (e.attackKind === "drone_buff") {
            // Wrist holo-pad cyan pulse ring
            ctx.save();
            ctx.strokeStyle = "#56e8ff";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(cx + e.facing * 18, e.y - 8, 15 + Math.sin(state.time * 28) * 4, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          } else {
            // SMG chest-height amber sight laser (duck underneath!)
            ctx.save();
            ctx.strokeStyle = "rgba(255, 168, 76, 0.72)";
            ctx.lineWidth = 2.2;
            ctx.setLineDash([6, 6]);
            ctx.beginPath();
            ctx.moveTo(cx + e.facing * 26, e.y + 30);
            ctx.lineTo(cx + e.facing * 280, e.y + 30);
            ctx.stroke();
            ctx.restore();
          }
        } else if (
          e.type === "ronin" ||
          e.type === "boss" ||
          e.type === "enforcer" ||
          e.type === "grunt" ||
          e.type === "cybershadow"
        ) {
          const glintX = cx + e.facing * (e.type === "boss" ? 36 : e.type === "enforcer" ? 30 : 22);
          const glintY = e.y - (e.type === "boss" ? 16 : e.type === "enforcer" ? 14 : 10);
          const glintR = (e.type === "boss" ? 20 : e.type === "enforcer" ? 18 : 13) + Math.sin(state.time * 48) * 4;
          const glintCol =
            e.type === "enforcer" && e.attackKind === "shield_bash"
              ? "#56e8ff"
              : e.type === "boss" || e.type === "enforcer" || e.type === "grunt"
              ? "#ffe17d"
              : e.type === "cybershadow"
              ? "#56e8ff"
              : "#ff5247";
          drawBladeGlint(glintX, glintY, glintR, glintCol);
        }

        const pulse = 1 + Math.sin(state.time * 45) * 0.2;
        ctx.save();
        ctx.translate(cx, e.y - (e.type === "boss" ? 36 : e.type === "enforcer" ? 30 : 24));
        ctx.scale(pulse, pulse);
        ctx.fillStyle =
          e.type === "cybershadow" || e.type === "overwatch" || (e.type === "enforcer" && e.attackKind === "shield_bash")
            ? "#56e8ff"
            : "#ff2e2e";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 3;
        ctx.font = "900 22px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.strokeText("!", 0, 0);
        ctx.fillText("!", 0, 0);
        ctx.restore();
      }

      if (e.type !== "boss" && (e.hp < e.maxHp || e.type === "enforcer")) {
        const bw = e.type === "enforcer" ? 66 : 46;
        const bx = cx - bw / 2;
        const by = e.y - (e.type === "enforcer" ? 16 : 12);
        ctx.fillStyle = "#111622";
        ctx.fillRect(bx - 1.5, by - 1.5, bw + 3, 8);
        ctx.fillStyle = "#3a4252";
        ctx.fillRect(bx, by, bw, 5);
        ctx.fillStyle = e.type === "enforcer" ? (e.shieldBrokenTimer > 0 ? "#ff5247" : "#f5b841") : "#e62e2d";
        ctx.fillRect(bx, by, bw * Math.max(0, e.hp / e.maxHp), 5);
      }
    }
  }

  function drawSlashArcs() {
    for (let i = 0; i < state.slashArcs.length; i++) {
      const sa = state.slashArcs[i];
      const t = sa.life / sa.maxLife;
      ctx.save();
      ctx.translate(sa.x, sa.y);
      ctx.globalAlpha = Math.min(1, t * 1.45);
      ctx.lineCap = "round";

      if (sa.style === "ring") {
        // 360° Cyclone Spin / Blossom Whirlwind vortex!
        const spin = (1 - t) * Math.PI * 3 * sa.facing;
        ctx.rotate(spin);
        ctx.strokeStyle = sa.color;
        ctx.lineWidth = 14 * t;
        ctx.beginPath();
        ctx.arc(0, 0, sa.radius * (0.85 + (1 - t) * 0.2), 0, Math.PI * 1.65);
        ctx.stroke();

        ctx.strokeStyle = "#ffe17d";
        ctx.lineWidth = 7 * t;
        ctx.beginPath();
        ctx.arc(0, 0, sa.radius * 0.72, Math.PI * 0.4, Math.PI * 1.9);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3.5 * t;
        ctx.beginPath();
        ctx.arc(0, 0, sa.radius * 0.92, 0.2, Math.PI * 1.45);
        ctx.stroke();
      } else if (sa.style === "cross") {
        // Twin Fan Flurry intersecting X-crescents!
        ctx.scale(sa.facing, 1);
        [-0.45, 0.45].forEach((tilt, idx) => {
          ctx.save();
          ctx.rotate(tilt);
          ctx.strokeStyle = idx === 0 ? sa.color : "#ffe17d";
          ctx.lineWidth = 12 * t;
          ctx.beginPath();
          ctx.arc(-16, 0, sa.radius, -Math.PI * 0.36, Math.PI * 0.36);
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 4.5 * t;
          ctx.beginPath();
          ctx.arc(-14, 0, sa.radius + 2, -Math.PI * 0.3, Math.PI * 0.3);
          ctx.stroke();
          ctx.restore();
        });
      } else if (sa.style === "spiral") {
        // Phoenix Uppercut rising flame helix!
        ctx.scale(sa.facing, 1);
        ctx.strokeStyle = sa.color;
        ctx.lineWidth = 15 * t;
        ctx.beginPath();
        ctx.arc(-10, 12, sa.radius, -Math.PI * 0.85, Math.PI * 0.15);
        ctx.stroke();
        ctx.strokeStyle = "#ffe17d";
        ctx.lineWidth = 8 * t;
        ctx.beginPath();
        ctx.arc(-6, -4, sa.radius * 0.82, -Math.PI * 0.75, Math.PI * 0.1);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 4 * t;
        ctx.beginPath();
        ctx.arc(-4, -10, sa.radius * 0.65, -Math.PI * 0.65, 0);
        ctx.stroke();
      } else {
        // Classic horizontal / overhead / Tempest crescent arc
        ctx.scale(sa.facing, sa.step === 2 ? -1 : 1);
        ctx.strokeStyle = sa.color;
        ctx.lineWidth = (sa.step >= 5 ? 20 : sa.step === 3 ? 16 : 11) * t;
        ctx.beginPath();
        ctx.arc(-18, 0, sa.radius, -Math.PI * 0.44, Math.PI * 0.44);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = (sa.step >= 5 ? 9 : sa.step === 3 ? 7 : 4.5) * t;
        ctx.beginPath();
        ctx.arc(-15, 0, sa.radius + 2, -Math.PI * 0.38, Math.PI * 0.38);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawProjectiles() {
    for (let i = 0; i < state.projectiles.length; i++) {
      const pr = state.projectiles[i];
      ctx.save();
      ctx.translate(pr.x, pr.y);

      if (pr.kind === "fan") {
        ctx.strokeStyle = "rgba(255, 93, 85, 0.65)";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-Math.sign(pr.vx) * 42, 0);
        ctx.stroke();

        ctx.rotate(pr.rot);
        ctx.fillStyle = "#e62e2d";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 18, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "#ffd29d";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 13.5, -Math.PI * 0.38, Math.PI * 0.38);
        ctx.stroke();

        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 1.4;
        for (let a = -0.32; a <= 0.33; a += 0.16) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a * Math.PI) * 17, Math.sin(a * Math.PI) * 17);
          ctx.stroke();
        }
        ctx.fillStyle = "#ffe17d";
        ctx.beginPath();
        ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (pr.kind === "shuriken") {
        ctx.strokeStyle = "rgba(86, 232, 255, 0.5)";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-Math.sign(pr.vx) * 34, 0);
        ctx.stroke();

        ctx.rotate(pr.rot);
        ctx.fillStyle = "#e6eef9";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const r = k % 2 === 0 ? 13 : 4.5;
          const a = (k * Math.PI) / 4;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#18b8d6";
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (pr.kind === "bullet") {
        // Syndicate Grunt Tactical Sidearm tracer round
        const ang = Math.atan2(pr.vy, pr.vx);
        ctx.rotate(ang);
        ctx.strokeStyle = pr.parried ? "rgba(86, 232, 255, 0.85)" : "rgba(255, 196, 72, 0.78)";
        ctx.lineWidth = 4.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(7, 0);
        ctx.lineTo(-22, 0);
        ctx.stroke();

        ctx.fillStyle = pr.parried ? "#56e8ff" : "#fff5c2";
        ctx.beginPath();
        ctx.ellipse(5, 0, 5.5, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (pr.kind === "laser") {
        // Tech Overwatch SMG plasma bolt
        const ang = Math.atan2(pr.vy, pr.vx);
        ctx.rotate(ang);
        ctx.strokeStyle = pr.parried ? "rgba(86, 232, 255, 0.85)" : "rgba(255, 165, 66, 0.78)";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(10, 0);
        ctx.lineTo(-28, 0);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(11, 0);
        ctx.lineTo(-14, 0);
        ctx.stroke();
      } else if (pr.kind === "drone_bolt") {
        // Tech Overwatch Recon Drone cyan plasma orb
        const ang = Math.atan2(pr.vy, pr.vx);
        ctx.rotate(ang);
        ctx.strokeStyle = pr.parried ? "rgba(255, 225, 125, 0.8)" : "rgba(86, 232, 255, 0.75)";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-26, 0);
        ctx.stroke();

        ctx.fillStyle = pr.parried ? "#ffe17d" : "#56e8ff";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(2, -1, 3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const ang = Math.atan2(pr.vy, pr.vx);
        ctx.rotate(ang);
        ctx.strokeStyle = pr.parried ? "rgba(86, 232, 255, 0.7)" : "rgba(255, 77, 77, 0.65)";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-4, 0);
        ctx.lineTo(-34, 0);
        ctx.stroke();

        ctx.fillStyle = pr.parried ? "#56e8ff" : "#e5ecf7";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.lineTo(-3, -5.5);
        ctx.lineTo(-8, 0);
        ctx.lineTo(-3, 5.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = pr.parried ? "#ffd29d" : "#e62e2d";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-11, 0, 3.2, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawShockwaves() {
    for (let i = 0; i < state.shockwaves.length; i++) {
      const sw = state.shockwaves[i];
      const isCyan = sw.color === "cyan";
      ctx.save();
      ctx.translate(sw.x, sw.y);
      ctx.scale(Math.sign(sw.vx) || 1, 1);

      if (isCyan) {
        ctx.fillStyle = "#18b8d6";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-16, 0);
        ctx.quadraticCurveTo(10, -sw.h * 1.24, 22, -4);
        ctx.quadraticCurveTo(10, -sw.h * 0.42, 16, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#d9fbff";
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.quadraticCurveTo(9, -sw.h * 0.85, 16, -2);
        ctx.quadraticCurveTo(7, -sw.h * 0.35, 10, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = "#ff5d38";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.quadraticCurveTo(6, -sw.h * 1.15, 18, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffe08a";
        ctx.beginPath();
        ctx.moveTo(-9, 0);
        ctx.quadraticCurveTo(4, -sw.h * 0.65, 10, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawPickups() {
    const visL = state.camX - 800;
    const visR = state.camX + 800;
    for (let i = 0; i < state.pickups.length; i++) {
      const pk = state.pickups[i];
      if (pk.x < visL || pk.x > visR) continue;
      const by = pk.y + Math.sin(pk.bob) * 5;
      ctx.save();
      ctx.translate(pk.x, by);
      ctx.fillStyle = pk.kind === "heart" ? "rgba(230, 46, 45, 0.25)" : "rgba(24, 184, 214, 0.25)";
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();

      if (pk.kind === "heart") {
        ctx.fillStyle = "#e62e2d";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, 9);
        ctx.bezierCurveTo(-12, 1, -12, -10, -5, -10);
        ctx.bezierCurveTo(-1, -10, 0, -6, 0, -6);
        ctx.bezierCurveTo(0, -6, 1, -10, 5, -10);
        ctx.bezierCurveTo(12, -10, 12, 1, 0, 9);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = "#22c7e5";
        ctx.strokeStyle = "#111622";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(2, -11);
        ctx.lineTo(-8, 2);
        ctx.lineTo(-1, 2);
        ctx.lineTo(-3, 11);
        ctx.lineTo(8, -2);
        ctx.lineTo(1, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawParticles() {
    for (let i = 0; i < state.particles.length; i++) {
      const pt = state.particles[i];
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawFloatTexts() {
    for (let i = 0; i < state.floatTexts.length; i++) {
      const ft = state.floatTexts[i];
      ctx.save();
      ctx.globalAlpha = Math.min(1, (ft.life / ft.maxLife) * 1.6);
      ctx.font = `900 italic ${ft.size}px system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#111622";
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // Flow Control (Start / Pause / Stage Select / Stage Clear / Game Over)
  // --------------------------------------------------------------------------
  function computeStageRank(cleared) {
    const hpPct = Math.round((state.player.hp / state.player.maxHp) * 100);
    if (!cleared) return state.score >= 3000 ? "B" : "C";
    if (hpPct >= 65 && (state.maxCombo >= 8 || state.parries >= 2 || state.score >= 6000)) return "S";
    if (hpPct >= 35 || state.score >= 4200) return "A";
    return "B";
  }

  let splashDismissing = false;

  function dismissSplashScreen() {
    if (splashDismissing || !overlaySplash || overlaySplash.classList.contains("hidden")) return;
    splashDismissing = true;
    SFX.ensure();
    SFX.slash(2);
    SFX.blip();
    overlaySplash.classList.add("fading-out");
    setTimeout(() => {
      overlaySplash.classList.add("hidden");
      overlaySplash.classList.remove("fading-out");
      splashDismissing = false;
      openCharacterSelect();
    }, 220);
  }

  function startStage(stageIdx) {
    SFX.ensure();
    selectedStageIndex = Math.max(0, Math.min(STAGES.length - 1, stageIdx));
    currentStage = STAGES[selectedStageIndex];
    applyFighterChrome();
    state = createFreshState(currentStage, currentFighter);

    if (overlaySplash) overlaySplash.classList.add("hidden");
    if (overlayCharacter) overlayCharacter.classList.add("hidden");
    overlayTitle.classList.add("hidden");
    overlayPause.classList.add("hidden");
    overlayStageClear.classList.add("hidden");
    overlayGameOver.classList.add("hidden");
    goIndicatorEl.classList.remove("visible");

    pauseStageLabelEl.textContent = `${currentFighter.name} • Chapter ${currentStage.num}`;
    updateWaveBadgeText();
    syncHUD();

    const beginChapter = () => {
      mode = "playing";
      showBanner(`CHAPTER ${currentStage.num}`, currentStage.fullName.toUpperCase(), 2.0);
      goIndicatorEl.classList.add("visible");
    };

    if (currentStage.introDialogue) {
      playDialogue(currentStage.introDialogue(currentFighter), beginChapter);
    } else {
      beginChapter();
    }
  }

  function openCharacterSelect() {
    mode = "title";
    bossHudEl.classList.remove("visible");
    waveBannerEl.classList.remove("show");
    goIndicatorEl.classList.remove("visible");
    dialogueOverlay.classList.add("hidden");
    overlayPause.classList.add("hidden");
    overlayStageClear.classList.add("hidden");
    overlayGameOver.classList.add("hidden");
    overlayTitle.classList.add("hidden");
    if (overlaySplash) overlaySplash.classList.add("hidden");
    if (overlayCharacter) overlayCharacter.classList.remove("hidden");
    state = createFreshState(STAGES[selectedStageIndex], currentFighter);
    renderFighterSelector();
    renderStageSelector();
    renderCharacterScreen();
  }

  function openStageSelect() {
    mode = "title";
    bossHudEl.classList.remove("visible");
    waveBannerEl.classList.remove("show");
    goIndicatorEl.classList.remove("visible");
    dialogueOverlay.classList.add("hidden");
    overlayPause.classList.add("hidden");
    overlayStageClear.classList.add("hidden");
    overlayGameOver.classList.add("hidden");
    if (overlaySplash) overlaySplash.classList.add("hidden");
    if (overlayCharacter) overlayCharacter.classList.add("hidden");
    overlayTitle.classList.remove("hidden");
    state = createFreshState(STAGES[selectedStageIndex], currentFighter);
    renderFighterSelector();
    renderStageSelector();
  }

  function togglePause() {
    if (mode === "playing") {
      mode = "paused";
      hideCommsToast();
      pauseStageLabelEl.textContent = `${state.fighter.name} • Chapter ${state.stage.num}`;
      overlayPause.classList.remove("hidden");
    } else if (mode === "paused") {
      mode = "playing";
      overlayPause.classList.add("hidden");
    }
  }

  function triggerStageClear() {
    mode = "stageclear";
    hideCommsToast();
    goIndicatorEl.classList.remove("visible");
    const st = state.stage;
    const rank = computeStageRank(true);
    saveStageResult(st.id, state.score, rank, true);

    const hasNext = st.index + 1 < STAGES.length;
    const hpPct = Math.round((state.player.hp / state.player.maxHp) * 100);

    scKickerEl.textContent = hasNext ? `Chapter ${st.num} Complete` : "Storyline Complete • Skyline Master";
    scTitleEl.innerHTML = hasNext
      ? `${st.name} <span class="accent">Cleared!</span>`
      : `Syndicate <span class="accent">Defeated!</span>`;
    scScoreEl.textContent = state.score.toLocaleString();
    scKillsEl.textContent = String(state.kills);
    scComboEl.textContent = `${state.maxCombo}x`;
    scRankEl.textContent = rank;
    scRankDescEl.textContent = `${state.fighter.name} • Parries: ${state.parries} • HP: ${hpPct}%`;

    if (hasNext) {
      const nextSt = STAGES[st.index + 1];
      btnNextStage.textContent = `Continue → Chapter ${nextSt.num}: ${nextSt.name}`;
    } else {
      btnNextStage.textContent = "Play Story Again (Chapter 1)";
    }

    overlayStageClear.classList.remove("hidden");
  }

  function triggerGameOver() {
    mode = "gameover";
    hideCommsToast();
    goIndicatorEl.classList.remove("visible");
    const st = state.stage;
    const rank = computeStageRank(false);
    saveStageResult(st.id, state.score, rank, false);

    goStageLabelEl.textContent = `${state.fighter.name} • Chapter ${st.num}: ${st.name}`;
    goScoreEl.textContent = state.score.toLocaleString();
    goWaveEl.textContent = `Z${Math.min(st.zones.length, state.zoneIndex + 1)}/${st.zones.length}`;
    goKillsEl.textContent = String(state.kills);
    goRankDescEl.textContent = `Max Combo: ${state.maxCombo}x • Parries: ${state.parries}`;
    goRankEl.textContent = rank;

    overlayGameOver.classList.remove("hidden");
  }

  // --------------------------------------------------------------------------
  // Controls: Keyboard + Multi-Touch Mobile D-Pad & Action Buttons
  // --------------------------------------------------------------------------
  function setupKeyboard() {
    window.addEventListener("keydown", (e) => {
      if (e.repeat && ["Space", "KeyW", "ArrowUp", "KeyJ", "KeyZ", "KeyK", "KeyX", "KeyL", "ShiftLeft", "ShiftRight", "KeyT"].includes(e.code)) {
        return;
      }
      if (mode === "dialogue") {
        if (e.code === "Space" || e.code === "Enter" || e.code === "KeyJ") {
          e.preventDefault();
          showNextDialogueLine();
        } else if (e.code === "Escape") {
          closeDialogue();
        }
        return;
      }
      if (e.code === "KeyT" && mode === "playing") {
        e.preventDefault();
        SFX.ensure();
        openPartnerCommsCall();
        return;
      }
      if (e.code === "Escape" || e.code === "KeyP") {
        if (mode === "playing" || mode === "paused") togglePause();
        return;
      }
      if (mode === "title") {
        if (overlaySplash && !overlaySplash.classList.contains("hidden")) {
          if (!e.metaKey && !e.ctrlKey && !e.altKey) {
            e.preventDefault();
            dismissSplashScreen();
          }
          return;
        }
        if (overlayCharacter && !overlayCharacter.classList.contains("hidden")) {
          if (e.code === "ArrowLeft" || e.code === "KeyA") {
            e.preventDefault();
            selectFighter((selectedFighterIndex + FIGHTERS.length - 1) % FIGHTERS.length);
            return;
          }
          if (e.code === "ArrowRight" || e.code === "KeyD") {
            e.preventDefault();
            selectFighter((selectedFighterIndex + 1) % FIGHTERS.length);
            return;
          }
        }
        if (e.code === "Enter" || e.code === "Space") {
          e.preventDefault();
          startStage(selectedStageIndex);
          return;
        }
      }
      if (mode === "stageclear" && (e.code === "Enter" || e.code === "Space")) {
        e.preventDefault();
        const nextIdx = selectedStageIndex + 1 < STAGES.length ? selectedStageIndex + 1 : 0;
        startStage(nextIdx);
        return;
      }
      if (mode === "gameover" && (e.code === "Enter" || e.code === "Space")) {
        e.preventDefault();
        startStage(selectedStageIndex);
        return;
      }

      switch (e.code) {
        case "ArrowLeft":
        case "KeyA":
          input.left = true;
          break;
        case "ArrowRight":
        case "KeyD":
          input.right = true;
          break;
        case "ArrowDown":
        case "KeyS":
          input.down = true;
          break;
        case "ArrowUp":
        case "KeyW":
          e.preventDefault();
          if (!input.up) input.jumpBuffer = 0.13;
          input.up = true;
          break;
        case "Space":
          e.preventDefault();
          input.jumpBuffer = 0.13;
          break;
        case "KeyJ":
        case "KeyZ":
          input.slashBuffer = 0.13;
          break;
        case "KeyK":
        case "KeyX":
          input.starBuffer = 0.13;
          break;
        case "KeyL":
        case "ShiftLeft":
        case "ShiftRight":
          input.dashBuffer = 0.13;
          break;
        case "KeyE":
        case "KeyC":
        case "KeyU":
          if (!input.block) input.blockJustPressed = true;
          input.block = true;
          break;
      }
    });

    window.addEventListener("keyup", (e) => {
      switch (e.code) {
        case "ArrowLeft":
        case "KeyA":
          input.left = false;
          break;
        case "ArrowRight":
        case "KeyD":
          input.right = false;
          break;
        case "ArrowUp":
        case "KeyW":
          input.up = false;
          break;
        case "ArrowDown":
        case "KeyS":
          input.down = false;
          break;
        case "KeyE":
        case "KeyC":
        case "KeyU":
          input.block = false;
          break;
      }
    });
  }

  let touchUserOverride = null;
  let touchVisible = false;

  function applyTouchVisibility() {
    if (touchUserOverride !== null) {
      touchVisible = touchUserOverride;
    } else {
      touchVisible =
        window.innerWidth < 900 ||
        (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    }
    touchControlsEl.classList.toggle("hidden-controls", !touchVisible);
    kbHintEl.classList.toggle("show-hint", !touchVisible);
  }

  function setupTouchControls() {
    applyTouchVisibility();

    btnTouchToggle.addEventListener("click", () => {
      touchUserOverride = !touchVisible;
      applyTouchVisibility();
    });

    let dpadPointerId = null;
    function updateDpadFromPoint(clientX, clientY) {
      const rect = dpadZone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dead = Math.min(rect.width, rect.height) * 0.14;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      const prevUp = input.up;
      input.left = dx < -dead && absX >= absY * 0.45;
      input.right = dx > dead && absX >= absY * 0.45;
      input.up = dy < -dead && absY >= absX * 0.45;
      input.down = dy > dead && absY >= absX * 0.45;

      // Fresh Up press on the 4-way pad triggers Jump cleanly (while holding Up enables Up-Specials!)
      if (input.up && !prevUp) {
        input.jumpBuffer = 0.14;
      }

      btnLeft.classList.toggle("pressed", input.left);
      btnRight.classList.toggle("pressed", input.right);
      if (btnUp) btnUp.classList.toggle("pressed", input.up);
      if (btnDown) btnDown.classList.toggle("pressed", input.down);
    }
    function clearDpad() {
      dpadPointerId = null;
      input.left = false;
      input.right = false;
      input.up = false;
      input.down = false;
      btnLeft.classList.remove("pressed");
      btnRight.classList.remove("pressed");
      if (btnUp) btnUp.classList.remove("pressed");
      if (btnDown) btnDown.classList.remove("pressed");
    }

    dpadZone.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      SFX.ensure();
      dpadPointerId = e.pointerId;
      try {
        dpadZone.setPointerCapture(e.pointerId);
      } catch (_) {}
      updateDpadFromPoint(e.clientX, e.clientY);
    });
    dpadZone.addEventListener("pointermove", (e) => {
      if (e.pointerId !== dpadPointerId) return;
      e.preventDefault();
      updateDpadFromPoint(e.clientX, e.clientY);
    });
    dpadZone.addEventListener("pointerup", (e) => {
      if (e.pointerId === dpadPointerId) clearDpad();
    });
    dpadZone.addEventListener("pointercancel", (e) => {
      if (e.pointerId === dpadPointerId) clearDpad();
    });

    function bindActionBtn(el, onPress) {
      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        SFX.ensure();
        el.classList.add("pressed");
        onPress();
      });
      const release = () => el.classList.remove("pressed");
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);
      el.addEventListener("pointerleave", release);
    }

    bindActionBtn(btnJump, () => { input.jumpBuffer = 0.14; });
    bindActionBtn(btnSlash, () => { input.slashBuffer = 0.14; });
    bindActionBtn(btnStar, () => { input.starBuffer = 0.14; });
    bindActionBtn(btnDash, () => { input.dashBuffer = 0.14; });

    // Hold-to-Block button with pointer capture for reliable mobile release
    if (btnBlock) {
      let blockPointerId = null;
      const releaseBlock = () => {
        blockPointerId = null;
        input.block = false;
        btnBlock.classList.remove("pressed");
      };
      btnBlock.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        SFX.ensure();
        blockPointerId = e.pointerId;
        try {
          btnBlock.setPointerCapture(e.pointerId);
        } catch (_) {}
        btnBlock.classList.add("pressed");
        if (!input.block) input.blockJustPressed = true;
        input.block = true;
      });
      btnBlock.addEventListener("pointerup", (e) => {
        if (blockPointerId === null || e.pointerId === blockPointerId) releaseBlock();
      });
      btnBlock.addEventListener("pointercancel", (e) => {
        if (blockPointerId === null || e.pointerId === blockPointerId) releaseBlock();
      });
      btnBlock.addEventListener("lostpointercapture", releaseBlock);
    }
  }

  // --------------------------------------------------------------------------
  // Viewport Resize & Main Loop
  // --------------------------------------------------------------------------
  function handleResize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    applyTouchVisibility();
    if (state) updateWaveBadgeText();
  }

  let lastTs = 0;
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;

    if (mode === "title" || mode === "dialogue") {
      state.time += dt;
      updateParticlesAndFX(dt);
    } else {
      update(dt);
    }
    render();
    requestAnimationFrame(loop);
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------
  if (overlaySplash) {
    overlaySplash.addEventListener("click", (e) => {
      e.preventDefault();
      dismissSplashScreen();
    });
  }
  btnStart.addEventListener("click", () => startStage(selectedStageIndex));
  if (btnCharPlay) btnCharPlay.addEventListener("click", () => startStage(selectedStageIndex));
  if (btnCharToStages) btnCharToStages.addEventListener("click", () => { SFX.ensure(); SFX.blip(); openStageSelect(); });
  if (tabCharStages) tabCharStages.addEventListener("click", () => { SFX.ensure(); SFX.blip(); openStageSelect(); });
  if (tabStagesFighters) tabStagesFighters.addEventListener("click", () => { SFX.ensure(); SFX.blip(); openCharacterSelect(); });
  if (btnOpenCharScreen) btnOpenCharScreen.addEventListener("click", () => { SFX.ensure(); SFX.blip(); openCharacterSelect(); });
  if (btnFightersPause) btnFightersPause.addEventListener("click", () => { SFX.ensure(); SFX.blip(); openCharacterSelect(); });
  if (tabCharFighters) tabCharFighters.addEventListener("click", () => openCharacterSelect());
  if (tabStagesChapters) tabStagesChapters.addEventListener("click", () => openStageSelect());

  btnRetry.addEventListener("click", () => startStage(selectedStageIndex));
  btnResume.addEventListener("click", togglePause);
  btnRestartPause.addEventListener("click", () => startStage(selectedStageIndex));
  btnStagesPause.addEventListener("click", openStageSelect);
  btnStagesClear.addEventListener("click", openStageSelect);
  btnStagesGameOver.addEventListener("click", openStageSelect);
  btnReplayClear.addEventListener("click", () => startStage(selectedStageIndex));
  btnNextStage.addEventListener("click", () => {
    const nextIdx = selectedStageIndex + 1 < STAGES.length ? selectedStageIndex + 1 : 0;
    startStage(nextIdx);
  });
  btnPause.addEventListener("click", () => {
    if (mode === "playing" || mode === "paused") togglePause();
  });
  btnMute.addEventListener("click", () => {
    SFX.muted = !SFX.muted;
    iconSoundOn.style.display = SFX.muted ? "none" : "block";
    iconSoundOff.style.display = SFX.muted ? "block" : "none";
  });

  window.addEventListener("resize", handleResize);
  window.addEventListener("blur", () => {
    input.left = false;
    input.right = false;
    input.down = false;
    input.block = false;
    input.blockJustPressed = false;
    if (btnBlock) {
      btnBlock.classList.remove("pressed");
      btnBlock.classList.remove("blocking");
    }
    if (mode === "playing") togglePause();
  });

  loadAssets();
  loadProgress();
  loadSelectedFighter();
  state = createFreshState(STAGES[0], currentFighter);
  renderFighterSelector();
  renderStageSelector();
  renderCharacterScreen();
  handleResize();
  setupKeyboard();
  setupTouchControls();
  syncHUD();
  requestAnimationFrame(loop);
})();
