// import required modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import { ArrowBack, ArrowForward, ArrowRightAlt } from "@mui/icons-material";
import HeroSlider from "../components/PagesComponents/HeroSlider";
import { Box } from "@mui/material";

export default function HeroSwiper() {
  return (
    <Box component="section" className="hero-swiper">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation={{
          prevEl: ".hero.custom-prev-arrow",
          nextEl: ".hero.custom-next-arrow",
        }}
        pagination={{
          clickable: true,
          renderBullet: (index, className) => {
            return `
            <span class="${className} custom-dot">
            </span>
          `;
          },
        }}
        className="mySwiper"
      >
        <SwiperSlide>
          <HeroSlider
            title="ipsum dolor si"
            body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    eu feugiat amet, libero ipsum enim pharetra hac. Urna
                    commodo, lacus ut magna velit eleifend. Amet, quis urna, a
                    eu."
            img="/sisselogimata.png"
          />
        </SwiperSlide>
        <SwiperSlide>
          <HeroSlider
            title="ipsum dolor si"
            body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    eu feugiat amet, libero ipsum enim pharetra hac. Urna
                    commodo, lacus ut magna velit eleifend. Amet, quis urna, a
                    eu."
            img="/sisselogimata.png"
          />
        </SwiperSlide>
        <SwiperSlide>
          <HeroSlider
            title="ipsum dolor si"
            body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    eu feugiat amet, libero ipsum enim pharetra hac. Urna
                    commodo, lacus ut magna velit eleifend. Amet, quis urna, a
                    eu."
            img="/sisselogimata.png"
          />
        </SwiperSlide>
      </Swiper>
      <div className="hero custom-prev-arrow">
        <ArrowBack color="inherit" />
      </div>
      <div className="hero custom-next-arrow">
        <ArrowForward color="inherit" />
      </div>
    </Box>
  );
}
