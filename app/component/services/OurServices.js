"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useRef } from "react";
import {
  faAddressBook,
  faChartLine,
  faChevronLeft,
  faChevronRight,
  faHome,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import Image from "next/image";

function OurServices() {
  const swiperRef = useRef(null);
  return (
    <div className="container-fluid  py-5 bg-white">
      <div className="container service">
        <div
          className="text-center mx-auto wow animate__fadeInUp"
          data-wow-delay="0.2s"
          style={{ maxWidth: "800px" }}
        >
          <h4 className="text-primary">Our Services</h4>
          <h1 className="display-4 mb-4">We Provide Best Services</h1>
          <p className="mb-0">
            At G2 REALTY, we provide comprehensive real estate services tailored
            to your unique needs. Whether you are buying your first home,
            investing, or managing assets, we guide you every step. Our expert
            team delivers personalized solutions to maximize value and simplify
            the property journey.
          </p>
        </div>

        <div className="mt-5 mb-4">
          <Swiper
            modules={[Navigation, Autoplay]}
            onSwiper={(swiper) => (swiperRef.current = swiper)} // ✅ gets the real instance
            breakpoints={{
              0: {
                // anything below 992 px
                slidesPerView: 1,
                spaceBetween: 12,
              },
              992: {
                // ≥ 992 px  (typical phones in landscape / small tablets)
                slidesPerView: 3,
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
            <SwiperSlide>
              <div className="service-item">
                <div className="service-img">
                  <Image
                    src="/images/buy.jpg"
                    className="img-fluid rounded-top w-100"
                    alt="buy"
                    width={305}
                    height={250}
                  />
                  <div className="service-icon p-3">
                    <FontAwesomeIcon
                      icon={faUser}
                      className="fa-2x"
                    ></FontAwesomeIcon>
                  </div>
                </div>
                <div className="service-content p-4">
                  <div className="service-content-inner">
                    <span className="d-inline-block h4 mb-4">
                      Property Listing & Marketing
                    </span>
                    <p className="mb-4">
                      We showcase your property with smart listings and
                      marketing to get the best results.
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="service-item">
                <div className="service-img">
                  <Image
                    src="/images/sale.jpg"
                    className="img-fluid rounded-top w-100"
                    alt="sale"
                    width={305}
                    height={250}
                  />
                  <div className="service-icon p-3">
                    <FontAwesomeIcon
                      icon={faHome}
                      className="fa-2x"
                    ></FontAwesomeIcon>
                  </div>
                </div>
                <div className="service-content p-4">
                  <div className="service-content-inner">
                    <span className="d-inline-block h4 mb-4">
                      Professional Photography & Virtual Tours
                    </span>
                    <p className="mb-4">
                      High-quality photos and virtual tours to present your
                      property at its best.
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="service-item">
                <div className="service-img">
                  <Image
                    src="/images/market.jpg"
                    className="img-fluid rounded-top w-100"
                    alt="market"
                    width={305}
                    height={250}
                  />
                  <div className="service-icon p-3">
                    <FontAwesomeIcon
                      icon={faChartLine}
                      className="fa-2x"
                    ></FontAwesomeIcon>
                  </div>
                </div>
                <div className="service-content p-4">
                  <div className="service-content-inner">
                    <span className="d-inline-block h4 mb-4">
                      Comparative Market Analysis (CMA)
                    </span>
                    <p className="mb-4">
                      Accurate property pricing through detailed Comparative
                      Market Analysis (CMA).
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="service-item">
                <div className="service-img">
                  <Image
                    src="/images/legal.jpg"
                    className="img-fluid rounded-top w-100"
                    alt="legal"
                    width={305}
                    height={250}
                  />

                  <div className="service-icon p-3">
                    <i className="fa fa-address-book fa-2x"></i>
                    <FontAwesomeIcon
                      icon={faAddressBook}
                      className="fa-2x"
                    ></FontAwesomeIcon>
                  </div>
                </div>
                <div className="service-content p-4">
                  <div className="service-content-inner">
                    <span className="d-inline-block h4 mb-4">
                      Buyer Screening & Negotiation
                    </span>
                    <p className="mb-4">
                      We carefully screen buyers and handle negotiations to get
                      you the best deal.
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="service-item">
                <div className="service-img">
                  <Image
                    src="/images/endtoend.jpg"
                    className="img-fluid rounded-top w-100"
                    alt="endtoend"
                    width={305}
                    height={250}
                  />

                  <div className="service-icon p-3">
                    <FontAwesomeIcon
                      icon={faAddressBook}
                      className="fa-2x"
                    ></FontAwesomeIcon>
                  </div>
                </div>
                <div className="service-content p-4">
                  <div className="service-content-inner">
                    <span className="d-inline-block h4 mb-4">
                      End-to-End Sales Support
                    </span>
                    <p className="mb-4">
                      Complete support throughout the sales process, from
                      listing to closing.
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
      <div className="d-flex justify-content-center gap-3 my-3">
        <button
          aria-label="Previous"
          className="btn btn-outline-primary"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        <button
          aria-label="Next"
          className="btn btn-outline-primary"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </div>
  );
}

export default OurServices;
