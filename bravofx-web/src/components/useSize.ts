import { useEffect, useRef, useState } from "react";

/** วัดขนาดกล่องจริง เพื่อวาดกราฟให้ตัวหนังสือไม่หดบนมือถือ */
export function useSize<T extends HTMLElement>(initial: { width: number; height: number }) {
  const ref = useRef<T>(null);
  const [size, setSize] = useState(initial);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width === 0) return; // กล่องถูกซ่อนชั่วคราวตอนเปลี่ยนหน้า
      setSize({ width: Math.round(width), height: Math.round(height) });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, size] as const;
}
