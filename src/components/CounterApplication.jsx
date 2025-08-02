import React, { useState } from "react";
import { useCounter } from "../hooks/useCounter";

const CounterApplication = () => {
  const [step, setStep] = useState(1);
  const { count, increase, decrease, reset } = useCounter(0, {
    min: 0,
    max: 100,
    step,
  });

  const handleStepChange = (e) => {
    const newStep = parseInt(e.target.value) || 1;
    setStep(newStep);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md min-w-96">
        <h1 className="text-5xl font-bold text-center mb-16">
          Counter Application
        </h1>
        <div className="flex flex-col items-center gap-6">
          <div className="text-6xl font-bold text-gray-800">{count}</div>
          <div className="mb-4">
            <label className="mr-2">Step Size:</label>
            <input
              type="number"
              min="1"
              value={step}
              onChange={handleStepChange}
              className="w-20 px-2 py-1 border rounded"
            />
          </div>
          <div className="flex gap-4">
            <button
              className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
              onClick={decrease}
            >
              Decrease
            </button>
            <button
              className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              onClick={reset}
            >
              Reset
            </button>
            <button
              className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
              onClick={increase}
            >
              Increase
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounterApplication;
