import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addtoCart,
  fetchMyCart,
  removeCartItem,
  updateCartItem,
} from "../apis/enpoints/cartApi";

const TAX_RATE = 0.14;

const normalizeCart = (cart) => ({
  items: cart.items.map((item) => ({
    bookId: item.book?._id || item.book, // handle null
    price: item?.book?.price ?? 0,
    quantity: item.quantity,
  })),
  total: cart.total,
  tax: +(cart.total * TAX_RATE).toFixed(2),
  grandTotal: cart.total + cart.total * TAX_RATE,
  cartId: cart._id,
});

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, thunkApi) => {
    try {
      const res = await fetchMyCart();
      return normalizeCart(res.data);
    } catch (err) {
      return thunkApi.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const addBookToCart = createAsyncThunk(
  "cart/addBookToCart",
  async (bookId, thunkApi) => {
    try {
      const res = await addtoCart(bookId);
      return normalizeCart(res.data.data);
    } catch (err) {
      return thunkApi.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const removeBookFromCart = createAsyncThunk(
  "cart/removeBookFromCart",
  async (bookId, thunkApi) => {
    try {
      const res = await removeCartItem(bookId);
      return normalizeCart(res.data.data);
    } catch (err) {
      return thunkApi.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const updateCart = createAsyncThunk(
  "cart/updateCart",
  async ({ cartId, items }, thunkApi) => {
    try {
      const res = await updateCartItem(cartId, {
        items: items,
      });
      return normalizeCart(res.data.data);
    } catch (err) {
      return thunkApi.rejectWithValue(err.response?.data || err.message);
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  tax: 0,
  grandTotal: 0,
  loading: false,
  error: null,
  cartId: "",
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.tax = action.payload.tax;
        state.grandTotal = action.payload.grandTotal;
        state.cartId = action.payload.cartId;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addBookToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBookToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.tax = action.payload.tax;
        state.grandTotal = action.payload.grandTotal;
        state.cartId = action.payload.cartId;
      })
      .addCase(addBookToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(removeBookFromCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeBookFromCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.tax = action.payload.tax;
        state.grandTotal = action.payload.grandTotal;
        state.cartId = action.payload.cartId;
      })
      .addCase(removeBookFromCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.tax = action.payload.tax;
        state.grandTotal = action.payload.grandTotal;
        state.cartId = action.payload.cartId;
      });
  },
});

export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export default cartSlice.reducer;
