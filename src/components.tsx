import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { ChevronLeft, X } from 'lucide-react';
import type { Stamp } from './data';

export function Flower() {
  return <img className="flower-image" src="/hibiscus-f19ca6.webp" alt="" aria-hidden="true" />;
}

type HeaderProps = {
  title: ReactNode;
  onBack?: () => void;
  right?: ReactNode;
  className?: string;
};

/** 画面の一番上のタイトル部分。onBack を渡すと左に「もどる」ボタンが出ます。 */
export function ScreenHeader({ title, onBack, right, className = '' }: HeaderProps) {
  return (
    <header className={`inner-header ${className}`}>
      {onBack ? (
        <button className="back-button" onClick={onBack} aria-label="もどる">
          <ChevronLeft size={26} strokeWidth={2.6} />
        </button>
      ) : (
        <span className="status-time">9:41</span>
      )}
      <h2>{title}</h2>
      {right ?? <span className="header-spacer" />}
    </header>
  );
}

type SheetProps = {
  kicker: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/** 下から出てくるパネル */
export function Sheet({ kicker, title, onClose, children }: SheetProps) {
  return (
    <div className="overlay" onClick={onClose}>
      <section className="sheet" onClick={(event) => event.stopPropagation()}>
        <div className="sheet-heading">
          <div>
            <span className="sheet-kicker">{kicker}</span>
            <h2>{title}</h2>
          </div>
          <button className="close-button" onClick={onClose} aria-label="とじる">
            <X size={20} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

type PostPhotoProps = {
  src: string;
  filter?: string;
  brightness?: number;
  aspect?: string;
  contain?: boolean;
  stamps?: Stamp[];
  onPhotoClick?: (event: MouseEvent<HTMLDivElement>) => void;
  onStampClick?: (index: number) => void;
  children?: ReactNode;
};

/** 投稿の写真。フィルター・明るさ・形・スタンプを重ねて表示します。 */
export function PostPhoto({
  src,
  filter,
  brightness = 100,
  aspect = '4 / 3',
  contain,
  stamps = [],
  onPhotoClick,
  onStampClick,
  children,
}: PostPhotoProps) {
  const imageStyle: CSSProperties = {
    filter: `${filter && filter !== 'none' ? filter : ''} brightness(${brightness}%)`.trim(),
    objectFit: contain ? 'contain' : 'cover',
  };
  return (
    <div
      className={`post-photo ${contain ? 'post-photo--contain' : ''}`}
      style={{ aspectRatio: aspect }}
      onClick={onPhotoClick}
    >
      <img className="post-photo-image" src={src} alt="" style={imageStyle} draggable={false} />
      {stamps.map((stamp, index) => (
        <img
          key={`${stamp.src}-${index}`}
          className="post-stamp"
          src={stamp.src}
          alt=""
          style={{ left: `${stamp.x}%`, top: `${stamp.y}%` }}
          draggable={false}
          onClick={
            onStampClick
              ? (event) => {
                  event.stopPropagation();
                  onStampClick(index);
                }
              : undefined
          }
        />
      ))}
      {children}
    </div>
  );
}
