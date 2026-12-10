import { Bell, Bus, ChevronRight, ClipboardCheck, QrCode } from 'lucide-react';

type Props = {
  onNotifications: () => void;
  onSurvey: () => void;
  onQr: () => void;
  onBusInfo: () => void;
};

export function HomeScreen({ onNotifications, onSurvey, onQr, onBusInfo }: Props) {
  return (
    <div className="home-wrap">
      <div className="sky-scene" />
      <header className="topbar">
        <button className="icon-button notification-button" onClick={onNotifications} aria-label="通知を見る">
          <Bell size={21} strokeWidth={2.3} />
          <span className="notification-dot" />
        </button>
      </header>
      <div className="hero-copy">
        <p className="eyebrow">名護コミュニティバス</p>
        <h1>なごまる</h1>
        <p className="tagline">〜バスに乗って、もっと楽しく〜</p>
      </div>
      <section className="hero-lower">
        <div className="speech-bubble">
          <span>今日もバスで</span>
          <strong>お出かけしよう!</strong>
        </div>
        <div className="bus-illustration" aria-label="なごまるバス">
          <span className="bus-shadow" />
          <img src="/nagomaru-bus-neutral.webp" alt="笑顔のなごまるバス" />
          <span className="bus-sparkle sparkle-one" />
          <span className="bus-sparkle sparkle-two" />
        </div>
      </section>
      <section className="quick-actions" aria-label="主要メニュー">
        <div className="action-row">
          <img className="action-flower" src="/hibiscus-f19ca6.webp" alt="" aria-hidden="true" />
          <button className="action-card" onClick={onSurvey}>
            <span className="action-icon"><ClipboardCheck size={31} /></span>
            <span className="action-label"><b>アンケート</b></span>
            <ChevronRight size={20} className="action-arrow" />
          </button>
        </div>
        <div className="action-row">
          <img className="action-flower" src="/hibiscus-f19ca6.webp" alt="" aria-hidden="true" />
          <button className="action-card" onClick={onQr}>
            <span className="action-icon"><QrCode size={31} /></span>
            <span className="action-label"><b>QRを読み込む</b></span>
            <ChevronRight size={20} className="action-arrow" />
          </button>
        </div>
        <div className="action-row">
          <img className="action-flower" src="/hibiscus-f19ca6.webp" alt="" aria-hidden="true" />
          <button className="action-card" onClick={onBusInfo}>
            <span className="action-icon"><Bus size={31} /></span>
            <span className="action-label"><b>なごまるバス情報</b></span>
            <ChevronRight size={20} className="action-arrow" />
          </button>
        </div>
      </section>
    </div>
  );
}
