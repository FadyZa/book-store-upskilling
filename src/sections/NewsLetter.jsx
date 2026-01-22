import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  InputAdornment,
} from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Subscribed with email:", email);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#FCEBEA",
        pb: 16,
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            position: "relative",
            backgroundColor: "#ED553B",
            textAlign: "center",
            color: "white",
            py: 8,
            px: 4,
          }}
        >
          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: "2rem", md: "3rem" },
            }}
          >
            Subscibe to Our Newsletter
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 4,
              opacity: 0.95,
              fontSize: { xs: "0.95rem", md: "1rem" },
              maxWidth: "600px",
              mx: "auto",
            }}
          >
            Sed eu feugiat amet, libero ipsum enim pharetra hac dolor sit amet,
            consectetur. Elit adipiscing enim pharetra hac.
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              position: "absolute",
              bottom: "-40px",
              left: "50%",
              width: "60%",
              transform: "translateX(-50%)",
              display: "flex",
              justifyContent: "center",
              alignItems: "stretch",
              maxWidth: "600px",
              mx: "auto",
              backgroundColor: "white",
              p: 2,
              overflow: "hidden",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            }}
          >
            <TextField
              fullWidth
              variant="outlined"
              placeholder="youremail123@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutlineIcon sx={{ color: "#999" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    border: "none",
                  },
                },
                "& .MuiInputBase-input": {
                  py: 2,
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#E8573E",
                color: "white",
                px: 4,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                borderRadius: 0,
                minWidth: "140px",
                "&:hover": {
                  backgroundColor: "#d14730",
                },
              }}
            >
              Subscribe
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
