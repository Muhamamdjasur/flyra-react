import React from "react";
import { Box, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay, Navigation, Pagination } from "swiper";
import { useHistory } from "react-router-dom";
import { plans } from "../../../lib/data/plans";
import { serverApi } from "../../../lib/config";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

SwiperCore.use([Autoplay, Navigation, Pagination]);

export default function Events() {
  const history = useHistory();

  return (
    <div className={"events-frame"}>
      <Stack className={"events-main"}>
        <Box className={"events-text"}>
          <span className={"category-title"}>Destinations</span>
        </Box>

        <Swiper
          className={"events-info"}
          slidesPerView={"auto"}
          centeredSlides={true}
          spaceBetween={30}
          loop={true}
          loopedSlides={plans.length}
          navigation={{
            nextEl: ".events-next",
            prevEl: ".events-prev",
          }}
          pagination={{
            el: ".events-pagination",
            clickable: true,
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: true,
          }}
        >
          {plans.map((value, number) => {
            return (
              <SwiperSlide
                key={number}
                className={"events-info-frame"}
                onClick={() => history.push(`/flights?to=${value.title}`)}
              >
                <img
                  src={`${serverApi}/img/destinations/${value.title.toLowerCase()}.jpg`}
                  className={"events-img"}
                  alt={value.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null; // no photo => svg drawing
                    e.currentTarget.src = value.img;
                  }}
                />
                <Box className={"events-desc"}>
                  <div className={"event-title-speaker"}>
                    <strong>{value.title}</strong>
                    <div className={"event-organizator"}>
                      <img src={"/icons/speaker.svg"} alt="" />
                      <p>{value.author}</p>
                    </div>
                  </div>
                  <p className={"text-desc"}>{value.desc}</p>
                  <div className={"bott-info"}>
                    <div className={"bott-info-main"}>
                      <img src={"/icons/calendar.svg"} alt="" />
                      {value.date}
                    </div>
                    <div className={"bott-info-main"}>
                      <img src={"/icons/location.svg"} alt="" />
                      {value.location}
                    </div>
                  </div>
                </Box>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <Box className={"prev-next-frame"}>
          <img src={"/icons/arrow-right.svg"} className={"events-prev"} alt="prev" />
          <div className={"dot-frame-pagination events-pagination"}></div>
          <img
            src={"/icons/arrow-right.svg"}
            className={"events-next"}
            style={{ transform: "rotate(-180deg)" }}
            alt="next"
          />
        </Box>
      </Stack>
    </div>
  );
}
