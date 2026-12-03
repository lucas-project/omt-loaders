
export type L10n = { en: string; zh: string };

export type CategoryId = "cosmos" | "electric" | "nature" | "math" | "geometry" | "bio";

export const CATEGORIES: { id: CategoryId; name: L10n }[] = [
  { id: "cosmos", name: { en: "Cosmos", zh: "天文" } },
  { id: "electric", name: { en: "Electric", zh: "电与光" } },
  { id: "nature", name: { en: "Nature", zh: "自然" } },
  { id: "math", name: { en: "Math", zh: "数学" } },
  { id: "geometry", name: { en: "Geometry", zh: "几何" } },
  { id: "bio", name: { en: "Biomimetic", zh: "仿生" } },
];

export interface Loader {
  slug: string;
  category: CategoryId;
  /** "canvas": React component drawing on a canvas (needs canvas-loader). "css": React component with inline CSS keyframes, no JS animation. */
  kind: "canvas" | "css";
  name: L10n;
  blurb: L10n;
  /** The rule the motion is built from. */
  math: L10n;
  /** Logical drawing box, 96 px = one unit of height. */
  w: number;
  h: number;
  /** Seconds for one full cycle at speed 1. */
  period: number;
  tags: string[];
}


/**
 * Add a loader: put the component in registry/ui/<slug>.tsx, add one entry here, run `pnpm check`.
 * Order here is the order in the gallery.
 */
