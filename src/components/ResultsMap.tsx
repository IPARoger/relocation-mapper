import { MapContainer, TileLayer, Polygon, Popup, CircleMarker } from "react-leaflet";
import { Fragment, useState } from "react";

type Layer = { name: string; color: string };

function band(centerLon: number, amp = 25, phase = 0): [number, number][] {
  const pts: [number, number][] = [];
  for (let lat = -80; lat <= 80; lat += 5) {
    pts.push([lat, centerLon + Math.sin((lat + phase) / 30) * amp]);
  }
  for (let lat = 80; lat >= -80; lat -= 5) {
    pts.push([lat, centerLon + Math.sin((lat + phase) / 30) * amp + 14]);
  }
  return pts;
}

// Forward gradient halos: render extra polygon shifted east of each band
function halo(centerLon: number, amp = 25, phase = 0): [number, number][] {
  const pts: [number, number][] = [];
  for (let lat = -80; lat <= 80; lat += 5) {
    pts.push([lat, centerLon + Math.sin((lat + phase) / 30) * amp + 14]);
  }
  for (let lat = 80; lat >= -80; lat -= 5) {
    pts.push([lat, centerLon + Math.sin((lat + phase) / 30) * amp + 22]);
  }
  return pts;
}

const MOCK_BANDS = [
  { core: band(-30, 28, 0),  fade: halo(-30, 28, 0) },
  { core: band(60, 22, 40),  fade: halo(60, 22, 40) },
  { core: band(-110, 18, 90),fade: halo(-110, 18, 90) },
];

const SAMPLE_POINTS: { lat: number; lon: number; city: string; matches: string[] }[] = [
  { lat: 38.72, lon: -9.14,   city: "Lisbon",      matches: ["Sun in 1st", "Venus in 4th"] },
  { lat: 19.43, lon: -99.13,  city: "Mexico City", matches: ["Jupiter conj MC ±3°"] },
  { lat: -8.34, lon: 115.09,  city: "Bali",        matches: ["Sun in 1st"] },
];

export default function ResultsMap({ activeLayers, layers }: { activeLayers: boolean[]; layers: Layer[] }) {
  const [, setSelected] = useState<typeof SAMPLE_POINTS[number] | null>(null);

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      minZoom={2}
      worldCopyJump
      style={{ height: "100%", width: "100%", background: "#f5f3ee" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a> · OSM'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {MOCK_BANDS.map((b, i) =>
        activeLayers[i] ? (
          <Fragment key={i}>
            <Polygon
              positions={b.core}
              pathOptions={{ color: layers[i].color, fillColor: layers[i].color, fillOpacity: 0.40, weight: 1 }}
            />
            <Polygon
              positions={b.fade}
              pathOptions={{ color: layers[i].color, fillColor: layers[i].color, fillOpacity: 0.15, weight: 0 }}
            />
          </Fragment>
        ) : null
      )}

      {SAMPLE_POINTS.map((p) => (
        <CircleMarker
          key={p.city}
          center={[p.lat, p.lon]}
          radius={5}
          pathOptions={{ color: "#1a1a1a", fillColor: "#fff", fillOpacity: 1, weight: 1.5 }}
          eventHandlers={{ click: () => setSelected(p) }}
        >
          <Popup>
            <div className="text-sm" style={{ color: "#1a1a1a" }}>
              <div className="font-medium">{p.city}</div>
              <div className="text-xs opacity-70">{p.lat.toFixed(2)}, {p.lon.toFixed(2)}</div>
              <ul className="mt-2 space-y-0.5 text-xs">
                {p.matches.map((m) => <li key={m}>· {m}</li>)}
              </ul>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
