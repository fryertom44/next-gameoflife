'use client';

import { useState, useCallback, useRef } from "react";

const numRows = 25;
const numCols = 25;

export default function GameOfLife() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold">Conway’s Game of Life</h1>
      {/* The Grid */}
      <div
        className="grid"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${numCols}, 20px)`,
        }}
      >
        <div
          className={`w-5 h-5 border border-gray-700 bg-gray-800`}
        />
      </div>
    </main>
  );
}
