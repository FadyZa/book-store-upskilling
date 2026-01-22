import {
  Box,
  Button,
  InputAdornment,
  OutlinedInput,
  Typography,
} from "@mui/material";

export default function PriceFilter() {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          justifyContent: "space-between",
        }}
      >
        <OutlinedInput
          sx={{ maxHeight: "50px" }}
          startAdornment={<InputAdornment position="start">$</InputAdornment>}
        />
        <Typography variant="subtitle1">To</Typography>
        <OutlinedInput
          sx={{ maxHeight: "50px" }}
          startAdornment={<InputAdornment position="start">$</InputAdornment>}
        />
      </Box>
      <Button
        fullWidth
        sx={{
          backgroundColor: "#393280",
          borderRadius: "0px",
          color: "#fff",
          p: "10px",
          mt: "10px",
        }}
      >
        Filter
      </Button>
    </>
  );
}
