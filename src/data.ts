// アプリで使うデータをまとめたファイルです。
// キャラクター名・バス停の位置・時刻表はデモ用のサンプルです。
// 本番で使うときは、ここを正しい内容に書きかえてください。

export type RouteId = 'junkan' | 'futami' | 'haneji';

export type Character = {
  id: string;
  name: string;
  image: string;
  short: string;
  description: string;
  likes: string;
  stopId: string;
};

/** 図鑑の全体数（まだ絵がないキャラも含めた数） */
export const TOTAL_CHARACTERS = 10;

export const characters: Character[] = [
  {
    id: 'nagomaru',
    name: 'なごまるくん',
    image: '/character-bus.webp',
    short: '名護のまちを走る\nみんなのコミュニティバス!',
    description: '名護市のみんなをつなぐ\n元気なコミュニティバス!\nみんなと一緒に、\nいろんな場所へおでかけするよ♪',
    likes: '沖縄の海・バスに乗ること!',
    stopId: 'terminal',
  },
  {
    id: 'shisa',
    name: 'シーサーくん',
    image: '/character-shisa.webp',
    short: '名護の守り神!\nいつもみんなのことを見守っているよ!',
    description: '名護の守り神!\nバス停のそばで、\nいつもみんなのことを見守っているよ!',
    likes: 'おひさま・みんなの笑顔!',
    stopId: 'shiyakusho',
  },
  {
    id: 'hibi',
    name: 'ハイビーちゃん',
    image: '/character-pink.webp',
    short: 'ハイビスカスがだいすきな\nのんびりやさん!',
    description: 'あたまのハイビスカスがトレードマーク。\nバスの窓から見える花を\nながめるのがだいすき!',
    likes: 'お花・おさんぽ!',
    stopId: 'haneji',
  },
  {
    id: 'pine',
    name: 'パインくん',
    image: '/character-pineapple.webp',
    short: 'あまずっぱい元気を\nみんなにおすそわけ!',
    description: '名護のパイナップル畑うまれ。\nあまずっぱい元気で、\nバスの旅をもりあげるよ!',
    likes: 'パイナップル・ドライブ!',
    stopId: 'futami',
  },
];

export const characterById = (id: string) => characters.find((c) => c.id === id);

/** QRコードの中身。「nagomaru:キャラID」の形にしています。 */
export const QR_PREFIX = 'nagomaru:';
export const qrTextFor = (characterId: string) => `${QR_PREFIX}${characterId}`;
export const characterFromQr = (text: string) =>
  text.startsWith(QR_PREFIX) ? characterById(text.slice(QR_PREFIX.length).trim()) : undefined;

export type Stop = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  routes: RouteId[];
};

