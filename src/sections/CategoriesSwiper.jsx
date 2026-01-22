import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import {
  Box,
  Button,
  Container,
  IconButton,
  Skeleton,
  Typography,
} from "@mui/material";
import CategoryCard from "../components/PagesComponents/CategoryCard";
import { ArrowBack, ArrowForward, ArrowRightAlt } from "@mui/icons-material";
import useCategories from "../hooks/useCategories";

export default function CategoriesSwiper() {
  const { data, loading, error } = useCategories();

  if (error && !loading && (!data || data.length === 0)) {
    return <h1>No categories found, Something went wrong! </h1>;
  }

  return (
    <>
      <Box
        component="section"
        className="top-categories"
        sx={{ marginBlock: "40px" }}
      >
        <Container maxWidth="xl">
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box className="section-text" sx={{ marginBottom: "30px" }}>
              <Typography
                className="cat-caption"
                variant="caption"
                gutterBottom
                sx={{
                  position: "relative",
                  display: "block",
                  color: "#ED553B",
                  paddingInlineStart: "25px",
                  fontWeight: "600",

                  "&::before": {
                    position: "absolute",
                    content: '""',
                    left: "0px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    backgroundColor: "#ED553B",
                    width: "22px",
                    height: "2px",
                  },
                }}
              >
                Categories
              </Typography>

              <Typography
                component="h2"
                variant="h4"
                sx={{ color: "#393280", fontWeight: "700" }}
              >
                Explore our Top Categories
              </Typography>
            </Box>

            <Box
              className="section-arrows"
              sx={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <IconButton className="cat-prev-arrow" aria-label="back">
                <ArrowBack />
              </IconButton>

              <IconButton className="cat-next-arrow" aria-label="forward">
                <ArrowForward />
              </IconButton>
            </Box>
          </Box>

          <Box className="cat-swiper-wrapper">
            <Swiper
              slidesPerView={1}
              spaceBetween={10}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination, Navigation]}
              navigation={{
                prevEl: ".cat-prev-arrow",
                nextEl: ".cat-next-arrow",
              }}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  spaceBetween: 10,
                },
                767: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
              }}
              className="mySwiper"
            >
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <SwiperSlide key={index}>
                      <Skeleton
                        variant="rectangular"
                        width="100%"
                        height={200}
                        sx={{ borderRadius: 2 }}
                      />
                      <Skeleton width="60%" height={30} sx={{ mt: 1 }} />
                    </SwiperSlide>
                  ))
                : data?.map((category) => (
                    <SwiperSlide key={category.id}>
                      <CategoryCard
                        categoryImage={category.books[0]?.image || "/book.png"} // fallback
                        categoryTitle={category.title}
                      />
                    </SwiperSlide>
                  ))}
            </Swiper>
          </Box>

          <Button
            className="main-outline-btn"
            variant="outlined"
            sx={{ display: "flex", marginInline: "auto", marginTop: "20px" }}
          >
            View More
            <ArrowRightAlt />
          </Button>
        </Container>
      </Box>
    </>
  );
}
