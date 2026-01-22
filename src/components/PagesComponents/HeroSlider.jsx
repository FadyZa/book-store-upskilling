import { ArrowRightAlt } from "@mui/icons-material";
import { Box, Button, Container, Typography } from "@mui/material";

export default function HeroSlider({ title, body, img }) {
  return (
    <Container maxWidth="xl">
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Box className="swiper-text">
          <Typography
            variant="h1"
            component="h2"
            sx={{
              color: "#393280",
              fontWeight: "600",
              fontSize: { xs: "28px", sm: "36", md: "42px" },
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#393280CC",
              marginBlock: { xs: "10px", sm: "20", md: "30px" },
              fontSize: { xs: "18px", sm: "22", md: "24px" },
            }}
          >
            {body}
          </Typography>

          <Button className="main-outline-btn" variant="outlined">
            Read More
            <ArrowRightAlt />
          </Button>
        </Box>

        <Box className="siwper-img" sx={{ flexBasis: "90%" }}>
          <img src={img} alt="book image" />
        </Box>
      </Box>
    </Container>
  );
}
