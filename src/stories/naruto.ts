import type { Story } from '../types'
import narutoHeight from '../assets/naruto-height.png'

/**
 * Naruto — The Five Great Shinobi Countries & The Ninja World.
 *
 * NOTE: Naruto, its characters, clans, jutsu, and place names are the
 * intellectual property of Masashi Kishimoto / Shueisha / Pierrot. This is
 * user-authored, paraphrased data — a fan-project tribute, not an official work.
 *
 * The map is a SHAPED heightmap of the Shinobi Continent built to echo the
 * canonical ninja world map (rebuild with `node scripts/build-naruto.mjs`):
 *   - WEST: The vast arid sand dunes and sandstone gorges of the Land of Wind
 *     (Sunagakure in its crater basin) and the rugged stone cliffs of the
 *     Land of Earth (Iwagakure).
 *   - CENTER: The buffer states — Land of Rain (Amegakure's metallic towers in
 *     perpetual rain), Land of Grass (Tenchi and Kannabi Bridges), Land of
 *     Rivers (Akatsuki sealing cavern), and the snow-capped Three Wolves
 *     Mountain of the Land of Iron.
 *   - CENTER-SOUTH / EAST: The lush forested heartland of the Land of Fire
 *     (Konohagakure beneath the Hokage Rock, Forest of Death, Naka Shrine,
 *     Tanzaku Town, and the colossal waterfall of the Valley of the End).
 *   - NORTH-EAST: The knife-edge cloud-piercing peaks of the Land of Lightning
 *     (Kumogakure, Mount Unraikyō, and the roaming Island Turtle).
 *   - EAST / SOUTH-EAST: The Eastern Sea, the Land of Waves, and the mist-bound
 *     volcanic islands of the Land of Water (Kirigakure).
 *
 * The story spans two sagas — Part I (The Path of the Ninja) and Part II
 * (Shippūden: Fate of the Shinobi) — with visits to the sacred Toad Sage realm of
 * MOUNT MYŌBOKU and Obito's KAMUI DIMENSION accessible via the floor switcher.
 */
