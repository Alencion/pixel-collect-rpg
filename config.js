// PROTOTYPE - NOT FOR PRODUCTION
// Question: none (brought in, not built to answer one)
// Date: 2026-12-17
// Every tuning value of 픽셀 수집 RPG, read live through tune.<name>. The defaults are the values
// the game came in with (baseline/rpg). Chapter strength (TUNE.chP, index.html) stays in the code:
// it is a list of nine, not one slider.
window.CONFIG = {
  time_limit: { value: 120, min: 30, max: 300, step: 10 }, // seconds before a battle is lost
  star_time: { value: 20, min: 5, max: 120, step: 1 },     // seconds for the third star
  walk_speed: { value: 110, min: 40, max: 300, step: 5 },   // battle walking speed of every unit (px per second; was 150)
  boss_hp: { value: 2.2, min: 1, max: 5, step: 0.1 },      // boss HP multiplier
  boss_atk: { value: 1.5, min: 1, max: 3, step: 0.1 },     // boss attack multiplier
  pity: { value: 70, min: 10, max: 200, step: 1 },         // summons until the banner's goal is certain
  unit_body: { value: 0.65, min: 0.3, max: 1.2, step: 0.05 }, // same-side spacing box: 1 = old size, lower = units may overlap more
  unit_size: { value: 0.75, min: 0.4, max: 1.2, step: 0.05 }, // battle sprite size multiplier (1 = original 2.8x)
  lv_cost_start: { value: 92, min: 1, max: 1000, step: 1 },                // gold for ★1 Lv.1→2 (geometric curve start)
  lv_cost_end: { value: 1000000, min: 10000, max: 10000000, step: 10000 },  // gold for ★1 Lv.199→200 (geometric curve end)
  lv_cost_star_mul: { value: 1.25, min: 1, max: 3, step: 0.05 },           // cost multiplier ★1→★2 and ★2→★3
  lv_cost_mul_4: { value: 1, min: 1, max: 5, step: 0.25 },                  // cost multiplier ★3→★4
  lv_cost_mul_5: { value: 1.25, min: 1, max: 5, step: 0.25 },                  // cost multiplier ★4→★5
  star1_atk: { value: 3, min: 0, max: 20, step: 0.5 },        // attack gained per level at ★1 (warrior; other classes by base-stat ratio)
  star1_def: { value: 1, min: 0, max: 10, step: 0.5 },        // defense gained per level at ★1
  star2_atk: { value: 4, min: 0, max: 20, step: 0.5 },        // ... at ★2
  star2_def: { value: 1.5, min: 0, max: 10, step: 0.5 },
  star3_atk: { value: 5, min: 0, max: 20, step: 0.5 },        // ... at ★3
  star3_def: { value: 2, min: 0, max: 10, step: 0.5 },
  star4_atk: { value: 6, min: 0, max: 20, step: 0.5 },        // ... at ★4
  star4_def: { value: 2.5, min: 0, max: 10, step: 0.5 },
  star5_atk: { value: 7, min: 0, max: 20, step: 0.5 },        // ... at ★5
  star5_def: { value: 3, min: 0, max: 10, step: 0.5 },
  stage_step_max: { value: 1.25, min: 1.05, max: 2, step: 0.01 }, // enemy strength may rise at most this much from one stage to the next in a chapter (kb/balance.md)
  boss_step: { value: 1.45, min: 1, max: 3, step: 0.05 }, // a boss stage is this many times the stage before it
  chapter_start: { value: 0.5, min: 0.2, max: 1, step: 0.05 }, // a chapter's first stage is this many times the previous boss
  boss_str_1: { value: 4800, min: 500, max: 200000, step: 100 }, // chapter 1 boss strength (sqrt of total HP x total attack per second), set from the growth-limit table in kb/balance.md
  boss_str_2: { value: 11600, min: 500, max: 200000, step: 100 }, // chapter 2 boss strength (sqrt of total HP x total attack per second), set from the growth-limit table in kb/balance.md
  boss_str_3: { value: 21700, min: 500, max: 200000, step: 100 }, // chapter 3 boss strength (sqrt of total HP x total attack per second), set from the growth-limit table in kb/balance.md
  boss_str_4: { value: 32500, min: 500, max: 200000, step: 100 }, // chapter 4 boss strength (sqrt of total HP x total attack per second), set from the growth-limit table in kb/balance.md
  boss_str_5: { value: 36500, min: 500, max: 200000, step: 100 }, // chapter 5 boss strength (sqrt of total HP x total attack per second), set from the growth-limit table in kb/balance.md
  boss_str_6: { value: 36700, min: 500, max: 200000, step: 100 }, // chapter 6 boss strength (sqrt of total HP x total attack per second), set from the growth-limit table in kb/balance.md
  boss_str_7: { value: 43800, min: 500, max: 200000, step: 100 }, // chapter 7 boss strength (sqrt of total HP x total attack per second), set from the growth-limit table in kb/balance.md
  boss_str_8: { value: 48500, min: 500, max: 200000, step: 100 }, // chapter 8 boss strength (sqrt of total HP x total attack per second), set from the growth-limit table in kb/balance.md
  ch9_first: { value: 46400, min: 1000, max: 300000, step: 100 }, // stage 9-1 strength: above what a no-gear star-5 Lv.200 party can beat
  promo_lv_1: { value: 40, min: 1, max: 200, step: 1 }, // a star-1 rookie can be promoted from this level
  promo_lv_2: { value: 80, min: 1, max: 200, step: 1 }, // a star-2 mercenary can be mastered from this level
  roster_max: { value: 50, min: 6, max: 500, step: 1 }, // roster size shown as (n/max) in 용병단; display only, nothing blocks hiring past it yet
  early_ease: { value: 0.45, min: 0.1, max: 1, step: 0.05 }, // stage 1-1 is this many times the normal curve, easing back to it by 1-(early_stages+1)
  early_stages: { value: 5, min: 0, max: 10, step: 1 }, // how many of the first stages are eased
  enemy_power_mult: { value: 1.2, min: 0.5, max: 4, step: 0.05 }, // enemy strength past the ★1 range: 1 up to ★1 Lv.200, rising to this by ★2 Lv.200 and staying there
  star2_base_hp: { value: 1000, min: 100, max: 50000, step: 50 },   // ★2 Lv.1 warrior HP (other classes by base-stat ratio)
  star2_base_atk: { value: 80, min: 10, max: 5000, step: 5 },  // ★2 Lv.1 warrior attack
  star2_base_def: { value: 40, min: 5, max: 3000, step: 5 },   // ★2 Lv.1 warrior defense
  star3_base_hp: { value: 2500, min: 100, max: 50000, step: 50 },   // ★3 Lv.1 warrior HP (other classes by base-stat ratio)
  star3_base_atk: { value: 200, min: 10, max: 5000, step: 5 },  // ★3 Lv.1 warrior attack
  star3_base_def: { value: 80, min: 5, max: 3000, step: 5 },   // ★3 Lv.1 warrior defense
  star4_base_hp: { value: 4000, min: 100, max: 50000, step: 50 },   // ★4 Lv.1 warrior HP (other classes by base-stat ratio)
  star4_base_atk: { value: 400, min: 10, max: 5000, step: 5 },  // ★4 Lv.1 warrior attack
  star4_base_def: { value: 175, min: 5, max: 3000, step: 5 },   // ★4 Lv.1 warrior defense
  star5_base_hp: { value: 7000, min: 100, max: 50000, step: 50 },   // ★5 Lv.1 warrior HP (other classes by base-stat ratio)
  star5_base_atk: { value: 700, min: 10, max: 5000, step: 5 },  // ★5 Lv.1 warrior attack
  star5_base_def: { value: 300, min: 5, max: 3000, step: 5 },   // ★5 Lv.1 warrior defense
  hp_per_atk: { value: 10, min: 2, max: 30, step: 1 },        // HP gained per level = attack gained per level × this
  awaken_lv: { value: 100, min: 1, max: 200, step: 1 },  // a star-4 mercenary can be awakened to star 5 from this level, with its 각성서 and 1 각성석
  promo_lv_per_atk: { value: 2, min: 1, max: 10, step: 1 }, // promotion (★1→★2 and ★2→★3): +1 permanent attack per this many levels at promotion
  hire2_price: { value: 10000, min: 1000, max: 500000, step: 1000 }, // guild gold price of a ★2 mercenary (no promotion bonus)
  enemy_w_rogue: { value: 0.9, min: 0.5, max: 1.5, step: 0.01 }, // 도적형 적이 같은 세기에서 실제로 얼마나 센지(전사형 1). 낮을수록 능력치를 더 올림
  enemy_w_mage: { value: 0.95, min: 0.5, max: 1.5, step: 0.01 },
  enemy_w_archer: { value: 1, min: 0.5, max: 1.5, step: 0.01 },
  enemy_count_str: { value: 1.05, min: 1, max: 1.5, step: 0.01 }, // normal stage strength x this^(enemies - 5): fewer enemies = a bit weaker, so the stage after an enemy-count step is not easier than the one before
  hire3_price: { value: 100000, min: 10000, max: 1000000, step: 10000 }, // guild gold price of a ★3 mercenary (no promotion/master bonus)
  hire2_alv: { value: 30, min: 1, max: 200, step: 1 }, // leader (용병단장) level that unlocks ★2 hiring in the guild
  hire3_alv: { value: 80, min: 1, max: 200, step: 1 }, // leader (용병단장) level that unlocks ★3 hiring (with hire3_ch)
  hire3_ch: { value: 3, min: 1, max: 9, step: 1 },    // chapter the player must reach (previous chapter's boss cleared) to unlock ★3 hiring (with hire3_alv)
  skill_cd_warrior: { value: 6, min: 1, max: 30, step: 0.5 },  // skill cooldown (s), warrior class: 강타 (★2), 방패 돌진·회전 도끼, 기사의 서약·파멸의 내려찍기·일섬·휠윈드
  skill_cd_healer: { value: 6, min: 1, max: 30, step: 0.5 },   // healer class: 치유의 빛 (★2), 치유의 기도·기공 치유, 성역·천수장 (신념의 맹세·수호의 방패·부활은 자기 쿨타임)
  skill_cd_rogue: { value: 7, min: 1, max: 30, step: 0.5 },    // rogue class: 기습 (★2), 급소 찌르기·표창 난무, 암살·수리검 폭풍·환영 베기·영혼 수확
  skill_cd_archer: { value: 7, min: 1, max: 30, step: 0.5 },   // archer class: 이중 사격 (★2), 저격·연사, 야수 소환·그림자 화살비·정령의 화살비
  skill_cd_mage: { value: 8, min: 1, max: 30, step: 0.5 },     // mage class: 화염구 (★2), 마력 폭풍·저주 토템, 메테오·마력 강타·원소 폭풍 (스켈레톤 소환은 자기 쿨타임)
  skill_stun_sec: { value: 1, min: 0, max: 5, step: 0.25 }, // squire 방패 돌진: stun on the target (no action, no movement)
  skill_awaken_mul: { value: 1.25, min: 1, max: 3, step: 0.05 }, // ★5 awakened units use their ★4 skill at this power
  survive_exp_bonus: { value: 0.1, min: 0, max: 1, step: 0.05 }, // extra EXP (leader and units) when every ally survives a win
  daily_free_gems: { value: 20, min: 0, max: 500, step: 5 },     // guild daily shop: free gems per claim
  daily_free_gold: { value: 200, min: 0, max: 100000, step: 50 }, // guild daily shop: free gold per claim
  daily_free_meat: { value: 10, min: 0, max: 100, step: 1 },      // guild daily shop: free meat per claim (may go over the meat cap)
  daily_free_max: { value: 2, min: 1, max: 10, step: 1 },         // guild daily shop: claims per free item per day
  week_free_gems: { value: 50, min: 0, max: 2000, step: 10 },    // guild weekly shop: free gems, once a week
  week_free_gold: { value: 1000, min: 0, max: 200000, step: 100 }, // guild weekly shop: free gold, once a week
  month_free_gems: { value: 100, min: 0, max: 5000, step: 10 },    // guild monthly shop: free gems, once a month
  month_free_gold: { value: 2000, min: 0, max: 500000, step: 500 },// guild monthly shop: free gold, once a month
  gem_gold_price: { value: 50, min: 5, max: 1000, step: 5 },      // guild daily shop: gems for one gold purchase
  gem_gold_mult: { value: 10, min: 1, max: 100, step: 1 },        // ... gold received = gold of the highest cleared stage × this
  gem_gold_min: { value: 1000, min: 0, max: 100000, step: 100 },  // ... but never less than this
  gem_gold_max: { value: 3, min: 1, max: 20, step: 1 },           // ... purchases per day
  gem_meat: { value: 50, min: 5, max: 500, step: 5 },             // guild weekly shop: meat for one gem purchase (may go over the cap)
  gem_meat_price: { value: 50, min: 5, max: 1000, step: 5 },      // ... gems for it
  gem_meat_max: { value: 3, min: 1, max: 20, step: 1 },           // ... purchases per week
  gemx_gold_mult: { value: 30, min: 1, max: 300, step: 5 },       // guild gem exchange tab: gold for one purchase = gold of the highest cleared stage x this
  gemx_gold_price: { value: 200, min: 10, max: 5000, step: 10 },  // ... gems for it (dearer per gold than the daily shop's small pack)
  gemx_gold_max: { value: 1, min: 1, max: 20, step: 1 },          // ... purchases per day
  gemx_meat: { value: 30, min: 5, max: 500, step: 5 },            // gem exchange tab: meat for one purchase
  gemx_meat_price: { value: 100, min: 5, max: 5000, step: 5 },    // ... gems for it. KEEP ABOVE gemx_meat x 3: a win costs 1 meat and pays 3 gems
  gemx_meat_max: { value: 2, min: 1, max: 20, step: 1 },          // ... purchases per day
  gemx_paper: { value: 10, min: 1, max: 200, step: 1 },           // gem exchange tab: torn papers for one purchase
  gemx_paper_price: { value: 100, min: 5, max: 5000, step: 5 },   // ... gems for it
  gemx_paper_max: { value: 3, min: 1, max: 20, step: 1 },         // ... purchases per day
  gemx_awk_price: { value: 5000, min: 100, max: 50000, step: 100 }, // gem exchange tab: gems for 1 각성석
  gemx_awk_max: { value: 1, min: 1, max: 20, step: 1 },           // ... purchases per day
  gemx_rb_price: { value: 5000, min: 10, max: 50000, step: 10 },   // gem exchange tab: gems for 1 환생서 (rebirth scroll)
  gemx_rb_max: { value: 1, min: 1, max: 20, step: 1 },            // ... purchases per day
  red_to_blue: { value: 100, min: 1, max: 10000, step: 1 },        // gem shop: red gems traded 1:1 for this many blue gems per click (no limit)
  red_recipe_price: { value: 500, min: 10, max: 10000, step: 10 }, // gem shop (red only): one ★4 recipe of your choice, once per kind
  red_awk_price: { value: 300, min: 10, max: 10000, step: 10 },    // gem shop (red only): 1 각성석
  red_awk_max: { value: 2, min: 1, max: 20, step: 1 },             // ... purchases per week
  red_meat: { value: 60, min: 1, max: 500, step: 1 },              // gem shop (red only): meat per purchase
  red_meat_price: { value: 50, min: 1, max: 1000, step: 1 },       // ... red gems for it
  red_meat_max: { value: 5, min: 1, max: 50, step: 1 },            // ... purchases per week
  rb_stat_div: { value: 2, min: 1, max: 10, step: 1 },            // rebirth: rebirth stat gained = level / this (Lv.200 -> 100)
  rb_stat_max: { value: 200, min: 10, max: 1000, step: 10 },      // rebirth: most rebirth stat a unit can hold (added to attack)
  gem_shop_test: { value: 0, min: 0, max: 1, step: 1 },           // gem shop: 1 = packs are granted without payment (testing), 0 = "coming soon". SET TO 0 BEFORE SHARING
  meat_regen_sec: { value: 300, min: 10, max: 600, step: 10 },    // seconds to regain 1 meat (300 = 5분)
  meat_base: { value: 20, min: 1, max: 200, step: 1 },           // meat cap = this + floor(leader level / 2)
  stage_meat_cost: { value: 1, min: 0, max: 10, step: 1 },       // meat a normal stage win costs; win EXP (leader and units) is multiplied by it
  boss_meat_cost: { value: 2, min: 0, max: 10, step: 1 },        // meat a boss stage win costs; win EXP (leader and units) is multiplied by it
  melee_range: { value: 45, min: 20, max: 80, step: 1 },      // px between centers where melee units start hitting
  unit_exp_per_gold: { value: 2, min: 0.1, max: 5, step: 0.05 }, // unit EXP = gold × this (level need and win reward)
  stage_gold_start: { value: 300, min: 1, max: 5000, step: 10 },                   // win gold at the first stage
  stage_exp_per_gold: { value: 0.5, min: 0.1, max: 2, step: 0.05 },              // unit EXP won = stage gold × this (1-1: 100 gold → 50 EXP)
  stage_gold_end: { value: 20000, min: 1000, max: 1000000, step: 1000 },    // win gold at the last stage (geometric in between)
  leader_exp_first: { value: 10, min: 1, max: 100, step: 1 },     // leader EXP for winning stage 1-1
  leader_exp_step: { value: 2, min: 0, max: 20, step: 1 },        // leader EXP added per stage after 1-1 (last stage: 10 + 2×253 = 516)
  leader_need_base: { value: 20, min: 0, max: 500, step: 5 },     // leader EXP to next level = base + lin×level + sq×level²
  leader_need_lin: { value: 6, min: 0, max: 200, step: 1 },      //   (Lv.1→2 27, Lv.10→11 140, Lv.50→51 1,820, Lv.100→101 6,620, Lv.199→200 24,975)
  leader_need_sq: { value: 0.6, min: 0, max: 20, step: 0.1 },
  passive_def: { value: 50, min: 0, max: 500, step: 5 },        // ★3 warrior passive (fixed): party defense +this
  passive_atk: { value: 120, min: 0, max: 1000, step: 5 },       // ★3 archer/rogue/mage passive: party attack +this
  passive_hp: { value: 1200, min: 0, max: 10000, step: 50 },     // ★3 healer passive: party HP +this
  passive_pct4: { value: 5, min: 0, max: 50, step: 1 },        // ★4 passive: party stat +this % of each member's own stat
  passive_pct5: { value: 8, min: 0, max: 50, step: 1 },        // ★5 passive: party stat +this %
  warlord_vuln4: { value: 10, min: 0, max: 50, step: 1 },      // ★4 warlord passive: enemies take +this % damage
  warlord_vuln5: { value: 13, min: 0, max: 50, step: 1 },      // ★5 awakened warlord passive: enemies take +this % damage
  samurai_cm4: { value: 20, min: 0, max: 200, step: 5 },      // ★4 samurai passive: party crit damage +this %p
  samurai_cm5: { value: 25, min: 0, max: 200, step: 5 },      // ★5 awakened samurai passive: party crit damage +this %p
  berserker_ls4: { value: 5, min: 0, max: 30, step: 1 },      // ★4 berserker passive: heals himself this % of damage he deals
  berserker_ls5: { value: 7, min: 0, max: 30, step: 1 },      // ★5 awakened berserker passive
  reaper_ls4: { value: 2, min: 0, max: 30, step: 1 },         // ★4 reaper passive: party heals this % of damage dealt
  reaper_ls5: { value: 3, min: 0, max: 30, step: 1 },         // ★5 awakened reaper passive
  marksman_spd4: { value: 10, min: 0, max: 100, step: 1 },    // ★4 sniper passive: party attack speed +this (100 = 1 action/s)
  marksman_spd5: { value: 13, min: 0, max: 100, step: 1 },    // ★5 awakened sniper passive
  beastmaster_exp4: { value: 5, min: 0, max: 50, step: 1 },   // ★4 beast master passive: unit EXP from battles +this % (party members)
  beastmaster_exp5: { value: 8, min: 0, max: 50, step: 1 },   // ★5 awakened beast master passive
  shadowshot_cr4: { value: 1, min: 0, max: 50, step: 1 },     // ★4 shadow archer passive: party crit chance +this %p
  shadowshot_cr5: { value: 2, min: 0, max: 50, step: 1 },     // ★5 awakened shadow archer
  shadowshot_cm4: { value: 10, min: 0, max: 200, step: 5 },   // ★4 shadow archer passive: party crit damage +this %p
  shadowshot_cm5: { value: 13, min: 0, max: 200, step: 5 },   // ★5 awakened shadow archer
  kunoichi_dodge4: { value: 10, min: 0, max: 60, step: 1 },  // ★4 kunoichi passive: her own chance (%) to dodge an attack
  kunoichi_dodge5: { value: 13, min: 0, max: 60, step: 1 },  // ★5 awakened kunoichi
  phantom_gold4: { value: 5, min: 0, max: 100, step: 1 },    // ★4 phantom passive: battle gold +this % (stages, gold dungeon, awakening trial)
  phantom_gold5: { value: 8, min: 0, max: 100, step: 1 },    // ★5 awakened phantom
  spirit_pct4: { value: 2, min: 0, max: 50, step: 1 },      // ★4 spirit archer passive: party attack, defense and HP each +this %
  spirit_pct5: { value: 5, min: 0, max: 50, step: 1 },      // ★5 awakened spirit archer
  inq_pct4: { value: 3, min: 0, max: 50, step: 1 },         // ★4 inquisitor passive: party attack and defense each +this %
  inq_pct5: { value: 6, min: 0, max: 50, step: 1 },         // ★5 awakened inquisitor
  archmage_mage_atk4: { value: 10, min: 0, max: 100, step: 1 }, // ★4 archmage passive: mage-class party members' attack +this %
  archmage_mage_atk5: { value: 13, min: 0, max: 100, step: 1 }, // ★5 awakened archmage
  necro_def4: { value: 10, min: 0, max: 90, step: 1 },       // ★4 necromancer passive: every enemy's defense -this %
  necro_def5: { value: 13, min: 0, max: 90, step: 1 },       // ★5 awakened necromancer
  gold_dungeon_tickets: { value: 3, min: 1, max: 10, step: 1 },     // gold dungeon: entry tickets per day (UTC); used only on a win
  gold_dungeon_levels: { value: 30, min: 5, max: 60, step: 1 },     // gold dungeon: number of levels, spread evenly from stage 1-1 to the last stage
  gold_dungeon_gold_mult: { value: 8, min: 1, max: 50, step: 1 },   // gold dungeon reward = gold of the level's matching stage × this
  awf_from_chapter: { value: 3, min: 1, max: 9, step: 1 },        // awakening shards: chapter whose boss first drops them; reaching it opens the awakening trial
  awf_boss_chance: { value: 0.005, min: 0, max: 1, step: 0.005 },  // awakening shards: chance of 1 from a boss stage win (from awf_from_chapter)
  awf_per_stone: { value: 20, min: 1, max: 100, step: 1 },         // smithy: shards for one awakening stone
  mat_drop_chance: { value: 0.25, min: 0, max: 1, step: 0.05 },   // crafting materials: chance each defeated chapter-1 monster drops its material on a win
  ent_essence_chance: { value: 0.05, min: 0, max: 1, step: 0.05 },  // crafting materials: chance of the corrupted ent essence on a repeat 1-18 win (first clear always gives 1)
  aw_trial_tickets: { value: 3, min: 1, max: 10, step: 1 },        // awakening trial: entry tickets per day (UTC); used only on a win
  aw_trial_levels: { value: 6, min: 1, max: 20, step: 1 },        // awakening trial: number of levels, spread evenly from stage 1-1 to the last stage
  aw_trial_drop_start: { value: 0.01, min: 0, max: 1, step: 0.005 }, // awakening trial: shard chance on a repeat clear of level 1 (first clear of a level always gives 1)
  aw_trial_drop_step: { value: 0.005, min: 0, max: 0.2, step: 0.005 }, // ... plus this per level above 1 (L6 = 0.01 + 5 × 0.005 = 3.5%)
  aw_trial_gold_mult: { value: 1, min: 0, max: 20, step: 0.5 },   // awakening trial: win gold = gold of the level's matching stage × this
  aw_trial_exp_mult: { value: 1, min: 0, max: 20, step: 0.5 },    // awakening trial: leader and mercenary EXP = the matching stage's EXP × this
  auto_wait: { value: 5, min: 1, max: 15, step: 1 },       // seconds before auto battle starts the next fight
  mat_lv: { value: 100, min: 1, max: 200, step: 1 },        // ★4 craft: lowest level a material mercenary may have
  sum_rate_5: { value: 0.02, min: 0, max: 1, step: 0.005 },  // summon (일반 조합서): chance of a ★5 각성서
  sum_rate_4: { value: 0.08, min: 0, max: 1, step: 0.005 },  // ... chance of a ★4 조합서 (the rest is 찢어진 종이)
  sum_cost_1: { value: 100, min: 1, max: 5000, step: 10 },   // summon: blue gems for 1 pull
  sum_cost_10: { value: 900, min: 1, max: 50000, step: 10 }, // summon: blue gems for 10 pulls
  sum_cost_10_first: { value: 300, min: 1, max: 50000, step: 10 }, // summon: blue gems for the first 10 pulls (once)
  dup_paper_4: { value: 50, min: 1, max: 1000, step: 5 },    // a duplicate ★4 조합서 becomes this many 찢어진 종이 (also its weekly guild price)
  dup_paper_5: { value: 200, min: 1, max: 5000, step: 10 },  // a duplicate ★5 각성서 becomes this many 찢어진 종이
  tix_gold_price: { value: 2000, min: 0, max: 100000, step: 100 }, // guild 일간 shop: gold for 1 extra gold-dungeon ticket
  tix_aw_price: { value: 5000, min: 0, max: 100000, step: 100 },   // guild 일간 shop: gold for 1 extra awakening-trial ticket
  tix_day_max: { value: 1, min: 1, max: 10, step: 1 },        // ... purchases of each per day
  tix_week: { value: 3, min: 0, max: 20, step: 1 },           // guild 주간 shop: free extra tickets of each dungeon, once a week
  tix_month: { value: 5, min: 0, max: 50, step: 1 },          // guild 월간 shop: free extra tickets of each dungeon, once a month
  hire1_price: { value: 1000, min: 0, max: 100000, step: 100 },     // guild hire tab: gold price of a ★1 신입 (free while the hire quest is open)
  equip1_price: { value: 800, min: 0, max: 100000, step: 100 },     // guild equipment tab: gold price of each tier-1 shop item (old sword/bow/staff/dagger/book, leather armor)
  paper_pack_n: { value: 10, min: 1, max: 1000, step: 1 },          // guild 일간 shop: 찢어진 종이 per gold purchase (once a day)
  paper_pack_price: { value: 1000, min: 0, max: 100000, step: 100 }, // ... gold for it
  gem_packs: { value: [[100,1200],[550,5900],[1200,12000],[2600,25000],[6500,59000],[14000,119000]] }, // gem shop: [red gems, price in won] per pack. A list, not a slider (no min/max/step)
  tix_daily_all: { value: 1, min: 0, max: 10, step: 1 },      // daily quest all-clear reward: extra tickets of each dungeon (extra tickets are spent after the day's free ones)
};