// ※ 位置はおおよその場所です（デモ用）。
export const stops: Stop[] = [
  { id: 'terminal', name: '名護バスターミナル', lat: 26.5868, lng: 127.9655, routes: ['junkan', 'futami', 'haneji'] },
  { id: 'mori', name: '21世紀の森公園前', lat: 26.5876, lng: 127.9742, routes: ['junkan'] },
  { id: 'shiyakusho', name: '名護市役所前', lat: 26.5916, lng: 127.9774, routes: ['junkan', 'futami', 'haneji'] },
  { id: 'jujiro', name: '名護十字路', lat: 26.5893, lng: 127.9853, routes: ['junkan', 'futami'] },
  { id: 'nangusuku', name: '名護城入口', lat: 26.5906, lng: 127.9897, routes: ['junkan'] },
  { id: 'byoin', name: '県立北部病院前', lat: 26.5968, lng: 127.9765, routes: ['junkan', 'haneji'] },
  { id: 'biimata', name: '為又', lat: 26.6128, lng: 127.9695, routes: ['haneji'] },
  { id: 'meio', name: '名桜大学入口', lat: 26.6238, lng: 127.9738, routes: ['haneji'] },
  { id: 'haneji', name: '羽地', lat: 26.6372, lng: 128.0118, routes: ['haneji'] },
  { id: 'makiya', name: '真喜屋', lat: 26.6481, lng: 128.0216, routes: ['haneji'] },
  { id: 'yagaji', name: '屋我地', lat: 26.6642, lng: 128.0065, routes: ['haneji'] },
  { id: 'futami', name: '二見入口', lat: 26.5583, lng: 128.0398, routes: ['futami'] },
  { id: 'oura', name: '大浦', lat: 26.5545, lng: 128.0452, routes: ['futami'] },
  { id: 'sedake', name: '瀬嵩', lat: 26.5562, lng: 128.0558, routes: ['futami'] },
  { id: 'kayo', name: '嘉陽', lat: 26.5612, lng: 128.0905, routes: ['futami'] },
  // ※ 循環線右回りのバス停（位置はおおよそ）。
  { id: 'haona', name: 'はい菜！やんばる市場', lat: 26.5856, lng: 127.9679, routes: ['junkan'] },
  { id: 'toshokan', name: '名護市立中央図書館', lat: 26.5919, lng: 127.9800, routes: ['junkan'] },
  { id: 'daini-namachiki', name: '第二名座喜原', lat: 26.5938, lng: 127.9835, routes: ['junkan'] },
  { id: 'yanagi', name: '柳児童公園', lat: 26.5987, lng: 127.9887, routes: ['junkan'] },
  { id: 'ion', name: 'イオン', lat: 26.6036, lng: 127.9947, routes: ['junkan'] },
  { id: 'koko-higashi', name: '名護高校東', lat: 26.6069, lng: 127.9980, routes: ['junkan'] },
  { id: 'hakubutsukan', name: '名護博物館', lat: 26.5921, lng: 127.9929, routes: ['junkan'] },
  { id: 'bg', name: 'B&G海洋センター', lat: 26.5966, lng: 127.9947, routes: ['junkan'] },
  { id: 'nakaku', name: '中区', lat: 26.5997, lng: 127.9834, routes: ['junkan'] },
  { id: 'kanko', name: '名護市観光情報センター', lat: 26.5887, lng: 127.9862, routes: ['junkan'] },
  { id: 'shiro-jujiro', name: '城十字路', lat: 26.5899, lng: 127.9869, routes: ['junkan'] },
  { id: 'yaku-kita', name: '名護市役所北口', lat: 26.5923, lng: 127.9762, routes: ['junkan'] },
  { id: 'kaikan', name: '名護市民会館', lat: 26.5943, lng: 127.9748, routes: ['junkan'] },
  { id: 'miyazato', name: '第一宮里（コープなご）', lat: 26.6003, lng: 127.9718, routes: ['junkan'] },
];

export const stopById = (id: string) => stops.find((s) => s.id === id);

export type Spot = { name: string; text: string; stopId: string };

export type Route = {
  id: RouteId;
  name: string;
  color: string;
  image: string;
  summary: string;
  description: string;
  /** バス停IDと、始発からの所要時間（分） */
  stops: { stopId: string; minutes: number }[];
  /** 各バス停の発車時刻の実ダイヤ（stops と同じ順）。無い路線は始発時刻からの計算値を出す */
  timetable?: string[][];
  /** 反対回りの実ダイヤ（循環線左回り用）。stops と同じ順で、空欄は不停車 */
  leftStops?: { stopId: string; minutes: number }[];
  leftTimetable?: string[][];
  weekday: string[];
  holiday: string[];
  spots: Spot[];
};

/** 始発の発車時刻を、一定の間かくで作ります（サンプル用）。 */
const makeTimes = (firstHour: number, lastHour: number, everyMinutes: number, startMinute = 0) => {
  const times: string[] = [];
  for (let t = firstHour * 60 + startMinute; t <= lastHour * 60; t += everyMinutes) {
    times.push(`${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`);
  }
  return times;
};

