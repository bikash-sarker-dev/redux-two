import { configureStore } from "@reduxjs/toolkit";

import loopingNumber from "./features/counter/counterSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      counters: loopingNumber,
    },
  });
};
