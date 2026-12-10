import { useState, type CSSProperties } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Clock, MapPin, Search, Star } from 'lucide-react';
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

type Direction = 'outbound' | 'return';

type DetailProps = {
  routeId: RouteId;
  onBack: () => void;
};

export function RouteDetailScreen({ routeId, onBack }: DetailProps) {
  const route = routeById(routeId);
  const [day, setDay] = useState<'weekday' | 'holiday'>('weekday');
  const [stopIdx, setStopIdx] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [tripIdx, setTripIdx] = useState(0);
  const [dir, setDir] = useState<'right' | 'left'>('right');
  const [futamiWay, setFutamiWay] = useState<Direction>('outbound');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const times = day === 'weekday' ? route.weekday : route.holiday;
  const isLeft = route.id === 'junkan' && dir === 'left';
  const isReturn = (route.id === 'futami' || route.id === 'haneji') && futamiWay === 'return';
  const activeStops = isLeft && route.leftStops
    ? route.leftStops
    : isReturn && route.returnStops
      ? route.returnStops
      : route.stops;
  const activeTimetable = isLeft
    ? route.leftTimetable
    : isReturn
      ? (day === 'holiday' && route.returnHolidayTimetable ? route.returnHolidayTimetable : route.returnTimetable)
      : route.weekdayTimetable && route.holidayTimetable
        ? (day === 'weekday' ? route.weekdayTimetable : route.holidayTimetable)
        : route.timetable;

  const uniqueStops = activeStops.filter(
    (item, index) => activeStops.findIndex((other) => other.stopId === item.stopId) === index,
  );
  const selectedStop = uniqueStops[Math.min(stopIdx, uniqueStops.length - 1)];
  const selectedPos = activeStops.findIndex((item) => item.stopId === selectedStop.stopId);
  const shiftTime = (time: string, add: number) => {
    const [h, m] = time.split(':').map(Number);
    const total = h * 60 + m + add;
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
  };
  const stopTimes = activeTimetable
    ? activeTimetable[selectedPos] ?? []
    : times.map((time) => shiftTime(time, selectedStop.minutes));
  const stopCount = activeTimetable
    ? Math.max(0, ...activeTimetable.map((row) => row.length))
    : times.length;
  const columns = Array.from({ length: stopCount }, (_, i) => stopTimes[i] ?? '');
  const hasRealTimes = activeTimetable !== undefined;
  const selectedStopName = stopById(selectedStop.stopId)?.name ?? '';
  const activeTrip = Math.min(tripIdx, columns.length - 1);
  const tripStopTime = (pos: number) => {
    const add = activeStops[pos]?.minutes ?? 0;
    if (!activeTimetable) {
      const [h, m] = times[activeTrip]?.split(':').map(Number) ?? [0, 0];
      const total = h * 60 + m + add;
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
    }
    return activeTimetable[pos]?.[activeTrip] ?? '';
  };
  const pickDirection = (next: () => void) => {
    next();
    setStopIdx(0);
    setTripIdx(0);
    setPickerOpen(false);
  };
  const queryResults = query.trim()
    ? uniqueStops
        .map((item, index) => ({ item, index, name: stopById(item.stopId)?.name ?? '' }))
        .filter((entry) => entry.name.includes(query.trim()))
    : [];

  return (
    <div className="inner-screen route-screen">
      <ScreenHeader title={route.name} onBack={onBack} />
      <div className="route-hero" style={{ borderColor: route.color }}>
        <img src={route.image} alt={`${route.name}のバス`} />
        <p>{route.description}</p>
      </div>

      <section className="route-section">
        <h3><Clock size={20} /> 時刻表</h3>
        {route.id === 'junkan' && (
          <div className="segmented dir-segmented">
            <button className={dir === 'right' ? 'active' : ''} onClick={() => pickDirection(() => setDir('right'))}>右回り</button>
            <button className={dir === 'left' ? 'active' : ''} onClick={() => pickDirection(() => setDir('left'))}>左回り</button>
          </div>
        )}
        {(route.id === 'futami' || route.id === 'haneji') && (
          <div className="segmented dir-segmented">
            <button className={futamiWay === 'outbound' ? 'active' : ''} onClick={() => pickDirection(() => setFutamiWay('outbound'))}>{route.id === 'haneji' ? '運天原行き' : '天仁屋行き'}</button>
            <button className={futamiWay === 'return' ? 'active' : ''} onClick={() => pickDirection(() => setFutamiWay('return'))}>名護バスター<br />ミナル行き</button>
          </div>
        )}
        <div className="segmented">
          <button className={day === 'weekday' ? 'active' : ''} onClick={() => setDay('weekday')}>平日</button>
          <button className={day === 'holiday' ? 'active' : ''} onClick={() => setDay('holiday')}>土日・祝日</button>
        </div>
        <div className="stop-picker-row">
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
          <button
            className="stop-search-button"
            aria-label="バス停を検索"
            aria-expanded={searchOpen}
            style={{ color: route.color }}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Search size={17} />
          </button>
        </div>
        {searchOpen && (
          <div className="stop-search">
            <div className="stop-search-box">
              <Search size={15} />
              <input
                type="text"
                value={query}
                placeholder="バス停名でさがす"
                onChange={(event) => setQuery(event.target.value)}
              />
              {query && <button className="stop-search-clear" aria-label="けす" onClick={() => setQuery('')}>×</button>}
            </div>
            {query.trim() && (
              queryResults.length > 0 ? (
                <div className="stop-search-results">
                  {queryResults.map(({ item, index, name }) => (
                    <button
                      key={item.stopId}
                      onClick={() => {
                        setStopIdx(index);
                        setTripIdx(0);
                        setQuery('');
                        setSearchOpen(false);
                      }}
                    >
                      <MapPin size={13} /> {name}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="stop-search-empty">見つかりませんでした</p>
              )
            )}
          </div>
        )}
        <p className="route-caption">{selectedStopName} 発車時刻（便を選べます）</p>
        <div className="time-chips">
          {columns.map((time, i) => (
            <button
              key={i}
              className={`${i === activeTrip ? 'active' : ''}${time ? '' : ' no-stop'}`}
              onClick={() => setTripIdx(i)}
            >
              {time || '—'}
            </button>
          ))}
        </div>
        {!hasRealTimes && <p className="route-sample-note">※ 時刻はデモ用のサンプルです</p>}
        {hasRealTimes && stopCount === 0 && <p className="route-sample-note">※ 発車時刻は現在準備中です</p>}
      </section>

      <section className="route-section">
        <h3><MapPin size={20} /> バス停</h3>
        {activeTimetable && <p className="stop-line-note">{columns[activeTrip] || '—'} 発のバスが各バス停に到着する時刻</p>}
        <ol className="stop-line" style={{ '--line-color': route.color } as CSSProperties}>
          {activeStops.map((item, index) => {
            const time = tripStopTime(index);
            return (
              <li key={`${item.stopId}-${index}`}>
                <i />
                <b>{stopById(item.stopId)?.name}</b>
                <span className={time || !activeTimetable ? 'stop-time' : 'stop-time--none'}>
                  {activeTimetable ? (time || '—') : item.minutes === 0 ? '始発' : `約${item.minutes}分`}
                </span>
              </li>
            );
          })}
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
