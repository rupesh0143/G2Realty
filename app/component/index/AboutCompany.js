import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import React from "react";

function AboutCompany() {
  return (
    <div>
      <div className="container py-5">
        <div className="row g-5">
          <div
            className="col-xl-12 wow animate__fadeInUp"
            data-wow-delay="0.2s"
          >
            <div className="about-item-content bg-white rounded p-3 p-md-5 h-100">
              <div className="row">
                <div className="col-12 text-center">
                  <h4 className="text-primary">About Our Company</h4>
                  <h1 className="display-4 mb-4 text-center">
                    The <span className="alttext">G2 Realty</span> Story
                    <br />
                  </h1>
                </div>
              </div>
              <div className="row mt-4">
                <div
                  className="col-12 col-md-5 wow animate__fadeInUp"
                  data-wow-delay="0.4s"
                >
                  <Image
                    src="/images/collage_guru_jagdeep.jpg"
                    alt="G2 Realty"
                    height={255}
                    width={485}
                    className="mw-100 object-fit-contain"
                  />
                </div>
                <div
                  className="col-12 col-md-7 wow animate__fadeInUp"
                  data-wow-delay="0.4s"
                >
                  <p>
                    {" "}
                    <span className="alttext">G2 Realty</span> is a dedicated
                    team of property specialists committed to making the process
                    of selling and managing properties easier and more
                    profitable. The husband-and-wife team, Guru Gill and Jag
                    Gill, began their real estate journey over 8 years ago.
                    Since then, they have expanded their expertise to serve home
                    buyers, home sellers, and investors through comprehensive
                    property management services.
                  </p>
                  <p>
                    At G2 Realty, we take pride in offering personalized,
                    hands-on service tailored to each client’s unique needs.
                    Whether you’re a first-time landlord or a seasoned investor,
                    our end-to-end property management solutions are designed to
                    maximize your returns and minimize your stress.
                  </p>
                  <p>
                    From tenant screening and rent collection to maintenance
                    coordination and legal compliance, we handle every aspect
                    with professionalism and care. Our deep understanding of the
                    local market ensures that your property is competitively
                    priced, well-maintained, and continuously occupied.
                  </p>
                  <p>
                    We believe in building lasting relationships based on trust,
                    transparency and results. With G2 Realty, you can enjoy
                    peace of mind knowing your investment is in expert hands.
                  </p>
                </div>
              </div>

              <div className="row mt-4">
                <div
                  className="col-12 col-md-12 d-md-flex gap-5 justify-content-md-center align-items-center wow animate__fadeInUp"
                  data-wow-delay="1s"
                >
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
                  <p className="text-dark">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="text-primary me-3"
                    />
                    End-to-End Support
                  </p>
                </div>
                <div className="col-12 pt-3 text-center">
                  <a
                    className="btn btn-primary rounded-pill py-3 px-5"
                    href="/services"
                  >
                    More Information
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutCompany;
