import { Box, Paper, Typography } from "@mui/material";
import CartProductCard from "../components/PagesComponents/CartProductCard";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItemsWithDetails } from "../redux/cartSelector";
import { useEffect } from "react";
import { fetchCart } from "../redux/cartSlice";
import { fetchMissingBooksForCart } from "../redux/bookSlice";

export default function CartProductsTable() {
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItemsWithDetails);

  useEffect(() => {
    dispatch(fetchCart()).then((res) => {
      if (res.payload?.items?.length) {
        // Fetch books missing in cache
        dispatch(fetchMissingBooksForCart(res.payload.items));
      }
    });
  }, [dispatch]);

  return (
    <Paper
      sx={{
        p: { xs: 2, sm: 3 },
        background: "linear-gradient(135deg, #FFF5F5 0%, #F0F4FF 100%)",
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          color: "#4A3F8F",
          fontWeight: 600,
          mb: 3,
          pb: 2,
          borderBottom: "2px solid rgba(74, 63, 143, 0.2)",
        }}
      >
        Products Detailes
      </Typography>

      {/* Table Header - Hidden on mobile */}
      <Box
        sx={{
          display: { xs: "none", md: "grid" },
          gridTemplateColumns: "60px 120px 1fr 120px 100px 100px 50px",
          gap: 2,
          pb: 2,
          mb: 2,
          borderBottom: "1px solid rgba(74, 63, 143, 0.2)",
        }}
      >
        <Typography sx={{ color: "#4A3F8F", fontWeight: 600 }}>Num</Typography>
        <Typography sx={{ color: "#4A3F8F", fontWeight: 600 }}>Book</Typography>
        <Typography sx={{ color: "#4A3F8F", fontWeight: 600 }}></Typography>
        <Typography sx={{ color: "#4A3F8F", fontWeight: 600 }}>
          Amount
        </Typography>
        <Typography sx={{ color: "#4A3F8F", fontWeight: 600 }}>Cost</Typography>
        <Typography sx={{ color: "#4A3F8F", fontWeight: 600 }}>
          Subtotal
        </Typography>
        <Typography></Typography>
      </Box>

      {/* Cart Items */}

      {cartItems.map((item, i) => (
        <CartProductCard
          key={item.bookId}
          image={item.image}
          num={i + 1}
          name={item.name}
          price={item.price}
          subtotal={item.subtotal}
          quantity={item.quantity}
          bookId={item.bookId}
        />
      ))}
      {/* <CartProductCard
          key={value._id}
          image={value.image}
          num={i + 1}
          name={value.name}
          price={value.price}
        /> */}
    </Paper>
  );
}
