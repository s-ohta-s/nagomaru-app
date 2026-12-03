import { BookOpen, ChevronRight } from 'lucide-react';
import { ScreenHeader } from '../components';
import { characterById, characters, stopById, TOTAL_CHARACTERS } from '../data';

// ---------- キャラクターゲット画面 ----------

type GetProps = {
  characterId: string;
  alreadyHad: boolean;
  onGuide: () => void;
};

export function CharacterGetScreen({ characterId, alreadyHad, onGuide }: GetProps) {
  const character = characterById(characterId);
  if (!character) return null;
  return (
    <div className="inner-screen get-screen">
      <div className="get-rays" aria-hidden="true" />
      <img className="get-flower" src="/hibiscus-f19ca6.webp" alt="" aria-hidden="true" />
      <h2 className="get-title">キャラクターゲット!</h2>
      <div className="get-stage">
        <span className="get-sparkle s1">✦</span>
        <span className="get-sparkle s2">✦</span>
        <span className="get-sparkle s3">✧</span>
        <span className="get-sparkle s4">✦</span>
        <img className="get-character" src={character.image} alt={character.name} />
      </div>
      <div className="detail-name get-name">{character.name}</div>
      <div className="detail-description get-description">{character.short}</div>
      {alreadyHad && <p className="get-note">このキャラはもう図鑑にいるよ</p>}
      <button className="primary-button" onClick={onGuide}>図鑑で見る <ChevronRight size={19} /></button>
    </div>
  );
}

// ---------- 図鑑画面① ----------

type GuideProps = {
  collected: string[];
  onSelect: (characterId: string) => void;
  notify: (text: string) => void;
};

export function GuideScreen({ collected, onSelect, notify }: GuideProps) {
  const owned = characters.filter((character) => collected.includes(character.id));
  const count = owned.length;
  const lockedCount = TOTAL_CHARACTERS - count;
  const percent = Math.round((count / TOTAL_CHARACTERS) * 100);

  return (
    <div className="inner-screen guide-screen">
      <ScreenHeader className="guide-header" title={<><BookOpen size={27} /> キャラ図鑑</>} />
      <p className="guide-intro">集めたキャラは<br />図鑑でチェックできるよ!</p>
      <section className="character-grid">
        {owned.map((character) => (
          <button className="character-card" key={character.id} onClick={() => onSelect(character.id)}>
            <img src={character.image} alt={character.name} />
          </button>
        ))}
        {Array.from({ length: lockedCount }, (_, index) => (
          <button
            className="character-card locked"
            key={`locked-${index}`}
            onClick={() => notify('バス停のQRコードを読み込むと会えるよ')}
            aria-label="まだ会っていないキャラ"
          >
            ?
          </button>
        ))}
      </section>
      <div className="collection-progress" aria-label={`${TOTAL_CHARACTERS}体のうち${count}体を集めました`}>
        <span><i style={{ width: `${percent}%` }} /></span>
        <b>{count} / {TOTAL_CHARACTERS}</b>
      </div>
    </div>
  );
}

// ---------- 図鑑画面②（キャラ詳細） ----------

type DetailProps = {
  characterId: string;
  onBack: () => void;
};

export function CharacterDetailScreen({ characterId, onBack }: DetailProps) {
  const character = characterById(characterId);
  if (!character) return null;
  const stop = stopById(character.stopId);
  return (
    <div className="inner-screen detail-screen">
      <ScreenHeader title="キャラ詳細" onBack={onBack} />
      <div className="detail-sparkles">✦ ✧ ✦</div>
      <img className="detail-character" src={character.image} alt={character.name} />
      <div className="detail-name">{character.name}</div>
      <div className="detail-description">{character.description}</div>
      <div className="detail-likes">
        <span>すきなもの</span>
        <p>{character.likes}</p>
      </div>
      {stop && <p className="detail-stop">会える場所:{stop.name} バス停</p>}
      <button className="primary-button" onClick={onBack}>もどる</button>
    </div>
  );
}
