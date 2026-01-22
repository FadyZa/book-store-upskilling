import { Box, Typography } from "@mui/material";

export default function FormHead({ title, subtitle }) {
  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        variant="body2"
        sx={{ color: "#09093799", fontWeight: "600", mb: 1 }}
      >
        {subtitle}
      </Typography>
      <Typography
        variant="h5"
        component="h1"
        sx={{ color: "#090937", fontWeight: "700" }}
      >
        {title}
      </Typography>
    </Box>
  );
}
