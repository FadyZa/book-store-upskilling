import { Box, Container, Grid, Skeleton } from "@mui/material";
import BookDetail from "../components/PagesComponents/BookDetail";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ArrowBack, ArrowForward, Padding } from "@mui/icons-material";

export default function FeaturedBook({ books, loading }) {
  return (
    <Box
      component="section"
      className="featuredBook-section"
      sx={{
        position: "relative",
        background:
          "linear-gradient(78.43deg, #FBEEEE -27.34%, #F7FFFE 89.92%)",
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="xl" disableGutters>
        <Box component="section" className="featuredBook-swiper">
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
            modules={[Navigation, Pagination]}
            pagination={{
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} custom-dot"></span>`;
              },
            }}
            navigation={{
              prevEl: ".featured.custom-prev-arrow",
              nextEl: ".featured.custom-next-arrow",
            }}
          >
            {loading ? (
              <Grid
                container
                spacing={{ xs: 4, md: 8, lg: 12 }}
                sx={{
                  alignItems: "center",
                }}
              >
                <Grid size={{ xs: 12, md: 5 }}>
                  <Skeleton variant="rectangular" height={500} />
                </Grid>
                <Grid size={{ xs: 12, md: 7 }}>
                  <Skeleton variant="rectangular" height={500} />
                </Grid>
              </Grid>
            ) : (
              books?.map((book) => (
                <SwiperSlide key={book._id}>
                  <BookDetail
                    name={book.name}
                    img={book.image}
                    price={book.price}
                    author={book.author}
                    desc={book.description}
                    id={book._id}
                  />
                </SwiperSlide>
              ))
            )}
          </Swiper>
        </Box>
      </Container>
      <div className="featured custom-prev-arrow">
        <ArrowBack color="inherit" />
      </div>
      <div className="featured custom-next-arrow ">
        <ArrowForward color="inherit" />
      </div>
    </Box>
  );
}