export const routes: Route[] = [
  {
    id: 'junkan',
    name: '循環線',
    color: '#276bb2',
    image: '/nagomaru-bus.webp',
    summary: '名護市内をぐるっと一周!\n市街地の移動に便利な路線です。',
    description: '名護バスターミナルから右回りで市役所・名護十字路をまわって、市街地をぐるっと一周します。お買い物や通院に便利です。',
    stops: [
      { stopId: 'terminal', minutes: 0 },
      { stopId: 'haona', minutes: 5 },
      { stopId: 'toshokan', minutes: 7 },
      { stopId: 'daini-namachiki', minutes: 9 },
      { stopId: 'yanagi', minutes: 14 },
      { stopId: 'ion', minutes: 20 },
      { stopId: 'koko-higashi', minutes: 25 },
      { stopId: 'hakubutsukan', minutes: 26 },
      { stopId: 'bg', minutes: 27 },
      { stopId: 'nakaku', minutes: 29 },
      { stopId: 'byoin', minutes: 31 },
      { stopId: 'jujiro', minutes: 33 },
      { stopId: 'kanko', minutes: 37 },
      { stopId: 'shiro-jujiro', minutes: 34 },
      { stopId: 'yaku-kita', minutes: 36 },
      { stopId: 'kaikan', minutes: 38 },
      { stopId: 'miyazato', minutes: 42 },
      { stopId: 'terminal', minutes: 46 },
    ],
    timetable: [
      ['7:30', '9:10', '10:10', '12:40', '13:40', '15:40', '16:40', '18:40'],
      ['7:35', '9:15', '10:15', '12:45', '13:45', '15:45', '16:45', '18:45'],
      ['7:37', '9:17', '10:17', '12:47', '13:47', '15:47', '16:47', '18:47'],
      ['7:39', '9:19', '10:19', '12:49', '13:49', '15:49', '16:49', '18:49'],
      ['7:44', '9:24', '10:24', '12:54', '13:54', '15:54', '16:54', '18:54'],
      ['7:50', '9:30', '10:30', '13:00', '14:00', '16:00', '17:00', '19:00'],
      ['7:55', '9:35', '10:35', '13:05', '14:05', '16:05', '17:05', '19:05'],
      ['7:56', '9:36', '10:36', '13:06', '14:06', '16:06', '17:06', '19:06'],
      ['7:57', '9:37', '10:37', '13:07', '14:07', '16:07', '17:07', '19:07'],
      ['7:59', '9:39', '10:39', '13:09', '14:09', '16:09', '17:09', '19:09'],
      ['8:01', '9:41', '10:41', '13:11', '14:11', '16:11', '17:11', '19:11'],
      ['8:03', '9:43', '10:43', '13:13', '14:13', '16:13', '17:13', '19:13'],
      ['', '9:47', '10:47', '13:17', '14:17', '16:17', '', ''],
      ['8:04', '9:50', '10:50', '13:20', '14:20', '16:20', '17:14', '19:14'],
      ['8:06', '9:52', '10:52', '13:22', '14:22', '16:22', '17:16', '19:16'],
      ['8:08', '9:54', '10:54', '13:24', '14:24', '16:24', '17:18', '19:18'],
      ['8:12', '9:58', '10:58', '13:28', '14:28', '16:28', '17:22', '19:22'],
      ['8:16', '10:02', '11:02', '13:32', '14:32', '16:32', '17:26', '19:26'],
    ],
    leftStops: [
      { stopId: 'terminal', minutes: 0 },
      { stopId: 'miyazato', minutes: 4 },
      { stopId: 'kaikan', minutes: 8 },
      { stopId: 'yaku-kita', minutes: 10 },
      { stopId: 'shiro-jujiro', minutes: 12 },
      { stopId: 'kanko', minutes: 15 },
      { stopId: 'jujiro', minutes: 17 },
      { stopId: 'byoin', minutes: 19 },
      { stopId: 'nakaku', minutes: 21 },
      { stopId: 'bg', minutes: 23 },
      { stopId: 'hakubutsukan', minutes: 24 },
      { stopId: 'koko-higashi', minutes: 25 },
      { stopId: 'ion', minutes: 30 },
      { stopId: 'yanagi', minutes: 36 },
      { stopId: 'daini-namachiki', minutes: 41 },
      { stopId: 'toshokan', minutes: 43 },
      { stopId: 'haona', minutes: 45 },
      { stopId: 'terminal', minutes: 46 },
    ],
    leftTimetable: [
      ['7:45', '9:58', '10:58', '12:55', '14:55', '15:55', '17:35'],
      ['7:49', '10:02', '11:02', '12:59', '14:59', '15:59', '17:39'],
      ['7:50', '10:03', '11:03', '13:00', '15:00', '16:00', '17:40'],
      ['7:53', '10:06', '11:06', '13:03', '15:03', '16:03', '17:43'],
      ['7:57', '10:10', '11:10', '13:07', '15:07', '16:07', '17:47'],
      ['', '10:14', '11:14', '13:11', '15:11', '16:11', ''],
      ['7:58', '10:18', '11:18', '13:15', '15:15', '16:15', '17:48'],
      ['7:59', '10:19', '11:19', '13:16', '15:16', '16:16', '17:49'],
      ['8:01', '10:21', '11:21', '13:18', '15:18', '16:18', '17:51'],
      ['8:02', '10:22', '11:22', '13:19', '15:19', '16:19', '17:52'],
      ['8:03', '10:23', '11:23', '13:20', '15:20', '16:20', '17:53'],
      ['8:05', '10:25', '11:25', '13:22', '15:22', '16:22', '17:55'],
      ['8:13', '10:30', '11:30', '13:30', '15:30', '16:30', '18:00'],
      ['8:17', '10:34', '11:34', '13:34', '15:34', '16:34', '18:04'],
      ['8:23', '10:40', '11:40', '13:40', '15:40', '16:40', '18:10'],
      ['8:25', '10:42', '11:42', '13:42', '15:42', '16:42', '18:12'],
      ['8:27', '10:44', '11:44', '13:44', '15:44', '16:44', '18:14'],
      ['8:31', '10:48', '11:48', '13:48', '15:48', '16:48', '18:18'],
    ],
    weekday: ['7:30', '9:10', '10:10', '12:40', '13:40', '15:40', '16:40', '18:40'],
    holiday: ['7:30', '9:10', '10:10', '12:40', '13:40', '15:40', '16:40', '18:40'],
    spots: [
      { name: '21世紀の森公園', text: '海のそばの広い公園。ビーチや野球場があります。', stopId: 'mori' },
      { name: '名護城公園', text: '桜の名所。展望台から名護のまちを見わたせます。', stopId: 'nangusuku' },
      { name: 'ひんぷんガジュマル', text: '名護のシンボルの大きなガジュマルの木。', stopId: 'jujiro' },
    ],
  },
  {
    id: 'futami',
    name: '二見以北線',
    color: '#1f9aa5',
    image: '/nagomaru-bus-cute.webp',
    summary: '二見・瀬嵩方面へ行ける\n便利な路線です。',
    description: '市街地から東海岸の二見・大浦・瀬嵩・嘉陽方面へ向かう路線です。東海岸の静かな海を楽しめます。',
    stops: [
      { stopId: 'terminal', minutes: 0 },
      { stopId: 'shiyakusho', minutes: 8 },
      { stopId: 'jujiro', minutes: 12 },
      { stopId: 'futami', minutes: 30 },
      { stopId: 'oura', minutes: 34 },
      { stopId: 'sedake', minutes: 38 },
      { stopId: 'kayo', minutes: 50 },
    ],
    weekday: makeTimes(7, 18, 90, 10),
    holiday: makeTimes(8, 17, 120, 10),
    spots: [
      { name: 'わんさか大浦パーク', text: '地元の野菜やおみやげがそろう交流施設。', stopId: 'oura' },
      { name: '大浦湾', text: 'マングローブとサンゴの海。カヌー体験も人気。', stopId: 'oura' },
      { name: '嘉陽の海', text: 'ウミガメが来る静かなビーチ。', stopId: 'kayo' },
    ],
  },
  {
    id: 'haneji',
    name: '羽地・屋我地線',
    color: '#7a5bc0',
    image: '/nagomaru-bus-neutral.webp',
    summary: '羽地・屋我地方面へ行ける\n自然豊かな路線です。',
    description: '市街地から為又・名桜大学を通り、羽地・真喜屋・屋我地島へ向かう路線です。田んぼと海の景色が広がります。',
    stops: [
      { stopId: 'terminal', minutes: 0 },
      { stopId: 'shiyakusho', minutes: 8 },
      { stopId: 'byoin', minutes: 12 },
      { stopId: 'biimata', minutes: 18 },
      { stopId: 'meio', minutes: 23 },
      { stopId: 'haneji', minutes: 33 },
      { stopId: 'makiya', minutes: 38 },
      { stopId: 'yagaji', minutes: 46 },
    ],
    weekday: makeTimes(7, 18, 80, 20),
    holiday: makeTimes(8, 17, 120, 20),
    spots: [
      { name: '羽地内海', text: '島々がうかぶ、おだやかな内海の景色。', stopId: 'haneji' },
      { name: '屋我地島', text: '橋でわたれる島。サイクリングにもぴったり。', stopId: 'yagaji' },
      { name: '羽地ダム', text: '春は鯉のぼり祭りでにぎわいます。', stopId: 'haneji' },
    ],
  },
];

