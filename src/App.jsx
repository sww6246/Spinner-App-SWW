import { useState } from 'react'
import './App.css'

const COLORS = [
  "ff6b6b",
  "026670",
  "4dcdc4",
  "3399BB",
  "002a54",
  "ff6b81",
  "10ac84",
  "1dd1a1",
  "576574",
  "5f27cd",
];

function App() {
  const [segments, setSegments] = useState([
    {id: 1, label: "Option 1", percent: 50, color: COLORS[0]},
    {id: 2, label: "Option 2", percent: 50, color: COLORS[1]}
  ])
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);

  const totalPercent = segments.reduce (
    (sum, segment) => sum + (Number(segment.percent) || 0),
    0

  );

  const handleSegmentChange = (id, field, value) => {
    setSegments(prev =>
      prev.map(seg=>
        seg.id === id
        ? {...seg, [field]: field === "percent" ? Number(value) : value}
        : seg
      )
    )
  }

  const handleAddSegment = () => {
    if (segments.length >= 10) return;
    const newId = segments.length
      ? Math.max(...segments.map(s => s.id)) + 1
      : 1;
    setSegments(prev => [
      ...prev,
      {
        id: newId,
        label: `Option ${newId}`,
        percent: 0,
        color: COLORS[(newId - 1) % COLORS.length],
      },
    ]);
  };

  const handleRemoveSegment = (id) => {
    setSegments(prev => prev.filter(s => s.id !== id));
  };

  const handleSpin = () => {
  if (spinning) return;
  if (!segments.length) return;
  if (totalPercent !== 100) {
    alert("Total percent must equal 100% before spinning.");
    return;
  }
};

let startAngle = 0;
    const angleInfo = [];
    segments.forEach(seg => {
      const p = Number(seg.percent) || 0;
      if (p <= 0) return;
      const sweep = (p / 100) * 360;
      const endAngle = startAngle + sweep;
      const midAngle = startAngle + sweep / 2;
      angleInfo.push({ ...seg, midAngle });
      startAngle = endAngle;
    });

let cumulative = 0;
    const ranges = angleInfo.map(info => {
      const start = cumulative;
      cumulative += info.percent;
      return { ...info, start, end: cumulative };
    });

    const r = Math.random() * 100;
    const chosen =
      ranges.find(seg => r >= seg.start && r < seg.end) ||
      ranges[ranges.length - 1];

    const desiredAtTop = 90;
    const finalRotation = 360 * 5 + (desiredAtTop - chosen.midAngle);

    setSpinning(true);
    setWinner(null);
    setRotation(finalRotation);

    setTimeout(() => {
      setSpinning(false);
      setWinner(chosen.label);
    }, 3100);


  return (
    <div className="app">
      <h1>React Spinner Picker</h1>
      <div className="layout">
        <Controls
          segments={segments}
          totalPercent={totalPercent}
          spinning={spinning}
          winner={winner}
          onChangeSegment={handleSegmentChange}
          onAddSegment={handleAddSegment}
          onRemoveSegment={handleRemoveSegment}
          onSpin={handleSpin}
        />
        <Spinner segments={segments} rotation={rotation} />
      </div>
    </div>
  )
}

export default App
