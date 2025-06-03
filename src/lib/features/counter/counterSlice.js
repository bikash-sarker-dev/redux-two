import { createSlice } from "@reduxjs/toolkit";

const counterReducerSlice = createSlice({
  name: "looping-number",
  initialState: {
    value: 5,
  },
  reducers: {
    inc: (state, action) => {
      state.value += action.payload;
    },
    dec: (state, action) => {
      state.value -= 1;
    },
  },
});

export const { inc, dec } = counterReducerSlice.actions;

export default counterReducerSlice.reducer;