export const routeById = (id: RouteId) => routes.find((r) => r.id === id)!;

// ---------- アンケート ----------

export type Question = { id: string; text: string; options: string[] };
export type Survey = { id: 'app' | 'bus'; title: string; lead: string; questions: Question[] };

const FIVE_STEPS = ['とても良い', '良い', '普通', 'あまり良くない', '良くない'];

export const surveys: Survey[] = [
  {
    id: 'app',
    title: 'アプリについて',
    lead: 'なごまるアプリの感想を教えてください。',
    questions: [
      { id: 'app1', text: 'なごまるのアプリについてどう思いますか?', options: FIVE_STEPS },
      { id: 'app2', text: 'アプリの中でいちばん気に入った機能は?', options: ['キャラ図鑑', 'マップ', 'みんなの投稿', 'バス情報'] },
      { id: 'app3', text: 'このアプリをまた使いたいですか?', options: ['はい', 'いいえ'] },
    ],
  },
  {
    id: 'bus',
    title: 'なごまるバスについて',
    lead: '名護コミュニティバス「なごまる」について教えてください。',
    questions: [
      { id: 'bus1', text: 'なごまるの乗り心地はいかがでしたか?', options: FIVE_STEPS },
      { id: 'bus2', text: 'なごまるをどのくらい利用しますか?', options: ['ほぼ毎日', '週に数回', '月に数回', 'ほとんど利用しない'] },
      { id: 'bus3', text: '名護コミュニティバスをもっと利用したいですか?', options: ['はい', 'いいえ'] },
    ],
  },
];

