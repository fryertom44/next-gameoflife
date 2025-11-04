'use client';

import { useState, useCallback, useRef, useEffect } from "react";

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
  const [speed, setSpeed] = useState(200);
  const [mouseDown, setMouseDown] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const runningRef = useRef(running);
  runningRef.current = running;

  //* Define neighbor positions (0 = this one, 1 = next one, -1 = previous one)*//*
  const positions = [[0, 1], [0, -1], [1, -1], [-1, 1], [1, 1], [-1, -1], [1, 0], [-1, 0]];

  const runStep = useCallback(() => {
    if (!runningRef.current) return;

    setGrid((g) => {
      return g.map((row, i) =>
        row.map((cell, j) => {
          let neighbors = 0;
          positions.forEach(([x, y]) => {
            const newI = i + x;
            const newJ = j + y;
            if (newI >= 0 && newI < numRows && newJ >= 0 && newJ < numCols) {
              neighbors += g[newI][newJ];
            }
          });

          if (cell === 1 && (neighbors < 2 || neighbors > 3)) return 0; //cell dies
          if (cell === 0 && neighbors === 3) return 1; // cell becomes alive
          return cell; // cell stays the same
        }
      ));
    });
  }, []);

  useEffect(() => {
  if (running) {
    // Start the interval
    intervalRef.current = setInterval(runStep, speed);
  } else if (intervalRef.current) {
    // Clear it when paused or stopped
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  // Cleanup if speed changes or component unmounts
  return () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
}, [running, speed, runStep]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-10">Conway’s Game of Life</h1>
      {/* The Grid */}
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${numCols}, 20px)`,
          display: "grid",
        }}
        onMouseDown={() => setMouseDown(true)}
        onMouseUp={() => setMouseDown(false)}
        onMouseLeave={() => setMouseDown(false)}
      >
        {grid.map((rows, i) =>
          rows.map((col, j) => (
            <div
              key={`${i}-${j}`}
              className={`w-5 h-5 border border-gray-700 ${
                grid[i][j] ? "bg-green-400" : "bg-gray-800"
              }`}
              onMouseDown={() => {
                const alteredGrid = grid.map((row) => [...row]);
                alteredGrid[i][j] = grid[i][j] ? 0 : 1;
                setGrid(alteredGrid);
              }}
              onMouseOver={() => {
                if (!mouseDown) return; // only toggle if mouse is held down
                const alteredGrid = grid.map((row) => [...row]);
                alteredGrid[i][j] = grid[i][j] ? 0 : 1;
                setGrid(alteredGrid);
              }}
            />
          ))
        )}
      </div>

    <div className="flex w-full max-w-md mt-6 px-4">
      <div className="basis-128">
        <label htmlFor="speed" className="mb-1 mr-4 text-sm text-gray-300">
          Speed
        </label>
        <select
          className="p-2 bg-gray-800 rounded"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        >
          <option value={1000}>Slow</option>
          <option value={500}>Medium</option>
          <option value={200}>Fast</option>
          <option value={50}>Very Fast</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="px-4 py-2 bg-blue-500 basis-64 rounded hover:bg-blue-600"
          onClick={() => setRunning((r) => !r)}
        >
          {running ? "Stop" : "Start"}
        </button>
        <button
          className="px-4 py-2 bg-red-500 basis-64 rounded hover:bg-blue-600"
          onClick={() => {
            setGrid(initialiseGrid());
          }}
        >
          {"Clear"}
        </button>
      </div>
    </div>
    </main>
  );
}
