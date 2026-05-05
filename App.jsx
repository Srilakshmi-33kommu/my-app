import { useState } from "react";

function App() {
  const colors = ["red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan", "brown"];

  const [buttonColors, setButtonColors] = useState(Array(9).fill("lightgray"));
  const [disabled, setDisabled] = useState(Array(9).fill(false));
  const [colorIndex, setColorIndex] = useState(0);

  const handleClick = (index) => {
    if (disabled[index]) return;

    const newColors = [...buttonColors];
    const newDisabled = [...disabled];

    newColors[index] = colors[colorIndex];
    newDisabled[index] = true;

    setButtonColors(newColors);
    setDisabled(newDisabled);
    setColorIndex(colorIndex + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Button Color Assignment</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 100px)",
        gap: "10px",
        justifyContent: "center"
      }}>
        {buttonColors.map((color, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            disabled={disabled[index]}
            style={{
              height: "100px",
              backgroundColor: color,
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;