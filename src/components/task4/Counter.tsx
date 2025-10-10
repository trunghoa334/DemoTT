import React from "react";
import { create } from "zustand";

interface CounterStore {
  count: number;
  increase: () => void;
  decrease: () => void;
}

const useCounter = create<CounterStore>((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 })),
  decrease: () => set((state) => ({ count: state.count - 1 })),
}));

const Counter: React.FC = () => {
  const { count, increase, decrease } = useCounter();

  return (
    <div>
      <h3>Giá trị: {count}</h3>
      <button onClick={decrease}>-</button>
      <button onClick={increase}>+</button>
    </div>
  );
};

export default Counter;
