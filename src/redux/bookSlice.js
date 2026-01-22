import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAllBooks, fetchbBookById } from "../apis/enpoints/bookApi";

// fetch books for pagination
export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async ({ page = 1, limit = 10 }, thunkApi) => {
    try {
      const res = await fetchAllBooks(page, limit);
      return res.data;
    } catch (err) {
      return thunkApi.rejectWithValue(err.response?.data || err.message);
    }
  }
);

// fetch only missing books for cart
export const fetchMissingBooksForCart = createAsyncThunk(
  "books/fetchMissingBooksForCart",
  async (cartItems, thunkApi) => {
    try {
      const state = thunkApi.getState();
      const booksById = state.books.booksById;

      const missingIds = cartItems
        .map((item) => item.bookId)
        .filter((id) => id && !booksById[id]);

      if (!missingIds.length) return [];

      const responses = await Promise.all(
        missingIds.map((id) => fetchbBookById(id))
      );

      return responses.map((res) => res.data);
    } catch (err) {
      console.log(err);
      return thunkApi.rejectWithValue(err.response?.data || err.message);
    }
  }
);

const initialState = {
  list: [], // pagination list
  booksById: {}, // cache
  page: 1,
  total: 0,
  hasNextPage: true,
  hasPrevPage: false,
  loading: false,
  error: null,
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // pagination
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        const { data, hasNextPage, hasPrevPage, page, total } = action.payload;
        data.forEach((book) => {
          state.booksById[book._id] = book;
        });

        state.list = data;
        state.page = page;
        state.total = total;
        state.hasNextPage = hasNextPage;
        state.hasPrevPage = hasPrevPage;
        state.loading = false;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // book by id
      //   .addCase(fetchBookById.fulfilled, (state, action) => {
      //     const book = action.payload;
      //     if (book?._id) state.booksById[book._id] = book;
      //   })

      // missing books for cart
      .addCase(fetchMissingBooksForCart.fulfilled, (state, action) => {
        action.payload.forEach((book) => {
          if (book?._id) state.booksById[book._id] = book;
        });
      });
  },
});

export default booksSlice.reducer;
