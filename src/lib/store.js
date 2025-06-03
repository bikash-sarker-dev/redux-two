import { configureStore } from "@reduxjs/toolkit";

import loopingNumber from "./features/counter/counterSlice";
import { postApi } from "./posts/postsSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      counters: loopingNumber,
      [postApi.reducerPath]: postApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(postApi.middleware),
  });
};
