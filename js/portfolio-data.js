/** Portfolio content — novels menu, categories, and project pages. */
const PLACEHOLDER_IMAGE = "assets/images/woodland.jpg";

const YOUTUBE = {
  magickAscending: "Dtkw6gPdXfA",
  reignOfTheArkane: "JhSXWzLBbFQ",
  adoran: "8FrvvTpIZeU",
  salemsCafe: "zoUVWrD0Mxw",
  chroma: "WUdBEyHY4rM",
  mapGenerator: "fxcuh0-LLWs",
  pathMaker: "_zDmOtlkzrU",
};

const IMG = {
  bedwars: {
    cover: "assets/images/portfolio/bedwars/cover.png",
    infernalShielder: "assets/images/portfolio/bedwars/infernal-shielder.png",
    infernalShielder2: "assets/images/portfolio/bedwars/infernal-shielder-2.png",
    infernalShielderKit: "assets/images/portfolio/bedwars/infernal-shielder-kit.png",
    alchemist: "assets/images/portfolio/bedwars/alchemist.png",
    alchemist2: "assets/images/portfolio/bedwars/alchemist-2.png",
    alchemistKit: "assets/images/portfolio/bedwars/alchemist-kit.png",
    grapplingHook: "assets/images/portfolio/bedwars/grappling-hook.png",
    grapplingHook2: "assets/images/portfolio/bedwars/grappling-hook-2.png",
    grapplingHookKit: "assets/images/portfolio/bedwars/grappling-hook-kit.png",
    fryingPan: "assets/images/portfolio/bedwars/frying-pan.png",
    fryingPan2: "assets/images/portfolio/bedwars/frying-pan-2.png",
    fryingPanKit: "assets/images/portfolio/bedwars/frying-pan-kit.png",
    doubleEdgeSword: "assets/images/portfolio/bedwars/double-edge-sword.png",
    doubleEdgeSword2: "assets/images/portfolio/bedwars/double-edge-sword-2.png",
    doubleEdgeSwordKit: "assets/images/portfolio/bedwars/double-edge-sword-kit.png",
  },
  islands: {
    cover: "assets/images/portfolio/islands/cover.png",
    gregsHammer: "assets/images/portfolio/islands/gregs-hammer.png",
    forgeHammer: "assets/images/portfolio/islands/forge-hammer-ui.png",
    heavyMelee: "assets/images/portfolio/islands/heavy-melee.png",
    lightMelee: "assets/images/portfolio/islands/light-melee.png",
    archery: "assets/images/portfolio/islands/archery.png",
    magic: "assets/images/portfolio/islands/magic.png",
  },
  systems: {
    mapGenerator1: "assets/images/portfolio/systems/map_generator_1.png",
    mapGenerator2: "assets/images/portfolio/systems/map_generator_2.png",
    mapGenerator3: "assets/images/portfolio/systems/map_generator_3.png",
    pathMaker1: "assets/images/portfolio/systems/path-maker-1.png",
    pathMaker2: "assets/images/portfolio/systems/path-maker-2.png",
    pathMaker3: "assets/images/portfolio/systems/path-maker-3.png",
    educationTracker1: "assets/images/portfolio/systems/education_progress_tracker_1.png",
    educationTracker2: "assets/images/portfolio/systems/education_progress_tracker_2.png",
    educationTracker3: "assets/images/portfolio/systems/education_progress_tracker_3.png",
  },
  design: {
    snowballSketch: "assets/images/portfolio/design/snowball-fight-sketch.png",
    gemSlotSketch: "assets/images/portfolio/design/gem-slot-sketch.png",
    researchTableSketch: "assets/images/portfolio/design/research-table-sketch.png",
    catalogueSketch: "assets/images/portfolio/design/combat-catalogue-sketch.png",
    cataloguePrototype: "assets/images/portfolio/design/combat-catalogue-prototype.png",
  },
  prototypes: {
    magick1: "assets/images/portfolio/prototypes/magick1.PNG",
    magick2: "assets/images/portfolio/prototypes/magick2.PNG",
    magick3: "assets/images/portfolio/prototypes/magick3.PNG",
    salem1: "assets/images/portfolio/prototypes/salem1.PNG",
    salem2: "assets/images/portfolio/prototypes/salem2.PNG",
    salem3: "assets/images/portfolio/prototypes/salem3.PNG",
    chroma1: "assets/images/portfolio/prototypes/chroma1.png",
    chroma2: "assets/images/portfolio/prototypes/chroma2.png",
    chroma3: "assets/images/portfolio/prototypes/chroma3.png",
    reign1: "assets/images/portfolio/prototypes/reign1.PNG",
    reign2: "assets/images/portfolio/prototypes/reign2.PNG",
    reign3: "assets/images/portfolio/prototypes/reign3.PNG",
    adoran1: "assets/images/portfolio/prototypes/adoran1.PNG",
    adoran2: "assets/images/portfolio/prototypes/adoran2.PNG",
    adoran3: "assets/images/portfolio/prototypes/adoran3.PNG",
  },
};

