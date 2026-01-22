import { Box, Typography, Container } from "@mui/material";
import useCountDown from "../hooks/useCountDown";

export default function BookSale() {
  const [days, hours, minutes, seconds] = useCountDown("Dec 25, 2026 10:00:00");

  //   console.log(countedDates);

  return (
    <Box component="section" className="book-sale">
      <Container maxWidth="xl" disableGutters>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 4,
            backgroundColor: "#FCEBEA",
            borderRadius: "16px",
            overflow: "hidden",
            my: { xs: 4, md: 6 },
            p: { xs: 3, md: 6 },
          }}
        >
          {/* Left Content */}
          <Box sx={{ flex: 1, maxWidth: { md: "50%" } }}>
            <Typography
              variant="h3"
              sx={{
                color: "#463C74",
                fontWeight: 700,
                fontSize: { xs: "28px", sm: "30px", md: "42px" },
                mb: 1,
              }}
            >
              All books are 50% off now! <br /> Don't miss such a deal!
            </Typography>

            <Typography
              sx={{
                color: "#393280",
                fontSize: { xs: "0.875rem", sm: "0.95rem" },
                lineHeight: 1.6,
                mb: 4,
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu
              feugiat amet, libero ipsum dolor sit amet pharetra hac.
            </Typography>

            {/* Countdown Timer */}
            <Box
              sx={{
                display: "flex",
                gap: { xs: 2, sm: 3 },
                mb: 3,
              }}
            >
              {[
                { value: days, label: "DAYS" },
                { value: hours, label: "HOURS" },
                { value: minutes, label: "MINS" },
                { value: seconds, label: "SECS" },
              ].map((item, index) => (
                <Box key={index} sx={{ textAlign: "center" }}>
                  <Typography
                    sx={{
                      color: "#ED553B",
                      fontSize: { xs: "1.5rem", sm: "2rem", md: "2.25rem" },
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {item.value}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#757575",
                      fontSize: { xs: "0.65rem", sm: "0.75rem" },
                      fontWeight: 600,
                      mt: 0.5,
                      letterSpacing: "0.5px",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Right Content - Books Stack */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              maxWidth: { md: "50%" },
            }}
          >
            <Box
              component="img"
              src="/sale-books.png"
              alt="books"
              sx={{
                width: "100%",
                maxWidth: "500px",
                height: "auto",
                objectFit: "contain",
                filter: "drop-shadow(0px 4px 20px rgba(0, 0, 0, 0.1))",
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
