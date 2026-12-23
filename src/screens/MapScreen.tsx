import { useEffect, useRef, useState, type CSSProperties } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, X } from 'lucide-react';
import { ScreenHeader } from '../components';
import { characters, routes, stopById, stops, type Route } from '../data';

const pinIcon = (selected: boolean) =>
  L.divIcon({
    className: '',
    iconSize: [34, 42],
    iconAnchor: [17, 40],
    html: `<div class="map-pin ${selected ? 'map-pin--selected' : ''}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.400-5C20.100 6.800 19.100 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg></div>`,
  });

const timetableStopIds = (route: Route) => {
  const ids = [
    ...route.stops,
    ...(route.leftStops ?? []),
    ...(route.returnStops ?? []),
  ].map((item) => item.stopId);
  return ids.filter((id, index) => ids.indexOf(id) === index);
};

const mappedStops = stops.filter((stop) => routes.some((route) => timetableStopIds(route).includes(stop.id)));
const routesForStop = (stopId: string) => routes.filter((route) => timetableStopIds(route).includes(stopId));

type Props = {
  collected: string[];
  notify: (text: string) => void;
};

export function MapScreen({ collected, notify }: Props) {
  const [tab, setTab] = useState<'stops' | 'routes'>('stops');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const hereRef = useRef<L.CircleMarker | null>(null);

  // 地図を作って、バス停のピンを立てます。
  useEffect(() => {
    if (!containerRef.current) return;
    const map = L.map(containerRef.current, { zoomControl: false });
    // すべてのバス停が画面に入るように表示します。
    map.fitBounds(L.latLngBounds(mappedStops.map((stop) => [stop.lat, stop.lng] as L.LatLngTuple)), { padding: [34, 34] });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    mappedStops.forEach((stop) => {
      const marker = L.marker([stop.lat, stop.lng], { icon: pinIcon(false), title: stop.name }).addTo(map);
      marker.bindPopup(`<b>${stop.name}</b><span>(なごまるバス停)</span>`, {
        className: 'stop-popup',
        closeButton: false,
        offset: [0, -34],
      });
      marker.on('click', () => setSelectedId(stop.id));
      markersRef.current[stop.id] = marker;
    });
    map.on('click', () => setSelectedId(null));
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // 選んだバス停のピンを大きくします。
  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, marker]) => {
      marker.setIcon(pinIcon(id === selectedId));
      marker.setZIndexOffset(id === selectedId ? 1000 : 0);
    });
    if (!selectedId) mapRef.current?.closePopup();
  }, [selectedId]);

  // タブを切りかえたあと、地図の大きさを計算しなおします。
  useEffect(() => {
    if (tab === 'stops') mapRef.current?.invalidateSize();
  }, [tab]);

  const showStop = (stopId: string) => {
    const stop = stopById(stopId);
    const marker = markersRef.current[stopId];
    if (!stop || !marker) return;
    setTab('stops');
    setSelectedId(stopId);
    window.setTimeout(() => {
      mapRef.current?.invalidateSize();
      mapRef.current?.setView([stop.lat, stop.lng], 14);
      marker.openPopup();
    }, 60);
  };

  const locate = () => {
    if (!navigator.geolocation) return notify('この端末では現在地を使えません');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const here: L.LatLngTuple = [position.coords.latitude, position.coords.longitude];
        hereRef.current?.remove();
        if (mapRef.current) {
          hereRef.current = L.circleMarker(here, { radius: 8, color: '#fff', weight: 3, fillColor: '#e9867d', fillOpacity: 1 }).addTo(mapRef.current);
          mapRef.current.setView(here, 14);
        }
      },
      () => notify('現在地を取得できませんでした'),
      { timeout: 8000 },
    );
  };

  const selected = selectedId ? stopById(selectedId) : undefined;
  const character = selected ? characters.find((item) => item.stopId === selected.id) : undefined;
  const selectedRoutes = selected ? routesForStop(selected.id) : [];
  const renderStopList = (items: Route['stops'], keyPrefix: string, color: string) => (
    <ol className="stop-line" style={{ '--line-color': color } as CSSProperties}>
      {items.map((item, index) => (
        <li key={`${keyPrefix}-${item.stopId}-${index}`}>
          <i />
          <button onClick={() => showStop(item.stopId)}>{stopById(item.stopId)?.name}</button>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="map-screen">
      <ScreenHeader title="マップ" />
      <div className="segmented map-tabs">
        <button className={tab === 'stops' ? 'active' : ''} onClick={() => setTab('stops')}>バス停</button>
        <button className={tab === 'routes' ? 'active' : ''} onClick={() => setTab('routes')}>路線図</button>
      </div>

      <div className="map-area" style={{ display: tab === 'stops' ? 'block' : 'none' }}>
        <div ref={containerRef} className="map-canvas" />
        <button className="locate-button" onClick={locate} aria-label="現在地を表示">
          <Navigation size={22} />
        </button>
        {selected && (
          <div className="stop-card">
            <button className="stop-card-close" onClick={() => setSelectedId(null)} aria-label="とじる"><X size={16} /></button>
            {selected.photo && <img className="stop-card-photo" src={selected.photo} alt={`${selected.name}のバス停の写真`} />}
            {character && (
              <img
                className={collected.includes(character.id) ? '' : 'silhouette'}
                src={character.image}
                alt=""
              />
            )}
            <div>
              <b>{selected.name}</b>
              <div className="stop-card-routes">
                {selectedRoutes.map((route) => (
                  <span key={route.id} style={{ background: route.color }}>{route.name}</span>
                ))}
              </div>
              {character && (
                <p>
                  {collected.includes(character.id)
                    ? `${character.name}に会ったバス停だよ`
                    : 'ここのQRコードでキャラに会えるよ!'}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {tab === 'routes' && (
        <div className="route-map">
          <p className="route-map-lead">バス停を押すと、地図で場所を確認できます。</p>
          {routes.map((route) => (
            <section className="route-map-block" key={route.id}>
              <h3 style={{ background: route.color }}>{route.name}</h3>
              {renderStopList(route.stops, 'outbound', route.color)}
              {route.leftStops && (
                <>
                  <h4>左回り</h4>
                  {renderStopList(route.leftStops, 'left', route.color)}
                </>
              )}
              {route.returnStops && (
                <>
                  <h4>名護バスターミナル行き</h4>
                  {renderStopList(route.returnStops, 'return', route.color)}
                </>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
