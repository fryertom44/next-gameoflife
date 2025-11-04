'use client';

import { useState, useCallback, useRef } from "react";

const numRows = 25;
const numCols = 25;

function initialiseGrid() {
  const rows = [];
  for (let i = 0; i < numRows; i++) {
    rows.push(Array.from(Array(numCols), () => 0));
  }
  return rows;
}

export default function GameOfLife() {
  const [grid, setGrid] = useState(() => initialiseGrid());
  const [running, setRunning] = useState(false);
  const runningRef = useRef(running);
  runningRef.current = running;

 const runSimulation = useCallback(() => {
    if (!runningRef.current) return;

    setGrid(initialiseGrid());
    setTimeout(runSimulation, 200);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold">Conway’s Game of Life</h1>
      {/* The Grid */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${numCols}, 20px)`,
          display: "grid",
        }}
      >
        {grid.map((rows, i) =>
          rows.map((col, j) => (
            <div
              key={`${i}-${j}`}
              className={`w-5 h-5 border border-gray-700 ${
                grid[i][j] ? "bg-green-400" : "bg-gray-800"
              }`}
              onClick={() => {
                const alteredGrid = grid.map((row) => [...row]);
                alteredGrid[i][j] = grid[i][j] ? 0 : 1;
                setGrid(alteredGrid);
              }}
            />
          ))
        )}
      </div>

      <button
        className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
        onClick={() => {
          setRunning(!running);
          if (!running) {
            runningRef.current = true;
            runSimulation();
          }
        }}
      >
        {running ? "Stop" : "Start"}
      </button>
    </main>
  );
}
