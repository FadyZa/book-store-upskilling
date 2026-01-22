import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Grid,
  IconButton,
  Button,
} from "@mui/material";
import { Facebook, Twitter, LinkedIn } from "@mui/icons-material";

const LatestArticles = () => {
  const articles = [
    {
      id: 1,
      date: "2 Aug, 2021",
      title: "Reading Books Always Makes The Moments Happy",
      image:
        "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80",
    },
    {
      id: 2,
      date: "2 Aug, 2021",
      title: "Reading Books Always Makes The Moments Happy",
      image:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80",
    },
    {
      id: 3,
      date: "2 Aug, 2021",
      title: "Reading Books Always Makes The Moments Happy",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    },
  ];

  return (
    <Box
      component="section"
      className="latest-section"
      sx={{ py: 8, bgcolor: "#F7FCFC" }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="overline"
            sx={{
              color: "#7A7A7A",
              letterSpacing: 2,
              fontSize: "0.75rem",
              fontWeight: 500,
              mb: 1,
              display: "block",
            }}
          >
            READ OUR ARTICLES
          </Typography>
          <Typography
            variant="h3"
            sx={{
              color: "#173F5F",
              fontWeight: 600,
              fontSize: { xs: "2rem", md: "2.5rem" },
            }}
          >
            Latest Articles
          </Typography>
        </Box>

        {/* Articles Grid */}
        <Grid container spacing={4}>
          {articles.map((article) => (
            <Grid xs={12} sm={6} md={4} key={article.id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "transparent",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="280"
                  image={article.image}
                  alt={article.title}
                  sx={{
                    maxWidth: "100%",
                    objectFit: "cover",
                  }}
                />
                <CardContent
                  sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    py: 3,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#74642F",
                      fontSize: "0.875rem",
                      mb: 2,
                    }}
                  >
                    {article.date}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#173F5F",
                      fontWeight: 500,
                      mb: 3,
                      flexGrow: 1,
                      fontSize: "1.125rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {article.title}
                  </Typography>

                  {/* Social Icons */}
                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      justifyContent: "flex-end",
                      pt: 1,
                      borderTop: "solid 1px #C8C8C8",
                    }}
                  >
                    <IconButton
                      size="small"
                      sx={{
                        color: "#666",
                        "&:hover": { color: "#1877f2", bgcolor: "#f0f2f5" },
                      }}
                    >
                      <Facebook fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      sx={{
                        color: "#666",
                        "&:hover": { color: "#1da1f2", bgcolor: "#e8f5fe" },
                      }}
                    >
                      <Twitter fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      sx={{
                        color: "#666",
                        "&:hover": { color: "#0077b5", bgcolor: "#e7f3f8" },
                      }}
                    >
                      <LinkedIn fontSize="small" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Read All Articles Button */}
        <Box sx={{ textAlign: "center", mt: 6 }}>
          <Button
            variant="outlined"
            sx={{
              color: "#2c3e50",
              borderColor: "#ddd",
              px: 4,
              py: 1.5,
              textTransform: "uppercase",
              fontSize: "0.875rem",
              fontWeight: 600,
              letterSpacing: 1,
              borderRadius: 1,
              "&:hover": {
                borderColor: "#2c3e50",
                bgcolor: "#2c3e50",
                color: "#fff",
              },
            }}
          >
            READ ALL ARTICLES →
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default LatestArticles;