/** Hamburger menu novel covers (roman I–VI) */
const MENU_COVERS = [
  "assets/images/1.jpg",
  "assets/images/2.jpg",
  "assets/images/3.jpg",
  "assets/images/4.jpg",
  "assets/images/5.jpg",
  "assets/images/6.jpg",
];

const PREVIEW_IMAGES = {
  prototypes: MENU_COVERS[0],
  features: MENU_COVERS[1],
  systems: MENU_COVERS[2],
  design: MENU_COVERS[3],
  experience: MENU_COVERS[4],
  contact: MENU_COVERS[5],
};

const NOVELS = [
  {
    id: "game-prototypes",
    roman: "I",
    title: "GAME PROTOTYPES",
    cta: "VIEW",
    preview: PREVIEW_IMAGES.prototypes,
    href: "#category/game-prototypes",
  },
  {
    id: "gameplay-features",
    roman: "II",
    title: "GAMEPLAY FEATURES",
    cta: "VIEW",
    preview: PREVIEW_IMAGES.features,
    href: "#category/gameplay-features",
  },
  {
    id: "systems",
    roman: "III",
    title: "SYSTEMS",
    cta: "VIEW",
    preview: PREVIEW_IMAGES.systems,
    href: "#category/systems",
  },
  {
    id: "game-design",
    roman: "IV",
    title: "GAME DESIGN",
    cta: "VIEW",
    preview: PREVIEW_IMAGES.design,
    href: "#category/game-design",
  },
  {
    id: "experience",
    roman: "V",
    title: "EXPERIENCE",
    cta: "VIEW",
    preview: PREVIEW_IMAGES.experience,
    href: "#category/experience",
  },
  {
    id: "contact",
    roman: "VI",
    title: "CONTACT",
    cta: "REACH OUT",
    preview: PREVIEW_IMAGES.contact,
    href: "#contact",
  },
];

