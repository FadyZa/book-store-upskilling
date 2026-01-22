import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  countVal: 5,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increament: (state) => {
      state.countVal += 1;
    },
    decreament: (state) => {
      state.countVal += 1;
    },
    changeVal: (state, action) => {
      console.log(action);
      state.countVal = action.payload;
    },
  },
});

export const { increament, decreament, changeVal } = counterSlice.actions;

export default counterSlice.reducer;
