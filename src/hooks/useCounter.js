import { useState } from "react";

export const useCounter = (initialValue = 0, options = {}) => {
  const { min = 0, max = Infinity, step = 1 } = options;
  const [count, setCount] = useState(initialValue);

  const increase = () => {
    setCount((prev) => Math.min(prev + step, max));
  };

  const decrease = () => {
    setCount((prev) => Math.max(prev - step, min));
  };

  const reset = () => {
    setCount(initialValue);
  };

  return {
    count,
    increase,
    decrease,
    reset,
  };
};
