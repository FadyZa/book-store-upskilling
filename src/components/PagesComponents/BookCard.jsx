import { Box, Button, Paper, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addBookToCart } from "../../redux/cartSlice";

export default function BookCard({ id, name, price, author, img }) {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.cart.loading);

  return (
    <Box className="book-card">
      <Paper
        className="book-img-wrapper"
        elevation={3}
        sx={{
          padding: "20px",
          height: { xs: "auto", md: "480px" },
          position: "relative",
          "&:hover .add-cart-btn": {
            opacity: 1,
            visibility: "visible",
            bottom: "20%",
          },
        }}
      >
        <img
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          src={img}
          alt={name}
        />
        <Button
          onClick={() => dispatch(addBookToCart(id))}
          loading={isLoading}
          className="add-cart-btn"
          id={id}
          sx={{
            position: "absolute",
            left: "50%",
            bottom: "10%",
            visibility: "hidden",
            opacity: "0",
            transform: "translateX(-50%)",
            backgroundColor: "#ED553B",
            color: "#fff",
            borderRadius: "0px",
            textAlign: "center",
            minWidth: "70%",
            transition: "0.3s ease",
            padding: "10px 20px",
          }}
        >
          Add To Cart
        </Button>
      </Paper>
      <Typography
        component="h3"
        variant="h5"
        align="center"
        sx={{
          color: "#393280",
          fontWeight: "700",
          marginTop: "20px",
        }}
      >
        {name}
      </Typography>
      <Typography
        variant="subtitle1"
        align="center"
        sx={{ color: "#7A7A7A", marginBottom: "10px" }}
      >
        By: {author}
      </Typography>
      <Typography
        variant="body1"
        align="center"
        sx={{ color: "#ED553B", fontWeight: "700" }}
      >
        $ {price}
      </Typography>
    </Box>
  );
}
