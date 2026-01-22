import { Box, Button, Paper, Typography } from "@mui/material";
import { useSelector } from "react-redux";

export default function CartTotalCard() {
  const { total, tax, grandTotal } = useSelector((state) => state.cart);

  return (
    <Paper
      sx={{
        p: 3,
        background: "linear-gradient(73.93deg, #FFE5E5 11.18%, #F5FFFE 97.53%)",
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          color: "#4A3F8F",
          fontWeight: 600,
          mb: 3,
        }}
      >
        Cart Total Cost
      </Typography>

      <Box sx={{ mb: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Typography sx={{ color: "#4A3F8F", fontWeight: 500 }}>
            Total
          </Typography>
          <Typography sx={{ color: "#4A3F8F", fontWeight: 600 }}>
            {total} AED
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Typography sx={{ color: "#4A3F8F", fontWeight: 500 }}>
            Tax
          </Typography>
          <Typography sx={{ color: "#4A3F8F", fontWeight: 600 }}>
            {tax} AED
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            pt: 2,
            borderTop: "2px solid rgba(74, 63, 143, 0.2)",
          }}
        >
          <Typography sx={{ color: "#4A3F8F", fontWeight: 600, fontSize: 18 }}>
            Total Cost
          </Typography>
          <Typography sx={{ color: "#4A3F8F", fontWeight: 700, fontSize: 18 }}>
            {grandTotal} AED
          </Typography>
        </Box>
      </Box>

      <Button
        fullWidth
        variant="contained"
        sx={{
          bgcolor: "#FF6347",
          color: "white",
          py: 1.5,
          fontSize: 16,
          fontWeight: 600,
          textTransform: "none",
          borderRadius: 2,
          boxShadow: "0 4px 12px rgba(255, 99, 71, 0.3)",
          "&:hover": {
            bgcolor: "#E5533D",
            boxShadow: "0 6px 16px rgba(255, 99, 71, 0.4)",
          },
        }}
      >
        Proceed
      </Button>
    </Paper>
  );
}
