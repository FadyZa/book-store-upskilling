import { Box, Button, Grid, Paper, Typography } from "@mui/material";

export default function BookDetail({ id, name, price, author, img, desc }) {
  return (
    <Box>
      <Grid
        container
        spacing={{ xs: 4, md: 8, lg: 12 }}
        sx={{
          alignItems: "center",
        }}
      >
        <Grid size={{ xs: 12, md: 5 }}>
          {/* Book Cover Image */}
          <Paper
            elevation={3}
            sx={{
              padding: "15px",
              maxWidth: "100%",
              textAlign: "center",
            }}
          >
            <Box
              component="img"
              src={img}
              alt={name}
              sx={{
                maxWidth: "100%",
                height: "650px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                borderRadius: "4px",
              }}
            />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          {/* Book Details */}
          <Box
            sx={{
              flex: 1,
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "32px", md: "44px" },
                letterSpacing: "2px",
                color: "#393280",
                fontWeight: 600,
                mb: 4,
                textTransform: "uppercase",
              }}
            >
              Featured Book
            </Typography>

            <Box
              sx={{
                width: "60px",
                height: "3px",
                backgroundColor: "#ff6b35",
                mb: 3,
                mx: { xs: "auto", md: 0 },
              }}
            />

            <Typography
              sx={{
                fontSize: "12px",
                letterSpacing: "1.5px",
                color: "#999",
                mb: 1,
                textTransform: "uppercase",
              }}
            >
              By {author}
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: "28px", md: "38px" },
                fontWeight: 700,
                color: "#393280",
                mb: 3,
                lineHeight: 1.2,
              }}
            >
              {name}
            </Typography>

            <Typography
              sx={{
                fontSize: "16px",
                color: "#666",
                lineHeight: 1.7,
                mb: 4,
                maxWidth: "500px",
                mx: { xs: "auto", md: 0 },
              }}
            >
              {desc}
            </Typography>

            <Typography
              sx={{
                fontSize: "28px",
                fontWeight: 600,
                color: "#ff6b35",
                mb: 4,
              }}
            >
              $ {price}
            </Typography>

            <Button
              variant="outlined"
              id={id}
              sx={{
                borderColor: "#2d3e50",
                color: "#2d3e50",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "1px",
                px: 4,
                py: 1.5,
                borderRadius: "4px",
                textTransform: "uppercase",
                transition: "all 0.3s ease",
                "&:hover": {
                  borderColor: "#ff6b35",
                  backgroundColor: "#ff6b35",
                  color: "#fff",
                },
              }}
            >
              View More →
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
