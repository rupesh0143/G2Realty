"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useRef } from "react";
import {
  faChevronLeft,
  faChevronRight,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

function Testimonials() {
  const swiperRef = useRef(null);
  return (
    <div className="container-fluid testimonial py-5 bg-white">
      <div className="container">
        <div
          className="text-center mx-auto pb-4 wow animate__fadeInUp"
          data-wow-delay="0.2s"
          style={{ maxWidth: "900px" }}
        >
          <h4 className="text-primary">Testimonial</h4>
          <h1 className="display-4 mb-4">What Our Customers Are Saying</h1>
          <p className="mb-0">
            Our clients are at the heart of everything we do. G2 REALTY made our
            journey smooth and stress-free. Their support and commitment truly
            stand out!
          </p>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          onSwiper={(swiper) => (swiperRef.current = swiper)} // ✅ gets the real instance
          breakpoints={{
            0: {
              // anything below 640 px
              slidesPerView: 1,
              spaceBetween: 12,
            },
            640: {
              // ≥ 640 px  (typical phones in landscape / small tablets)
              slidesPerView: 1,
              spaceBetween: 16,
            },
            1024: {
              // ≥ 1024 px (iPad landscape & desktops)
              slidesPerView: 2,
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
            <div className="testimonial-item bg-light rounded">
              <div className="row g-0">
                <div className="col-12">
                  <div className="d-flex flex-column my-auto text-start p-4">
                    <h4 className="text-dark mb-0">Buyer of house</h4>
                    <p className="mb-3">Piara Waters, WA</p>
                    <div className="d-flex text-primary mb-3">
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                    </div>
                    <p className="mb-0">
                      Was extremely helpful in the process of buying our
                      property. She is very genuine, we were well informed the
                      progress at each stage. Even after settlement she was
                      ready to fix a few concerns we had. Such a trust worthy
                      person. Would highly recommend Guru for your real estate
                      needs.
                      <Link
                        href="https://www.realestate.com.au/agent/guru-gill-3591140"
                        target="_blank"
                        className="alttext ms-1"
                      >
                        Read more...
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item bg-light rounded">
              <div className="row g-0">
                <div className="col-12">
                  <div className="d-flex flex-column my-auto text-start p-4">
                    <h4 className="text-dark mb-0">Seller of apartment</h4>
                    <p className="mb-3">Thornlie, WA</p>
                    <div className="d-flex text-primary mb-3">
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                    </div>
                    <p className="mb-0">
                      I recently sold my house with Guru Gill, and I could not
                      be happier with the experience. She was incredibly
                      professional and kept me informed at every step of the
                      sale process. Her dedication and communication made the
                      entire process smooth and stress-free.
                      <Link
                        href="https://www.realestate.com.au/agent/guru-gill-3591140"
                        target="_blank"
                        className="alttext ms-1"
                      >
                        Read more...
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item bg-light rounded">
              <div className="row g-0">
                <div className="col-12">
                  <div className="d-flex flex-column my-auto text-start p-4">
                    <h4 className="text-dark mb-0">Buyer of house</h4>
                    <p className="mb-3">Canning Vale, WA</p>
                    <div className="d-flex text-primary mb-3">
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                    </div>
                    <p className="mb-0">
                      She got a good knowledge of the proprty market .She is
                      very friendly and efficient .She guided us to the whole
                      process .She showed us her professional work experience in
                      the real state marketing field. We were able to secure a
                      proprty in the most challenging market with her guidance .
                      <Link
                        href="https://www.realestate.com.au/agent/guru-gill-3591140"
                        target="_blank"
                        className="alttext ms-1"
                      >
                        Read more...
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item bg-light rounded">
              <div className="row g-0">
                <div className="col-12">
                  <div className="d-flex flex-column my-auto text-start p-4">
                    <h4 className="text-dark mb-0">Seller of unit</h4>
                    <p className="mb-3">Thornlie, WA</p>
                    <div className="d-flex text-primary mb-3">
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                    </div>
                    <p className="mb-0">
                      Guru Gill made the home selling process a breeze. She
                      provided us with expert advice and steered us in the right
                      direction. I was impressed with her level of knowledge and
                      the amount of data that she had about the market her
                      responsiveness was incredible.
                      <Link
                        href="https://www.realestate.com.au/agent/guru-gill-3591140"
                        target="_blank"
                        className="alttext ms-1"
                      >
                        Read more...
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item bg-light rounded">
              <div className="row g-0">
                <div className="col-12">
                  <div className="d-flex flex-column my-auto text-start p-4">
                    <h4 className="text-dark mb-0">Seller of house</h4>
                    <p className="mb-3">Baldivis, WA</p>
                    <div className="d-flex text-primary mb-3">
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                    </div>
                    <p className="mb-0">
                      We recommended guru as a great real estate agent to
                      property buy or sell.She done a great dealings for us to
                      sell our property in good time manner. Thanks Guru
                      <Link
                        href="https://www.realestate.com.au/agent/guru-gill-3591140"
                        target="_blank"
                        className="alttext ms-1"
                      >
                        Read more...
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-item bg-light rounded">
              <div className="row g-0">
                <div className="col-12">
                  <div className="d-flex flex-column my-auto text-start p-4">
                    <h4 className="text-dark mb-0">
                      Buyer of duplex/semi-detached
                    </h4>
                    <p className="mb-3">Queens Park, WA</p>
                    <div className="d-flex text-primary mb-3">
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                    </div>
                    <p className="mb-0">
                      I would thank guru gill for their great work.we so glad
                      that you hard work helped us to buy this property. We are
                      highly recommend this property group
                      <Link
                        href="https://www.realestate.com.au/agent/guru-gill-3591140"
                        target="_blank"
                        className="alttext ms-1"
                      >
                        Read more...
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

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
    </div>
  );
}

export default Testimonials;
