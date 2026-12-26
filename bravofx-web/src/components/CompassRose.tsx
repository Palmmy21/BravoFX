// เข็มทิศแบบในแผนที่เดินเรือ: วงนอก 360 องศา วงในคือดาว 8 แฉก
const point = (radius: number, degree: number) => {
  const a = ((degree - 90) * Math.PI) / 180;
  return `${(Math.cos(a) * radius).toFixed(2)} ${(Math.sin(a) * radius).toFixed(2)}`;
};

export default function CompassRose() {
  return (
    <svg className="rose" viewBox="-210 -210 420 420" aria-hidden="true">
      <circle r="204" />
      <circle r="176" />
      <circle r="112" />
      {Array.from({ length: 180 }, (_, i) => i * 2).map((d) => (
        <path key={d} d={`M${point(204, d)}L${point(d % 30 === 0 ? 176 : d % 10 === 0 ? 188 : 196, d)}`} />
      ))}
      {Array.from({ length: 12 }, (_, i) => i * 30).map((d) => (
        <text key={d} transform={`rotate(${d}) translate(0 -156)`} textAnchor="middle">{String(d).padStart(3, "0")}</text>
      ))}
      {[45, 135, 225, 315, 0, 90, 180, 270].map((d) => {
        const long = d % 90 === 0 ? 146 : 104;
        return (
          <g key={d}>
            <path className="rose-dark" d={`M0 0L${point(28, d - 45)}L${point(long, d)}Z`} />
            <path className="rose-light" d={`M0 0L${point(28, d + 45)}L${point(long, d)}Z`} />
          </g>
        );
      })}
    </svg>
  );
}
