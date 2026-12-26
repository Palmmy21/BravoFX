import demo from "@/data/demo.json";

export type Layers = { crt: boolean; signals: boolean; zones: boolean; fvg: boolean; tunnel: boolean; htf: boolean };

export const FIRST_BAR = 3;
export const LAST_BAR = demo.candles.length - 1;

const PRICE_MIN = 1949.5;
const PRICE_MAX = 2001;
const candles = demo.candles as [number, number, number, number][];

// กรอบ CRT แต่ละชุด: เริ่มแสดงตั้งแต่แท่งที่อินดิเคเตอร์วาดเส้น
const ranges = demo.high.reduce<{ start: number; end: number; high: number; low: number }[]>((list, high, i) => {
  const last = list.at(-1);
  if (last && last.high === high) last.end = i;
  else list.push({ start: i, end: i, high, low: demo.low[i] });
  return list;
}, []);

// FVG: ช่องว่าง 3 แท่ง หายไปเมื่อราคาเติมเต็ม
const gaps = candles.flatMap(([, high, low], i) => {
  if (i < FIRST_BAR + 2) return [];
  const [prevOpen, , , prevClose] = candles[i - 1];
  const before = candles[i - 2];
  const up = low - before[1] >= 0.5 && prevClose > prevOpen;
  const down = before[2] - high >= 0.5 && prevClose < prevOpen;
  if (!up && !down) return [];
  const [top, bottom] = up ? [low, before[1]] : [before[2], high];
  const filled = candles.findIndex((c, k) => k > i && (up ? c[2] <= bottom : c[1] >= top));
  return [{ i, up, top, bottom, end: filled === -1 ? Infinity : filled }];
});

function hourCandles(upto: number) {
  const hours: [number, number, number, number][] = [];
  for (let i = 0; i <= upto; i++) {
    const [o, h, l, c] = candles[i];
    if (i % 4 === 0) hours.push([o, h, l, c]);
    else {
      const last = hours[hours.length - 1];
      last[1] = Math.max(last[1], h);
      last[2] = Math.min(last[2], l);
      last[3] = c;
    }
  }
  return hours.slice(-6);
}

