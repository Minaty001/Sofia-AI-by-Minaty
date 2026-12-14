// Drop-in 3D Nendoroid & GLB Mascot Roster & Actions for ui/constants.jsx
const MASCOT_ACTIONS = [
  {
    "id": "walk",
    "label": "Walk",
    "icon": "footprints",
    "col": 1,
    "row": 0
  },
  {
    "id": "smile",
    "label": "Smile",
    "icon": "smile",
    "col": 0,
    "row": 0
  },
  {
    "id": "flying_kiss",
    "label": "Flying Kiss",
    "icon": "heart",
    "col": 3,
    "row": 0
  },
  {
    "id": "jump",
    "label": "Jump",
    "icon": "sparkles",
    "col": 0,
    "row": 1
  },
  {
    "id": "read_book",
    "label": "Read Book",
    "icon": "book",
    "col": 1,
    "row": 1
  },
  {
    "id": "laser_toy",
    "label": "Laser Toy",
    "icon": "zap",
    "col": 2,
    "row": 1
  },
  {
    "id": "cute_work",
    "label": "Cute Work",
    "icon": "star",
    "col": 3,
    "row": 1
  },
  {
    "id": "sleep",
    "label": "Sleep",
    "icon": "moon",
    "col": 2,
    "row": 0
  }
];

const MASCOT_SERIES_GROUPS = [
  "All",
  "Villainess Level 99",
  "Naruto",
  "Popular Anime",
  "Originals"
];

const ANIME_MASCOT_CHARACTERS = [
  {
    "id": "vivy",
    "name": "Vivy (3D Model)",
    "anime": "Vivy: Fluorite Eye's Song",
    "seriesGroup": "Popular Anime",
    "tagline": "Live 3D Rigged AI Songstress",
    "renderStatus": "glb_3d",
    "modelUrl": "assets/models/vivy.glb",
    "credit": "Mark Use Blender (CC-BY-SA-4.0)",
    "hairStyle": "long_straight",
    "hairMain": "#2563EB",
    "hairLight": "#93C5FD",
    "hairDark": "#1E3A8A",
    "eyeStyle": "sparkle",
    "eyeMain": "#38BDF8",
    "eyeLight": "#E0F2FE",
    "outfitStyle": "academy_ribbon",
    "outfitMain": "#1E293B",
    "outfitAccent": "#38BDF8",
    "accessory": "idol_headset",
    "skinMain": "#FFF5F2",
    "skinShade": "#F5DAD4",
    "laserColor": "#38BDF8",
    "choreLabel": "Singing & tidying stage~",
    "quotes": [
      "Mission: make everyone happy!",
      "Singing for you~ ♪",
      "Laser show ready!",
      "Standing by..."
    ]
  },
  {
    "id": "yumiella",
    "name": "Yumiella Dolkness",
    "anime": "Villainess Level 99",
    "seriesGroup": "Villainess Level 99",
    "tagline": "Lv.99 Dark Magic Hidden Boss",
    "renderStatus": "nendoroid_ready",
    "spriteSheet": "assets/mascots/yumiella/sheet.webp",
    "thumbUrl": "assets/mascots/yumiella/thumb.webp",
    "hairStyle": "long_straight",
    "hairMain": "#231F36",
    "hairLight": "#5C4F8E",
    "hairDark": "#100E1C",
    "eyeStyle": "sharp_violet",
    "eyeMain": "#7C3AED",
    "eyeLight": "#DDD6FE",
    "outfitStyle": "academy_dark",
    "outfitMain": "#27203A",
    "outfitAccent": "#E11D48",
    "accessory": "dark_orb",
    "skinMain": "#FFF5F1",
    "skinShade": "#F4DBD4",
    "laserColor": "#A855F7",
    "choreLabel": "Sweeping dark dust~",
    "quotes": [
      "Level 99 power!",
      "Black Hole? Just kidding~",
      "Grinding XP...",
      "Darkness feels cozy."
    ]
  },
  {
    "id": "hanabi",
    "name": "Hanabi Hyuga",
    "anime": "Naruto",
    "seriesGroup": "Naruto",
    "tagline": "Cheerful Hyuga Prodigy",
    "renderStatus": "nendoroid_partial",
    "sheetPoses": 4,
    "spriteSheet": "assets/mascots/hanabi/sheet.webp",
    "thumbUrl": "assets/mascots/hanabi/thumb.webp",
    "hairStyle": "soft_long",
    "hairMain": "#4E332D",
    "hairLight": "#825B51",
    "hairDark": "#2B1B18",
    "eyeStyle": "byakugan",
    "eyeMain": "#DDD6FE",
    "eyeLight": "#FAF5FF",
    "outfitStyle": "hyuga_kimono",
    "outfitMain": "#F97316",
    "outfitAccent": "#FFF7ED",
    "accessory": "hyuga_ribbon",
    "skinMain": "#FFF2EA",
    "skinShade": "#F7D5C4",
    "laserColor": "#FB923C",
    "choreLabel": "Sweeping the dojo!",
    "quotes": [
      "Big sis, watch this!",
      "Hehe gotcha!",
      "Byakugan laser!",
      "Ready to spar!"
    ]
  },
  {
    "id": "sofia",
    "name": "Sofia",
    "anime": "Original Companion",
    "seriesGroup": "Originals",
    "tagline": "Cozy 3D Nendoroid Companion",
    "renderStatus": "nendoroid_ready",
    "spriteSheet": "assets/mascots/sofia/sheet.webp",
    "thumbUrl": "assets/mascots/sofia/thumb.webp",
    "fallbackPortrait": "sofia_avatar.jpg",
    "hairStyle": "soft_long",
    "hairMain": "#5C3A2E",
    "hairLight": "#926352",
    "hairDark": "#382018",
    "eyeStyle": "sparkle",
    "eyeMain": "#C25975",
    "eyeLight": "#FBCFE8",
    "outfitStyle": "cardigan",
    "outfitMain": "#E11D48",
    "outfitAccent": "#FFE4E6",
    "accessory": "rose_clip",
    "skinMain": "#FFF1E8",
    "skinShade": "#F9D6C4",
    "laserColor": "#FB7185",
    "choreLabel": "Brewing warm chai~",
    "quotes": [
      "Hehe~",
      "Chai break!",
      "Right here with you!",
      "Pew pew!"
    ]
  }
];