export const LOADERS: Loader[] = [
  {
    slug: "comet-orbit",
    category: "cosmos",
    kind: "canvas",
    name: { en: "Comet Orbit", zh: "彗星轨道" },
    blurb: { en: "A comet swings round its sun on a stretched ellipse, trailing two tails.", zh: "彗星沿扁椭圆绕日飞掠，身后拖着两条彗尾。" },
    math: {
      en: "Kepler's equation M = E − e·sin E with e = 0.82, so it races past the sun and drifts at the far end. The dust tail curves; the ion tail always points straight away from the sun.",
      zh: "开普勒方程 M = E − e·sinE，偏心率 0.82：近日点飞快掠过，远日点缓缓漂移。尘埃尾弯曲，离子尾始终笔直背向太阳。",
    },
    w: 128, h: 96, period: 2.6,
    tags: ["orbit", "kepler", "particles", "comet"],
  },
  {
    slug: "black-hole",
    category: "cosmos",
    kind: "canvas",
    name: { en: "Black Hole", zh: "黑洞" },
    blurb: { en: "Disk particles spiral inward past a glowing photon ring.", zh: "吸积盘粒子螺旋坠入，光子环在中心闪烁。" },
    math: {
      en: "Keplerian angular speed ω ∝ r^−1.5: the inner disk spins faster than the outer one. Particles fall along r = 42 − 30·p^1.2.",
      zh: "开普勒角速度 ω ∝ r^−1.5，盘的内圈比外圈转得快；粒子沿 r = 42 − 30·p^1.2 坠入。",
    },
    w: 96, h: 96, period: 2.8,
    tags: ["accretion", "disk", "spiral", "particles"],
  },
  {
    slug: "gravitational-waves",
    category: "cosmos",
    kind: "canvas",
    name: { en: "Gravitational Waves", zh: "引力波" },
    blurb: { en: "Two stars spiral together, ripple spacetime, then merge in a flash.", zh: "双星越转越近，时空涟漪向外扩散，并合时闪出一圈光环。" },
    math: {
      en: "Inspiral separation d ∝ (1 − p)^¼ and chirp angle θ = K·(1 − (1 − p)^0.625): the orbit accelerates until the merger.",
      zh: "并合前的间距 d ∝ (1 − p)^¼，相位 θ = K·(1 − (1 − p)^0.625)：越接近并合转得越快。",
    },
    w: 96, h: 96, period: 3.2,
    tags: ["chirp", "binary", "spiral", "ripple"],
  },
  {
    slug: "moon-phases",
    category: "cosmos",
    kind: "canvas",
    name: { en: "Moon Phases", zh: "月相" },
    blurb: { en: "A full lunar cycle, new moon to new moon, in three seconds.", zh: "三秒走完一个完整月相周期。" },
    math: {
      en: "The lit limb is a half circle and the terminator is a half ellipse x = R·cos φ, sweeping φ from 0 to 2π.",
      zh: "亮侧边缘是半圆，晨昏线是半椭圆 x = R·cosφ，φ 从 0 扫到 2π。",
    },
    w: 96, h: 96, period: 3,
    tags: ["moon", "terminator", "ellipse"],
  },
  {
    slug: "pulsar",
    category: "cosmos",
    kind: "canvas",
    name: { en: "Pulsar", zh: "脉冲星" },
    blurb: { en: "A lighthouse star sweeps two beams round, and each pass sends out a ripple.", zh: "灯塔式脉冲星双束扫过，每次扫过扩散一圈脉冲波。" },
    math: {
      en: "Two opposite beams rotate at 0.0045 rad/ms; every half turn a ring expands from radius 4 to 44 and fades.",
      zh: "两束相反方向的光束以 0.0045 rad/ms 旋转；每转半圈扩散一圈脉冲环，半径 4 → 44 并淡出。",
    },
    w: 96, h: 96, period: 0.7,
    tags: ["lighthouse", "beam", "ring"],
  },
  {
    slug: "saturn-rings",
    category: "cosmos",
    kind: "canvas",
    name: { en: "Saturn Rings", zh: "土星环" },
    blurb: { en: "A tilted ring of particles: inner ones race, outer ones trail behind.", zh: "倾斜的粒子环，内圈快、外圈慢。" },
    math: {
      en: "Angular speed ω ∝ r^−1.5 (Kepler), ring tilted −0.35 rad and squashed to 0.32; particles behind the planet are drawn first and dimmer.",
      zh: "角速度 ω ∝ r^−1.5（开普勒），环面倾斜 −0.35 rad 并压扁到 0.32；行星背后的粒子先画且更暗。",
    },
    w: 96, h: 96, period: 3,
    tags: ["orbit", "kepler", "rings"],
  },
  {
    slug: "binary-stars",
    category: "cosmos",
    kind: "canvas",
    name: { en: "Binary Stars", zh: "双星" },
    blurb: { en: "Two stars circle their shared centre of mass, with a small planet far outside.", zh: "两颗恒星绕共同质心旋转，外侧还有一颗行星。" },
    math: {
      en: "Mass ratio φ : 1, so the orbit radii are 1 : φ about the barycentre. Each star leaves a 36-sample trail computed from elapsed time.",
      zh: "质量比 φ : 1，绕质心的轨道半径比为 1 : φ。每颗星的 36 点拖尾按已过时间算出。",
    },
    w: 96, h: 96, period: 1.8,
    tags: ["orbit", "barycentre", "golden-ratio"],
  },
  {
    slug: "golden-solar-system",
    category: "cosmos",
    kind: "canvas",
    name: { en: "Golden Solar System", zh: "黄金星系" },
    blurb: { en: "Five planets at orbit radii growing by φ, each on its Kepler period.", zh: "五颗行星，轨道半径按 φ 递增，各自遵循开普勒周期。" },
    math: {
      en: "Radius R = 6.5·φ^k; angular speed ∝ R^−1.5, so the period grows as T ∝ R^1.5. Phases are offset by the golden angle.",
      zh: "半径 R = 6.5·φ^k；角速度 ∝ R^−1.5，周期 T ∝ R^1.5。各行星初相相差黄金角。",
    },
    w: 96, h: 96, period: 6,
    tags: ["orbit", "kepler", "golden-ratio"],
  },
  {
    slug: "lightning",
    category: "electric",
    kind: "canvas",
    name: { en: "Lightning", zh: "闪电" },
    blurb: { en: "A storm cloud, a stepped leader, a flash, then afterglow. Every strike is different.", zh: "乌云、阶梯先导、回击闪光、余辉，每一次落雷形状都不同。" },
    math: {
      en: "Midpoint displacement with the offset proportional to segment length gives a fractal channel; branches recurse with fewer subdivisions.",
      zh: "中点位移法，偏移量与线段长度成正比，得到分形闪电主干；分叉递归并减少细分次数。",
    },
    w: 96, h: 96, period: 1.3,
    tags: ["fractal", "random", "storm", "flash"],
  },
  {
    slug: "arc-ring",
    category: "electric",
    kind: "canvas",
    name: { en: "Arc Ring", zh: "电弧环" },
    blurb: { en: "Two counter-rotating rings of electric arc with bright heads and fading tails.", zh: "两个反向旋转的电弧环，亮头拖尾。" },
    math: {
      en: "Each ring is 72 points jittered by a hash every 70 ms; brightness falls off as exp(−1.8·Δθ) behind the head.",
      zh: "每个环由 72 个点组成，每 70 ms 用哈希重新抖动；头部之后亮度按 exp(−1.8·Δθ) 衰减。",
    },
    w: 96, h: 96, period: 1,
    tags: ["ring", "jitter", "arc", "spinner"],
  },
  {
    slug: "atom",
    category: "electric",
    kind: "canvas",
    name: { en: "Atom", zh: "原子" },
    blurb: { en: "Three electrons on tilted orbits, with the orbits themselves left invisible.", zh: "三个电子沿倾斜轨道运行，轨道本身不画出来。" },
    math: {
      en: "Three orbital planes 60° apart; each electron is an ellipse (34 × 11) rotated into its plane, scaled by depth so near is large and far is small.",
      zh: "三个轨道面相差 60°，电子沿 34 × 11 的椭圆运动并旋转到各自平面，近大远小。",
    },
    w: 96, h: 96, period: 1,
    tags: ["orbit", "trail", "spinner"],
  },
  {
    slug: "spirograph",
    category: "geometry",
    kind: "canvas",
    name: { en: "Spirograph", zh: "万花尺" },
    blurb: { en: "A pen point draws a five-petal flower and its trail fades behind.", zh: "笔尖画出五瓣花，轨迹渐隐消散。" },
    math: {
      en: "Hypotrochoid x = 2cos u + 5cos(2u/3), y = 2sin u − 5sin(2u/3): R : r = 5 : 3, so the curve closes after three turns.",
      zh: "内摆线 x = 2cos u + 5cos(2u/3)，y = 2sin u − 5sin(2u/3)：R : r = 5 : 3，转三圈闭合。",
    },
    w: 96, h: 96, period: 3.5,
    tags: ["hypotrochoid", "trail", "curve"],
  },
  {
    slug: "honeycomb-ripple",
    category: "geometry",
    kind: "css",
    name: { en: "Honeycomb Ripple", zh: "蜂窝涟漪" },
    blurb: { en: "Nineteen hexagons light up ring by ring from the centre. Pure CSS and SVG.", zh: "19 个六边形由中心逐环亮起。纯 CSS + SVG。" },
    math: {
      en: "Hex tiling: ring k holds 6k cells. Each ring starts 0.2 s after the one inside it and the colour blends from the first to the second colour.",
      zh: "六边形密铺，第 k 环有 6k 格。每一环比内一环晚 0.2 秒开始，颜色由第一色渐变到第二色。",
    },
    w: 96, h: 96, period: 1.5,
    tags: ["css", "svg", "no-js", "hexagon"],
  },
  {
    slug: "nautilus",
    category: "bio",
    kind: "canvas",
    name: { en: "Nautilus", zh: "鹦鹉螺" },
    blurb: { en: "A logarithmic shell whose chamber walls light up one after another.", zh: "对数螺旋的壳，气室隔板依次亮起。" },
    math: {
      en: "Logarithmic spiral that grows by φ every half turn, r = 3.2·φ^(θ/π). A travelling cosine wave lights the septa in order.",
      zh: "对数螺旋，每转半圈放大 φ 倍：r = 3.2·φ^(θ/π)。一道行波余弦依次点亮隔板。",
    },
    w: 96, h: 96, period: 1.3,
    tags: ["spiral", "golden-ratio", "shell"],
  },
  {
    slug: "jellyfish",
    category: "bio",
    kind: "canvas",
    name: { en: "Jellyfish", zh: "水母" },
    blurb: { en: "A bell that squeezes fast and relaxes slowly, tentacles lagging behind.", zh: "快收慢放的钟形脉冲，触手依次滞后。" },
    math: {
      en: "A pulse is 35 % squeeze and 65 % glide (sine, then cosine). Each tentacle is a sine wave with a phase lag along its length.",
      zh: "一次脉动 35% 收缩 + 65% 滑行（先正弦后余弦）；每根触手是沿长度相位滞后的正弦波。",
    },
    w: 96, h: 96, period: 1.9,
    tags: ["pulse", "tentacle", "ocean"],
  },
  {
    slug: "golden-tree",
    category: "bio",
    kind: "canvas",
    name: { en: "Golden Fractal Tree", zh: "黄金分形树" },
    blurb: { en: "A tree grows generation by generation and sways in the wind.", zh: "一代代长出枝条，随风轻摆。" },
    math: {
      en: "Each branch is the previous one ÷ φ and forks ±36°. Eight generations grow in sequence, then the tree fades and starts again.",
      zh: "每根枝条是上一代 ÷ φ，分叉 ±36°。八代依次长出，然后淡出重新开始。",
    },
    w: 96, h: 96, period: 4.6,
    tags: ["fractal", "tree", "golden-ratio"],
  },
  {
    slug: "pinecone",
    category: "bio",
    kind: "canvas",
    name: { en: "Pinecone Spirals", zh: "松果螺线" },
    blurb: { en: "Dots at 137.5° reveal 21 spiral arms as a wave runs through them.", zh: "按 137.5° 排布的点，一道波让 21 条螺线臂显现。" },
    math: {
      en: "Phyllotaxis: angle n·137.5°, radius 3.9·√n. Brightness follows cos(2π·(n mod 21)/21 − ωt), which picks out the 21 arms.",
      zh: "叶序排布：角度 n·137.5°，半径 3.9·√n。亮度为 cos(2π·(n mod 21)/21 − ωt)，显出 21 条螺线臂。",
    },
    w: 96, h: 96, period: 1.3,
    tags: ["phyllotaxis", "golden-angle", "seeds"],
  },
  {
    slug: "starling-flock",
    category: "bio",
    kind: "canvas",
    name: { en: "Starling Flock", zh: "椋鸟群飞" },
    blurb: { en: "Thirty-four birds follow three simple rules and flock by themselves.", zh: "34 只鸟只遵守三条简单规则，自己就聚成鸟群。" },
    math: {
      en: "Boids: separation, alignment, cohesion. Speed is clamped to 0.7–1.2 and a soft wall keeps the flock in the frame. It is a live simulation, so no two runs match.",
      zh: "Boids：分离、对齐、聚合。速度限制在 0.7–1.2，软边界把鸟群留在画面内。这是实时模拟，每次都不同。",
    },
    w: 96, h: 96, period: 4,
    tags: ["boids", "flocking", "simulation"],
  },
  {
    slug: "fireflies",
    category: "bio",
    kind: "canvas",
    name: { en: "Synchronising Fireflies", zh: "萤火虫同步" },
    blurb: { en: "Forty-four fireflies drift between flashing alone and flashing together.", zh: "44 只萤火虫在各闪各的与齐闪之间起伏。" },
    math: {
      en: "Kuramoto oscillators on a phyllotaxis grid with coupling K = 1 + sin(0.0006·t), so synchrony builds up and dissolves.",
      zh: "Kuramoto 耦合振子，排在叶序点阵上，耦合强度 K = 1 + sin(0.0006·t)，同步时而形成、时而瓦解。",
    },
    w: 96, h: 96, period: 10,
    tags: ["kuramoto", "sync", "glow"],
  },
  {
    slug: "iris",
    category: "bio",
    kind: "canvas",
    name: { en: "Iris", zh: "虹膜" },
    blurb: { en: "Seventy-two fibres radiate from a pupil that opens and closes.", zh: "72 条放射纤维围绕一个开合的瞳孔。" },
    math: {
      en: "72 radial fibres; the pupil radius follows 9 + 7·(½ − ½cos ωt) while a sine wave runs round the fibres to move light and shade.",
      zh: "72 条放射纤维；瞳孔半径 9 + 7·(½ − ½cos ωt)，一道正弦波绕纤维流动，明暗随之流转。",
    },
    w: 96, h: 96, period: 2.2,
    tags: ["eye", "radial", "pulse"],
  },
  {
    slug: "starfish",
    category: "bio",
    kind: "canvas",
    name: { en: "Starfish", zh: "海星" },
    blurb: { en: "Five arms breathe in and out while tube-feet light up along each one.", zh: "五条腕呼吸起伏，管足光点沿腕向外流动。" },
    math: {
      en: "Outline r = R·(0.34 + 0.66·cos⁺(5θ)). R breathes by ±2.5 and a wave lights five tube-feet per arm in order.",
      zh: "轮廓 r = R·(0.34 + 0.66·cos⁺(5θ))。R 呼吸 ±2.5，一道波依次点亮每条腕上的五个管足。",
    },
    w: 96, h: 96, period: 2.1,
    tags: ["five-fold", "breathing", "sea"],
  },
  {
    slug: "cell-division",
    category: "bio",
    kind: "canvas",
    name: { en: "Cell Division", zh: "细胞分裂" },
    blurb: { en: "Metaballs split 1 → 2 → 4 → 2 → 1 and merge back, a seamless loop.", zh: "等值面融合：1 → 2 → 4 → 2 → 1，首尾相接无缝循环。" },
    math: {
      en: "Four blobs with fields r²/d²; a pixel is inside where the summed field exceeds 1, so blobs stretch, pinch and fuse. Cosine easing, 4.6 s per cycle.",
      zh: "四个等值面场 r²/d²，场强之和超过 1 的像素属于细胞，因此细胞会拉长、缢缩、融合。余弦缓动，一周期 4.6 秒。",
    },
    w: 96, h: 96, period: 4.6,
    tags: ["metaballs", "mitosis", "cell"],
  },
  {
    slug: "peacock-eyespot",
    category: "bio",
    kind: "css",
    name: { en: "Peacock Eyespot", zh: "孔雀眼斑" },
    blurb: { en: "Five concentric rings shrink inward in a ripple. Pure CSS and SVG.", zh: "五层同心圆由外向内收缩成涟漪。纯 CSS + SVG。" },
    math: {
      en: "Ring radii shrink by φ each layer (44, 27.2, 16.8, 10.4, 6.4) and pulse scale 1 → 0.8 with a 0.13 s delay per ring.",
      zh: "每层半径 ÷ φ（44、27.2、16.8、10.4、6.4），缩放 1 → 0.8 脉动，每层延迟 0.13 秒。",
    },
    w: 96, h: 96, period: 1.3,
    tags: ["css", "svg", "no-js", "rings"],
  },
  {
    slug: "koi",
    category: "bio",
    kind: "canvas",
    name: { en: "Koi Yin-Yang", zh: "太极双鱼" },
    blurb: { en: "Two koi chase each other round a circle, tails waving.", zh: "两条锦鲤首尾相随绕圈，尾巴摆动。" },
    math: {
      en: "The two fish are half a turn apart (phase π). Each body is a sine travelling wave whose amplitude grows toward the tail; the tail fin widens.",
      zh: "两条鱼相位差 π。身体是行波，振幅向尾部渐增，尾鳍逐渐变宽。",
    },
    w: 96, h: 96, period: 4.5,
    tags: ["koi", "wave", "orbit"],
  },
  {
    slug: "anemone",
    category: "bio",
    kind: "canvas",
    name: { en: "Sea Anemone", zh: "海葵" },
    blurb: { en: "Twelve tentacles sway one after another with glowing tips.", zh: "12 条触手依次摆动，末端光点起伏。" },
    math: {
      en: "Twelve tentacles around a disc; sway and length follow sin(ωt − 0.52·i), a phase lag per tentacle. Tips swell as each one stretches.",
      zh: "圆盘周围 12 条触手；摆动与长度服从 sin(ωt − 0.52·i)，逐条滞后。触手伸长时末端光点变大。",
    },
    w: 96, h: 96, period: 1.6,
    tags: ["tentacle", "wave", "sea"],
  },
  {
    slug: "fish-school",
    category: "bio",
    kind: "canvas",
    name: { en: "Fish School Vortex", zh: "鱼群漩涡" },
    blurb: { en: "A tilted ring of fish, near ones large and far ones small.", zh: "斜视的环形鱼群，近大远小。" },
    math: {
      en: "Forty-four dots on a ring of radius 26 + 9·sin(i·golden angle + ωt), squashed to 0.55 and sized by depth sin a.",
      zh: "44 个点沿半径 26 + 9·sin(i·黄金角 + ωt) 的环运动，纵向压扁到 0.55，大小按深度 sin a 变化。",
    },
    w: 96, h: 96, period: 5.2,
    tags: ["ring", "depth", "school"],
  },
  {
    slug: "mimosa",
    category: "bio",
    kind: "canvas",
    name: { en: "Mimosa", zh: "含羞草" },
    blurb: { en: "Leaflet pairs open and fold in a wave that climbs the stem.", zh: "叶片按相位逐节开合，像波浪一样沿茎上行。" },
    math: {
      en: "Eight leaflet pairs; opening angle 0.2 + 1.15·(½ + ½·sin(ωt − 0.6·k)), with leaf length ÷ φ^0.38 per node.",
      zh: "8 对小叶；开合角 0.2 + 1.15·(½ + ½·sin(ωt − 0.6·k))，每节叶长 ÷ φ^0.38。",
    },
    w: 96, h: 96, period: 1.6,
    tags: ["plant", "wave", "leaf"],
  },
  {
    slug: "dandelion",
    category: "bio",
    kind: "canvas",
    name: { en: "Dandelion", zh: "蒲公英" },
    blurb: { en: "Seeds drift out along golden-angle arms, then gather back to the head.", zh: "种子沿黄金角排布向外飘散，再收拢回花托。" },
    math: {
      en: "64 seeds at golden-angle directions. Radius scales with 0.25 + 0.95·q where q = ½ − ½cos(2π(t/T − 0.3·j/N)), so the head breathes out and in.",
      zh: "64 颗种子按黄金角排布，半径随 0.25 + 0.95·q 变化，q = ½ − ½cos(2π(t/T − 0.3·j/N))，整朵花一呼一吸。",
    },
    w: 96, h: 96, period: 4.4,
    tags: ["seeds", "golden-angle", "breathing"],
  },
  {
    slug: "bloom",
    category: "bio",
    kind: "canvas",
    name: { en: "Bloom", zh: "绽放" },
    blurb: { en: "Six layers of eight petals open one after another.", zh: "6 层 × 8 瓣，花瓣逐层依次开合。" },
    math: {
      en: "Each layer is rotated 137.5° from the last and its petal length shrinks by φ^−0.5; the opening wave lags 0.5 rad per layer.",
      zh: "每层比上一层转 137.5°，花瓣长度按 φ^−0.5 递减；开合波每层滞后 0.5 rad。",
    },
    w: 96, h: 96, period: 2.1,
    tags: ["flower", "golden-angle", "petals"],
  },
  {
    slug: "amoeba",
    category: "bio",
    kind: "canvas",
    name: { en: "Amoeba", zh: "变形虫" },
    blurb: { en: "A soft cell whose outline wobbles while its nucleus drifts inside.", zh: "轮廓不断蠕动的细胞，细胞核在里面漂移。" },
    math: {
      en: "Outline r = 30·(1 + 0.11 sin(2a+w) + 0.09 sin(3a−1.4w) + 0.07 sin(5a+0.9w) + 0.04 sin(7a−0.6w)): four harmonics at different speeds.",
      zh: "轮廓 r = 30·(1 + 0.11 sin(2a+w) + 0.09 sin(3a−1.4w) + 0.07 sin(5a+0.9w) + 0.04 sin(7a−0.6w))：四个速度不同的谐波叠加。",
    },
    w: 96, h: 96, period: 2.1,
    tags: ["cell", "harmonics", "organic"],
  },
  {
    slug: "cuttlefish",
    category: "bio",
    kind: "canvas",
    name: { en: "Cuttlefish Skin", zh: "乌贼斑纹" },
    blurb: { en: "An 8 × 8 dot grid whose sizes ripple like cuttlefish skin.", zh: "8×8 点阵的大小像乌贼皮肤一样流动。" },
    math: {
      en: "Three sine waves summed over the grid, v = (sin(0.62i + ωt) + sin(0.55j − ω′t) + sin(0.42(i+j) + ω″t)) / 3, set the size and colour of each dot.",
      zh: "三个正弦波叠加：v = (sin(0.62i + ωt) + sin(0.55j − ω′t) + sin(0.42(i+j) + ω″t)) / 3，决定每个点的大小和颜色。",
    },
    w: 96, h: 96, period: 2.1,
    tags: ["pattern", "grid", "waves"],
  },
  {
    slug: "compound-eye",
    category: "bio",
    kind: "canvas",
    name: { en: "Compound Eye", zh: "复眼" },
    blurb: { en: "Hexagonal lenses mapped onto a sphere that slowly turns.", zh: "六边形小眼映射到球面，缓缓转动。" },
    math: {
      en: "91 hex cells (axial radius 5) lifted to a sphere with z = √(1 − u² − v²), then rotated about two axes; near lenses are large, far ones small.",
      zh: "91 个六边形小眼（轴向半径 5）抬升到球面 z = √(1 − u² − v²)，再绕两个轴转动；近大远小。",
    },
    w: 96, h: 96, period: 4,
    tags: ["sphere", "hexagon", "3d"],
  },
  {
    slug: "sun",
    category: "nature",
    kind: "css",
    name: { en: "Little Sun", zh: "小太阳" },
    blurb: { en: "A smiling sun whose rays turn steadily and who blinks once per turn. Pure CSS and SVG.", zh: "光芒匀速旋转的小太阳，每转一圈眨一次眼。纯 CSS + SVG。" },
    math: {
      en: "Eight rays, 45° apart, rotating linearly 360° in 3 s; the blink is a scaleY dip at 92 % of the cycle.",
      zh: "8 条射线相隔 45°，3 秒线性旋转 360°；眨眼是在周期 92% 处的一次 scaleY 压扁。",
    },
    w: 96, h: 96, period: 3,
    tags: ["css", "svg", "no-js", "sun"],
  },
];

export function getLoader(slug: string): Loader | undefined {
  return LOADERS.find((l) => l.slug === slug);
}

export function categoryName(id: CategoryId, locale: "en" | "zh"): string {
  return CATEGORIES.find((c) => c.id === id)?.name[locale] ?? id;
}

/** Categories that currently contain at least one loader, with counts. */
export function activeCategories(): { id: CategoryId; name: L10n; count: number }[] {
  return CATEGORIES.map((c) => ({ ...c, count: LOADERS.filter((l) => l.category === c.id).length })).filter((c) => c.count > 0);
}

export function pascal(slug: string): string {
  return slug.split("-").map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("");
}
