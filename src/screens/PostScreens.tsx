import { useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { Camera, Crop, Heart, Image as ImageIcon, MessageCircle, Palette, Pencil, Send, Star, Sun, SwitchCamera, User, X } from 'lucide-react';
import { PostPhoto, ScreenHeader } from '../components';
import { aspectOptions, photoFilters, stampImages, type Post, type Stamp } from '../data';
import { drawToDataUrl, fileToDataUrl, useCamera } from '../hooks';

// ---------- 投稿画面（みんなの投稿） ----------

type FeedTab = 'new' | 'popular' | 'recommended';

type FeedProps = {
  posts: Post[];
  liked: string[];
  onToggleLike: (postId: string) => void;
  onCompose: () => void;
};

export function PostsScreen({ posts, liked, onToggleLike, onCompose }: FeedProps) {
  const [tab, setTab] = useState<FeedTab>('new');
  const likeCount = (post: Post) => post.likes + (liked.includes(post.id) ? 1 : 0);

  const sorted = [...posts].sort((a, b) => {
    if (tab === 'popular') return likeCount(b) - likeCount(a);
    if (tab === 'recommended') return Number(!!b.recommended) - Number(!!a.recommended) || b.createdAt - a.createdAt;
    return b.createdAt - a.createdAt;
  });

  return (
    <div className="inner-screen posts-screen">
      <ScreenHeader className="guide-header" title={<><Camera size={25} /> みんなの投稿</>} />
      <div className="segmented feed-tabs">
        <button className={tab === 'new' ? 'active' : ''} onClick={() => setTab('new')}>新着</button>
        <button className={tab === 'popular' ? 'active' : ''} onClick={() => setTab('popular')}>人気</button>
        <button className={tab === 'recommended' ? 'active' : ''} onClick={() => setTab('recommended')}>おすすめ</button>
      </div>
      <section className="feed">
        {sorted.map((post) => {
          const isLiked = liked.includes(post.id);
          return (
            <article className="post-card" key={post.id}>
              <div className="post-author"><span><User size={15} /></span>{post.author}</div>
              <PostPhoto
                src={post.src}
                filter={post.filter}
                brightness={post.brightness}
                aspect={post.aspect}
                contain={post.contain}
                stamps={post.stamps}
              />
              {post.caption && <p className="post-caption">{post.caption}</p>}
              <div className="post-actions">
                <button
                  className={isLiked ? 'like-button liked' : 'like-button'}
                  onClick={() => onToggleLike(post.id)}
                  aria-pressed={isLiked}
                  aria-label="いいね"
                >
                  <Heart size={19} fill={isLiked ? 'currentColor' : 'none'} /> {likeCount(post)}
                </button>
                <span className="comment-count"><MessageCircle size={18} /> {post.comments}</span>
              </div>
            </article>
          );
        })}
      </section>
      <button className="compose-button" onClick={onCompose} aria-label="写真を投稿する">
        <Pencil size={24} />
      </button>
    </div>
  );
}

// ---------- 写真をとる画面 ----------

type CameraProps = {
  onClose: () => void;
  onPhoto: (dataUrl: string) => void;
  notify: (text: string) => void;
};

export function CameraScreen({ onClose, onPhoto, notify }: CameraProps) {
  const [facing, setFacing] = useState<'environment' | 'user'>('environment');
  const { videoRef, status } = useCamera(facing);
  const fileRef = useRef<HTMLInputElement>(null);

  const shoot = () => {
    if (status !== 'ready' || !videoRef.current) return notify('カメラが使えません。写真フォルダから選んでください');
    const dataUrl = drawToDataUrl(videoRef.current);
    if (dataUrl) onPhoto(dataUrl);
  };

  const pick = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    if (dataUrl) onPhoto(dataUrl);
    else notify('この写真は読み込めませんでした');
  };

  return (
    <div className="camera-screen">
      <header className="camera-header">
        <span />
        <h2>写真を撮る</h2>
        <button onClick={onClose} aria-label="とじる"><X size={26} /></button>
      </header>
      <div className="camera-view">
        <video
          ref={videoRef}
          playsInline
          muted
          className={facing === 'user' ? 'mirrored' : ''}
          style={{ display: status === 'ready' ? 'block' : 'none' }}
        />
        {status === 'starting' && <p className="camera-message">カメラを準備しています…</p>}
        {status === 'error' && (
          <div className="camera-message">
            <p>カメラが使えません。<br />写真フォルダから選ぶか、<br />サンプル写真でためせます。</p>
            <button onClick={() => onPhoto('/nago-scenery.webp')}>サンプル写真を使う</button>
          </div>
        )}
        <span className="corner top-left" />
        <span className="corner top-right" />
        <span className="corner bottom-left" />
        <span className="corner bottom-right" />
      </div>
      <div className="camera-controls">
        <button className="camera-side" onClick={() => fileRef.current?.click()} aria-label="写真フォルダから選ぶ">
          <ImageIcon size={26} />
        </button>
        <button className="shutter" onClick={shoot} aria-label="シャッター"><i /></button>
        <button
          className="camera-side"
          onClick={() => setFacing(facing === 'environment' ? 'user' : 'environment')}
          aria-label="外カメラと内カメラを切りかえる"
        >
          <SwitchCamera size={26} />
        </button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={pick} />
      </div>
    </div>
  );
}

