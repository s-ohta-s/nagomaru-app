import { useEffect, useRef, useState } from 'react';
import { BookOpen, Camera, Check, Home, Map, Menu } from 'lucide-react';
import { Sheet } from './components';
import { samplePosts, type Post, type RouteId } from './data';
import { usePersistentState } from './hooks';
import { HomeScreen } from './screens/HomeScreen';
import { SurveyScreen } from './screens/SurveyScreen';
import { QrScreen } from './screens/QrScreen';
import { CharacterDetailScreen, CharacterGetScreen, GuideScreen } from './screens/CharacterScreens';
import { BusInfoScreen, RouteDetailScreen } from './screens/BusInfoScreens';
import { MapScreen } from './screens/MapScreen';
import { CameraScreen, EditPostScreen, PostsScreen } from './screens/PostScreens';
import { DemoQrScreen, MenuScreen, type AppSettings, type Profile } from './screens/MenuScreens';

// いま表示している画面。画面を増やすときはここに追加します。
type Screen =
  | { name: 'home' }
  | { name: 'survey'; from: 'home' | 'menu' }
  | { name: 'qr' }
  | { name: 'get'; characterId: string; alreadyHad: boolean }
  | { name: 'businfo' }
  | { name: 'route'; routeId: RouteId }
  | { name: 'map' }
  | { name: 'guide' }
  | { name: 'detail'; characterId: string }
  | { name: 'posts' }
  | { name: 'camera' }
  | { name: 'edit'; photo: string }
  | { name: 'menu' }
  | { name: 'demoqr' };

type Tab = 'home' | 'map' | 'guide' | 'posts' | 'menu';

const navItems: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'ホーム', icon: Home },
  { id: 'map', label: 'マップ', icon: Map },
  { id: 'guide', label: '図鑑', icon: BookOpen },
  { id: 'posts', label: '投稿', icon: Camera },
  { id: 'menu', label: 'メニュー', icon: Menu },
];

/** それぞれの画面が、下の5つのボタンのどれに属するか */
const tabOf = (screen: Screen): Tab => {
  switch (screen.name) {
    case 'map':
      return 'map';
    case 'guide':
    case 'detail':
      return 'guide';
    case 'posts':
    case 'camera':
    case 'edit':
      return 'posts';
    case 'menu':
    case 'demoqr':
      return 'menu';
    case 'survey':
      return screen.from === 'menu' ? 'menu' : 'home';
    default:
      return 'home';
  }
};

const DEFAULT_COLLECTED = ['nagomaru'];
const DEFAULT_PROFILE: Profile = { name: 'ゲスト' };
const DEFAULT_SETTINGS: AppSettings = { brightness: 100, notifyBus: true, notifyNews: true };