const CATEGORIES = {
  "game-prototypes": {
    title: "GAME PROTOTYPES",
    intro:
      "Original demos and vertical slices — rogue-lites, simulations, and experimental worlds built in Unity and related stacks.",
    children: [
      "magick-ascending",
      "salems-cafe",
      "chroma",
      "reign-of-the-arkane",
      "adoran",
    ],
  },
  "gameplay-features": {
    title: "GAMEPLAY FEATURES",
    intro:
      "Live ops — shipped gameplay systems and kits for large player bases: building tools, combat overhauls, and ability design.",
    children: ["islands", "bedwars"],
  },
  systems: {
    title: "SYSTEMS",
    intro:
      "Tools and prototypes exploring map generation, NPC paths, and learning metaphors — built while learning new tech and APIs.",
    children: ["map-generator", "customizable-path-maker", "education-progress-tracker"],
  },
  "game-design": {
    title: "GAME DESIGN",
    intro:
      "Planning and sketching before features ship — maps, UI catalogs, combat revamps, and research UX.",
    sections: [
      {
        id: "snowball-fight-map",
        roman: "I",
        title: "SNOWBALL FIGHT MAP",
        status: "Event map",
        blocks: [
          {
            type: "text",
            text: "Collaborated with a map artist on a seasonal TDM layout: symmetrical spawns, spawned power-ups, occasional buffs, and quick routes back into combat.",
          },
          { type: "image", src: IMG.design.snowballSketch, alt: "Snowball Fight Map layout sketch" },
        ],
      },
      {
        id: "combat-catalogue",
        roman: "II",
        title: "COMBAT CATALOGUE",
        status: "",
        blocks: [
          {
            type: "text",
            text: "Designed a catalogue that categorizes weapons and mobs with restrained UI depth so players scan quickly.",
          },
          { type: "image", src: IMG.design.catalogueSketch, alt: "Combat catalogue paper sketch" },
          { type: "image", src: IMG.design.cataloguePrototype, alt: "Combat catalogue UI prototype" },
        ],
      },
      {
        id: "gem-slot-system",
        roman: "III",
        title: "GEM SLOT SYSTEM",
        status: "",
        blocks: [
          {
            type: "text",
            text: "Proposed slotting gems into weapons so each build feels unique — moving beyond plain damage numbers toward player-driven weapon personality.",
          },
          { type: "image", src: IMG.design.gemSlotSketch, alt: "Gem slot system design sketch" },
        ],
      },
      {
        id: "research-table",
        roman: "IV",
        title: "RESEARCH TABLE",
        status: "Prototype UI",
        blocks: [
          {
            type: "text",
            text: "Players search the full item set and get actionable acquisition paths — a hub for planning routes and resource goals.",
          },
          { type: "image", src: IMG.design.researchTableSketch, alt: "Research table UI prototype" },
        ],
      },
    ],
  },
  experience: {
    title: "EXPERIENCE",
    intro:
      "Platform support, lead development, and gameplay programming across AR, Unity, and Roblox — with a focus on systems players feel.",
    sections: [
      {
        id: "wynmere",
        roman: "I",
        title: "Wynmere Studios",
        status: "Lead Game Developer · 2022 – Present",
        blocks: [
          {
            type: "bullets",
            items: [
              "Designed and implemented scalable gameplay systems and prototypes in Unity for MR and 3D.",
              "Coordinated with artists, designers, and clients on creative vision and execution.",
              "Debugged, profiled, and optimized performance across platforms.",
            ],
          },
        ],
      },
      {
        id: "niantic",
        roman: "II",
        title: "Niantic",
        status: "Platform Support Engineer · 2024 – 2025",
        blocks: [
          {
            type: "bullets",
            items: [
              "Technical guidance for developers integrating Lightship and Scaniverse SDKs in Unity.",
              "End-to-end support ticket lifecycle; improved SDK usability and documentation.",
              "Troubleshoot complex C# issues across SDK integration, game logic, and performance.",
            ],
          },
        ],
      },
      {
        id: "easy-games",
        roman: "III",
        title: "Easy Games",
        status: "Gameplay Programmer · 2022 – 2023",
        blocks: [
          {
            type: "bullets",
            items: [
              "Shipped combat and status-effect systems in TypeScript and Roblox Studio from research and player feedback.",
              "Reworked legacy code for scalability and longevity of live mechanics.",
              "Weekly balancing and testing for thousands of concurrent players on PC and mobile.",
            ],
          },
        ],
      },
      {
        id: "infosys",
        roman: "IV",
        title: "Infosys",
        status: "Associate Software Developer · 2021",
        blocks: [
          {
            type: "bullets",
            items: [
              "Modern software development training and technical certifications.",
              "Clean, documented code in Java and C++; stayed current on frameworks and methodologies.",
            ],
          },
        ],
      },
      {
        id: "skills",
        roman: "V",
        title: "Skills",
        status: "",
        blocks: [
          {
            type: "text",
            text: "Programming: C#, C++, TypeScript, JavaScript, Python",
          },
          {
            type: "text",
            text: "Tools: Unity, Unreal Engine, Roblox Studio, Visual Studio Code, GitHub, Git, ZenDesk, JIRA, Confluence",
          },
        ],
      },
      {
        id: "education",
        roman: "VI",
        title: "Education",
        status: "University of Louisiana at Lafayette",
        blocks: [
          {
            type: "text",
            text: "Bachelor of Science in Computer Science — minor in Mathematics, concentration in Video Game Design & Development.",
          },
        ],
      },
    ],
  },
};

/** Section IDs under game-design with no standalone PORTFOLIO entry. */
const DESIGN_SECTION_IDS = new Set([
  "snowball-fight-map",
  "combat-catalogue",
  "gem-slot-system",
  "research-table",
]);