// ---------- 投稿前編集画面 ----------

type Tool = 'filter' | 'brightness' | 'crop' | 'stamp';

type EditProps = {
  photo: string;
  onRetake: () => void;
  onPost: (post: Pick<Post, 'src' | 'caption' | 'filter' | 'brightness' | 'aspect' | 'stamps'>) => void;
};

const CAPTION_MAX = 100;

export function EditPostScreen({ photo, onRetake, onPost }: EditProps) {
  const [tool, setTool] = useState<Tool | null>(null);
  const [filterId, setFilterId] = useState('none');
  const [brightness, setBrightness] = useState(100);
  const [aspect, setAspect] = useState(aspectOptions[0].value);
  const [stampSrc, setStampSrc] = useState(stampImages[0]);
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const [caption, setCaption] = useState('');

  const filterCss = photoFilters.find((item) => item.id === filterId)?.css ?? 'none';

  const placeStamp = (event: MouseEvent<HTMLDivElement>) => {
    if (tool !== 'stamp') return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    setStamps([...stamps, { src: stampSrc, x, y }]);
  };

  const tools: { id: Tool; label: string; icon: typeof Sun }[] = [
    { id: 'filter', label: 'フィルター', icon: Palette },
    { id: 'brightness', label: '明るさ', icon: Sun },
    { id: 'crop', label: 'トリミング', icon: Crop },
    { id: 'stamp', label: 'スタンプ', icon: Star },
  ];

  return (
    <div className="inner-screen edit-screen">
      <ScreenHeader title="写真を編集" onBack={onRetake} />
      <div className="edit-photo">
        <PostPhoto
          src={photo}
          filter={filterCss}
          brightness={brightness}
          aspect={aspect}
          stamps={stamps}
          onPhotoClick={placeStamp}
          onStampClick={(index) => setStamps(stamps.filter((_, i) => i !== index))}
        >
          <button
            className="edit-photo-close"
            onClick={(event) => {
              event.stopPropagation();
              onRetake();
            }}
            aria-label="撮りなおす"
          >
            <X size={17} strokeWidth={3} />
          </button>
        </PostPhoto>
      </div>

      <div className="edit-tools">
        {tools.map(({ id, label, icon: Icon }) => (
          <button key={id} className={tool === id ? 'active' : ''} onClick={() => setTool(tool === id ? null : id)}>
            <Icon size={25} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {tool === 'filter' && (
        <div className="edit-panel chip-row">
          {photoFilters.map((item) => (
            <button key={item.id} className={filterId === item.id ? 'active' : ''} onClick={() => setFilterId(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      )}
      {tool === 'brightness' && (
        <div className="edit-panel">
          <label className="range-row">
            <Sun size={16} />
            <input
              type="range"
              min={60}
              max={140}
              value={brightness}
              onChange={(event) => setBrightness(Number(event.target.value))}
              aria-label="写真の明るさ"
            />
            <Sun size={22} />
          </label>
        </div>
      )}
      {tool === 'crop' && (
        <div className="edit-panel chip-row">
          {aspectOptions.map((item) => (
            <button key={item.id} className={aspect === item.value ? 'active' : ''} onClick={() => setAspect(item.value)}>
              {item.label}
            </button>
          ))}
        </div>
      )}
      {tool === 'stamp' && (
        <div className="edit-panel">
          <div className="stamp-row">
            {stampImages.map((src) => (
              <button key={src} className={stampSrc === src ? 'active' : ''} onClick={() => setStampSrc(src)}>
                <img src={src} alt="スタンプ" />
              </button>
            ))}
          </div>
          <p className="edit-hint">スタンプを選んで写真を押すと貼れます。貼ったスタンプを押すと消えます。</p>
        </div>
      )}

      <label className="caption-box">
        <textarea
          value={caption}
          maxLength={CAPTION_MAX}
          rows={2}
          placeholder="コメントを入力..."
          onChange={(event) => setCaption(event.target.value)}
        />
        <span>{caption.length}/{CAPTION_MAX}</span>
      </label>

      <button
        className="primary-button"
        onClick={() => onPost({ src: photo, caption: caption.trim(), filter: filterCss, brightness, aspect, stamps })}
      >
        投稿する <Send size={18} />
      </button>
    </div>
  );
}
