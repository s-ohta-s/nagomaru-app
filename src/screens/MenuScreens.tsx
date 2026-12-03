import { useEffect, useState, type ReactNode } from 'react';
import QRCode from 'qrcode';
import { Bell, ChevronRight, ClipboardList, Info, LogOut, Mail, QrCode, RotateCcw, Settings, Sun, User } from 'lucide-react';
import { ScreenHeader, Sheet } from '../components';
import { characters, qrTextFor, stopById } from '../data';

export type Profile = { name: string };
export type AppSettings = { brightness: number; notifyBus: boolean; notifyNews: boolean };

type SheetName = 'account' | 'notify' | 'about' | 'contact' | 'logout' | 'reset';

type MenuProps = {
  profile: Profile;
  settings: AppSettings;
  onProfile: (profile: Profile) => void;
  onSettings: (settings: AppSettings) => void;
  onSurvey: () => void;
  onDemoQr: () => void;
  onReset: () => void;
  notify: (text: string) => void;
};

export function MenuScreen({ profile, settings, onProfile, onSettings, onSurvey, onDemoQr, onReset, notify }: MenuProps) {
  const [sheet, setSheet] = useState<SheetName | null>(null);
  const [nameDraft, setNameDraft] = useState(profile.name);
  const [contactText, setContactText] = useState('');
  const close = () => setSheet(null);

  const row = (icon: ReactNode, label: string, onClick: () => void) => (
    <button className="menu-row" onClick={onClick}>
      <span className="menu-icon">{icon}</span>
      <b>{label}</b>
      <ChevronRight size={19} className="menu-arrow" />
    </button>
  );

  return (
    <div className="inner-screen menu-screen">
      <ScreenHeader className="guide-header" title={<><Settings size={25} /> メニュー</>} />

      <button className="profile-card" onClick={() => { setNameDraft(profile.name); setSheet('account'); }}>
        <span className="avatar"><User size={34} /></span>
        <b>{profile.name}さん</b>
        <small>ID: ---</small>
        <ChevronRight size={19} className="menu-arrow" />
      </button>

      <section className="menu-group">
        {row(<Settings size={21} />, 'アカウント設定', () => { setNameDraft(profile.name); setSheet('account'); })}
        {row(<Bell size={21} />, '通知設定', () => setSheet('notify'))}
        <div className="menu-row menu-row--slider">
          <span className="menu-icon"><Sun size={21} /></span>
          <div>
            <b>画面の明るさ</b>
            <label className="range-row">
              <Sun size={14} />
              <input
                type="range"
                min={40}
                max={100}
                value={settings.brightness}
                onChange={(event) => onSettings({ ...settings, brightness: Number(event.target.value) })}
                aria-label="画面の明るさ"
              />
              <Sun size={20} />
            </label>
          </div>
        </div>
      </section>

      <section className="menu-group">
        {row(<ClipboardList size={21} />, 'アンケート', onSurvey)}
        {row(<Info size={21} />, 'アプリについて', () => setSheet('about'))}
        {row(<Mail size={21} />, 'お問い合わせ', () => { setContactText(''); setSheet('contact'); })}
        {row(<LogOut size={21} />, 'ログアウト', () => setSheet('logout'))}
      </section>

      <p className="menu-group-label">デモ用</p>
      <section className="menu-group">
        {row(<QrCode size={21} />, 'デモ用QRコード', onDemoQr)}
        {row(<RotateCcw size={21} />, 'データをリセット', () => setSheet('reset'))}
      </section>

      {sheet === 'account' && (
        <Sheet kicker="ACCOUNT" title="アカウント設定" onClose={close}>
          <label className="field">
            <span>ニックネーム（10文字まで）</span>
            <input value={nameDraft} maxLength={10} onChange={(event) => setNameDraft(event.target.value)} />
          </label>
          <p className="sheet-note">投稿するときに「{nameDraft.trim() || 'ゲスト'}さん」と表示されます。</p>
          <button
            className="primary-button sheet-button"
            onClick={() => {
              onProfile({ name: nameDraft.trim() || 'ゲスト' });
              close();
              notify('ニックネームを保存しました');
            }}
          >
            保存する
          </button>
        </Sheet>
      )}

      {sheet === 'notify' && (
        <Sheet kicker="NOTIFICATION" title="通知設定" onClose={close}>
          <label className="toggle-row">
            <span><b>運行情報のお知らせ</b><small>遅れや運休があるときにお知らせします</small></span>
            <input type="checkbox" checked={settings.notifyBus} onChange={(event) => onSettings({ ...settings, notifyBus: event.target.checked })} />
            <i />
          </label>
          <label className="toggle-row">
            <span><b>キャンペーンのお知らせ</b><small>新しいキャラやイベントをお知らせします</small></span>
            <input type="checkbox" checked={settings.notifyNews} onChange={(event) => onSettings({ ...settings, notifyNews: event.target.checked })} />
            <i />
          </label>
        </Sheet>
      )}

      {sheet === 'about' && (
        <Sheet kicker="ABOUT" title="アプリについて" onClose={close}>
          <div className="about-box">
            <img src="/character-bus.webp" alt="" />
            <div>
              <b>なごまる</b>
              <small>バージョン 1.0.0（デモ版）</small>
            </div>
          </div>
          <p className="sheet-text">
            名護コミュニティバス「なごまる」をもっと楽しく利用するためのアプリです。
            バス停のQRコードでキャラクターを集めたり、路線や時刻を調べたり、名護の写真を投稿したりできます。
          </p>
          <p className="sheet-note">企画・デザイン:高校生チーム</p>
        </Sheet>
      )}

      {sheet === 'contact' && (
        <Sheet kicker="CONTACT" title="お問い合わせ" onClose={close}>
          <label className="field">
            <span>お問い合わせ内容</span>
            <textarea rows={4} maxLength={300} value={contactText} placeholder="ご質問やご意見を書いてください" onChange={(event) => setContactText(event.target.value)} />
          </label>
          <p className="sheet-note">※ デモ版のため、実際には送信されません。</p>
          <button
            className="primary-button sheet-button"
            onClick={() => {
              if (!contactText.trim()) return notify('内容を入力してください');
              close();
              notify('お問い合わせを受け付けました');
            }}
          >
            送信する
          </button>
        </Sheet>
      )}

      {sheet === 'logout' && (
        <Sheet kicker="LOGOUT" title="ログアウト" onClose={close}>
          <p className="sheet-text">ログアウトすると、ニックネームが「ゲスト」に戻ります。集めたキャラや投稿は残ります。</p>
          <div className="sheet-actions">
            <button className="ghost-button" onClick={close}>キャンセル</button>
            <button
              className="primary-button sheet-button"
              onClick={() => {
                onProfile({ name: 'ゲスト' });
                close();
                notify('ログアウトしました');
              }}
            >
              ログアウト
            </button>
          </div>
        </Sheet>
      )}

      {sheet === 'reset' && (
        <Sheet kicker="RESET" title="データをリセット" onClose={close}>
          <p className="sheet-text">集めたキャラ・自分の投稿・いいね・アンケートの回答・設定を、すべて最初の状態に戻します。元には戻せません。</p>
          <div className="sheet-actions">
            <button className="ghost-button" onClick={close}>キャンセル</button>
            <button
              className="primary-button sheet-button danger"
              onClick={() => {
                onReset();
                close();
                notify('最初の状態に戻しました');
              }}
            >
              リセットする
            </button>
          </div>
        </Sheet>
      )}
    </div>
  );
}

// ---------- デモ用QRコード画面 ----------

export function DemoQrScreen({ onBack }: { onBack: () => void }) {
  const [codes, setCodes] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      characters.map(async (character) => {
        const url = await QRCode.toDataURL(qrTextFor(character.id), { width: 320, margin: 2, color: { dark: '#12356b', light: '#ffffff' } });
        return [character.id, url] as const;
      }),
    ).then((entries) => {
      if (!cancelled) setCodes(Object.fromEntries(entries));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="inner-screen demoqr-screen">
      <ScreenHeader title="デモ用QRコード" onBack={onBack} />
      <p className="demoqr-lead">
        バス停に貼るQRコードの見本です。<br />
        別のスマホで「QRを読み込む」から写すと、キャラをゲットできます。
      </p>
      <section className="demoqr-list">
        {characters.map((character) => (
          <article className="demoqr-card" key={character.id}>
            {codes[character.id] ? <img className="demoqr-code" src={codes[character.id]} alt={`${character.name}のQRコード`} /> : <div className="demoqr-code" />}
            <div>
              <img src={character.image} alt="" />
              <b>{character.name}</b>
              <span>{stopById(character.stopId)?.name} バス停</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
