/**
 * Traditional, minimalist natal chart wheel.
 * Black lines on paper. No gradients, no glow. Visual stub only.
 */
import { useMemo } from "react";

export type Planet = {
  name: string;
  glyph: string;
  sign: string;
  degree: string;
  longitude: number; // 0–360
  house: number;
};

const SIGN_GLYPHS = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];

interface Props {
  planets: Planet[];
  ascendantLongitude?: number;
  size?: number;
}

export function ChartWheel({ planets, ascendantLongitude = 0, size = 380 }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 6;
  const rZodiac = rOuter - 22;
  const rHouse = rZodiac - 70;
  const rInner = rHouse - 8;

  const rotation = 180 - ascendantLongitude;
  const toXY = (lon: number, r: number) => {
    const a = ((lon + rotation) * Math.PI) / 180;
    return { x: cx - Math.cos(a) * r, y: cy - Math.sin(a) * r };
  };

  const stroke = "var(--color-ink)";
  const faint = "var(--color-border)";

  const houseLines = useMemo(() => Array.from({ length: 12 }, (_, i) => {
    const lon = ascendantLongitude + i * 30;
    return { a: toXY(lon, rInner), b: toXY(lon, rZodiac), num: i + 1 };
  }), [ascendantLongitude, size]);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto">
      {/* concentric rings */}
      <circle cx={cx} cy={cy} r={rOuter} fill="white" stroke={stroke} strokeWidth={1} />
      <circle cx={cx} cy={cy} r={rZodiac} fill="none" stroke={stroke} strokeWidth={0.75} />
      <circle cx={cx} cy={cy} r={rHouse} fill="none" stroke={faint} strokeWidth={0.5} />
      <circle cx={cx} cy={cy} r={rInner} fill="none" stroke={stroke} strokeWidth={0.75} />

      {/* zodiac divisions + glyphs */}
      {Array.from({ length: 12 }).map((_, i) => {
        const lon = i * 30;
        const t1 = toXY(lon, rZodiac);
        const t2 = toXY(lon, rOuter);
        const mid = toXY(lon + 15, (rZodiac + rOuter) / 2);
        return (
          <g key={i}>
            <line x1={t1.x} y1={t1.y} x2={t2.x} y2={t2.y} stroke={stroke} strokeWidth={0.5} />
            <text x={mid.x} y={mid.y} textAnchor="middle" dominantBaseline="central"
              fill="var(--color-ink)" style={{ fontSize: 13 }}>
              {SIGN_GLYPHS[i]}
            </text>
          </g>
        );
      })}

      {/* degree ticks every 5° */}
      {Array.from({ length: 72 }).map((_, i) => {
        const lon = i * 5;
        const isMajor = i % 6 === 0;
        const inner = isMajor ? rZodiac - 4 : rZodiac - 2;
        const t1 = toXY(lon, rZodiac);
        const t2 = toXY(lon, inner);
        return <line key={i} x1={t1.x} y1={t1.y} x2={t2.x} y2={t2.y} stroke={stroke} strokeWidth={0.4} />;
      })}

      {/* house cusps */}
      {houseLines.map((h, i) => {
        const lblPos = toXY(ascendantLongitude + i * 30 + 15, rHouse + 10);
        const isAngular = i % 3 === 0;
        return (
          <g key={i}>
            <line x1={h.a.x} y1={h.a.y} x2={h.b.x} y2={h.b.y}
              stroke={stroke} strokeWidth={isAngular ? 1 : 0.4}
              strokeDasharray={isAngular ? undefined : "2 3"} />
            <text x={lblPos.x} y={lblPos.y} textAnchor="middle" dominantBaseline="central"
              fill="var(--color-muted-foreground)" style={{ fontSize: 9 }}>
              {h.num}
            </text>
          </g>
        );
      })}

      {/* angle labels */}
      {[
        { lon: ascendantLongitude, label: "ASC" },
        { lon: ascendantLongitude + 90, label: "IC" },
        { lon: ascendantLongitude + 180, label: "DSC" },
        { lon: ascendantLongitude + 270, label: "MC" },
      ].map((a) => {
        const p = toXY(a.lon, rOuter + 12);
        return (
          <text key={a.label} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central"
            fill="var(--color-ink)" style={{ fontSize: 8, letterSpacing: 1, fontFamily: "var(--font-mono)" }}>
            {a.label}
          </text>
        );
      })}

      {/* planets */}
      {planets.map((p) => {
        const pos = toXY(p.longitude, (rHouse + rInner) / 2);
        return (
          <g key={p.name}>
            <text x={pos.x} y={pos.y} textAnchor="middle" dominantBaseline="central"
              fill="var(--color-ink)" style={{ fontSize: 14 }}>
              {p.glyph}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
