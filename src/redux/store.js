import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import cartReducer from "./cartSlice";
import booksReducer from "./bookSlice";

export const store = configureStore({
  reducer: {
    counterReducer: counterReducer,
    cart: cartReducer,
    books: booksReducer,
  },
});
