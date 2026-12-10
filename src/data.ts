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
  { id: 'nangusuku', name: '名護城入口', lat: 26.5906, lng: 127.9897, routes: ['junkan', 'futami'] },
  { id: 'byoin', name: '県立北部病院前', lat: 26.5968, lng: 127.9765, routes: ['junkan', 'haneji', 'futami'] },
  { id: 'biimata', name: '為又', lat: 26.6128, lng: 127.9695, routes: ['haneji'] },
  { id: 'meio', name: '名桜大学入口', lat: 26.6238, lng: 127.9738, routes: ['haneji'] },
  { id: 'haneji', name: '羽地', lat: 26.6372, lng: 128.0118, routes: ['haneji'] },
  { id: 'makiya', name: '真喜屋', lat: 26.6481, lng: 128.0216, routes: ['haneji'] },
  { id: 'yagaji', name: '屋我地', lat: 26.6642, lng: 128.0065, routes: ['haneji'] },
  { id: 'futami', name: '二見入口', lat: 26.5583, lng: 128.0398, routes: ['futami'] },
  { id: 'oura', name: '大浦', lat: 26.5545, lng: 128.0452, routes: ['futami'] },
  { id: 'sedake', name: '瀬嵩公民館', lat: 26.5562, lng: 128.0558, routes: ['futami'] },
  { id: 'kayo', name: '嘉陽', lat: 26.5612, lng: 128.0905, routes: ['futami'] },
  // ※ 循環線右回りのバス停（位置はおおよそ）。
  { id: 'haona', name: 'はい菜！やんばる市場', lat: 26.5856, lng: 127.9679, routes: ['junkan', 'futami'] },
  { id: 'toshokan', name: '名護市立中央図書館', lat: 26.5919, lng: 127.9800, routes: ['junkan', 'futami'] },
  { id: 'daini-namachiki', name: '第二名座喜原', lat: 26.5938, lng: 127.9835, routes: ['junkan', 'futami'] },
  { id: 'yanagi', name: '柳児童公園', lat: 26.5987, lng: 127.9887, routes: ['junkan', 'futami'] },
  { id: 'ion', name: 'イオン', lat: 26.6036, lng: 127.9947, routes: ['junkan', 'futami'] },
  { id: 'koko-higashi', name: '名護高校東', lat: 26.6069, lng: 127.9980, routes: ['junkan'] },
  { id: 'hakubutsukan', name: '名護博物館', lat: 26.5921, lng: 127.9929, routes: ['junkan'] },
  { id: 'bg', name: 'B&G海洋センター', lat: 26.5966, lng: 127.9947, routes: ['junkan'] },
  { id: 'nakaku', name: '中区', lat: 26.5997, lng: 127.9834, routes: ['junkan', 'futami'] },
  { id: 'kanko', name: '名護市観光情報センター', lat: 26.5887, lng: 127.9862, routes: ['junkan', 'futami'] },
  { id: 'shiro-jujiro', name: '城十字路', lat: 26.5899, lng: 127.9869, routes: ['junkan'] },
  { id: 'yaku-kita', name: '名護市役所北口', lat: 26.5923, lng: 127.9762, routes: ['junkan', 'futami'] },
  { id: 'kaikan', name: '名護市民会館', lat: 26.5943, lng: 127.9748, routes: ['junkan', 'futami'] },
  { id: 'miyazato', name: '第一宮里（コープなご）', lat: 26.6003, lng: 127.9718, routes: ['junkan', 'futami'] },
  // ※ 二見以北線のバス停（位置はおおよそ）。
  { id: 'miyazato-3', name: '宮里三丁目', lat: 26.6000, lng: 127.9725, routes: ['futami'] },
  { id: 'miyazato-1', name: '宮里一丁目', lat: 26.6020, lng: 127.9720, routes: ['futami'] },
  { id: 'omi-nami', name: '大南', lat: 26.6040, lng: 127.9715, routes: ['futami'] },
  { id: 'hokubu-godocho', name: '北部合同庁舎前', lat: 26.6055, lng: 127.9712, routes: ['futami'] },
  { id: 'onishi', name: '大西', lat: 26.6070, lng: 127.9710, routes: ['futami'] },
  { id: 'onaka', name: '大中', lat: 26.6090, lng: 127.9705, routes: ['futami'] },
  { id: 'okita-jutaku', name: '大北市営住宅', lat: 26.6105, lng: 127.9750, routes: ['futami'] },
  { id: 'danchi-kita', name: '県営名護団地（北）', lat: 26.6120, lng: 127.9770, routes: ['futami'] },
  { id: 'danchi-higashi', name: '県営名護団地（東）', lat: 26.6125, lng: 127.9790, routes: ['futami'] },
  { id: 'nazakiki', name: '名座喜原', lat: 26.5960, lng: 127.9800, routes: ['futami'] },
  { id: 'onishi-5', name: '大西五丁目', lat: 26.5990, lng: 127.9760, routes: ['futami'] },
  { id: 'koko-mae', name: '名護高校前', lat: 26.6060, lng: 127.9830, routes: ['futami'] },
  { id: 'shoko-mae', name: '名護商工高校前', lat: 26.6090, lng: 127.9860, routes: ['futami'] },
  { id: 'okita', name: '大北', lat: 26.6110, lng: 127.9880, routes: ['futami'] },
  { id: 'jujiro-machinaka', name: '名護十字路（まちなか市営住宅前）', lat: 26.5900, lng: 127.9855, routes: ['futami'] },
  { id: 'jujiro-kenpo', name: '名護十字路（県道84号）', lat: 26.5900, lng: 127.9860, routes: ['futami'] },
  { id: 'jujiro-tosho', name: '名護十字路（（有）図書教材前）', lat: 26.5902, lng: 127.9865, routes: ['futami'] },
  { id: 'higie', name: '東江', lat: 26.5860, lng: 127.9950, routes: ['futami'] },
  { id: 'higie-iriguchi', name: '東江入口', lat: 26.5845, lng: 127.9970, routes: ['futami'] },
  { id: 'fuke', name: '世富慶', lat: 26.5820, lng: 128.0010, routes: ['futami'] },
  { id: 'higie-5', name: '東江五丁目', lat: 26.5830, lng: 127.9990, routes: ['futami'] },
  { id: 'kanehide', name: 'かねひで なご湾市場', lat: 26.5800, lng: 128.0060, routes: ['futami'] },
  { id: 'dai-ni-fuke', name: '第二世富慶', lat: 26.5760, lng: 128.0130, routes: ['futami'] },
  { id: 'sugihira', name: '杉平', lat: 26.5700, lng: 128.0250, routes: ['futami'] },
  { id: 'futami-cho', name: '二見', lat: 26.5640, lng: 128.0330, routes: ['futami'] },
  { id: 'wansuka', name: 'わんさか大浦パーク', lat: 26.5580, lng: 128.0420, routes: ['futami'] },
  { id: 'okawa', name: '大川', lat: 26.5560, lng: 128.0440, routes: ['futami'] },
  { id: 'ryokufu', name: '緑風学園前', lat: 26.5540, lng: 128.0470, routes: ['futami'] },
  { id: 'tatsuma', name: '汀間', lat: 26.5530, lng: 128.0490, routes: ['futami'] },
  { id: 'dai-ni-tatsuma', name: '第二汀間', lat: 26.5520, lng: 128.0510, routes: ['futami'] },
  { id: 'kushi-clinic', name: '久志診療所', lat: 26.5515, lng: 128.0520, routes: ['futami'] },
  { id: 'miche-gachi', name: 'ミチェーガチ', lat: 26.5480, lng: 128.0560, routes: ['futami'] },
  { id: 'mihara', name: '三原', lat: 26.5450, lng: 128.0620, routes: ['futami'] },
  { id: 'kanucha', name: 'カヌチャリゾート フロント棟', lat: 26.5420, lng: 128.0700, routes: ['futami'] },
  { id: 'uehara', name: '上原', lat: 26.5400, lng: 128.0760, routes: ['futami'] },
  { id: 'abu', name: '安部', lat: 26.5390, lng: 128.0790, routes: ['futami'] },
  { id: 'sokoniya', name: '底仁屋', lat: 26.5380, lng: 128.0830, routes: ['futami'] },
  { id: 'teniya-iriguchi', name: '天仁屋入口', lat: 26.5385, lng: 128.0860, routes: ['futami'] },
  { id: 'kamimichi', name: '上大道', lat: 26.5390, lng: 128.0880, routes: ['futami'] },
  { id: 'teniya', name: '天仁屋', lat: 26.5395, lng: 128.0900, routes: ['futami'] },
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
  /** 平日の往路（名護バスターミナル発）実ダイヤ。空欄は不停車 */
  weekdayTimetable?: string[][];
  /** 往路の土日祝実ダイヤ。空欄は不停車 */
  holidayTimetable?: string[][];
  /** 復路方向のバス停順と実ダイヤ */
  returnStops?: { stopId: string; minutes: number }[];
  returnTimetable?: string[][];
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
      { stopId: 'miyazato-3', minutes: 2 },
      { stopId: 'miyazato-1', minutes: 3 },
      { stopId: 'omi-nami', minutes: 4 },
      { stopId: 'hokubu-godocho', minutes: 5 },
      { stopId: 'onishi', minutes: 6 },
      { stopId: 'onaka', minutes: 7 },
      { stopId: 'haona', minutes: 10 },
      { stopId: 'toshokan', minutes: 12 },
      { stopId: 'daini-namachiki', minutes: 14 },
      { stopId: 'yanagi', minutes: 19 },
      { stopId: 'ion', minutes: 25 },
      { stopId: 'okita-jutaku', minutes: 27 },
      { stopId: 'danchi-kita', minutes: 28 },
      { stopId: 'danchi-higashi', minutes: 29 },
      { stopId: 'miyazato', minutes: 34 },
      { stopId: 'yaku-kita', minutes: 35 },
      { stopId: 'kaikan', minutes: 38 },
      { stopId: 'nazakiki', minutes: 43 },
      { stopId: 'onishi-5', minutes: 48 },
      { stopId: 'koko-mae', minutes: 49 },
      { stopId: 'shoko-mae', minutes: 51 },
      { stopId: 'okita', minutes: 53 },
      { stopId: 'nakaku', minutes: 55 },
      { stopId: 'byoin', minutes: 57 },
      { stopId: 'jujiro-machinaka', minutes: 58 },
      { stopId: 'jujiro-kenpo', minutes: 60 },
      { stopId: 'nangusuku', minutes: 61 },
      { stopId: 'higie', minutes: 62 },
      { stopId: 'higie-iriguchi', minutes: 63 },
      { stopId: 'fuke', minutes: 65 },
      { stopId: 'kanko', minutes: 68 },
      { stopId: 'higie-5', minutes: 71 },
      { stopId: 'kanehide', minutes: 72 },
      { stopId: 'dai-ni-fuke', minutes: 73 },
      { stopId: 'futami', minutes: 80 },
      { stopId: 'sugihira', minutes: 83 },
      { stopId: 'futami-cho', minutes: 84 },
      { stopId: 'wansuka', minutes: 85 },
      { stopId: 'okawa', minutes: 88 },
      { stopId: 'oura', minutes: 89 },
      { stopId: 'sedake', minutes: 91 },
      { stopId: 'ryokufu', minutes: 93 },
      { stopId: 'tatsuma', minutes: 94 },
      { stopId: 'dai-ni-tatsuma', minutes: 95 },
      { stopId: 'kushi-clinic', minutes: 96 },
      { stopId: 'miche-gachi', minutes: 97 },
      { stopId: 'mihara', minutes: 98 },
      { stopId: 'kanucha', minutes: 102 },
      { stopId: 'uehara', minutes: 105 },
      { stopId: 'abu', minutes: 106 },
      { stopId: 'kayo', minutes: 109 },
      { stopId: 'sokoniya', minutes: 114 },
      { stopId: 'teniya-iriguchi', minutes: 115 },
      { stopId: 'kamimichi', minutes: 116 },
      { stopId: 'teniya', minutes: 117 },
    ],
    weekday: makeTimes(7, 18, 90, 10),
    holiday: makeTimes(8, 17, 120, 10),
    weekdayTimetable: [
      ['5:40', '8:45', '14:15', '18:55'],
      ['5:42', '', '', ''],
      ['5:43', '', '', ''],
      ['5:44', '', '', ''],
      ['5:45', '', '', ''],
      ['5:46', '', '', ''],
      ['5:47', '', '', ''],
      ['', '8:50', '14:20', ''],
      ['', '8:52', '14:22', ''],
      ['', '8:54', '14:24', ''],
      ['', '8:59', '14:29', ''],
      ['', '9:05', '14:35', ''],
      ['', '9:07', '14:37', ''],
      ['', '9:08', '14:38', ''],
      ['', '9:09', '14:39', ''],
      ['', '', '', '18:59'],
      ['', '', '', '19:00'],
      ['', '', '', '19:03'],
      ['', '', '', '19:08'],
      ['', '', '', '19:13'],
      ['', '', '', '19:14'],
      ['', '', '', '19:16'],
      ['5:48', '9:11', '14:41', '19:18'],
      ['', '9:13', '14:43', '19:20'],
      ['', '9:15', '14:45', '19:21'],
      ['', '9:16', '14:46', '19:23'],
      ['5:48', '', '', ''],
      ['5:49', '', '', ''],
      ['5:50', '', '', ''],
      ['5:51', '', '', ''],
      ['5:53', '', '', ''],
      ['', '9:20', '14:50', ''],
      ['', '9:23', '14:53', '19:27'],
      ['', '9:24', '14:54', '19:28'],
      ['5:54', '9:25', '14:55', '19:29'],
      ['6:01', '9:32', '15:02', '19:36'],
      ['6:04', '9:35', '15:05', '19:39'],
      ['6:05', '9:36', '15:06', '19:40'],
      ['6:06', '9:37', '15:07', '19:41'],
      ['', '9:40', '15:10', '19:44'],
      ['6:07', '9:41', '15:11', '19:45'],
      ['6:09', '9:43', '15:13', '19:47'],
      ['6:11', '9:45', '15:15', '19:49'],
      ['6:12', '9:46', '15:16', '19:50'],
      ['6:13', '9:47', '15:17', '19:51'],
      ['', '9:48', '15:18', ''],
      ['6:14', '9:49', '15:19', '19:52'],
      ['6:15', '9:50', '15:20', '19:53'],
      ['6:19', '9:54', '15:24', '19:57'],
      ['6:22', '9:57', '15:27', '20:00'],
      ['6:23', '9:58', '15:28', '20:01'],
      ['6:26', '10:01', '15:31', '20:04'],
      ['6:31', '10:06', '15:36', '20:09'],
      ['6:32', '10:07', '15:37', '20:10'],
      ['6:33', '10:08', '15:38', '20:11'],
      ['6:34', '10:09', '15:39', '20:12'],
    ],
    holiday: makeTimes(8, 17, 120, 10),
    holidayTimetable: [
      ['5:40', '8:45', '14:15', '18:55'],
      ['5:42', '', '', ''],
      ['5:43', '', '', ''],
      ['5:44', '', '', ''],
      ['5:45', '', '', ''],
      ['5:46', '', '', ''],
      ['5:47', '', '', ''],
      ['', '8:50', '14:20', '19:00'],
      ['', '8:52', '14:22', '19:02'],
      ['', '8:54', '14:24', '19:04'],
      ['', '8:59', '14:29', '19:09'],
      ['', '9:05', '14:35', '19:15'],
      ['', '9:07', '14:37', '19:17'],
      ['', '9:08', '14:38', '19:18'],
      ['', '9:09', '14:39', '19:19'],
      ['', '', '', ''],
      ['', '', '', ''],
      ['', '', '', ''],
      ['', '', '', ''],
      ['', '', '', ''],
      ['', '', '', ''],
      ['', '', '', ''],
      ['', '9:11', '14:41', '19:21'],
      ['', '9:13', '14:43', '19:23'],
      ['', '9:15', '14:45', '19:25'],
      ['', '9:16', '14:46', '19:26'],
      ['5:48', '', '', ''],
      ['5:49', '', '', ''],
      ['5:50', '', '', ''],
      ['5:51', '', '', ''],
      ['5:53', '', '', ''],
      ['', '9:20', '14:50', ''],
      ['', '9:23', '14:53', '19:30'],
      ['', '9:24', '14:54', '19:31'],
      ['5:54', '9:25', '14:55', '19:32'],
      ['6:01', '9:32', '15:02', '19:39'],
      ['6:04', '9:35', '15:05', '19:42'],
      ['6:05', '9:36', '15:06', '19:43'],
      ['6:06', '9:37', '15:07', '19:44'],
      ['', '9:40', '15:10', '19:47'],
      ['6:07', '9:41', '15:11', '19:48'],
      ['6:09', '9:43', '15:13', '19:50'],
      ['6:11', '9:45', '15:15', '19:52'],
      ['6:12', '9:46', '15:16', '19:53'],
      ['6:13', '9:47', '15:17', '19:54'],
      ['', '', '', ''],
      ['6:14', '9:48', '15:18', '19:55'],
      ['6:15', '9:49', '15:19', '19:56'],
      ['6:19', '9:53', '15:23', '20:00'],
      ['6:22', '9:56', '15:26', '20:03'],
      ['6:23', '9:57', '15:27', '20:04'],
      ['6:26', '10:00', '15:30', '20:07'],
      ['6:31', '10:05', '15:35', '20:12'],
      ['6:32', '10:06', '15:36', '20:13'],
      ['6:33', '10:07', '15:37', '20:14'],
      ['6:34', '10:08', '15:38', '20:15'],
    ],
    returnStops: [
      { stopId: 'teniya', minutes: 0 },
      { stopId: 'kamimichi', minutes: 1 },
      { stopId: 'teniya-iriguchi', minutes: 3 },
      { stopId: 'sokoniya', minutes: 5 },
      { stopId: 'kayo', minutes: 10 },
      { stopId: 'abu', minutes: 13 },
      { stopId: 'uehara', minutes: 14 },
      { stopId: 'kanucha', minutes: 18 },
      { stopId: 'mihara', minutes: 21 },
      { stopId: 'miche-gachi', minutes: 22 },
      { stopId: 'kushi-clinic', minutes: 23 },
      { stopId: 'dai-ni-tatsuma', minutes: 23 },
      { stopId: 'tatsuma', minutes: 24 },
      { stopId: 'ryokufu', minutes: 25 },
      { stopId: 'sedake', minutes: 27 },
      { stopId: 'oura', minutes: 29 },
      { stopId: 'okawa', minutes: 32 },
      { stopId: 'wansuka', minutes: 33 },
      { stopId: 'futami-cho', minutes: 35 },
      { stopId: 'sugihira', minutes: 37 },
      { stopId: 'futami', minutes: 40 },
      { stopId: 'dai-ni-fuke', minutes: 47 },
      { stopId: 'kanehide', minutes: 49 },
      { stopId: 'higie-5', minutes: 50 },
      { stopId: 'kanko', minutes: 53 },
      { stopId: 'jujiro-kenpo', minutes: 62 },
      { stopId: 'jujiro-tosho', minutes: 53 },
      { stopId: 'byoin', minutes: 54 },
      { stopId: 'nakaku', minutes: 56 },
      { stopId: 'okita', minutes: 58 },
      { stopId: 'shoko-mae', minutes: 60 },
      { stopId: 'koko-mae', minutes: 62 },
      { stopId: 'onishi-5', minutes: 63 },
      { stopId: 'nazakiki', minutes: 67 },
      { stopId: 'yaku-kita', minutes: 69 },
      { stopId: 'kaikan', minutes: 72 },
      { stopId: 'miyazato', minutes: 76 },
      { stopId: 'danchi-higashi', minutes: 60 },
      { stopId: 'danchi-kita', minutes: 61 },
      { stopId: 'okita-jutaku', minutes: 63 },
      { stopId: 'ion', minutes: 65 },
      { stopId: 'yanagi', minutes: 69 },
      { stopId: 'daini-namachiki', minutes: 75 },
      { stopId: 'toshokan', minutes: 77 },
      { stopId: 'haona', minutes: 79 },
      { stopId: 'onaka', minutes: 82 },
      { stopId: 'onishi', minutes: 83 },
      { stopId: 'hokubu-godocho', minutes: 84 },
      { stopId: 'omi-nami', minutes: 85 },
      { stopId: 'miyazato-1', minutes: 86 },
      { stopId: 'miyazato-3', minutes: 87 },
      { stopId: 'terminal', minutes: 89 },
    ],
    returnTimetable: [
      ['6:55', '10:50', '16:05', '20:25'],
      ['6:56', '10:51', '16:06', '20:26'],
      ['6:58', '10:53', '16:08', '20:28'],
      ['7:00', '10:55', '16:10', '20:30'],
      ['7:05', '11:00', '16:15', '20:35'],
      ['7:08', '11:03', '16:18', '20:38'],
      ['7:09', '11:04', '16:19', '20:39'],
      ['7:13', '11:08', '16:23', '20:43'],
      ['7:16', '11:11', '16:26', '20:46'],
      ['7:17', '11:12', '16:27', '20:47'],
      ['', '11:13', '16:28', ''],
      ['7:18', '11:14', '16:29', '20:48'],
      ['7:19', '11:15', '16:30', '20:49'],
      ['7:20', '11:16', '16:31', '20:50'],
      ['7:22', '11:18', '16:33', '20:52'],
      ['7:24', '11:20', '16:35', '20:54'],
      ['7:27', '11:23', '16:38', '20:57'],
      ['7:28', '11:24', '16:39', '20:58'],
      ['7:30', '11:26', '16:41', '21:00'],
      ['7:32', '11:28', '16:43', '21:02'],
      ['7:35', '11:31', '16:46', '21:05'],
      ['7:42', '11:38', '16:53', '21:12'],
      ['7:44', '11:40', '16:55', '21:14'],
      ['7:45', '11:41', '16:56', '21:15'],
      ['', '11:44', '16:59', ''],
      ['', '', '', '21:19'],
      ['7:48', '11:48', '17:03', ''],
      ['7:49', '11:49', '17:04', ''],
      ['7:51', '11:51', '17:06', ''],
      ['7:53', '11:53', '17:08', ''],
      ['7:55', '', '', ''],
      ['7:57', '', '', ''],
      ['7:58', '', '', ''],
      ['8:02', '', '', ''],
      ['8:04', '', '', ''],
      ['8:07', '', '', ''],
      ['8:11', '', '', ''],
      ['7:55', '11:55', '17:10', ''],
      ['7:56', '11:56', '17:11', ''],
      ['7:58', '11:58', '17:13', ''],
      ['8:00', '12:00', '17:15', ''],
      ['8:04', '12:04', '17:19', ''],
      ['8:10', '12:10', '17:25', ''],
      ['8:12', '12:12', '17:27', ''],
      ['8:14', '12:14', '17:29', ''],
      ['', '', '', '21:20'],
      ['', '', '', '21:21'],
      ['', '', '', '21:22'],
      ['', '', '', '21:23'],
      ['', '', '', '21:24'],
      ['', '', '', '21:25'],
      ['8:15', '12:18', '17:33', '21:27'],
    ],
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