/** upto = แท่งล่าสุดที่แสดง · last = แท่งสุดท้ายที่เผื่อที่ไว้บนแกนเวลา */
export default function Chart({ width, height, upto, last = LAST_BAR, layers }: { width: number; height: number; upto: number; last?: number; layers: Layers }) {
  const small = width < 560;
  const axis = 52;
  const hourArea = layers.htf ? (small ? 74 : 132) : 0;
  const plot = width - axis - hourArea;
  const step = plot / (last - FIRST_BAR + (small ? 7 : 6));
  const body = Math.max(3, step * 0.62);
  const x = (i: number) => (i - FIRST_BAR + 0.75) * step;
  const y = (price: number) => 14 + ((PRICE_MAX - price) / (PRICE_MAX - PRICE_MIN)) * (height - 28);
  const visible = candles.map((c, i) => ({ c, i })).filter(({ i }) => i >= FIRST_BAR && i <= upto);
  const line = (points: [number, number][]) => points.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join("");
  const tunnel = visible.map(({ i }) => ({ i, t: demo.tunnel[i] }));

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="กราฟจำลองแสดงกรอบราคา การกวาด High แล้วปักธง SELL และการกวาด Low แล้วปักธง BUY">
      {[1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995].map((price) => (
        <g key={price}>
          <line x1={0} x2={width - axis} y1={y(price)} y2={y(price)} className="grid-line" />
          <text x={width - axis + 8} y={y(price) + 4} className="axis-text">{price}</text>
        </g>
      ))}

      {layers.tunnel && tunnel.length > 1 && (
        <g className={tunnel.at(-1)!.t[3] === 1 ? "tunnel-up" : tunnel.at(-1)!.t[3] === -1 ? "tunnel-down" : "tunnel-side"}>
          <path d={`${line(tunnel.map(({ i, t }) => [x(i), y(Math.max(t[0], PRICE_MIN))]))}${line([...tunnel].reverse().map(({ i, t }) => [x(i), y(Math.max(t[2], PRICE_MIN))])).replace("M", "L")}Z`} className="tunnel-fill" />
          <path d={line(tunnel.filter(({ t }) => t[1] > PRICE_MIN).map(({ i, t }) => [x(i), y(t[1])]))} className="tunnel-core" />
        </g>
      )}

      {layers.fvg && gaps.filter((g) => g.i <= upto && upto < g.end).slice(-3).map((g) => (
        <g key={g.i}>
          <rect x={x(g.i - 2)} y={y(g.top)} width={plot - x(g.i - 2)} height={Math.max(2, y(g.bottom) - y(g.top))} className={g.up ? "gap-up" : "gap-down"} />
          <text x={plot - 6} y={y((g.top + g.bottom) / 2) + 4} textAnchor="end" className="tag-text">FVG</text>
        </g>
      ))}

      {layers.crt && ranges.filter((r) => r.start <= upto && r.end >= FIRST_BAR).slice(-2).map((r) => {
        const from = Math.max(0, x(r.start - 4));
        const to = x(Math.min(r.end, upto)) + step / 2;
        const current = upto <= r.end;
        const swept = current ? visible.filter(({ i }) => i >= r.start) : [];
        return (
          <g key={r.start} opacity={current ? 1 : 0.4}>
            {current && <rect x={from} y={y(r.high)} width={to - from} height={y(r.low) - y(r.high)} className="range-fill" />}
            {swept.filter(({ c }) => c[1] > r.high).map(({ c, i }) => <rect key={i} x={x(i) - step / 2} y={y(c[1])} width={step} height={y(r.high) - y(c[1])} className="sweep" />)}
            {swept.filter(({ c }) => c[2] < r.low).map(({ c, i }) => <rect key={i} x={x(i) - step / 2} y={y(r.low)} width={step} height={y(c[2]) - y(r.low)} className="sweep" />)}
            <line x1={from} x2={to} y1={y(r.high)} y2={y(r.high)} className="range-line" />
            <line x1={from} x2={to} y1={y(r.low)} y2={y(r.low)} className="range-line" />
            <line x1={from} x2={to} y1={y((r.high + r.low) / 2)} y2={y((r.high + r.low) / 2)} className="range-mid" />
            {current && <text x={to + 6} y={y(r.high) + 4} className="tag-text">CRTH{small ? "" : " 1H"}</text>}
            {current && <text x={to + 6} y={y(r.low) + 4} className="tag-text">CRTL{small ? "" : " 1H"}</text>}
          </g>
        );
      })}

      {layers.zones && demo.signals.filter((s) => s.i <= upto).map((s) => {
        const end = s.hit > 0 ? s.hit : s.i + 20;
        const w = x(Math.min(end, LAST_BAR)) - x(s.i);
        return (
          <g key={s.i}>
            <rect x={x(s.i)} y={Math.min(y(s.entry), y(s.tp))} width={w} height={Math.abs(y(s.tp) - y(s.entry))} className="zone-tp" />
            <rect x={x(s.i)} y={Math.min(y(s.entry), y(s.sl))} width={w} height={Math.abs(y(s.sl) - y(s.entry))} className="zone-sl" />
            <text x={x(s.i) + w - 5} y={y(s.tp) + (s.side === "SELL" ? -6 : 14)} textAnchor="end" className="tag-text">TP {s.tp}</text>
            <text x={x(s.i) + w - 5} y={y(s.sl) + (s.side === "SELL" ? 14 : -6)} textAnchor="end" className="tag-text">SL {s.sl}</text>
          </g>
        );
      })}

      {visible.map(({ c: [o, h, l, c], i }) => (
        <g key={i} className={c >= o ? "candle-up" : "candle-down"}>
          <line x1={x(i)} x2={x(i)} y1={y(h)} y2={y(l)} />
          <rect x={x(i) - body / 2} y={y(Math.max(o, c))} width={body} height={Math.max(1.5, Math.abs(y(o) - y(c)))} />
        </g>
      ))}

      {layers.signals && demo.signals.filter((s) => s.i <= upto).map((s) => {
        const sell = s.side === "SELL";
        const w = small ? 78 : 112;
        const h = small ? 24 : 32;
        const top = sell ? y(candles[s.i][1]) - (small ? 66 : 84) : y(candles[s.i][2]) + (small ? 26 : 34);
        const base = sell ? y(candles[s.i][1]) - 3 : y(candles[s.i][2]) + 3;
        const px = x(s.i);
        return (
          <g key={s.i} className={sell ? "flag-sell" : "flag-buy"}>
            <line x1={px} x2={px} y1={base} y2={sell ? top : top + h} />
            <path d={`M${px} ${top}h${w}l${-h * 0.4} ${h / 2}l${h * 0.4} ${h / 2}h${-w}z`} />
            <text x={px + 8} y={top + h / 2 + (small ? 4.5 : 5.5)} fontSize={small ? 13 : 16}>{s.side} {s.grade}{small ? "" : ` ${s.rr}R`}</text>
          </g>
        );
      })}

      {layers.htf && (() => {
        const hours = hourCandles(upto);
        const w = (hourArea - 14) / 6;
        return hours.map(([o, h, l, c], k) => {
          const cx = plot + 10 + w * (k + 0.5);
          return (
            <g key={k} className={c >= o ? "candle-up" : "candle-down"}>
              <line x1={cx} x2={cx} y1={y(h)} y2={y(l)} />
              <rect x={cx - w * 0.36} y={y(Math.max(o, c))} width={w * 0.72} height={Math.max(1.5, Math.abs(y(o) - y(c)))} />
            </g>
          );
        });
      })()}
      {layers.htf && <text x={plot + 12} y={24} className="tag-text">แท่ง 1H</text>}
    </svg>
  );
}
