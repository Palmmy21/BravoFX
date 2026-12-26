"use client";
import { useSize } from "./useSize";

export type Candle = [open: number, high: number, low: number, close: number];
type Edge = "open" | "high" | "low" | "close";
type Point = { at: number; edge: Edge };

type Props = {
  candles: Candle[];
  levels?: (Point & { to: number; label: string; below?: boolean; middle?: boolean })[];
  zones?: { from: number; to: number; top: Point; bottom: Point; label: string; tone: "good" | "bad" | "sweep" }[];
  notes?: { at: number; text: string; below?: boolean }[];
  label: string;
  children: React.ReactNode;
};

const EDGE = { open: 0, high: 1, low: 2, close: 3 };

/** ภาพประกอบบทความ: ราคาของเส้นและโซนอ้างจากแท่งเทียนเสมอ ภาพกับคำอธิบายจึงตรงกัน */
export default function Sketch({ candles, levels = [], zones = [], notes = [], label, children }: Props) {
  const [ref, { width, height }] = useSize<HTMLDivElement>({ width: 680, height: 320 });
  const max = Math.max(...candles.map((c) => c[1]));
  const min = Math.min(...candles.map((c) => c[2]));
  const step = (width - 24) / candles.length;
  const body = Math.min(46, step * 0.62);
  const x = (i: number) => 12 + step * (i + 0.5);
  const y = (price: number) => 42 + ((max - price) / (max - min)) * (height - 84);
  const priceOf = ({ at, edge }: Point) => candles[at][EDGE[edge]];

  return (
    <figure className="sketch">
      <div ref={ref} className="sketch-chart">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
          {zones.map((z) => {
            const left = x(z.from) - step / 2;
            const top = y(priceOf(z.top));
            return (
              <g key={z.label} className={`tone-${z.tone}`}>
                <rect x={left} y={top} width={x(z.to) + step / 2 - left} height={y(priceOf(z.bottom)) - top} />
              </g>
            );
          })}
          {levels.map((l) => (
            <line key={l.label} x1={x(l.at)} x2={x(l.to) + step / 2} y1={y(priceOf(l))} y2={y(priceOf(l))} className="range-line" />
          ))}
          {candles.map(([o, h, l, c], i) => (
            <g key={i} className={c >= o ? "candle-up" : "candle-down"}>
              <line x1={x(i)} x2={x(i)} y1={y(h)} y2={y(l)} />
              <rect x={x(i) - body / 2} y={y(Math.max(o, c))} width={body} height={Math.max(1.5, Math.abs(y(o) - y(c)))} />
            </g>
          ))}
          {zones.map((z) => (
            <text key={z.label} x={x(z.to) + step / 2 - 6} y={(y(priceOf(z.top)) + y(priceOf(z.bottom))) / 2 + 5} textAnchor="end" className="tag-text">{z.label}</text>
          ))}
          {levels.map((l) => (
            <text key={l.label} x={l.middle ? (x(l.at) + x(l.to)) / 2 : x(l.to) + step / 2 - 2} y={y(priceOf(l)) + (l.below ? 17 : -7)} textAnchor={l.middle ? "middle" : "end"} className="tag-text">{l.label}</text>
          ))}
          {notes.map((n) => (
            <text key={n.text} x={Math.min(Math.max(x(n.at), 40), width - 40)} y={n.below ? y(candles[n.at][2]) + 20 : y(candles[n.at][1]) - 10} textAnchor="middle" className="note-text">{n.text}</text>
          ))}
        </svg>
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
