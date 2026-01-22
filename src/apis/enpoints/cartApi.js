import api from "../apiClient";

export const fetchMyCart = () => api.get("/api/basket");

export const addtoCart = (bookId) =>
  api.post("/api/basket/item", {
    book: bookId,
    quantity: 1,
  });

export const updateCartItem = (cartId, body) => {
  console.log(cartId);
  console.log(body);
  return api.put(`/api/basket/${cartId}`, body);
};

export const removeCartItem = (bookId) =>
  api.delete("/api/basket/item", {
    data: { book: bookId },
  });
