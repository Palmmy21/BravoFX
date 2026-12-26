"use client";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import Chart, { FIRST_BAR, LAST_BAR } from "./Chart";
import { useSize } from "./useSize";

const LAYERS = { crt: true, signals: true, zones: false, fvg: false, tunnel: false, htf: false };
const START = 9;

function narrate(bar: number) {
  if (bar < 12) return "รอแท่ง 1H ปิด เพื่อได้กรอบใหม่";
  if (bar < 18) return "ได้กรอบแล้ว: High กับ Low ของแท่ง 1H";
  if (bar < 19) return "ราคากวาดเหนือ High ยังไม่ใช่จุดเข้า";
  if (bar < 26) return "แท่งปิดกลับเข้ากรอบ ปักธง SELL เกรด A";
  if (bar < 33) return "ราคาลงถึง Low ของกรอบ ซึ่งเป็น TP";
  if (bar < 35) return "กรอบใหม่ คราวนี้ราคากวาดใต้ Low";
  if (bar < 40) return "ปิดกลับเข้ากรอบ ปักธง BUY เกรด A";
  return "ราคาขึ้นถึง High ของกรอบ ซึ่งเป็น TP";
}

export default function ReplayChart() {
  const [ref, size] = useSize<HTMLDivElement>({ width: 760, height: 480 });
  const [bar, setBar] = useState(START);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => (still ? setBar(LAST_BAR) : setPlaying(true)), still ? 0 : 700);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!playing) return;
    // หยุดนานขึ้นตรงแท่งสำคัญ ให้อ่านทัน
    const pause = [12, 18, 19, 26, 35, 40].includes(bar) ? 1100 : 170;
    const id = setTimeout(() => {
      if (bar >= LAST_BAR) setPlaying(false);
      else setBar(bar + 1);
    }, pause);
    return () => clearTimeout(id);
  }, [playing, bar]);

  const toggle = () => {
    if (!playing && bar >= LAST_BAR) setBar(START);
    setPlaying(!playing);
  };

  return (
    <div className="replay">
      <div ref={ref} className="replay-chart">
        <Chart {...size} upto={bar} layers={LAYERS} />
      </div>
      <div className="replay-controls">
        <button type="button" onClick={toggle} aria-label={playing ? "หยุด" : "เล่นกราฟ"}>
          {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
        </button>
        <label>
          <span>{narrate(bar)}</span>
          <input
            type="range"
            min={FIRST_BAR}
            max={LAST_BAR}
            value={bar}
            aria-label="เลื่อนดูทีละแท่ง"
            aria-valuetext={narrate(bar)}
            onChange={(e) => {
              setPlaying(false);
              setBar(Number(e.target.value));
            }}
          />
        </label>
      </div>
    </div>
  );
}
