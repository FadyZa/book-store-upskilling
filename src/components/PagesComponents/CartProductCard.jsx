import {
  AddCircleOutlined,
  CloseOutlined,
  RemoveCircleOutline,
} from "@mui/icons-material";
import { Box, CircularProgress, IconButton, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  addBookToCart,
  removeBookFromCart,
  updateCart,
} from "../../redux/cartSlice";

export default function CartProductCard({
  name,
  price,
  subtotal,
  quantity,
  image,
  num,
  bookId,
}) {
  const dispatch = useDispatch();
  const cartState = useSelector((state) => state.cart);

  function handleIncreaseQty(id) {
    dispatch(addBookToCart(id));
  }

  function handleDecreaseQty(id) {
    dispatch(removeBookFromCart(id));
  }

  function removeItem(data) {
    const filteredItems = cartState.items
      .filter((item) => data.bookId !== item.bookId)
      .map((item) => ({
        book: item.bookId,
        quantity: item.quantity,
      }));
    console.log(filteredItems);
    const cartId = cartState.cartId;
    dispatch(
      updateCart({
        cartId,
        items: filteredItems,
      })
    );
  }

  return (
    <Box
      sx={{
        display: { xs: "block", md: "grid" },
        gridTemplateColumns: {
          md: "60px 120px 1fr 120px 100px 100px 50px",
        },
        gap: 2,
        mb: 2,
        pb: 2,
        borderBottom: "1px solid rgba(74, 63, 143, 0.1)",
        alignItems: "center",
      }}
    >
      {/* Mobile Layout */}
      <Box
        sx={{
          display: { xs: "flex", md: "contents" },
          gap: 2,
          alignItems: "center",
        }}
      >
        {/* Number */}
        <Typography
          sx={{
            color: "#4A3F8F",
            fontWeight: 600,
            display: { xs: "block", md: "block" },
          }}
        >
          {num}
        </Typography>

        {/* Book Image */}
        <Box
          component="img"
          src={image}
          alt="Book title"
          sx={{
            width: { xs: 60, sm: 80 },
            height: { xs: 75, sm: 100 },
            objectFit: "cover",
            borderRadius: 1,
          }}
        />

        {/* Book Title */}
        <Typography
          sx={{
            color: "#4A3F8F",
            fontWeight: 500,
            flex: { xs: 1, md: "unset" },
          }}
        >
          {name}
        </Typography>

        {/* Amount Controls */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            size="small"
            onClick={() => handleDecreaseQty(bookId)}
            sx={{
              bgcolor: "#4A3F8F",
              color: "white",
              width: 28,
              height: 28,
              "&:hover": { bgcolor: "#3A2F7F" },
            }}
          >
            <RemoveCircleOutline sx={{ fontSize: 16 }} />
          </IconButton>
          <Typography
            sx={{
              minWidth: 30,
              textAlign: "center",
              fontWeight: 600,
              color: "#4A3F8F",
            }}
          >
            {cartState.loading ? <CircularProgress size={12} /> : quantity}
          </Typography>
          <IconButton
            size="small"
            onClick={() => handleIncreaseQty(bookId)}
            sx={{
              bgcolor: "#4A3F8F",
              color: "white",
              width: 28,
              height: 28,
              "&:hover": { bgcolor: "#3A2F7F" },
            }}
          >
            <AddCircleOutlined sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>

        {/* Cost and Subtotal - Mobile */}
        <Box
          sx={{
            display: { xs: "flex", md: "contents" },
            gap: 2,
            alignItems: "center",
          }}
        >
          <Typography sx={{ color: "#4A3F8F", fontWeight: 500 }}>
            $ {price}
          </Typography>
          <Typography sx={{ color: "#4A3F8F", fontWeight: 500 }}>
            $ {subtotal}
          </Typography>
        </Box>

        {/* Remove Button */}
        <IconButton
          size="small"
          onClick={() => removeItem({ bookId, quantity })}
          sx={{
            border: "1px solid #4A3F8F",
            color: "#4A3F8F",
            width: 28,
            height: 28,
            "&:hover": { bgcolor: "rgba(74, 63, 143, 0.1)" },
          }}
        >
          <CloseOutlined sx={{ fontSize: 16 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
