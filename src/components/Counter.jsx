import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function inc() {
    setCount((prev) => prev + 1);
  }
  function dec() {
    if (count > 0) {
      setCount((prev) => prev - 1);
    }
  }
  function reset() {
    setCount(0);
  }

  return (
    <div className="p-4">
      <p>count: {count}</p>
      <div className="flex gap-2">
        <button
          onClick={inc}
          className="bg-blue-600 px-4 py-1 text-white rounded"
        >
          Inc
        </button>
        <button
          onClick={dec}
          className="bg-blue-600 px-4 py-1 text-white rounded"
        >
          Dec
        </button>
        <button
          onClick={reset}
          className="bg-blue-600 px-4 py-1 text-white rounded"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
