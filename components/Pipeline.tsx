/** Animated SVG of the processing pipeline. Original artwork. */
const STAGES = ['Input', 'Classification', 'Extraction', 'Human review', 'Validation', 'Decisioning', 'Output'];
export default function Pipeline() {
  const Doc = ({ x, y, c = '#1d2bd6', fill = '#fff' }: { x: number; y: number; c?: string; fill?: string }) => (
    <g transform={`translate(${x} ${y})`}><path d="M0 0h54v66H10L0 56z" fill={fill} stroke={c} strokeWidth="2.2" />
      {[16, 26, 36, 46].map((l) => <line key={l} x1="10" x2={l % 20 ? 40 : 34} y1={l} y2={l} stroke={c} strokeWidth="2" opacity=".75" />)}</g>);
  return (
    <div className="bg-white text-black">
      <div className="overflow-x-auto"><svg viewBox="0 0 1700 440" className="min-w-[900px] w-full" role="img" aria-label="FormDigit processing pipeline from input to output">
        <rect width="1700" height="440" fill="#fff" />
        {STAGES.map((s, i) => <rect key={s} x={i * 240 + 10} y="30" width="230" height="330" fill={i % 2 ? '#f0f1f4' : '#eceef2'} />)}
        <g className="flow" stroke="#43b0ec" strokeWidth="2.5" fill="none"><path d="M120 195H1580" /></g>
        <g><Doc x={70} y={160} c="#111" /><Doc x={82} y={170} c="#111" /><Doc x={94} y={180} c="#111" /></g>
        <Doc x={335} y={160} c="#111" />
        <rect x="290" y="110" width="150" height="170" fill="none" stroke="#43b0ec" strokeWidth="3" strokeDasharray="30 12" />
        <Doc x={570} y={160} c="#1d2bd6" />
        <rect x="585" y="205" width="26" height="12" fill="none" stroke="#27ebc0" strokeWidth="2.5" />
        {[0, 1, 2].map((k) => <Doc key={k} x={810 + k * 76} y={60} c="#1d2bd6" />)}
        <circle cx="900" cy="260" r="46" fill="#fff" stroke="#111" strokeWidth="2.5" /><path d="M880 262l14 14 28-32" stroke="#17b890" strokeWidth="6" fill="none" />
        <Doc x={1050} y={160} c="#1d2bd6" /><circle cx="1077" cy="260" r="14" fill="#27ebc0" /><path d="M1070 260l5 5 9-10" stroke="#063" strokeWidth="2.5" fill="none" />
        <Doc x={1290} y={160} c="#1d2bd6" /><circle cx="1317" cy="260" r="14" fill="#27ebc0" /><path d="M1310 260l5 5 9-10" stroke="#063" strokeWidth="2.5" fill="none" />
        <g><Doc x={1520} y={160} c="#1d2bd6" /><Doc x={1532} y={170} c="#1d2bd6" /></g>
        {STAGES.map((s, i) => <text key={s} x={i * 240 + 125} y="405" textAnchor="middle" fontSize="22" fontWeight={i === 0 || i === 6 ? 700 : 500} fill={i === 0 || i === 6 ? '#1220d8' : '#111'}>{s}</text>)}
        <text x="120" y="350" textAnchor="middle" fontSize="16" fill="#555">Paper, PDF, photo</text>
        <text x="1500" y="350" textAnchor="middle" fontSize="16" fill="#555">Structured JSON / CSV</text>
      </svg></div>
    </div>);
}
