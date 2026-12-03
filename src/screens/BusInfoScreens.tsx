import { useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin, Star } from 'lucide-react';
import { ScreenHeader } from '../components';
import { routeById, routes, stopById, type RouteId } from '../data';

// ---------- なごまる情報画面 ----------

type ListProps = {
  onBack: () => void;
  onSelect: (routeId: RouteId) => void;
};

export function BusInfoScreen({ onBack, onSelect }: ListProps) {
  return (
    <div className="inner-screen businfo-screen">
      <ScreenHeader title="なごまるバス情報" onBack={onBack} />
      <div className="businfo-lead">
        <p>なごまるの路線をチェックして、<br />もっとバスを知ろう!</p>
        <img src="/nagomaru-bus-neutral.webp" alt="" aria-hidden="true" />
      </div>
      <section className="route-list">
        {routes.map((route) => (
          <button className="route-card" key={route.id} onClick={() => onSelect(route.id)}>
            <span className="route-photo"><img src={route.image} alt={`${route.name}のバス`} /></span>
            <span className="route-text">
              <b className="route-pill" style={{ background: route.color }}>{route.name}</b>
              <span>{route.summary}</span>
            </span>
            <ChevronRight size={22} className="route-arrow" />
          </button>
        ))}
      </section>
      <button className="back-pill" onClick={onBack}><ChevronLeft size={18} /> もどる</button>
    </div>
  );
}

// ---------- 路線のくわしい画面（時刻表・バス停・おすすめスポット） ----------

type DetailProps = {
  routeId: RouteId;
  onBack: () => void;
};

export function RouteDetailScreen({ routeId, onBack }: DetailProps) {
  const route = routeById(routeId);
  const [day, setDay] = useState<'weekday' | 'holiday'>('weekday');
  const times = day === 'weekday' ? route.weekday : route.holiday;
  const firstStop = stopById(route.stops[0].stopId);

  return (
    <div className="inner-screen route-screen">
      <ScreenHeader title={route.name} onBack={onBack} />
      <div className="route-hero" style={{ borderColor: route.color }}>
        <img src={route.image} alt={`${route.name}のバス`} />
        <p>{route.description}</p>
      </div>

      <section className="route-section">
        <h3><Clock size={20} /> 時刻表</h3>
        <div className="segmented">
          <button className={day === 'weekday' ? 'active' : ''} onClick={() => setDay('weekday')}>平日</button>
          <button className={day === 'holiday' ? 'active' : ''} onClick={() => setDay('holiday')}>土日・祝日</button>
        </div>
        <p className="route-caption">{firstStop?.name} 発車時刻</p>
        <div className="time-chips">
          {times.map((time) => <span key={time}>{time}</span>)}
        </div>
        <p className="route-sample-note">※ 時刻はデモ用のサンプルです</p>
      </section>

      <section className="route-section">
        <h3><MapPin size={20} /> バス停</h3>
        <ol className="stop-line" style={{ '--line-color': route.color } as CSSProperties}>
          {route.stops.map((item, index) => (
            <li key={`${item.stopId}-${index}`}>
              <i />
              <b>{stopById(item.stopId)?.name}</b>
              <span>{item.minutes === 0 ? '始発' : `約${item.minutes}分`}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="route-section">
        <h3><Star size={20} /> おすすめスポット</h3>
        <div className="spot-list">
          {route.spots.map((spot) => (
            <article className="spot-card" key={spot.name}>
              <b>{spot.name}</b>
              <p>{spot.text}</p>
              <span><MapPin size={13} /> {stopById(spot.stopId)?.name} バス停</span>
            </article>
          ))}
        </div>
      </section>

      <button className="back-pill" onClick={onBack}><ChevronLeft size={18} /> もどる</button>
    </div>
  );
}
