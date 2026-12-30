# Shadow Suit: Rooftop Blade

A 4-stage, 2-character 2D mobile-first ninja action platformer featuring cel-shaded graphic-novel art, unique multi-tier boards with interactive stage mechanics, multi-touch mobile controls, keyboard support, katana & war-fan combo combat, kunai parrying, Shadow/Blaze Dash, and escalating Oni Shogun boss fights.

## Playable Ninjas

| Character | Weapon | Max HP | Melee Style | Ranged (`K` / Touch) | Dash (`Shift` / Dash) |
| --- | --- | --- | --- | --- | --- |
| **M.Wilder** | Katana & Shuriken | 100 | Fast 3-hit cyan katana combo | 4-point steel Shuriken (16 Chi) | **Shadow Cut** (cyan afterimages, 34 dmg) |
| **Valeena** | Blossom War Fan | 115 | 5-hit War Fan chain, 360° Cyclone Spin, Crimson Tempest Flame Wave, Phoenix Uppercut & Meteor Dive | **Spinning War Fan** (18 Chi, pierces 1) / **3x Blossom Fan Volley** (Slash → Fan) | **Blaze Cut** (crimson afterimages, 38 dmg) |

### Valeena's Attack Combos
- **5-Hit Ground Chain (`Slash ×5` / `J ×5`)**: *Blossom Sweep* → *Rising Crescent* (lifts foes) → *Twin Fan Flurry* (double-hit X-slash) → *Cyclone Spin* (360° front & back vortex) → **Crimson Tempest** (52 dmg finisher + launches a piercing Crimson Flame Wave!)
- **Phoenix Uppercut (`Dash → Slash` / `Shift → J`)**: Cancels Blaze Dash straight into a rising crimson-gold flame uppercut (`46` dmg) that launches Valeena and enemies into aerial juggle height.
- **3-Hit Aerial Combo & Meteor Dive (`Jump + Slash ×3` or `Down + Slash` mid-air)**: *Sky Fan Sweep* → *Blossom Whirlwind* (360° mid-air spin) → **Meteor Dive & Meteor Slam** (fiery dive-bomb dealing `44` AoE damage + twin crimson ground shockwaves on landing).
- **Blossom Fan Volley (`Slash → Fan` / `J → K`)**: Cancels any melee hit into a 3-fan spread of spinning piercing crimson War Fans.

## 4-Chapter Storyline & Side-Scrolling Boards

Each chapter is a **3,600–4,200px long side-scrolling run** divided into **4 sequential story zones** with checkpoint signposts, placed mid-stage Heart/Chi pickups, pulsing `GO ▶` advance prompts, a live stage progress bar, and character-specific graphic-novel dialogue cutscenes for **M.Wilder** and **Valeena**.

| Chapter | Board | Length & Zones | Boss | Signature Story & Board Mechanics |
| --- | --- | --- | --- | --- |
| **Chapter 1** | **Dusk Rooftop** (*Ambush at Sundown*) | 3,600px • 4 Zones | Oni Shogun | Penthouse Terrace → Skywalk Crossing → Water-Tower Ridge → East Helipad Boss Deck |
| **Chapter 2** | **Neon Subway** (*Midnight Express*) | 3,900px • 4 Zones | Cyber Oni Captain | West Rail Yard → High-Voltage Viaduct (**4 Steam Boost Vents** & **4 Live Rail Coils**) → Signal Gantry → Depot Boss |
| **Chapter 3** | **Crimson Pagoda** (*Moonlit Shrine*) | 3,800px • 4 Zones | Crimson Shogun | Outer Lantern Gate → Twin Torii Courtyard (**4 Wall-Jump Torii Pillars**, swaying lanterns & petals) → Upper Shrine → Sanctum Boss |
| **Chapter 4** | **Storm Citadel** (*Crown of Thunder*) | 4,200px • 4 Zones | Grand Shogun Overlord | Storm Approach → Thunder Gauntlet (**Telegraphed Storm Lightning Strikes** & pouring rain) → Command Gantry → Summit `H` Helipad Finale |

Per-stage clear status, best scores, and Shinobi Ranks (`S` / `A` / `B` / `C`) are saved automatically in `localStorage`.

## Project Structure

- `index.html` — Game shell, Stage Select board grid, HUD, Stage Clear / Pause / Game Over overlays, and mobile touch controls
- `styles.css` — Graphic-novel styling, stage cards, comic ink outlines, and narrow-viewport responsive layout
- `game.js` — 60fps HTML5 Canvas multi-stage engine, physics, board hazards, enemy/boss AI, VFX, and procedural Web Audio SFX
- `assets/` — Custom transparent character sprites, Syndicate enemies, hero portrait/title artwork, and 4 unique cel-shaded stage backdrops (`.webp` / `.png`)

## Controls

| Action | Mobile Touch | Keyboard |
| --- | --- | --- |
| Move Left / Right | Sliding D-Pad (`<` / `>`) | `A` / `D` or `←` / `→` |
| Jump / Double-Jump / Wall-Jump | `JUMP` button | `W` / `↑` / `Space` |
| Drop Through Platform | — | `S` / `↓` + `Space` |
| Katana / War Fan Slash & Combos | `SLASH` button | `J` / `Z` |
| Throw Shuriken / War Fan | `STAR` / `FAN` button | `K` / `X` |
| **Block & Perfect Parry** | Hold **`BLOCK`** button (tap right on impact to Parry!) | `E` / `C` / `U` |
| Shadow / Blaze Dash (28 Chi, invincible) | `DASH` button | `L` / `Shift` |
| Pause / Switch Stage | Top-right Pause icon | `P` / `Esc` |

## Running Locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` in your browser or mobile device.
