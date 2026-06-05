import React from "react";
import {
  faCheck,
  faCrosshairs,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import OurPromise from "../component/index/OurPromise";
import QueryBtn from "../component/common/qeurybtn/QueryBtn";
import OurServices from "../component/services/OurServices";
import PageHeader from "../component/pageheaders/PageHeader";
import WOWProvider from "../component/common/wow-provider";

function AboutUs() {
  return (
    <>
      <WOWProvider />
      <PageHeader
        pageheading="About Us"
        prevPageLink="/"
        prevpageName="Home"
        pagename="About Us"
      />
      <div className="container-fluid bg-light about py-2">
        <div className="container py-5">
          <div className="row g-5">
            <div
              className="col-xl-12 wow animate__fadeInLeft"
              data-wow-delay="0.2s"
            >
              <div className="about-item-content bg-white rounded p-3 p-md-5 h-100">
                <div className="row">
                  <div className="col-12">
                    <h4 className="text-primary">About Our Company</h4>
                    <h1 className="display-4 mb-4">
                      Experience You Can Trust: The G2 Realty Story
                    </h1>
                    <p>
                      {" "}
                      <span className="alttext">G2 Realty</span> is a dedicated
                      team of property specialists committed to making the
                      process of owning and managing rental properties easier
                      and more profitable. The husband-and-wife team, Guru Gill
                      and Jag Gill, began their real estate journey over 8 years
                      ago. Since then, they have expanded their expertise to
                      serve home buyers, home sellers, and investors through
                      comprehensive property management services.
                    </p>
                  </div>
                </div>
                <div className="row mt-4 ">
                  <div className="col-md-6 mb-3">
                    <div className=" bg-light rounded py-3 px-4 feature-icon">
                      <div className="text-center mt-2">
                        <FontAwesomeIcon
                          icon={faHandshake}
                          className="fa-3x icon"
                        />
                      </div>

                      <h4 className="text-dark text-center p-2"> Mission</h4>
                      <p>
                        At G2 Realty, our mission is to deliver exceptional real
                        estate services grounded in integrity, transparency, and
                        a customer-first approach. We are committed to guiding
                        our clients through every step of the real estate
                        journey—whether buying, selling, or managing properties.
                      </p>
                      <p>
                        By truly understanding your lifestyle, financial goals,
                        and long-term vision, we connect you with properties
                        that not only meet your needs but also offer meaningful
                        value. With a focus on building lasting relationships
                        and delivering consistent results, we aim to make your
                        real estate experience smooth, informed, and rewarding.
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className=" bg-light rounded py-3 px-4 feature-icon">
                      <div className="text-center mt-2">
                        <FontAwesomeIcon
                          icon={faCrosshairs}
                          className="fa-3x icon"
                        />
                      </div>
                      <h4 className="text-dark text-center p-2"> Vission</h4>
                      <p>
                        At G2 Realty, our mission is to deliver exceptional real
                        estate services grounded in integrity, transparency, and
                        a customer-first approach. We are committed to guiding
                        our clients through every step of the real estate
                        journey—whether buying, selling, or managing properties.
                      </p>
                      <p>
                        By truly understanding your lifestyle, financial goals,
                        and long-term vision, we connect you with properties
                        that not only meet your needs but also offer meaningful
                        value. With a focus on building lasting relationships
                        and delivering consistent results, we aim to make your
                        real estate experience smooth, informed, and rewarding.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="row mt-4">
                  <div className="col-12 col-md-12 d-md-flex gap-4 justify-content-center">
                    <p className="text-dark mb-4">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-primary me-3"
                      />
                      Market-Driven Insights
                    </p>
                    <p className="text-dark mb-4">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-primary me-3"
                      />
                      Tailored Investment Strategies
                    </p>
                    <p className="text-dark mb-4">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-primary me-3"
                      />
                      Tailored Tenant Sourcing & Screening
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <OurPromise />
      </div>

      <OurServices />
      <QueryBtn />
    </>
  );
}

export default AboutUs;
