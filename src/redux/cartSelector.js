import { createSelector } from "@reduxjs/toolkit";

export const selectCartItemsWithDetails = createSelector(
  [(state) => state.cart.items, (state) => state.books.booksById],
  (cartItems, booksById) =>
    cartItems
      .map((item) => {
        const book = booksById[item.bookId];
        if (!book) return null;

        return {
          bookId: item.bookId,
          quantity: item.quantity,
          name: book.name,
          author: book.author,
          image: book.image,
          price: book.price,
          subtotal: book.price * item.quantity,
        };
      })
      .filter(Boolean)
);