/** Per-category overview layout (scroll hero, image grids). */
const CATEGORY_LAYOUT = {
  "game-prototypes": { useScrollLayout: true, useImageGrid: false },
  "gameplay-features": { useScrollLayout: false, useImageGrid: true },
  systems: { useScrollLayout: true, useImageGrid: false },
};

const PORTFOLIO = {
  "magick-ascending": {
    title: "MAGICK ASCENDING",
    summary:
      "Rogue-lite dungeon crawler in a magical tower — pseudo-random floors and rooms on the climb to the top.",
    intro:
      "Players explore and traverse tower floors to reach the top. With pseudo-random instances, each ascent exposes new rooms and levels — an elevator ride through mysterious worlds beyond every door.",
    youtube: YOUTUBE.magickAscending,
    sections: [
      {
        id: "demo",
        title: "Demo",
        status: "",
        blocks: [
          { type: "youtube", id: YOUTUBE.magickAscending, title: "Magick Ascending gameplay" },
          { type: "image", src: IMG.prototypes.magick1, alt: "Magick Ascending — tower interior" },
          { type: "image", src: IMG.prototypes.magick2, alt: "Magick Ascending — combat room" },
          { type: "image", src: IMG.prototypes.magick3, alt: "Magick Ascending — procedural floor" },
          {
            type: "bullets",
            items: [
              "Procedural generation and challenging room layouts.",
              "Serialized classes and JSON data hierarchy for load times and stability.",
            ],
          },
        ],
      },
    ],
  },
  "salems-cafe": {
    title: "SALEM'S CAFÉ",
    summary:
      "Magical cooking simulation — serve ghost customers, master recipes, and run the café.",
    intro:
      "Fulfill orders and grow the business in a magical kitchen. A standout technical focus was VR-style field of view: vector math and boundaries keep the camera from clipping through the environment.",
    youtube: YOUTUBE.salemsCafe,
    sections: [
      {
        id: "demo",
        title: "Demo",
        status: "",
        blocks: [
          { type: "youtube", id: YOUTUBE.salemsCafe, title: "Salem's Café gameplay" },
          { type: "image", src: IMG.prototypes.salem1, alt: "Salem's Café — kitchen" },
          { type: "image", src: IMG.prototypes.salem2, alt: "Salem's Café — ghost customer" },
          { type: "image", src: IMG.prototypes.salem3, alt: "Salem's Café — recipe prep" },
          {
            type: "bullets",
            items: [
              "AI interaction algorithms and immersive scripting in Unity.",
              "Complex FOV setup for a convincing VR-like presentation.",
            ],
          },
        ],
      },
    ],
  },
  chroma: {
    title: "CHROMA",
    summary:
      "First-person painting to restore color in Terra Town — chill exploration with HOA chaos.",
    intro:
      "Restore color house by house while the HOA chases you down with fines. Powerups like flight and Mega-Brush mode help you stay ahead and finish the job.",
    youtube: YOUTUBE.chroma,
    sections: [
      {
        id: "demo",
        title: "Demo",
        status: "",
        blocks: [
          { type: "youtube", id: YOUTUBE.chroma, title: "Chroma gameplay" },
          { type: "image", src: IMG.prototypes.chroma1, alt: "Chroma — Terra Town street" },
          { type: "image", src: IMG.prototypes.chroma2, alt: "Chroma — painting in progress" },
          { type: "image", src: IMG.prototypes.chroma3, alt: "Chroma — restored neighborhood" },
        ],
      },
    ],
  },
  "reign-of-the-arkane": {
    title: "REIGN OF THE ARKANE",
    summary:
      "Endless survival in a 2.5D side-scroller cube — two characters with distinct magical move sets.",
    intro:
      "Fight enemies in a mystical crystal environment on one face of a cube while other sides hang in suspension. Two playable characters bring different magical kits to the endless wave format.",
    youtube: YOUTUBE.reignOfTheArkane,
    sections: [
      {
        id: "demo",
        title: "Demo",
        status: "",
        blocks: [
          { type: "youtube", id: YOUTUBE.reignOfTheArkane, title: "Reign of the Arkane gameplay" },
          { type: "image", src: IMG.prototypes.reign1, alt: "Reign of the Arkane — cube arena" },
          { type: "image", src: IMG.prototypes.reign2, alt: "Reign of the Arkane — combat" },
          { type: "image", src: IMG.prototypes.reign3, alt: "Reign of the Arkane — character abilities" },
          {
            type: "bullets",
            items: [
              "Player system, zone transition effects, and visuals.",
              "Unique 2.5D presentation on a rotating cube world.",
            ],
          },
        ],
      },
    ],
  },
  adoran: {
    title: "ADORAN",
    summary:
      "Western RPG with hack-and-slash combat and magic — modular stacked areas with bosses.",
    intro:
      "Modular world design lets areas stack for traversal; each region culminates in a boss encounter. Combat blends melee hack-and-slash with magical abilities.",
    youtube: YOUTUBE.adoran,
    sections: [
      {
        id: "demo",
        title: "Demo",
        status: "",
        blocks: [
          { type: "youtube", id: YOUTUBE.adoran, title: "Adoran gameplay" },
          { type: "image", src: IMG.prototypes.adoran1, alt: "Adoran — overworld" },
          { type: "image", src: IMG.prototypes.adoran2, alt: "Adoran — combat" },
          { type: "image", src: IMG.prototypes.adoran3, alt: "Adoran — boss encounter" },
        ],
      },
    ],
  },
  islands: {
    title: "ISLANDS",
    label: "Gameplay",
    cover: IMG.islands.cover,
    coverAlt: "Islands gameplay environment",
    summary: "Base-building and economy title — building QoL, combat overhaul, and status effects.",
    intro:
      "Islands is a Roblox survival and base-building game — players mine resources, craft gear, fight mobs, and grow their island economy. Shipped live-ops work across building QoL, a combat system overhaul, and status effects.",
    sections: [
      {
        id: "building-tools",
        roman: "I",
        title: "Building Tools",
        status: "Quality of life",
        blocks: [
          {
            type: "text",
            text: "Large bases meant placing and breaking blocks one at a time was slow and tedious. I scoped the hammers update from player feedback, implemented the 3×3 footprint logic and tool behavior, and shipped Greg's Hammer (break) and Forge Hammer (build) with updated UI so builders could work in bulk without leaving the loop.",
          },
          {
            type: "text",
            text: "Hammers update: players quickly build and dismantle blocks in a 3×3 grid.",
          },
          { type: "image", src: IMG.islands.gregsHammer, alt: "Greg's Hammer 3×3 break tool" },
          { type: "image", src: IMG.islands.forgeHammer, alt: "Forge Hammer build tool UI" },
        ],
      },
      {
        id: "combat",
        roman: "II",
        title: "Combat System Overhaul",
        status: "",
        blocks: [
          {
            type: "text",
            text: "Combat had relied on flat damage — weapon choice barely changed outcomes. I researched popular loadouts and mob fights, proposed a typed-damage model, and reworked legacy combat code so each weapon maps to physical or magical families and enemies can be neutral, weak, or resistant. Balanced and tested weekly with the live team for PC and mobile.",
          },
          {
            type: "bullets",
            items: [
              "Physical: Slashing, Striking, Piercing.",
              "Magical: Inferno, Hydro, Storm, Quake, Ethereal, Void.",
              "Enemies neutral, weak, or resistant to weapon types.",
            ],
          },
          { type: "image", src: IMG.islands.heavyMelee, alt: "Heavy melee weapon type" },
          { type: "image", src: IMG.islands.lightMelee, alt: "Light melee weapon type" },
          { type: "image", src: IMG.islands.archery, alt: "Archery weapon type" },
          { type: "image", src: IMG.islands.magic, alt: "Magic weapon type" },
        ],
      },
      {
        id: "status-effects",
        roman: "III",
        title: "Status Effects",
        status: "",
        blocks: [
          {
            type: "text",
            text: "The combat overhaul needed magical weapons to feel distinct beyond resistances — each element should leave a readable effect in fights. I designed and implemented six status effects, hooked them to magical damage types and combat events, and tuned DoT, slow, heal, and debuff values through weekly live balancing with the team.",
          },
          {
            type: "bullets",
            items: [
              "Inferno — burning damage over time.",
              "Hydro — upward torrent, bonus damage to nearby foes.",
              "Storm — shock AoE damage over time.",
              "Quake — 50% slow while active.",
              "Ethereal — heal over time for nearby players.",
              "Void — weakened enemies deal less damage.",
            ],
          },
        ],
      },
    ],
  },
  bedwars: {
    title: "BEDWARS",
    label: "Gameplay",
    cover: IMG.bedwars.cover,
    coverAlt: "BedWars match environment",
    summary: "Team PvP kits — shields, alchemy, movement, and high-risk melee weapons.",
    intro:
      "BedWars is a Roblox team PvP game — players defend their bed, gather resources, and fight with unique kits. Shipped five live-ops kits spanning defensive shielding, alchemy crafting, grappling traversal, and high-risk melee weapons.",
    sections: [
      {
        id: "infernal-shielder",
        roman: "I",
        title: "Infernal Shielder Kit",
        status: "",
        blocks: [
          {
            type: "text",
            text: "Ranged pressure and enchant metas were punishing aggressive pushes. I designed and implemented the Infernal Shielder kit end to end — shield state, projectile reflect routing, enchant nullification, and balloon protection — and tuned feel and counters through live PvP playtests.",
          },
          {
            type: "text",
            text: "Reflects projectiles to the shooter, blocks damage and knockback, nullifies enchants, and prevents balloons from popping.",
          },
          { type: "image", src: IMG.bedwars.infernalShielderKit, alt: "Infernal Shielder kit icon" },
          { type: "image", src: IMG.bedwars.infernalShielder, alt: "Infernal Shielder in match" },
          { type: "image", src: IMG.bedwars.infernalShielder2, alt: "Infernal Shielder reflect gameplay" },
        ],
      },
      {
        id: "alchemist",
        roman: "II",
        title: "Alchemist Kit",
        status: "",
        blocks: [
          {
            type: "text",
            text: "The roster needed a setup-focused kit that paid off between fights. I built the Alchemist from scratch: cauldron placement and interaction, potion recipes, brewing UI, and ability hooks for each brew, then balanced output and cooldowns with the live team.",
          },
          {
            type: "text",
            text: "Brew potions in a cauldron with varied effects and abilities.",
          },
          { type: "image", src: IMG.bedwars.alchemistKit, alt: "Alchemist kit icon" },
          { type: "image", src: IMG.bedwars.alchemist, alt: "Alchemist crafting UI" },
          { type: "image", src: IMG.bedwars.alchemist2, alt: "Alchemist cauldron gameplay" },
        ],
      },
      {
        id: "grappling-hook",
        roman: "III",
        title: "Grappling Hook",
        status: "",
        blocks: [
          {
            type: "text",
            text: "Vertical map control was mostly balloons and bridges — I scoped a movement kit that rewards positioning without breaking core BedWars pacing. Implemented latch detection, pull physics (~25 block range), and on-path damage to opponents, with limits so fights stayed readable on PC and mobile.",
          },
          {
            type: "text",
            text: "Latch onto blocks and pull up (~25 block range); can damage opponents on the way.",
          },
          { type: "image", src: IMG.bedwars.grapplingHookKit, alt: "Grappling Hook kit icon" },
          { type: "image", src: IMG.bedwars.grapplingHook, alt: "Grappling Hook first-person view" },
          { type: "image", src: IMG.bedwars.grapplingHook2, alt: "Grappling Hook traversal" },
        ],
      },
      {
        id: "frying-pan",
        roman: "IV",
        title: "Frying Pan",
        status: "",
        blocks: [
          {
            type: "text",
            text: "Melee needed more skill expression beyond standard sword timing. I shipped the Frying Pan with a hold-to-charge swing — scaling damage and knockback by charge time — wired into existing combat events, then adjusted numbers after PvP playtests so charged hits felt rewarding but punishable.",
          },
          {
            type: "text",
            text: "Hold to charge a stronger swing with extra damage and knockback.",
          },
          { type: "image", src: IMG.bedwars.fryingPanKit, alt: "Frying Pan kit icon" },
          { type: "image", src: IMG.bedwars.fryingPan, alt: "Frying Pan charged swing" },
          { type: "image", src: IMG.bedwars.fryingPan2, alt: "Frying Pan combat" },
        ],
      },
      {
        id: "double-edged-sword",
        roman: "V",
        title: "Double-Edged Sword",
        status: "",
        blocks: [
          {
            type: "text",
            text: "High-risk weapons were underrepresented in the meta. I designed the Double-Edged Sword with heavy hit damage, lifesteal on strike, and a kill heal spike, implemented the kit logic and combat hooks, and balanced burst vs. survivability so it was viable in lobbies without dominating them.",
          },
          {
            type: "text",
            text: "35 damage per hit, +10 HP healed per strike; kills restore 30% of max health.",
          },
          { type: "image", src: IMG.bedwars.doubleEdgeSwordKit, alt: "Double-Edged Sword kit icon" },
          { type: "image", src: IMG.bedwars.doubleEdgeSword, alt: "Double-Edged Sword in combat" },
          { type: "image", src: IMG.bedwars.doubleEdgeSword2, alt: "Double-Edged Sword spawn demo" },
        ],
      },
    ],
  },
  "map-generator": {
    title: "MAP GENERATOR",
    summary:
      "Customizable tile-based map generator with biomes, structures, and spawn-rate controls.",
    intro:
      "Procedural map tool for a tile-based survival project — tune map size, regional density, biome rules, and structure spawn rates so every run stays varied but still readable for players.",
    youtube: YOUTUBE.mapGenerator,
    sections: [
      {
        id: "demo",
        title: "Demo",
        status: "",
        blocks: [
          { type: "youtube", id: YOUTUBE.mapGenerator, title: "Map Generator demo" },
          { type: "image", src: IMG.systems.mapGenerator1, alt: "Map Generator — biome layout" },
          { type: "image", src: IMG.systems.mapGenerator2, alt: "Map Generator — structure placement" },
          { type: "image", src: IMG.systems.mapGenerator3, alt: "Map Generator — spawn rate controls" },
          {
            type: "text",
            text: "Built for a tile-based survival game: adjustable map size, tiles per region, and structure spawn chances. Certain structures only appear in matching biomes for realism and strategy.",
          },
        ],
      },
    ],
  },
  "customizable-path-maker": {
    title: "CUSTOMIZABLE PATH MAKER",
    summary: "JSON-driven NPC paths with positional navigation and planned live API edits.",
    intro:
      "Unity pathing utility for designer-driven NPC routes — define shapes and durations in JSON, preview loops in the editor, and keep the pipeline open for live API updates.",
    youtube: YOUTUBE.pathMaker,
    sections: [
      {
        id: "demo",
        title: "Demo",
        status: "",
        blocks: [
          { type: "youtube", id: YOUTUBE.pathMaker, title: "Customizable Path Maker demo" },
          { type: "image", src: IMG.systems.pathMaker1, alt: "NPC pathing Unity inspector — triangle path" },
          { type: "image", src: IMG.systems.pathMaker2, alt: "NPC pathing — star path" },
          { type: "image", src: IMG.systems.pathMaker3, alt: "NPC path shape selection" },
          {
            type: "text",
            text: "Non-playable characters follow designer-authored paths with configurable shape and duration. Path points live in JSON, with room to hook an API for real-time route changes in live environments.",
          },
        ],
      },
    ],
  },
  "education-progress-tracker": {
    title: "EDUCATION PROGRESS TRACKER",
    summary:
      "Prototype tracker using a Jenga metaphor — glass, wood, and metal blocks for mastery levels.",
    intro:
      "Learning-progress prototype that maps subjects to a Jenga stack — glass, wood, and metal blocks encode mastery so prerequisites stay visible before students advance.",
    sections: [
      {
        id: "demo",
        title: "Demo",
        status: "",
        blocks: [
          {
            type: "text",
            text: "Subjects stack like blocks: material shows mastery (initial, adequate, complete). The visual enforces sequential learning — e.g. solid Algebra before Calculus.",
          },
          {
            type: "image",
            src: IMG.systems.educationTracker1,
            alt: "Education Progress Tracker — Jenga stack overview",
          },
          {
            type: "image",
            src: IMG.systems.educationTracker2,
            alt: "Education Progress Tracker — mastery materials",
          },
          {
            type: "image",
            src: IMG.systems.educationTracker3,
            alt: "Education Progress Tracker — subject progression",
          },
        ],
      },
    ],
  },
};
