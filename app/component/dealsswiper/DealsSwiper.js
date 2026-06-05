"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useRef, useState, useEffect } from "react";
import Deals from "../deals/Deals";

export default function DealsSwiper() {
  const swiperRef = useRef(null);
  const [dealsData, setDealsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const response = await fetch('/api/deals');
        const result = await response.json();
        if (result.success) {
          setDealsData(result.data);
        }
      } catch (error) {
        console.error('Error fetching deals:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);
  
  return (
    <div className="container-fluid blog pt-3 pb-5 mb-4">
      <div className="container">
        <div
          className="text-center mx-auto pb-3 wow animate__fadeInUp"
          data-wow-delay="0.2s"
          style={{ maxWidth: "800px" }}
        >
          <h1 className="display-4 mb-4">Deals</h1>
        </div>
        <Swiper
          modules={[Autoplay]}
          onSwiper={(swiper) => (swiperRef.current = swiper)} // ✅ gets the real instance
          breakpoints={{
            0: {
              // anything below 640 px
              slidesPerView: 1,
              spaceBetween: 12,
            },
            640: {
              // ≥ 640 px  (typical phones in landscape / small tablets)
              slidesPerView: 2,
              spaceBetween: 16,
            },
            1024: {
              // ≥ 1024 px (iPad landscape & desktops)
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
          spaceBetween={20}
          speed={600}
          loop={true}
          autoplay={{
            delay: 3000, // 3 s per slide
            disableOnInteraction: false, // keep autoplay after user swipes
            pauseOnMouseEnter: true, // stop when hovered
          }}
          className="wow animate__fadeInUp"
          data-wow-delay="0.4s"
        >
          {loading ? (
            <SwiperSlide>
              <div className="text-center p-4">Loading deals...</div>
            </SwiperSlide>
          ) : dealsData && dealsData.length > 0 ? (
            dealsData.map((deal, index) => (
              <SwiperSlide key={deal._id || index}>
                <Deals {...deal} reflinkListing="/propertylist" />
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide>
              <div className="text-center p-4">No deals available</div>
            </SwiperSlide>
          )}
        </Swiper>
      </div>
    </div>
  );
}
