import React from "react";
import {
  Box,
  Container,
  Typography,
  Link,
  IconButton,
  Grid,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import MenuBookIcon from "@mui/icons-material/MenuBook";

export default function Footer() {
  const companyLinks = [
    "HOME",
    "ABOUT US",
    "BOOKS",
    "NEW RELEASE",
    "CONTACT US",
    "BLOG",
  ];

  const importantLinks = ["Privacy Policy", "FAQs", "Terms of Service"];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#ED553B",
        color: "white",
        py: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 12 }}>
          {/* Logo and Description Section */}
          <Grid xs={12} md={4}>
            <Box sx={{ mb: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <img
                  src="/sample-logo.png"
                  width="80px"
                  height="80px"
                  alt="sample logo"
                />
              </Box>
              <Typography
                variant="body2"
                sx={{
                  maxWidth: 300,
                  lineHeight: 1.6,
                  opacity: 0.95,
                }}
              >
                Nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                commodo consequat.
              </Typography>
            </Box>

            {/* Social Media Icons */}
            <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
              <IconButton
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.2)",
                  color: "white",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.3)",
                  },
                }}
                aria-label="Facebook"
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.2)",
                  color: "white",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.3)",
                  },
                }}
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.2)",
                  color: "white",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.3)",
                  },
                }}
                aria-label="Twitter"
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.2)",
                  color: "white",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.3)",
                  },
                }}
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </IconButton>
            </Box>
          </Grid>

          {/* Company Links Section */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 3,
                fontSize: { xs: "1rem", md: "1.1rem" },
              }}
            >
              COMPANY
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {companyLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  sx={{
                    color: "white",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    opacity: 0.9,
                    "&:hover": {
                      opacity: 1,
                      textDecoration: "underline",
                    },
                  }}
                >
                  {link}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Important Links Section */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 3,
                fontSize: { xs: "1rem", md: "1.1rem" },
              }}
            >
              IMPORTENT LINKS
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {importantLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  sx={{
                    color: "white",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    opacity: 0.9,
                    "&:hover": {
                      opacity: 1,
                      textDecoration: "underline",
                    },
                  }}
                >
                  {link}
                </Link>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Copyright Section */}
        <Box
          sx={{
            mt: 6,
            pt: 3,
            borderTop: "1px solid rgba(255, 255, 255, 0.2)",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              opacity: 0.9,
              fontSize: "0.9rem",
            }}
          >
            © 2022 Arihant. All Rights Reserved.
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Link
              href="#"
              sx={{
                color: "white",
                textDecoration: "none",
                fontSize: "0.9rem",
                opacity: 0.9,
                "&:hover": {
                  opacity: 1,
                  textDecoration: "underline",
                },
              }}
            >
              Privacy
            </Link>
            <Typography sx={{ opacity: 0.9 }}>|</Typography>
            <Link
              href="#"
              sx={{
                color: "white",
                textDecoration: "none",
                fontSize: "0.9rem",
                opacity: 0.9,
                "&:hover": {
                  opacity: 1,
                  textDecoration: "underline",
                },
              }}
            >
              Terms of Service
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
