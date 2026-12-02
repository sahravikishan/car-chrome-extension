/**
 * Apex Cinema - Curated Automotive Wallpapers Registry Data
 * Strictly: Luxury Cars, Sports Cars, Classic Cars, Off-Road & SUVs
 * 
 * Future additions: Call addWallpaper({...}) or add to this array!
 */

const INITIAL_WALLPAPERS = [
  // ==========================================
  // 1. LUXURY CARS
  // ==========================================
  {
    id: 'builtin-lux-3',
    name: 'Mercedes-Maybach S 580 4MATIC',
    category: 'Luxury Cars',
    src: 'assets/wallpapers/luxury/mercedes_maybach_s_580_4matic.jpg',
    mixSrc: 'assets/wallpapers/mixup/mercedes_maybach_s_580_4matic.jpg',
    thumb: 'assets/wallpapers/thumbs/mercedes_maybach_s_580_4matic.jpg',
    meta: '4.0L Biturbo V8 Mild Hybrid • 496 HP • Intelligent AWD',
    camera: 'SONY A7R V // 85MM F/1.4 GM',
    isBuiltin: true
  },
  {
    id: 'builtin-lux-4',
    name: 'Mercedes-Maybach SL 680 Monogram',
    category: 'Luxury Cars',
    src: 'assets/wallpapers/luxury/mercedes-maybach-sl.jpg',
    mixSrc: 'assets/wallpapers/mixup/mercedes-maybach-sl.jpg',
    thumb: 'assets/wallpapers/thumbs/mercedes-maybach-sl.jpg',
    meta: '4.0L Biturbo V8 • 577 HP • Open-Air Grand Touring Roadster',
    camera: 'SONY A1 // 70-200MM F/2.8 GM II',
    isBuiltin: true
  },
  {
    id: 'builtin-lux-5',
    name: 'Maserati GranTurismo Trofeo',
    category: 'Luxury Cars',
    src: 'assets/wallpapers/luxury/maserati-granturismo.jpg',
    mixSrc: 'assets/wallpapers/mixup/maserati-granturismo.jpg',
    thumb: 'assets/wallpapers/thumbs/maserati-granturismo.jpg',
    meta: '3.0L Twin-Turbo Nettuno V6 • 542 HP • Italian Grand Tourer',
    camera: 'CANON R5 // 50MM F/1.2L',
    isBuiltin: true
  },

  // ==========================================
  // 2. SPORTS CARS
  // ==========================================
  {
    id: 'builtin-sport-1',
    name: 'Porsche 911 Turbo S',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/porsche_911_turbo_s.jpg',
    mixSrc: 'assets/wallpapers/mixup/porsche_911_turbo_s.jpg',
    thumb: 'assets/wallpapers/thumbs/porsche_911_turbo_s.jpg',
    meta: '3.8L Twin-Turbo Flat-6 • 640 HP • 0-60 in 2.6s',
    camera: 'CANON R5 // 24-70MM F/2.8L',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-2',
    name: 'Porsche 911 Carrera GTS',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/porsche_911_carrera_gts.jpg',
    mixSrc: 'assets/wallpapers/mixup/porsche_911_carrera_gts.jpg',
    thumb: 'assets/wallpapers/thumbs/porsche_911_carrera_gts.jpg',
    meta: '3.6L T-Hybrid Boxer-6 • 532 HP • Sport Chrono Package',
    camera: 'LEICA M11 // 35MM APO-SUMMICRON',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-3',
    name: 'Porsche 911 Carrera T',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/porsche_911_carrera_t.jpg',
    mixSrc: 'assets/wallpapers/mixup/porsche_911_carrera_t.jpg',
    thumb: 'assets/wallpapers/thumbs/porsche_911_carrera_t.jpg',
    meta: '3.0L Twin-Turbo Flat-6 • 388 HP • Lightweight 6-Speed Manual',
    camera: 'FUJIFILM GFX 100S // 45MM F/2.8',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-4',
    name: 'Ferrari F8 Tributo Rear View',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/ferrari_back_view.jpg',
    mixSrc: 'assets/wallpapers/mixup/ferrari_back_view.jpg',
    thumb: 'assets/wallpapers/thumbs/ferrari_back_view.jpg',
    meta: '3.9L Twin-Turbo V8 • 710 HP • Quad Titanium Exhaust',
    camera: 'SONY A7R V // 85MM F/1.4 GM',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-5',
    name: 'Ferrari Portofino M',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/ferrari-portofino.jpg',
    mixSrc: 'assets/wallpapers/mixup/ferrari-portofino.jpg',
    thumb: 'assets/wallpapers/thumbs/ferrari-portofino.jpg',
    meta: '3.9L Twin-Turbo V8 • 612 HP • 8-Speed Dual Clutch Spider',
    camera: 'HASSELBLAD X2D // 55MM F/2.5',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-6',
    name: 'BMW M4 Competition Coupé',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/bmw_m4.jpg',
    mixSrc: 'assets/wallpapers/mixup/bmw_m4.jpg',
    thumb: 'assets/wallpapers/thumbs/bmw_m4.jpg',
    meta: '3.0L M TwinPower Turbo Inline-6 • 503 HP • M xDrive',
    camera: 'NIKON Z9 // 35MM F/1.8 S',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-8',
    name: 'BMW M4 Competition G82 Green',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/bmw_m4_g82_green.jpg',
    mixSrc: 'assets/wallpapers/mixup/bmw_m4_g82_green.jpg',
    thumb: 'assets/wallpapers/thumbs/bmw_m4_g82_green.jpg',
    meta: '3.0L M TwinPower Turbo S58 • 503 HP • Isle of Man Green',
    camera: 'CANON R5 // 24-70MM F/2.8L',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-9',
    name: 'Mercedes-Benz SLS AMG Gullwing',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/mercedes_benz_sls_amg.jpg',
    mixSrc: 'assets/wallpapers/mixup/mercedes_benz_sls_amg.jpg',
    thumb: 'assets/wallpapers/thumbs/mercedes_benz_sls_amg.jpg',
    meta: '6.2L Naturally Aspirated V8 • 563 HP • Iconic Gullwing Doors',
    camera: 'LEICA M11 // 50MM NOCTILUX',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-10',
    name: 'Porsche 911 GT3 Alpine Snow',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/porsche_911_gt3_snow.jpg',
    mixSrc: 'assets/wallpapers/mixup/porsche_911_gt3_snow.jpg',
    thumb: 'assets/wallpapers/thumbs/porsche_911_gt3_snow.jpg',
    meta: '4.0L High-Revving Boxer-6 • 500 HP • Alpine Mountain Pass',
    camera: 'FUJIFILM GFX 100 II // 45MM F/2.8',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-porsche-classic-front',
    name: 'Porsche 911 Sport Classic (Front View)',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/porsche_911_sport_classic_front.jpg',
    mixSrc: 'assets/wallpapers/mixup/porsche_911_sport_classic_front.jpg',
    thumb: 'assets/wallpapers/thumbs/porsche_911_sport_classic_front.jpg',
    meta: '3.7L Twin-Turbo Flat-6 • 543 HP • Heritage Design Edition',
    camera: 'LEICA SL2 // 50MM F/1.4 SUMMILUX',
    isBuiltin: true
  },
  {
    id: 'builtin-sport-porsche-classic-profile',
    name: 'Porsche 911 Sport Classic (Profile View)',
    category: 'Sports Cars',
    src: 'assets/wallpapers/sports/porsche_911_sport_classic_profile.jpg',
    mixSrc: 'assets/wallpapers/mixup/porsche_911_sport_classic_profile.jpg',
    thumb: 'assets/wallpapers/thumbs/porsche_911_sport_classic_profile.jpg',
    meta: '3.7L Twin-Turbo Flat-6 • 7-Speed Manual • Ducktail Spoiler',
    camera: 'HASSELBLAD X2D 100C // 80MM F/1.9',
    isBuiltin: true
  },

  // ==========================================
  // 3. OFF-ROAD & SUVS
  // ==========================================
  {
    id: 'builtin-offroad-3',
    name: 'Land Rover Defender 110 X',
    category: 'Off-Road & SUVs',
    src: 'assets/wallpapers/offroad/land-rover-defender.jpg',
    mixSrc: 'assets/wallpapers/mixup/land-rover-defender.jpg',
    thumb: 'assets/wallpapers/thumbs/land-rover-defender.jpg',
    meta: '3.0L Turbocharged i6 MHEV • 395 HP • Terrain Response 2',
    camera: 'CANON R5 // 70-200MM F/2.8L',
    isBuiltin: true
  },
  {
    id: 'builtin-offroad-5',
    name: 'Mercedes-AMG G 63 Dynamic Motion',
    category: 'Off-Road & SUVs',
    src: 'assets/wallpapers/offroad/mercedes_amg_g63_running.jpg',
    mixSrc: 'assets/wallpapers/mixup/mercedes_amg_g63_running.jpg',
    thumb: 'assets/wallpapers/thumbs/mercedes_amg_g63_running.jpg',
    meta: '4.0L Handcrafted Biturbo V8 • 577 HP • Highway Action Shot',
    camera: 'HASSELBLAD H6D // 50MM F/2.8',
    isBuiltin: true
  },

  // ==========================================
  // 4. CLASSIC CARS
  // ==========================================
  {
    id: 'builtin-classic-1',
    name: '1967 Shelby Mustang GT500',
    category: 'Classic Cars',
    src: 'assets/wallpapers/classic/shelby_gt500_1967.jpg',
    mixSrc: 'assets/wallpapers/mixup/shelby_gt500_1967.jpg',
    thumb: 'assets/wallpapers/thumbs/shelby_gt500_1967.jpg',
    meta: '428 Police Interceptor V8 • 355 HP • 4-Speed Toploader',
    camera: 'HASSELBLAD 500C // 80MM PLANAR',
    isBuiltin: true
  },
  {
    id: 'builtin-classic-gt350',
    name: '1965 Shelby Mustang GT350',
    category: 'Classic Cars',
    src: 'assets/wallpapers/classic/shelby_gt350_classic.jpg',
    mixSrc: 'assets/wallpapers/mixup/shelby_gt350_classic.jpg',
    thumb: 'assets/wallpapers/thumbs/shelby_gt350_classic.jpg',
    meta: '289 CID K-Code HiPo V8 • 306 HP • Wimbledon White & Guardsman Blue',
    camera: 'HASSELBLAD 500C/M // 80MM F/2.8',
    isBuiltin: true
  },

  // ==========================================
  // 5. CINEMATIC VIDEOS
  // ==========================================
  {
    id: 'builtin-vid-1',
    name: 'Ferrari 812 Superfast',
    category: 'Videos',
    src: 'assets/videos/ferrari_812_superfast.mp4',
    thumb: 'assets/videos/ferrari_812_superfast_thumb.jpg',
    isVideo: true,
    meta: '6.5L Naturally Aspirated V12 • 789 HP • Cinematic Motion',
    camera: 'RED V-RAPTOR 8K // 35MM CINEMA PRIME',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-3',
    name: 'Ford Mustang GT Drift',
    category: 'Videos',
    src: 'assets/videos/ford_mustang_gt.mp4',
    thumb: 'assets/videos/ford_mustang_gt_thumb.jpg',
    isVideo: true,
    meta: '5.0L Coyote V8 • 480 HP • High-Speed Tire Smoke',
    camera: 'RED MONSTRO 8K // 24-70MM T2.9',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-4',
    name: 'Rolls-Royce Heritage Classic & Modern',
    category: 'Videos',
    src: 'assets/videos/rolls_royce_heritage.mp4',
    thumb: 'assets/videos/rolls_royce_heritage_thumb.jpg',
    isVideo: true,
    meta: '6.75L Twin-Turbo V12 & Classic Phantom • Stately Elegance',
    camera: 'SONY VENICE 2 // 50MM T1.5 CINE',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-5',
    name: 'Mercedes-AMG GT Mountain Pass',
    category: 'Videos',
    src: 'assets/videos/mercedes_amg_gt.mp4',
    thumb: 'assets/videos/mercedes_amg_gt_thumb.jpg',
    isVideo: true,
    meta: '4.0L Biturbo V8 • 577 HP • Alpine Ridge Canyon Carving',
    camera: 'ARRI ALEXA 35 // 35MM COOKE S4/i',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-6',
    name: 'Ferrari F40 Heritage Masterpiece',
    category: 'Videos',
    src: 'assets/videos/ferrari_f40_cinematic.mp4',
    thumb: 'assets/videos/ferrari_f40_cinematic_thumb.jpg',
    isVideo: true,
    meta: '2.9L Twin-Turbo V8 • 471 HP • Pure Analog Supercar Icon',
    camera: 'RED V-RAPTOR 8K // 50MM T1.5 CINE',
    isBuiltin: true
  },

  {
    id: 'builtin-vid-9',
    name: 'Mercedes-Benz 300 SL Gullwing',
    category: 'Videos',
    src: 'assets/videos/mercedes_300sl_gullwing.mp4',
    thumb: 'assets/videos/mercedes_300sl_gullwing_thumb.jpg',
    isVideo: true,
    meta: '3.0L Inline-6 • 240 HP • Legendary 1954 Gullwing Doors',
    camera: 'LEICA CINE 1 // 35MM SUMMILUX',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-10',
    name: '1969 Ford Mustang Fastback',
    category: 'Videos',
    src: 'assets/videos/ford_mustang_1969_fastback.mp4',
    thumb: 'assets/videos/ford_mustang_1969_fastback_thumb.jpg',
    isVideo: true,
    meta: '351 Cleveland V8 • 300 HP • Classic American Muscle',
    camera: 'PANAVISION DXL2 // 40MM PRIMO 70',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-12',
    name: 'Rolls-Royce Ghost Black Badge',
    category: 'Videos',
    src: 'assets/videos/rolls_royce_ghost_black_badge.mp4',
    thumb: 'assets/videos/rolls_royce_ghost_black_badge_thumb.jpg',
    isVideo: true,
    meta: '6.75L Twin-Turbo V12 • 592 HP • Dark Luxury Cruiser',
    camera: 'ARRI ALEXA MINI LF // 40MM ANAMORPHIC',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-13',
    name: 'Chevrolet Corvette C8 Stingray',
    category: 'Videos',
    src: 'assets/videos/cevorolate.mp4',
    thumb: 'assets/videos/cevorolate_thumb.jpg',
    isVideo: true,
    meta: '6.2L LT2 V8 • 495 HP • Mid-Engine American Supercar',
    camera: 'SONY FX6 // 50MM T1.5 CINE',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-14',
    name: 'Porsche Mission S Hypercar Concept',
    category: 'Videos',
    src: 'assets/videos/porsche_mission_s.mp4',
    thumb: 'assets/videos/porsche_mission_s_thumb.jpg',
    isVideo: true,
    meta: 'Mid-Engine Architecture • Floating Volumes Design • Vision Model',
    camera: 'ARRI ALEXA MINI LF // 35MM ANAMORPHIC',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-16',
    name: 'Ferrari Portofino M',
    category: 'Videos',
    src: 'assets/videos/ferrari_porfino.mp4',
    thumb: 'assets/videos/ferrari_porfino_thumb.jpg',
    isVideo: true,
    meta: '3.9L Twin-Turbo V8 • 612 HP • Retractable Hardtop Gran Turismo',
    camera: 'RED V-RAPTOR 8K // 50MM T1.5 CINE',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-17',
    name: 'Porsche 911 Turbo S Dynamic Drive',
    category: 'Videos',
    src: 'assets/videos/porsche_911.mp4',
    thumb: 'assets/videos/porsche_911_thumb.jpg',
    isVideo: true,
    meta: '3.7L Twin-Turbo Flat-6 • 640 HP • All-Wheel Drive Precision',
    camera: 'SONY VENICE 2 // 50MM T1.5 CINE',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-18',
    name: 'Mercedes-AMG SL Roadster',
    category: 'Videos',
    src: 'assets/videos/mercedes_sl_new.mp4',
    thumb: 'assets/videos/mercedes_sl_new_thumb.jpg',
    isVideo: true,
    meta: '4.0L Biturbo V8 • 577 HP • Open-Air Grand Touring Performance',
    camera: 'ARRI ALEXA MINI LF // 35MM ANAMORPHIC',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-19',
    name: 'Ferrari Portofino Cinematic Drive',
    category: 'Videos',
    src: 'assets/videos/ferrari_portofino_new.mp4',
    thumb: 'assets/videos/ferrari_portofino_new_thumb.jpg',
    isVideo: true,
    meta: '3.9L Twin-Turbo V8 • 612 HP • Open-Top Grand Touring Motion',
    camera: 'RED V-RAPTOR 8K // 50MM T1.5 CINE',
    isBuiltin: true
  },
  {
    id: 'builtin-vid-20',
    name: 'Porsche 911 Black Edition',
    category: 'Videos',
    src: 'assets/videos/porsche_black.mp4',
    thumb: 'assets/videos/porsche_black_thumb.jpg',
    isVideo: true,
    meta: '3.0L Twin-Turbo Flat-6 • Stealth Obsidian Finish • Night Motion',
    camera: 'SONY VENICE 2 // 35MM ANAMORPHIC',
    isBuiltin: true
  }
];

// Seed into the central WallpaperService registry
if (typeof window !== 'undefined' && window.wallpaperService) {
  window.wallpaperService.addWallpapersBatch(INITIAL_WALLPAPERS);
}

// Backward compatibility references
const BUILTIN_CATEGORIES = [
  'Luxury Cars',
  'Sports Cars',
  'Classic Cars',
  'Off-Road & SUVs',
  'Videos'
];

if (typeof window !== 'undefined') {
  window.BUILTIN_CATEGORIES = BUILTIN_CATEGORIES;
  window.INITIAL_WALLPAPERS = INITIAL_WALLPAPERS;
  
  // Maintain dynamic getter for BUILTIN_WALLPAPERS
  try {
    Object.defineProperty(window, 'BUILTIN_WALLPAPERS', {
      get: function () {
        return window.wallpaperService ? window.wallpaperService.getAllWallpapers() : INITIAL_WALLPAPERS;
      },
      configurable: true
    });
  } catch (e) {
    window.BUILTIN_WALLPAPERS = INITIAL_WALLPAPERS;
  }
}
