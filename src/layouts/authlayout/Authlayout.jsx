import { Link, Outlet } from "react-router-dom";
import "./authlayout.css";
import { Box, Grid, Stack } from "@mui/material";

export default function Authlayout() {
  return (
    <Box component="section" className="auth-wrapper">
      <Grid container>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box>
            <img src="/Picture.png" className="auth-bg" alt="auth bg image" />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack
            spacing={2}
            sx={{
              justifyContent: "center",
              alignItems: "center",
              width: {
                xs: "90%", // extra-small screens (mobile)
                sm: "80%", // small screens
                md: "60%", // medium screens and above
              },
              padding: "50px 0px",
              margin: "0px auto",
            }}
          >
            <Box>
              <Link to="/">
                <img src="/Logo.png" width={120} alt="logo" />
              </Link>
            </Box>
            <Outlet />
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
