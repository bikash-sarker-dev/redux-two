"use client";

import { dec, inc } from "@/lib/features/counter/counterSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

const CounterPage = () => {
  const number = useAppSelector((state) => state.counters.value);
  const dispatch = useAppDispatch();

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="space-x-5">
        <h1>looping Number</h1>
        <button
          onClick={() => dispatch(inc(2))}
          className="bg-amber-800 p-4 text-2xl border rounded-2xl"
        >
          +
        </button>
        <span className="text-2xl">{number}</span>
        <button
          onClick={() => dispatch(dec())}
          className="bg-amber-800 p-4 text-2xl border rounded-2xl"
        >
          -
        </button>
      </div>
    </div>
  );
};

export default CounterPage;