// ---------- みんなの投稿 ----------

export type Stamp = { src: string; x: number; y: number };

export type Post = {
  id: string;
  author: string;
  src: string;
  caption: string;
  likes: number;
  comments: number;
  createdAt: number;
  recommended?: boolean;
  /** CSSのfilter（フィルターの種類） */
  filter?: string;
  /** 明るさ（100がふつう） */
  brightness?: number;
  /** 写真の形。例: '1 / 1' */
  aspect?: string;
  /** 透明な背景のイラストを全体表示するとき */
  contain?: boolean;
  stamps?: Stamp[];
  mine?: boolean;
};

const DAY = 24 * 60 * 60 * 1000;
const BASE = Date.UTC(2026, 10, 30);

export const samplePosts: Post[] = [
  {
    id: 'sample-1',
    author: 'なごまる好きさん',
    src: '/nago-scenery.webp',
    caption: 'バスの窓から見える名護の海がきれい!',
    likes: 128,
    comments: 12,
    createdAt: BASE - DAY * 1,
    recommended: true,
    aspect: '4 / 3',
  },
  {
    id: 'sample-2',
    author: 'はなさんぽさん',
    src: '/hibiscus-real.webp',
    caption: 'バス停のそばでハイビスカスを見つけたよ。',
    likes: 87,
    comments: 5,
    createdAt: BASE - DAY * 2,
    aspect: '4 / 3',
    contain: true,
  },
  {
    id: 'sample-3',
    author: 'バスたび部さん',
    src: '/nagomaru-bus.webp',
    caption: '今日もなごまるでおでかけ!',
    likes: 64,
    comments: 8,
    createdAt: BASE - DAY * 4,
    recommended: true,
    aspect: '4 / 3',
    contain: true,
  },
  {
    id: 'sample-4',
    author: 'やんばるっ子さん',
    src: '/nagomaru-bus-cute.webp',
    caption: '羽地・屋我地線に乗って屋我地島まで行ってきました。',
    likes: 41,
    comments: 3,
    createdAt: BASE - DAY * 6,
    aspect: '4 / 3',
    contain: true,
  },
];

export const photoFilters = [
  { id: 'none', label: 'なし', css: 'none' },
  { id: 'vivid', label: 'あざやか', css: 'saturate(1.45) contrast(1.06)' },
  { id: 'warm', label: 'あたたか', css: 'sepia(0.32) saturate(1.3)' },
  { id: 'cool', label: 'すずしい', css: 'hue-rotate(-14deg) saturate(1.12)' },
  { id: 'mono', label: 'モノクロ', css: 'grayscale(1)' },
];

export const aspectOptions = [
  { id: 'wide', label: 'よこ長', value: '4 / 3' },
  { id: 'square', label: '正方形', value: '1 / 1' },
  { id: 'tall', label: 'たて長', value: '3 / 4' },
];

export const stampImages = [
  '/hibiscus-f19ca6.webp',
  '/character-bus.webp',
  '/character-shisa.webp',
  '/character-pink.webp',
  '/character-pineapple.webp',
];
