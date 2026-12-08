import { useState, type CSSProperties } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Clock, MapPin, Star } from 'lucide-react';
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
  const [stopIdx, setStopIdx] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const times = day === 'weekday' ? route.weekday : route.holiday;

  const uniqueStops = route.stops.filter(
    (item, index) => route.stops.findIndex((other) => other.stopId === item.stopId) === index,
  );
  const selectedStop = uniqueStops[Math.min(stopIdx, uniqueStops.length - 1)];
  const selectedPos = route.stops.findIndex((item) => item.stopId === selectedStop.stopId);
  const stopTimes = route.timetable
    ? route.timetable[selectedPos] ?? []
    : times.map((time) => shiftTime(time, selectedStop.minutes));
  const stopCount = route.timetable
    ? Math.max(...route.timetable.map((row) => row.length))
    : times.length;
  const columns = Array.from({ length: stopCount }, (_, i) => stopTimes[i] ?? '');
  const selectedStopName = stopById(selectedStop.stopId)?.name ?? '';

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
        <div className={`stop-picker${pickerOpen ? ' open' : ''}`}>
          <button
            className="stop-picker-toggle"
            aria-expanded={pickerOpen}
            style={{ background: route.color }}
            onClick={() => setPickerOpen((open) => !open)}
          >
            <MapPin size={14} />
            <span>{selectedStopName}</span>
            <ChevronDown size={16} className="stop-picker-caret" />
          </button>
          <div className="stop-picker-list" role="tablist" aria-label="停車地を選択">
            {uniqueStops.map((item, index) => {
              const isActive = index === Math.min(stopIdx, uniqueStops.length - 1);
              return (
                <button
                  key={item.stopId}
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? 'active' : ''}
                  style={isActive ? { background: route.color } : undefined}
                  onClick={() => {
                    setStopIdx(index);
                    setPickerOpen(false);
                  }}
                >
                  {stopById(item.stopId)?.name}
                </button>
              );
            })}
          </div>
        </div>
        <p className="route-caption">{selectedStopName} 発車時刻</p>
        <div className="time-chips">
          {columns.map((time, i) => (
            <span key={i} className={time ? '' : 'no-stop'}>{time || '—'}</span>
          ))}
        </div>
        {route.timetable
          ? null
          : <p className="route-sample-note">※ 時刻はデモ用のサンプルです</p>}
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
