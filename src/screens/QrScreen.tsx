import { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Check, ChevronRight, Gift, ScanLine } from 'lucide-react';
import { ScreenHeader } from '../components';
import { characterFromQr, characters, type Character } from '../data';
import { useCamera } from '../hooks';

type Props = {
  collected: string[];
  onBack: () => void;
  onGet: (characterId: string) => void;
  notify: (text: string) => void;
};

export function QrScreen({ collected, onBack, onGet, notify }: Props) {
  const { videoRef, status } = useCamera('environment');
  const [found, setFound] = useState<Character | null>(null);
  const foundRef = useRef(false);

  // カメラの映像をくり返し調べて、QRコードを探します。
  useEffect(() => {
    if (status !== 'ready') return;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d', { willReadFrequently: true });
    let frame = 0;

    const scan = () => {
      const video = videoRef.current;
      if (video && context && video.videoWidth > 0 && !foundRef.current) {
        const scale = Math.min(1, 480 / video.videoWidth);
        canvas.width = Math.round(video.videoWidth * scale);
        canvas.height = Math.round(video.videoHeight * scale);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const image = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(image.data, image.width, image.height);
        if (code?.data) {
          const character = characterFromQr(code.data);
          if (character) {
            foundRef.current = true;
            setFound(character);
            navigator.vibrate?.(120);
          }
        }
      }
      frame = window.requestAnimationFrame(scan);
    };

    frame = window.requestAnimationFrame(scan);
    return () => window.cancelAnimationFrame(frame);
  }, [status, videoRef]);

  const receive = () => {
    if (found) return onGet(found.id);
    if (status === 'error') {
      // カメラが使えないときのデモ用:まだ持っていないキャラを順番にもらえます。
      const next = characters.find((character) => !collected.includes(character.id));
      if (next) return onGet(next.id);
      return notify('いま会えるキャラはぜんぶ集めたよ!');
    }
    notify('QRコードを白いわくの中に写してください');
  };

  return (
    <div className="inner-screen">
      <ScreenHeader title="QRを読み込む" onBack={onBack} />
      <section className="qr-content">
        <div className="wave-panel">
          <p>バス停にあるQRコードを</p>
          <strong>読み取って、キャラをゲット!</strong>
        </div>
        <div className={`qr-camera ${found ? 'qr-camera--found' : ''}`}>
          <video ref={videoRef} className="qr-video" playsInline muted style={{ display: status === 'ready' ? 'block' : 'none' }} />
          {status !== 'ready' && <img src="/nago-scenery.webp" alt="" />}
          {status !== 'ready' && <div className="camera-wash" />}
          <span className="corner top-left" />
          <span className="corner top-right" />
          <span className="corner bottom-left" />
          <span className="corner bottom-right" />
          {status === 'ready' && !found && <span className="scan-line" />}
          {found && (
            <div className="qr-found">
              <Check size={34} strokeWidth={3} />
              <b>読み取りました!</b>
            </div>
          )}
          {status === 'starting' && <p className="qr-camera-note">カメラを準備しています…</p>}
          {status === 'error' && (
            <p className="qr-camera-note">カメラが使えないため<br />デモモードで動いています</p>
          )}
        </div>
        <button className={`gift-button ${found ? 'gift-button--ready' : ''}`} onClick={receive}>
          <Gift size={31} />
          <b>キャラをもらう!</b>
          <ChevronRight size={20} />
        </button>
        <p className="qr-tip">
          <ScanLine size={16} />
          {found ? `${found.name}に会えたよ! ボタンを押してね` : 'カメラをQRコードに向けてください'}
        </p>
      </section>
    </div>
  );
}
