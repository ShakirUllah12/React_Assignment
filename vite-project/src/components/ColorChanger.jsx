import { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("white");

  const changeColor = (newColor) => {
    setColor(newColor);
  };

  return (
    <div style={{ backgroundColor: color }} className="p-5 mt-5">
      <h2 className="text-xl mb-3">Current Color: {color}</h2>

      <button onClick={() => changeColor("red")} className="bg-red-500 text-white px-4 py-2 m-2">
        Red
      </button>

      <button onClick={() => changeColor("blue")} className="bg-blue-500 text-white px-4 py-2 m-2">
        Blue
      </button>

      <button onClick={() => changeColor("green")} className="bg-green-500 text-white px-4 py-2 m-2">
        Green
      </button>

      <button onClick={() => changeColor("white")} className="bg-gray-500 text-white px-4 py-2 m-2">
        Reset
      </button>
    </div>
  );
}

export default ColorChanger;