export const naruto: Story = {
  id: 'naruto',
  title: 'Naruto',
  subtitle: 'The Five Great Shinobi Countries — Fire, Wind, Earth, Lightning & Water',
  author: 'Masashi Kishimoto',
  region: 'The Shinobi World',
  epoch: 'Serialized 1999–2014',
  group: 'fantasy',
  intro:
    'In a world forged by ninja warfare and ancient chakra, five great shinobi ' +
    'nations maintain an uneasy peace. When a boy carrying the spirit of the ' +
    'Nine-Tailed Fox vows to become Hokage, his journey challenges the cycle of ' +
    'hatred that binds the ninja world. Press ▶ Play story to follow Naruto from ' +
    'the Hidden Leaf to the Fourth Shinobi World War, or use the level switcher ' +
    'to ascend to Mount Myōboku.',
  surfaceName: 'The Shinobi Continent',
  ambient: {
    trees: 0.55,
    treeColor: '#3c6e3b',
    treeKind: 'broadleaf',
    birds: 6,
    birdKind: 'raven',
    fish: 4,
    rain: true,
    // Perpetual rain localized over Amegakure (Land of Rain)
    rainArea: { x0: -0.36, x1: -0.08, z0: -0.05, z1: 0.28 },
  },
  terrain: {
    music: {
      title: 'Sakura Sakura',
      credit: 'Traditional Japanese · public domain',
      melody:
        'A4:1 A4:1 B4:2 A4:1 A4:1 B4:2 A4:1 B4:1 C5:1 B4:1 A4:1 B4:1 A4:1 F4:1 ' +
        'E4:2 C4:1 E4:1 F4:2 E4:2 A4:1 B4:1 A4:1 F4:1 E4:4',
      bass: 'A2:8 F2:8 D2:8 E2:8',
      tempo: 60,
      voice: 'flute',
      mood: 'epic',
    },
    seed: 'naruto-world',
    heightmap: narutoHeight,
    aspect: 4 / 3,
    seaLevel: 0.08,
    heightScale: 15,
    rivers: 5,
    detail: true,
    waterColor: '#1d4863',
    biomes: [
      { maxHeight: 0.08, color: '#1d4863', name: 'The Oceans' },
      { maxHeight: 0.14, color: '#c4b589', name: 'Coast & Shore' },
      { maxHeight: 0.32, color: '#4d783d', name: 'Land of Fire' },
      { maxHeight: 0.5, color: '#9e8957', name: 'Wind Dunes & Badlands' },
      { maxHeight: 0.68, color: '#686a5a', name: 'Earth Stone Spires' },
      { maxHeight: 0.85, color: '#666a78', name: 'Lightning Ranges' },
      { maxHeight: 1.0, color: '#eaf0f5', name: 'Iron Snows' },
    ],
  },
  levels: [
    {
      id: 'mount-myoboku',
      title: 'Mount Myōboku',
      subtitle: 'The Sacred Land of Toads · Sage Realm',
      tier: 1,
      ambient: {
        trees: 0.7,
        treeColor: '#4f823a',
        treeKind: 'broadleaf',
        birds: 5,
      },
      terrain: {
        sky: 'heaven',
        seed: 'myoboku-sage-realm',
        seaLevel: 0.2,
        heightScale: 18,
        waterColor: '#4a6f28',
        biomes: [
          { maxHeight: 0.2, color: '#4a6f28', name: 'Sacred Toad Oil' },
          { maxHeight: 0.45, color: '#568a3f', name: 'Moss Meadows' },
          { maxHeight: 0.7, color: '#7a8e52', name: 'Balancing Pinnacles' },
          { maxHeight: 1.0, color: '#9fa87c', name: 'Sage Summits' },
        ],
        music: {
          title: 'The Great Toad Hermit',
          credit: 'Original, written for this atlas',
          melody:
            'E4:2 B4:2 A4:2 G4:2 E4:4 D4:2 E4:2 G4:2 A4:2 B4:2 D5:2 B4:4 A4:2 G4:2',
          bass: 'E2:8 C2:8 G2:8 B2:8',
          tempo: 54,
          voice: 'flute',
          mood: 'mystic',
        },
      },
      markers: [
        {
          id: 'toad-palace',
          name: 'Great Toad Sage Palace',
          kind: 'capital',
          at: { x: 0.0, z: -0.35 },
          description:
            'The grand palace of Gamamaru, the Great Toad Sage, who sleeps ' +
            'upon his throne foreseeing the destiny of the Child of Prophecy.',
        },
        {
          id: 'oil-waterfall',
          name: 'Toad Oil Waterfall',
          kind: 'landmark',
          at: { x: -0.32, z: 0.12 },
          description:
            'Secret spring waterfalls flowing with mystical toad oil that allows ' +
            'the body to draw in nature chakra from the atmosphere.',
        },
        {
          id: 'balancing-spires',
          name: 'Pinnacles of Balance',
          kind: 'landmark',
          at: { x: 0.28, z: 0.22 },
          description:
            'Razor-sharp stone pinnacles where ninja sit atop wooden boards, ' +
            'learning to remain perfectly still to balance physical, spiritual, ' +
            'and natural energy.',
        },
        {
          id: 'stone-memorial',
          name: 'Memorial of the Petrified',
          kind: 'ruin',
          at: { x: 0.05, z: 0.45 },
          description:
            'Stone statues of past disciples who absorbed too much natural ' +
            'energy without proper balance and permanently transformed into toads.',
        },
      ],
      routes: [
        {
          id: 'path-sage-training',
          name: 'Path of Senjutsu Training',
          points: [
            { x: -0.32, z: 0.12 },
            { x: 0.05, z: 0.45 },
            { x: 0.28, z: 0.22 },
            { x: 0.0, z: -0.35 },
          ],
          color: '#e5a823',
          style: 'solid',
          description: 'The pilgrimage path between the sacred oil springs, stone spires, and Gamamaru’s shrine.',
        },
      ],
      regions: [
        { id: 'oil-pools', name: 'The Sacred Oil Pools', at: { x: -0.28, z: 0.05 }, scale: 1.0 },
        { id: 'balancing-cliffs', name: 'Pinnacles of Balance', at: { x: 0.25, z: 0.15 }, scale: 1.0 },
        { id: 'toad-hall', name: 'Palace of the Toad Sage', at: { x: 0.0, z: -0.45 }, scale: 1.1 },
      ],
    },
    {
      id: 'kamui-dimension',
      title: 'Kamui Dimension',
      subtitle: 'Obito & Kakashi’s Spatial Domain',
      tier: -1,
      terrain: {
        sky: 'cavern',
        seed: 'kamui-dimension-void',
        seaLevel: 0.1,
        heightScale: 14,
        waterColor: '#11141a',
        biomes: [
          { maxHeight: 0.1, color: '#11141a', name: 'Spatial Void' },
          { maxHeight: 0.4, color: '#2c313a', name: 'Monolith Foundations' },
          { maxHeight: 0.75, color: '#4a505c', name: 'Geometric Blocks' },
          { maxHeight: 1.0, color: '#737a88', name: 'Upper Pillars' },
        ],
        music: {
          title: 'Void of the Mangekyō',
          credit: 'Original, written for this atlas',
          melody:
            'D4:2 F4:2 E4:2 C4:2 D4:4 Bb3:2 C4:2 D4:2 F4:2 G4:2 A4:2 F4:4 E4:2 C4:2',
          bass: 'D2:8 Bb1:8 G1:8 A1:8',
          tempo: 50,
          voice: 'strings',
          mood: 'dark',
        },
      },
      markers: [
        {
          id: 'monolith-platform',
          name: 'Platform of Destiny',
          kind: 'battle',
          at: { x: 0.0, z: 0.0 },
          description:
            'The central floating stone pillar where Kakashi Hatake and Obito ' +
            'Uchiha fought their climactic duel of taijutsu, genjutsu, and lightning.',
        },
        {
          id: 'spatial-armory',
          name: 'Spatial Relic Cache',
          kind: 'landmark',
          at: { x: -0.3, z: -0.25 },
          description:
            'Giant shuriken, chakra receiver rods, and weapons teleported and ' +
            'stored across the geometric blocks by Obito’s right eye.',
        },
        {
          id: 'kamui-vortex',
          name: 'Dimensional Vortex Gate',
          kind: 'landmark',
          at: { x: 0.35, z: 0.3 },
          description:
            'The swirling spatial rift that connects the Kamui pocket dimension ' +
            'to the physical shinobi world.',
        },
      ],
      routes: [
        {
          id: 'path-kamui-bridge',
          name: 'Path of the Dimensional Bridge',
          points: [
            { x: -0.3, z: -0.25 },
            { x: 0.0, z: 0.0 },
            { x: 0.35, z: 0.3 },
          ],
          color: '#8b44bb',
          style: 'dashed',
          description: 'The spatial crossing between the floating monoliths inside the Kamui void.',
        },
      ],
      regions: [
        { id: 'kamui-center', name: 'The Central Monoliths', at: { x: 0.0, z: -0.08 }, scale: 1.1 },
        { id: 'kamui-void-outer', name: 'The Dimensional Abyss', at: { x: 0.3, z: 0.4 }, scale: 0.9 },
      ],
    },
  ],
  markers: [
    // ---------------- Land of Fire (Hi no Kuni) ----------------
    {
      id: 'konoha',
      name: 'Konohagakure — Hidden Leaf Village',
      kind: 'capital',
      at: { x: 0.12, z: 0.28 },
      description:
        'The village hidden in the leaves, founded by Hashirama Senju and ' +
        'Madara Uchiha. Nestled in dense forests beneath the carved stone faces ' +
        'of its Hokage, it is the heart of the Will of Fire.',
    },
    {
      id: 'hokage-rock',
      name: 'Hokage Monument',
      kind: 'landmark',
      at: { x: 0.13, z: 0.24 },
      description:
        'The iconic cliff overlooking the Hidden Leaf, carved with the faces ' +
        'of the Hokage who have guided and protected the village.',
    },
    {
      id: 'forest-of-death',
      name: 'The Forest of Death',
      kind: 'forest',
      at: { x: 0.04, z: 0.32 },
      description:
        'The 44th Training Ground: a perilous circular forest of towering trees, ' +
        'giant man-eating beasts, and venomous plants where the second stage ' +
        'of the Chūnin Exams takes place.',
    },
    {
      id: 'naka-shrine',
      name: 'Naka Shrine & Uchiha Hideout',
      kind: 'ruin',
      at: { x: 0.18, z: 0.42 },
      description:
        'The ancestral meeting hall of the Uchiha clan with its secret stone ' +
        'tablet beneath the tatami mats, and the mountain fortress where ' +
        'Sasuke and Itachi fought their fated battle.',
    },
    {
      id: 'fire-temple',
      name: 'The Fire Temple',
      kind: 'landmark',
      at: { x: 0.02, z: 0.52 },
      description:
        'A revered monastery inhabited by the Ninja Monks, guarded by iron gates ' +
        'and the legendary Guardian Shinobi Twelve.',
    },
    {
      id: 'tanzaku-town',
      name: 'Tanzaku Quarters & Castle',
      kind: 'town',
      at: { x: -0.08, z: 0.16 },
      description:
        'A bustling market town known for hot springs, festivals, and gambling ' +
        'parlors where Jiraiya and Naruto searched for Lady Tsunade.',
    },
    {
      id: 'valley-of-the-end',
      name: 'The Valley of the End',
      kind: 'battle',
      at: { x: 0.16, z: -0.02 },
      description:
        'The colossal waterfall at the border of Fire and Sound, flanked by ' +
        'towering statues of Hashirama Senju and Madara Uchiha — the sacred ' +
        'ground of Naruto and Sasuke’s legendary clashes.',
    },

    // ---------------- Land of Wind & Rivers ----------------
    {
      id: 'sunagakure',
      name: 'Sunagakure — Hidden Sand Village',
      kind: 'capital',
      at: { x: -0.65, z: 0.55 },
      description:
        'The village hidden in the sand, nestled in a deep sandstone crater ' +
        'fortified by sheer canyon cliffs and fierce desert sandstorms.',
    },
    {
      id: 'demon-desert',
      name: 'Demon Desert (Maoi Dunes)',
      kind: 'landmark',
      at: { x: -0.72, z: 0.32 },
      description:
        'A vast, treacherous ocean of dunes in the Land of Wind, infamous for ' +
        'giant scorpions, quicksand, and scorching heat.',
    },
    {
      id: 'rouran',
      name: 'Ruins of Rōran',
      kind: 'ruin',
      at: { x: -0.52, z: 0.72 },
      description:
        'An ancient desert kingdom of towering spires built over the ' +
        'Ryūmyaku (Dragon Vein), an infinite source of ancient chakra.',
    },
    {
      id: 'akatsuki-hideout',
      name: 'Akatsuki Sealing Cavern',
      kind: 'danger',
      at: { x: -0.26, z: 0.48 },
      description:
        'A concealed cave sealed behind the Five-Seal Barrier in the Land of ' +
        'Rivers, where the Akatsuki summoned the Demonic Statue of the Outer Path.',
    },

    // ---------------- Land of Rain & Grass & Sound ----------------
    {
      id: 'amegakure',
      name: 'Amegakure — Hidden Rain Village',
      kind: 'city',
      at: { x: -0.22, z: 0.12 },
      description:
        'A heavily industrial fortress city of metallic skyscrapers shrouded in ' +
        'perpetual downpour, ruled from the shadows by Pain and Konan.',
    },
    {
      id: 'tenchi-bridge',
      name: 'Tenchi Bridge',
      kind: 'landmark',
      at: { x: -0.18, z: -0.08 },
      description:
        'The Heaven and Earth Bridge spanning a deep river canyon in the Land ' +
        'of Grass, where Team Yamato met the spy Sasori promised.',
    },
    {
      id: 'kannabi-bridge',
      name: 'Kannabi Bridge',
      kind: 'battle',
      at: { x: -0.28, z: -0.18 },
      description:
        'A vital supply line bridge in the Land of Grass whose destruction by ' +
        'Team Minato turned the tide of the Third Shinobi World War.',
    },
    {
      id: 'otogakure-hideout',
      name: 'Otogakure Lair',
      kind: 'danger',
      at: { x: 0.08, z: -0.22 },
      description:
        'Orochimaru’s subterranean laboratory and stronghold in the Land of ' +
        'Sound, filled with genetic test chambers and curse-mark disciples.',
    },
    {
      id: 'ryuchi-cave',
      name: 'Ryūchi Cave',
      kind: 'landmark',
      at: { x: 0.25, z: -0.28 },
      description:
        'The legendary hidden dwelling of the White Snake Sage, where ninja ' +
        'undergo trials to achieve Snake Sage Mode.',
    },

    // ---------------- Land of Earth (Tsuchi no Kuni) ----------------
    {
      id: 'iwagakure',
      name: 'Iwagakure — Hidden Stone Village',
      kind: 'capital',
      at: { x: -0.62, z: -0.58 },
      description:
        'The village hidden in the stones, carved directly into towering rocky ' +
        'cliffs and defended by stone ramparts and the mastery of Earth Release.',
    },
    {
      id: 'stone-needles',
      name: 'Stone Needle Valley',
      kind: 'landmark',
      at: { x: -0.45, z: -0.42 },
      description:
        'A labyrinthine valley of needle-thin stone pinnacles carved by ancient ' +
        'earth jutsu and harsh winds.',
    },

    // ---------------- Land of Iron & Neutral Buffer ----------------
    {
      id: 'three-wolves-mountain',
      name: 'Three Wolves Mountain & Citadel',
      kind: 'landmark',
      at: { x: 0.05, z: -0.55 },
      description:
        'The snow-swept mountain citadel of the samurai nation of Iron, site of ' +
        'the historic Five Kage Summit hosted by General Mifune.',
    },
    {
      id: 'hot-springs-town',
      name: 'Hot Water Valley',
      kind: 'town',
      at: { x: 0.32, z: -0.22 },
      description:
        'A scenic resort land of bubbling natural hot springs between Fire and ' +
        'Lightning that renounced ninja warfare for pacifism.',
    },

    // ---------------- Land of Lightning (Kaminari no Kuni) ----------------
    {
      id: 'kumogakure',
      name: 'Kumogakure — Hidden Cloud Village',
      kind: 'capital',
      at: { x: 0.62, z: -0.58 },
      description:
        'The village hidden in the clouds, raised high on jagged mountain peaks ' +
        'piercing through the cloud sea, guarded by the Raikage and the Eight-Tails.',
    },
    {
      id: 'unraikyo',
      name: 'Valley of Clouds and Lightning',
      kind: 'landmark',
      at: { x: 0.48, z: -0.42 },
      description:
        'Unraikyō — a breathtaking mountainous lake surrounded by thunderclouds ' +
        'where Killer B trains in solitude and fought Sasuke’s Taka.',
    },
    {
      id: 'turtle-island',
      name: 'Island Turtle (Genbu)',
      kind: 'port',
      at: { x: 0.78, z: -0.18 },
      description:
        'A colossal ancient wandering sea turtle carrying a primeval jungle and ' +
        'the Waterfall of Truth, used to conceal Naruto and Killer B during the war.',
    },
    {
      id: 'war-battlefield',
      name: 'Shinobi Alliance War Battlefield',
      kind: 'battle',
      at: { x: 0.38, z: -0.32 },
      description:
        'The vast coastal desert wasteland where eighty thousand allied shinobi ' +
        'clashed with Obito, Madara, the Ten-Tails, and the Reanimation Army.',
    },

    // ---------------- Land of Waves & Land of Water ----------------
    {
      id: 'naruto-bridge',
      name: 'The Great Naruto Bridge',
      kind: 'landmark',
      at: { x: 0.48, z: 0.38 },
      description:
        'The monumental suspension bridge linking the Land of Waves to the ' +
        'mainland, named in honour of Naruto after Team 7’s battle with Zabuza and Haku.',
    },
    {
      id: 'kirigakure',
      name: 'Kirigakure — Hidden Mist Village',
      kind: 'capital',
      at: { x: 0.74, z: 0.52 },
      description:
        'The village hidden in the mist, built within mountainous ravines ' +
        'shrouded in fog. Former home of the Seven Ninja Swordsmen and the Bloody Mist.',
    },
    {
      id: 'mizukage-estate',
      name: 'Isle of Mist & Port',
      kind: 'port',
      at: { x: 0.65, z: 0.42 },
      description:
        'The rocky island gateway to the Land of Water, where ferries dock from ' +
        'the mainland under heavy surveillance.',
    },
    {
      id: 'kaguya-valley',
      name: 'Kaguya Clan Valley',
      kind: 'ruin',
      at: { x: 0.82, z: 0.68 },
      description:
        'A wild coastal gorge where the battle-crazed bone-wielding Kaguya ' +
        'clan made their final revolt against the Mist.',
    },
  ],
  routes: [
    {
      id: 'route-waves',
      name: 'The Land of Waves & Eastern Sea Path',
      points: [
        { x: 0.12, z: 0.28 },
        { x: 0.3, z: 0.33 },
        { x: 0.48, z: 0.38 },
        { x: 0.65, z: 0.42 },
        { x: 0.74, z: 0.52 },
        { x: 0.82, z: 0.68 },
      ],
      color: '#3498db',
      style: 'solid',
      description: 'Team 7’s first mission route to the Land of Waves and across the eastern sea to the Hidden Mist.',
    },
    {
      id: 'route-wind-rescue',
      name: 'Kazekage Rescue & Southern Silk Road',
      points: [
        { x: 0.12, z: 0.28 },
        { x: 0.04, z: 0.32 },
        { x: 0.02, z: 0.52 },
        { x: -0.26, z: 0.48 },
        { x: -0.45, z: 0.52 },
        { x: -0.65, z: 0.55 },
        { x: -0.52, z: 0.72 },
      ],
      color: '#e67e22',
      style: 'solid',
      description: 'The overland march from Konoha through the Land of Rivers to the Sand Village and Rōran.',
    },
    {
      id: 'route-wind-north',
      name: 'Demon Desert to Rain Crossing',
      points: [
        { x: -0.65, z: 0.55 },
        { x: -0.72, z: 0.32 },
        { x: -0.35, z: 0.22 },
        { x: -0.22, z: 0.12 },
      ],
      color: '#d4ac0d',
      style: 'dashed',
      description: 'The northern desert trade route linking Sunagakure to the borders of the Land of Rain.',
    },
    {
      id: 'route-fire-north',
      name: 'Northern Fire & Sound Corridor',
      points: [
        { x: 0.12, z: 0.28 },
        { x: 0.13, z: 0.24 },
        { x: -0.08, z: 0.16 },
        { x: 0.16, z: -0.02 },
        { x: 0.08, z: -0.22 },
        { x: 0.25, z: -0.28 },
      ],
      color: '#e74c3c',
      style: 'solid',
      description: 'The road past Tanzaku Town to the Valley of the End and Orochimaru’s hideouts.',
    },
    {
      id: 'route-grass-earth',
      name: 'Kannabi Highway & Earth Pass',
      points: [
        { x: -0.22, z: 0.12 },
        { x: -0.18, z: -0.08 },
        { x: -0.28, z: -0.18 },
        { x: -0.45, z: -0.42 },
        { x: -0.62, z: -0.58 },
      ],
      color: '#8e44ad',
      style: 'solid',
      description: 'The strategic highway through the Land of Grass linking Rain and the Stone Village.',
    },
    {
      id: 'route-summit-lightning',
      name: 'Five Kage Summit & Lightning Highway',
      points: [
        { x: 0.12, z: 0.28 },
        { x: 0.16, z: -0.02 },
        { x: 0.32, z: -0.22 },
        { x: 0.38, z: -0.32 },
        { x: 0.05, z: -0.55 },
        { x: 0.48, z: -0.42 },
        { x: 0.62, z: -0.58 },
      ],
      color: '#2980b9',
      style: 'solid',
      description: 'The grand highway north through the Land of Iron into the peaks of Kumogakure.',
    },
    {
      id: 'route-turtle-island',
      name: 'The Sea Road to Genbu',
      points: [
        { x: 0.38, z: -0.32 },
        { x: 0.58, z: -0.25 },
        { x: 0.78, z: -0.18 },
      ],
      color: '#1abc9c',
      style: 'dashed',
      description: 'The secret naval route to the roaming Island Turtle in the eastern ocean.',
    },
    {
      id: 'route-uchiha-legacy',
      name: 'Path of the Uchiha Ancestry',
      points: [
        { x: 0.12, z: 0.28 },
        { x: 0.18, z: 0.42 },
      ],
      color: '#c0392b',
      style: 'solid',
      description: 'The road from the Leaf Village to Naka Shrine and the Uchiha battleground.',
    },
  ],
  regions: [
    { id: 'fire-country', name: 'Land of Fire (Hi no Kuni)', at: { x: 0.15, z: 0.35 }, scale: 1.3 },
    { id: 'wind-country', name: 'Land of Wind (Kaze no Kuni)', at: { x: -0.65, z: 0.45 }, scale: 1.3 },
    { id: 'earth-country', name: 'Land of Earth (Tsuchi no Kuni)', at: { x: -0.62, z: -0.45 }, scale: 1.2 },
    { id: 'lightning-country', name: 'Land of Lightning (Kaminari no Kuni)', at: { x: 0.62, z: -0.48 }, scale: 1.2 },
    { id: 'water-country', name: 'Land of Water (Mizu no Kuni)', at: { x: 0.75, z: 0.6 }, scale: 1.2 },
    { id: 'rain-country', name: 'Land of Rain (Amegakure)', at: { x: -0.25, z: 0.18 }, scale: 0.9 },
    { id: 'grass-country', name: 'Land of Grass (Kusagakure)', at: { x: -0.22, z: -0.12 }, scale: 0.85 },
    { id: 'rivers-country', name: 'Land of Rivers', at: { x: -0.22, z: 0.45 }, scale: 0.85 },
    { id: 'iron-country', name: 'Land of Iron (Tetsu no Kuni)', at: { x: 0.05, z: -0.48 }, scale: 0.9 },
    { id: 'sound-country', name: 'Land of Sound / Rice Fields', at: { x: 0.15, z: -0.2 }, scale: 0.9 },
    { id: 'waves-country', name: 'Land of Waves', at: { x: 0.48, z: 0.42 }, scale: 0.8 },
  ],
  elements: [
    {
      id: 'kurama',
      name: 'Kurama — The Nine-Tailed Fox',
      glyph: '🦊',
      description: 'The ancient beast of calamity sealed within Naruto Uzumaki, whose chakra turns from a curse into salvation.',
      journey: [
        { marker: 'konoha', sinceChapter: 0, note: 'Sealed inside newborn Naruto by Fourth Hokage Minato' },
        { marker: 'naruto-bridge', sinceChapter: 1, note: 'Crimson chakra leaks during the battle against Haku' },
        { marker: 'tanzaku-town', sinceChapter: 4, note: 'Chakra summoned to complete the Rasengan training' },
        { marker: 'valley-of-the-end', sinceChapter: 5, note: 'One-Tailed Cloak erupts against Sasuke’s Curse Mark' },
        { marker: 'akatsuki-hideout', sinceChapter: 6, note: 'Targeted by Akatsuki for extraction' },
        { marker: 'tenchi-bridge', sinceChapter: 7, note: 'Four-Tails form devastates the landscape against Orochimaru' },
        { marker: 'toad-palace', sinceChapter: 10, note: 'Naruto trains in Sage Mode to suppress the demon’s rage' },
        { marker: 'turtle-island', sinceChapter: 13, note: 'Naruto conquers Kurama’s hatred with Kushina’s aid' },
        { marker: 'war-battlefield', sinceChapter: 14, note: 'Bonds with Naruto as true partner in Kurama Link Mode' },
        { marker: 'valley-of-the-end', sinceChapter: 15, note: 'Gives his final chakra to Naruto during the final clash' },
      ],
    },
    {
      id: 'scroll-of-seals',
      name: 'The Scroll of Seals',
      glyph: '📜',
      description: 'The sacred forbidden scroll containing dangerous kinjutsu created by the First Hokage.',
      journey: [
        { marker: 'konoha', sinceChapter: 0, note: 'Stolen by Naruto; learns the Multi-Shadow Clone Technique' },
        { marker: 'forest-of-death', sinceChapter: 2, note: 'Kept secure within the Hokage residence archives' },
      ],
    },
    {
      id: 'sword-of-kusanagi',
      name: 'The Sword of Kusanagi',
      glyph: '⚔️',
      description: 'The grass-cleaving legendary blade wielded by Orochimaru and Sasuke Uchiha.',
      journey: [
        { marker: 'konoha', sinceChapter: 3, note: 'Summoned by Orochimaru during the duel with the Third Hokage' },
        { marker: 'otogakure-hideout', sinceChapter: 7, note: 'Wielded by Sasuke infused with Chidori lightning' },
        { marker: 'naka-shrine', sinceChapter: 8, note: 'Used in the death match against Itachi' },
        { marker: 'war-battlefield', sinceChapter: 14, note: 'Used by Sasuke to fight Madara and Kaguya Ōtsutsuki' },
      ],
    },
  ],
  books: [
    {
      id: 'part-1',
      title: 'Part I — The Path of the Ninja',
      subtitle: 'The Genin Days of Team 7',
      chapters: [
        {
          id: 'enter-naruto',
          title: 'Chapter 1: The Boy with the Demon Fox',
          narration:
            'In the Hidden Leaf Village, an orphaned troublemaker named Naruto ' +
            'Uzumaki is despised for carrying the Nine-Tailed Fox sealed within ' +
            'him. Tricked into stealing the Scroll of Seals, Naruto masters the ' +
            'Multi-Shadow Clone Jutsu to save his teacher Iruka, earning his ninja ' +
            'headband and joining Team 7 with Sasuke Uchiha and Sakura Haruno ' +
            'under Kakashi Hatake.',
          quote: {
            text: 'I’m going to make everyone acknowledge my existence! I’m going to become Hokage!',
            source: 'Chapter 1 · trans. VIZ Media',
          },
          focus: { marker: 'konoha', distance: 38, pitch: 48, heading: 15 },
          reveal: {
            markers: ['konoha', 'hokage-rock'],
            routes: ['route-waves'],
            regions: ['fire-country'],
          },
          highlight: { markers: ['konoha', 'hokage-rock'] },
        },
        {
          id: 'land-of-waves',
          title: 'Chapter 2: The Battle on the Great Bridge',
          narration:
            'Team 7 takes on their first true C-rank mission escorting the bridge ' +
            'builder Tazuna to the impoverished Land of Waves. Confronted by ' +
            'the rogue swordsman Zabuza Momochi and the masked youth Haku, Naruto ' +
            'and Sasuke awaken their inner strength on the misty bridge, discovering ' +
            'the tragedy of ninja tools and inspiring a downtrodden nation.',
          quote: {
            text: 'A person becomes truly strong when they have something precious to protect.',
            source: 'Chapter 25 · trans. VIZ Media',
          },
          focus: { marker: 'naruto-bridge', distance: 36, pitch: 42, heading: 45 },
          reveal: {
            markers: ['naruto-bridge'],
            routes: ['route-waves'],
            regions: ['waves-country'],
          },
          highlight: { markers: ['naruto-bridge'] },
        },
        {
          id: 'forest-of-death',
          title: 'Chapter 3: The Forest of Death & The Curse Mark',
          narration:
            'Genin from across the world gather in Konoha for the Chūnin Exams. ' +
            'Inside the perilous 44th Training Ground, Team 7 is ambushed by ' +
            'Orochimaru in disguise, who brands Sasuke with the Cursed Seal of ' +
            'Heaven. Despite overwhelming terror, the genin persevere to reach ' +
            'the central exam tower.',
          focus: { marker: 'forest-of-death', distance: 32, pitch: 46, heading: -30 },
          reveal: {
            markers: ['forest-of-death'],
            routes: ['route-wind-rescue'],
          },
          highlight: { markers: ['forest-of-death'] },
        },
        {
          id: 'konoha-crush',
          title: 'Chapter 4: The Konoha Crush & The Third Hokage’s Will',
          narration:
            'During the exam finals, the Sound and Sand launch a joint invasion ' +
            'of Konoha. The Third Hokage Hiruzen Sarutobi sacrifices his soul to ' +
            'seal Orochimaru’s arms with the Reaper Death Seal, while Naruto ' +
            'summons Gamabunta to defeat the transformed One-Tail Jinchūriki, ' +
            'Gaara of the Sand, changing Gaara’s heart forever.',
          quote: {
            text: 'When the tree leaves dance, one shall find flames. The fire’s shadow will illuminate the village.',
            source: 'Chapter 118 · trans. VIZ Media',
          },
          focus: { marker: 'konoha', distance: 34, pitch: 45, heading: 10 },
          highlight: { markers: ['konoha', 'hokage-rock'] },
        },
        {
          id: 'search-for-tsunade',
          title: 'Chapter 5: Search for the Fifth Hokage',
          narration:
            'Jiraiya takes Naruto on a journey to find the legendary Tsunade and ' +
            'offer her the title of Fifth Hokage. At Tanzaku Castle, Naruto masters ' +
            'the Rasengan in a desperate battle against Kabuto, while Tsunade ' +
            'overcomes her hemophobia to crush Orochimaru in a three-way ' +
            'deadlock of giant summons.',
          focus: { marker: 'tanzaku-town', distance: 34, pitch: 44, heading: -15 },
          reveal: {
            markers: ['tanzaku-town'],
            routes: ['route-fire-north'],
          },
          highlight: { markers: ['tanzaku-town'] },
        },
        {
          id: 'valley-of-end-part1',
          title: 'Chapter 6: Fated Duel at the Valley of the End',
          narration:
            'Seduced by Orochimaru’s promises of power to avenge his clan, Sasuke ' +
            'defects from the village. Naruto and the Leaf genin pursue the Sound ' +
            'Four to the towering statues of the Valley of the End. Clashing with ' +
            'Rasengan against Chidori and Fox against Curse Mark, Sasuke stands ' +
            'victorious and walks into the darkness.',
          quote: {
            text: 'Because you’re my friend! That’s why I have to stop you!',
            source: 'Chapter 229 · trans. VIZ Media',
          },
          focus: { marker: 'valley-of-the-end', distance: 30, pitch: 40, heading: 60 },
          reveal: {
            markers: ['valley-of-the-end', 'otogakure-hideout'],
            routes: ['route-fire-north'],
            regions: ['sound-country'],
          },
          highlight: { markers: ['valley-of-the-end'] },
        },
      ],
    },
    {
      id: 'part-2',
      title: 'Part II — Shippūden: Fate of the Shinobi',
      subtitle: 'The Akatsuki War & The Dawn of Peace',
      chapters: [
        {
          id: 'kazekage-rescue',
          title: 'Chapter 7: The Kazekage’s Rescue',
          narration:
            'After two and a half years of training with Jiraiya, Naruto returns ' +
            'to find Gaara, now Fifth Kazekage, captured by Akatsuki members ' +
            'Deidara and Sasori. Team Kakashi and Team Guy race across the Land ' +
            'of Rivers, where Sakura and Elder Chiyo defeat Sasori in his secret ' +
            'cavern, and Lady Chiyo sacrifices her life to resurrect Gaara.',
          focus: { marker: 'akatsuki-hideout', distance: 34, pitch: 45, heading: -45 },
          reveal: {
            markers: ['akatsuki-hideout', 'sunagakure', 'demon-desert', 'rouran'],
            routes: ['route-wind-rescue', 'route-wind-north'],
            regions: ['wind-country', 'rivers-country'],
          },
          highlight: { markers: ['akatsuki-hideout', 'sunagakure'] },
        },
        {
          id: 'tenchi-bridge',
          title: 'Chapter 8: Encounter at the Tenchi Bridge',
          narration:
            'Guided by Sasori’s dying clue, Team Yamato journeys to the Tenchi ' +
            'Bridge in the Land of Grass to intercept the spy within Orochimaru’s ' +
            'ranks. When Kabuto springs an ambush, an enraged Naruto unleashes ' +
            'four tails of the Nine-Tails, destroying the bridge before tracking ' +
            'the snake lair and confronting an emotionally severed Sasuke.',
          focus: { marker: 'tenchi-bridge', distance: 32, pitch: 42, heading: 30 },
          reveal: {
            markers: ['tenchi-bridge', 'kannabi-bridge', 'ryuchi-cave'],
            routes: ['route-grass-earth'],
            regions: ['grass-country'],
          },
          highlight: { markers: ['tenchi-bridge', 'otogakure-hideout'] },
        },
        {
          id: 'brothers-fated-battle',
          title: 'Chapter 9: The Brothers’ Destiny at Naka Shrine',
          narration:
            'Having absorbed Orochimaru, Sasuke tracks his brother Itachi to ' +
            'the ancestral ruins of the Uchiha. In a catastrophic showdown of ' +
            'Tsukuyomi, Amaterasu, and the Kirin lightning dragon, Itachi ' +
            'succumbs to his fatal illness, with his final breath tapping ' +
            'Sasuke’s forehead with love before collapsing.',
          quote: {
            text: 'Forgive me, Sasuke... this is the last time.',
            source: 'Chapter 393 · trans. VIZ Media',
          },
          focus: { marker: 'naka-shrine', distance: 30, pitch: 45, heading: -10 },
          reveal: {
            markers: ['naka-shrine', 'fire-temple'],
            routes: ['route-uchiha-legacy'],
          },
          highlight: { markers: ['naka-shrine'] },
        },
        {
          id: 'tale-of-jiraiya',
          title: 'Chapter 10: The Tale of Jiraiya the Gallant',
          narration:
            'Jiraiya infiltrates the storm-lashed fortress of Amegakure to ' +
            'uncover the identity of Akatsuki’s leader, Pain. Battling the Six ' +
            'Paths of Pain with toad sages Pa and Ma, the Gallant Hermit discovers ' +
            'the secret of the Rinnegan and carves a dying code onto Pa’s back ' +
            'before sinking into the watery depths with a smile.',
          quote: {
            text: 'A ninja’s life is not measured by how they live, but rather what they manage to accomplish before their death.',
            source: 'Chapter 383 · trans. VIZ Media',
          },
          focus: { marker: 'amegakure', distance: 34, pitch: 46, heading: -20 },
          reveal: {
            markers: ['amegakure'],
            routes: ['route-grass-earth'],
            regions: ['rain-country'],
          },
          highlight: { markers: ['amegakure'] },
        },
        {
          id: 'sage-of-myoboku',
          title: 'Chapter 11: The Sage of Mount Myōboku',
          narration:
            'Devastated by his master’s death, Naruto is summoned to the sacred ' +
            'realm of Mount Myōboku by Lord Fukasaku. Balancing atop perilous ' +
            'stone needles and gathering natural energy from the sacred oil pools, ' +
            'Naruto achieves perfect Sage Mode, succeeding where even Jiraiya ' +
            'struggled.',
          focus: { marker: 'toad-palace', distance: 32, pitch: 42, heading: 0 },
          level: 'mount-myoboku',
          reveal: {
            markers: ['toad-palace', 'oil-waterfall', 'balancing-spires', 'stone-memorial'],
            routes: ['path-sage-training'],
            regions: ['oil-pools', 'balancing-cliffs', 'toad-hall'],
          },
          highlight: { markers: ['toad-palace', 'balancing-spires'] },
        },
        {
          id: 'pain-assault',
          title: 'Chapter 12: Pain’s Assault & The Will of the Leaf',
          narration:
            'Pain launches an apocalyptic assault on Konoha, flattening the entire ' +
            'village with a massive Shinra Tensei. Sage Naruto arrives in a blast of ' +
            'smoke atop giant toads to vanquish the Six Paths. Meeting Nagato in ' +
            'his tree sanctuary, Naruto shares his resolve to break the cycle of ' +
            'revenge, moving Nagato to cast the Samsara Heavenly Life Technique ' +
            'and revive the fallen villagers.',
          quote: {
            text: 'I’m going to break the curse. If there’s such a thing as peace, I’ll find it!',
            source: 'Chapter 448 · trans. VIZ Media',
          },
          focus: { marker: 'konoha', distance: 32, pitch: 48, heading: 15 },
          highlight: { markers: ['konoha'] },
        },
        {
          id: 'five-kage-summit',
          title: 'Chapter 13: The Five Kage Summit in the Iron Mountains',
          narration:
            'The leaders of the Five Great Shinobi Countries assemble at the ' +
            'Three Wolves Mountain in the Land of Iron. Sasuke’s Taka infiltrates ' +
            'the summit to assassinate Danzō, battling the Raikage, Kazekage, and ' +
            'Mizukage before Obito Uchiha declares the Fourth Great Shinobi ' +
            'World War to execute his Eye of the Moon Plan.',
          focus: { marker: 'three-wolves-mountain', distance: 34, pitch: 44, heading: -35 },
          reveal: {
            markers: ['three-wolves-mountain', 'iwagakure', 'stone-needles', 'hot-springs-town'],
            routes: ['route-summit-lightning'],
            regions: ['iron-country', 'earth-country'],
          },
          highlight: { markers: ['three-wolves-mountain'] },
        },
        {
          id: 'turtle-island-training',
          title: 'Chapter 14: Taming the Fox at Turtle Island',
          narration:
            'To protect the remaining Jinchūriki, Naruto and Killer B are hidden ' +
            'on the wandering Island Turtle in the eastern sea. At the Waterfall of ' +
            'Truth, Naruto embraces his inner darkness. With the spirit of his ' +
            'mother Kushina aiding him in his inner world, Naruto extracts ' +
            'Kurama’s chakra to awaken Nine-Tails Chakra Mode.',
          focus: { marker: 'turtle-island', distance: 32, pitch: 40, heading: 75 },
          reveal: {
            markers: ['turtle-island', 'kumogakure', 'unraikyo', 'kirigakure', 'mizukage-estate', 'kaguya-valley'],
            routes: ['route-turtle-island', 'route-waves'],
            regions: ['lightning-country', 'water-country'],
          },
          highlight: { markers: ['turtle-island'] },
        },
        {
          id: 'fourth-shinobi-war',
          title: 'Chapter 15: The Fourth Great Shinobi World War',
          narration:
            'Eighty thousand ninja fight side by side under Commander Gaara on ' +
            'the coastal battlefield against the Reanimated Shinobi and White ' +
            'Zetsu army. Reanimated Madara Uchiha drops meteorites upon the ' +
            'earth, while Kakashi battles Obito within the Kamui Dimension. ' +
            'Uniting with Kurama as true friends, Naruto leads the Allied ' +
            'Shinobi Forces to confront the Ten-Tails and Princess Kaguya.',
          focus: { marker: 'war-battlefield', distance: 36, pitch: 46, heading: 25 },
          reveal: {
            markers: ['war-battlefield'],
            routes: ['route-summit-lightning', 'route-turtle-island'],
          },
          highlight: { markers: ['war-battlefield'] },
        },
        {
          id: 'the-final-valley-reconciliation',
          title: 'Chapter 16: The Final Clash & The Dawn of Peace',
          narration:
            'With the world freed from the Infinite Tsukuyomi, Sasuke challenges ' +
            'Naruto to one final battle at the Valley of the End to spark a ' +
            'world revolution. Fighting from dawn until dusk until both are ' +
            'exhausted and have lost an arm, Sasuke finally admits defeat. As the ' +
            'sun rises over their shattered statues, their linked blood forms ' +
            'the Seal of Reconciliation, ushering in a new era of peace.',
          quote: {
            text: 'I admit it... I lost, Naruto.',
            source: 'Chapter 698 · trans. VIZ Media',
          },
          focus: { marker: 'valley-of-the-end', distance: 28, pitch: 38, heading: 40 },
          highlight: { markers: ['valley-of-the-end'] },
        },
      ],
    },
  ],
}
