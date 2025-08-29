import React, { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);

  const increment = () => {
    if (counter < 20) {
      setCounter(counter + 1);
    }
  };

  const decrement = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-4">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg h-auto rounded-2xl shadow-lg bg-white text-gray-800 flex flex-col gap-6 items-center justify-center py-8 px-6">
        <h1 className="text-3xl font-extrabold text-indigo-600 tracking-wide">
          Counter App
        </h1>

        <p className="text-lg font-semibold">
          Counter: <span className="text-indigo-700">{counter}</span>
        </p>

        <div className="flex gap-4">
          <button
            onClick={increment}
            className="px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold transition duration-300"
          >
            Increment
          </button>
          <button
            onClick={decrement}
            className="px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition duration-300"
          >
            Decrement
          </button>
        </div>

        <p className="text-sm text-gray-500">
          Min: 0 | Max: 20
        </p>
      </div>
    </div>
  );
};

export default Counter;