function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [showNotifications, setShowNotifications] = useState(false);
  const [message, setMessage] = useState('');
  const messageTimer = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [collected, setCollected] = usePersistentState<string[]>('nagomaru.collected', DEFAULT_COLLECTED);
  const [userPosts, setUserPosts] = usePersistentState<Post[]>('nagomaru.posts', []);
  const [liked, setLiked] = usePersistentState<string[]>('nagomaru.liked', []);
  const [profile, setProfile] = usePersistentState<Profile>('nagomaru.profile', DEFAULT_PROFILE);
  const [settings, setSettings] = usePersistentState<AppSettings>('nagomaru.settings', DEFAULT_SETTINGS);
  const [, setSurveyAnswers] = usePersistentState<object[]>('nagomaru.surveys', []);

  const notify = (text: string) => {
    window.clearTimeout(messageTimer.current);
    setMessage(text);
    messageTimer.current = window.setTimeout(() => setMessage(''), 2600);
  };

  // 画面が変わったら、いちばん上から表示します。
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [screen]);

  const go = (next: Screen) => setScreen(next);

  const handleNav = (tab: Tab) => go({ name: tab });

  const getCharacter = (characterId: string) => {
    const alreadyHad = collected.includes(characterId);
    if (!alreadyHad) setCollected([...collected, characterId]);
    go({ name: 'get', characterId, alreadyHad });
  };

  const addPost = (draft: Pick<Post, 'src' | 'caption' | 'filter' | 'brightness' | 'aspect' | 'stamps'>) => {
    const post: Post = {
      ...draft,
      id: `mine-${Date.now()}`,
      author: `${profile.name}さん`,
      likes: 0,
      comments: 0,
      createdAt: Date.now(),
      mine: true,
    };
    // 保存する量をおさえるため、自分の投稿は新しい8件までにします。
    setUserPosts([post, ...userPosts].slice(0, 8));
    go({ name: 'posts' });
    notify('投稿しました!');
  };

  const resetAll = () => {
    setCollected(DEFAULT_COLLECTED);
    setUserPosts([]);
    setLiked([]);
    setProfile(DEFAULT_PROFILE);
    setSettings(DEFAULT_SETTINGS);
    setSurveyAnswers([]);
  };

  const activeTab = tabOf(screen);
  const fullScreen = screen.name === 'camera';
  const dim = ((100 - settings.brightness) / 100) * 0.75;

  const renderScreen = () => {
    switch (screen.name) {
      case 'home':
        return (
          <HomeScreen
            onNotifications={() => setShowNotifications(true)}
            onSurvey={() => go({ name: 'survey', from: 'home' })}
            onQr={() => go({ name: 'qr' })}
            onBusInfo={() => go({ name: 'businfo' })}
          />
        );
      case 'survey':
        return (
          <SurveyScreen
            onBack={() => go({ name: screen.from })}
            onSubmit={(answers, comment) => setSurveyAnswers((all) => [...all, { answers, comment, at: Date.now() }])}
            notify={notify}
          />
        );
      case 'qr':
        return <QrScreen collected={collected} onBack={() => go({ name: 'home' })} onGet={getCharacter} notify={notify} />;
      case 'get':
        return <CharacterGetScreen characterId={screen.characterId} alreadyHad={screen.alreadyHad} onGuide={() => go({ name: 'guide' })} />;
      case 'businfo':
        return <BusInfoScreen onBack={() => go({ name: 'home' })} onSelect={(routeId) => go({ name: 'route', routeId })} />;
      case 'route':
        return <RouteDetailScreen routeId={screen.routeId} onBack={() => go({ name: 'businfo' })} />;
      case 'map':
        return <MapScreen collected={collected} notify={notify} />;
      case 'guide':
        return <GuideScreen collected={collected} onSelect={(characterId) => go({ name: 'detail', characterId })} notify={notify} />;
      case 'detail':
        return <CharacterDetailScreen characterId={screen.characterId} onBack={() => go({ name: 'guide' })} />;
      case 'posts':
        return (
          <PostsScreen
            posts={[...userPosts, ...samplePosts]}
            liked={liked}
            onToggleLike={(postId) => setLiked(liked.includes(postId) ? liked.filter((id) => id !== postId) : [...liked, postId])}
            onCompose={() => go({ name: 'camera' })}
          />
        );
      case 'camera':
        return <CameraScreen onClose={() => go({ name: 'home' })} onPhoto={(photo) => go({ name: 'edit', photo })} notify={notify} />;
      case 'edit':
        return <EditPostScreen photo={screen.photo} onRetake={() => go({ name: 'camera' })} onPost={addPost} />;
      case 'menu':
        return (
          <MenuScreen
            profile={profile}
            settings={settings}
            onProfile={setProfile}
            onSettings={setSettings}
            onSurvey={() => go({ name: 'survey', from: 'menu' })}
            onDemoQr={() => go({ name: 'demoqr' })}
            onReset={resetAll}
            notify={notify}
          />
        );
      case 'demoqr':
        return <DemoQrScreen onBack={() => go({ name: 'menu' })} />;
    }
  };

  return (
    <main className="app-shell">
      <div className="phone-frame">
        <section className={`app-screen ${screen.name !== 'home' ? 'app-screen--plain' : ''}`}>
          <div className={`screen-scroll screen-scroll--${screen.name}`} ref={scrollRef}>
            {renderScreen()}
          </div>

          {!fullScreen && (
            <nav className="bottom-nav" aria-label="メインナビゲーション">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button key={id} className={activeTab === id ? 'nav-item active' : 'nav-item'} onClick={() => handleNav(id)}>
                  <Icon size={23} strokeWidth={activeTab === id ? 2.6 : 2} />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          )}

          {message && <div className="toast"><Check size={16} />{message}</div>}

          {showNotifications && (
            <Sheet kicker="INFORMATION" title="お知らせ" onClose={() => setShowNotifications(false)}>
              <div className="notice-item">
                <span className="notice-date">2024.06.15</span>
                <b>夏のおでかけキャンペーンが始まりました</b>
                <p>なごまるに乗って、名護の夏を楽しもう。</p>
              </div>
              <div className="notice-item">
                <span className="notice-date">2024.06.03</span>
                <b>台風接近時の運行について</b>
                <p>最新の運行状況はアプリでご確認ください。</p>
              </div>
            </Sheet>
          )}

          {dim > 0 && <div className="dim-layer" style={{ opacity: dim }} aria-hidden="true" />}
        </section>
      </div>
    </main>
  );
}

export default App;
