import { Box, Container, Link, Skeleton, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import BookCard from "../components/PagesComponents/BookCard";
import { ArrowForward } from "@mui/icons-material";

export default function NewBooks({ books, loading }) {
  return (
    <Box
      component="section"
      className="new-books"
      sx={{
        marginBlock: "40px",
        backgroundColor: "#FCECEC",
        paddingBlock: "40px",
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", marginBottom: "30px" }}>
          <Typography
            variant="subtitle2"
            align="center"
            gutterBottom
            sx={{ color: "#7A7A7A" }}
          >
            Some quality items
          </Typography>
          <Typography
            component="h2"
            variant="h4"
            align="center"
            sx={{ color: "#393280", fontWeight: "700" }}
          >
            New Release Books
          </Typography>
        </Box>

        <Box className="new-books-swiper">
          <Swiper
            modules={[Pagination]}
            pagination={{
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} custom-dot"></span>`;
              },
            }}
            slidesPerView={1}
            spaceBetween={10}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              767: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
          >
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <SwiperSlide>
                    <Skeleton variant="rectangular" height={360} />
                    <Skeleton
                      variant="text"
                      width="50%"
                      gutterBottom
                      sx={{
                        fontSize: "1rem",
                        marginInline: "auto",
                      }}
                    />
                    <Skeleton
                      variant="text"
                      width="25%"
                      gutterBottom
                      sx={{ fontSize: "1rem", marginInline: "auto" }}
                    />
                    <Skeleton
                      variant="text"
                      width="20%"
                      sx={{ fontSize: "1rem", marginInline: "auto" }}
                    />
                  </SwiperSlide>
                ))
              : books?.map((book) => (
                  <SwiperSlide key={book._id}>
                    <BookCard
                      name={book.name}
                      price={book.price}
                      author={book.author}
                      img={book.image}
                      id={book._id}
                    />
                  </SwiperSlide>
                ))}
          </Swiper>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Link
              component={RouterLink}
              to="/products"
              href="#"
              underline="hover"
              sx={{
                display: "flex",
                alignItems: "center",
                color: "#ED553B",
              }}
            >
              View All Products
              <ArrowForward />
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
