import { Box, Breadcrumbs, Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function AppBreadcrumb({ path }) {
  return (
    <Box
      sx={{
        py: 4,
        px: 3,
        background: "linear-gradient(82.93deg, #FFE6E6 0%, #F5FFFE 113.52%)",
      }}
    >
      <Breadcrumbs aria-label="breadcrumb" className="custom-breadcrumb">
        <Link
          component={RouterLink}
          to="/app"
          underline="hover"
          color="inherit"
        >
          Home
        </Link>
        <Typography sx={{ color: "#393280", fontSize: "inherit" }}>
          {path}
        </Typography>
      </Breadcrumbs>
    </Box>
  );
}
