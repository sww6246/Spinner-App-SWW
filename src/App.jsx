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

  return (
    <>
      
    </>
  )
}

export default App
