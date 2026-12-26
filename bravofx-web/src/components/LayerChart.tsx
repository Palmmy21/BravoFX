"use client";
import { useState } from "react";
import Chart, { type Layers } from "./Chart";
import { useSize } from "./useSize";

const OPTIONS: { key: keyof Layers; name: string; text: string }[] = [
  { key: "crt", name: "กรอบ CRT", text: "High, Low และเส้นกลางของแท่ง 1H ส่วนที่ราคากวาดเลยออกไปจะระบายสีให้เห็น" },
  { key: "signals", name: "ธงเข้าเทรด", text: "ขึ้นตอนแท่งปิดเท่านั้น พร้อมเกรดและ RR" },
  { key: "zones", name: "โซน TP / SL", text: "SL อยู่ที่ปลายไส้ที่กวาด TP อยู่อีกฝั่งของกรอบ" },
  { key: "fvg", name: "FVG", text: "ช่องว่าง 3 แท่ง หายไปเองเมื่อราคากลับมาเติม" },
  { key: "tunnel", name: "Trend Tunnel", text: "อุโมงค์ EMA บอกว่าตลาดขึ้น ลง หรือออกข้าง" },
  { key: "htf", name: "แท่ง TF ใหญ่", text: "เห็นแท่ง 1H ข้างกราฟเล็ก ไม่ต้องสลับหน้าจอ" },
];

export default function LayerChart() {
  const [ref, size] = useSize<HTMLDivElement>({ width: 800, height: 560 });
  const [layers, setLayers] = useState<Layers>({ crt: true, signals: true, zones: true, fvg: false, tunnel: false, htf: true });

  return (
    <div className="layers">
      <div ref={ref} className="layers-chart">
        <Chart {...size} upto={27} last={28} layers={layers} />
      </div>
      <fieldset>
        <legend className="sr-only">เลือกสิ่งที่จะแสดงบนกราฟ</legend>
        {OPTIONS.map(({ key, name, text }) => (
          <label key={key}>
            <input type="checkbox" checked={layers[key]} onChange={() => setLayers({ ...layers, [key]: !layers[key] })} />
            <span>
              <strong>{name}</strong>
              {text}
            </span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
