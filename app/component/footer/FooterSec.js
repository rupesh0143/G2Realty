import React from "react";
import Copywrite from "./Copywrite";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faSlack,
} from "@fortawesome/free-brands-svg-icons";
import {
  faArrowUp,
  faEnvelope,
  faMapMarkerAlt,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import FooterNav from "./FooterNav";
import GoToTopButton from "../common/gototop";

function Footer() {
  return (
    <div>
      <div
        className="container-fluid footer py-3 wow fadeIn"
        data-wow-delay="0.2s"
      >
        <div className="container py-4">
          <div className="row g-5">
            <div className="col-xl-8">
              <div className="row g-4">
                <div className="col-md-6 col-lg-7">
                  <div className="footer-item">
                    <a href="https://g2realty.com.au/" className="p-0">
                      <h3 className="text-white">
                        <FontAwesomeIcon icon={faSlack} className="me-3" />
                        G2Realty
                      </h3>
                    </a>
                    <p className="text-white mb-4">
                      Your trusted partner in smart, stress-free property
                      selling and managing. We deliver expert guidance, local
                      market insights and tailored solutions to help you in
                      selling and managing your properties.
                    </p>
                    <div className="footer-btn d-flex">
                      <Link
                        className="btn btn-md-square rounded-circle me-3"
                        href="https://www.facebook.com/profile.php?id=100052005914353"
                        target="_blank"
                      >
                        <FontAwesomeIcon icon={faFacebookF} />
                        <i className="fab fa-facebook-f"></i>
                      </Link>
                      <Link
                        className="btn btn-md-square rounded-circle me-3"
                        href="https://www.instagram.com/g2realtypty?igsh=MTAxeTZyeW41b2lz&utm_source=qr" target="_blank">
                        <FontAwesomeIcon icon={faInstagram} />
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-lg-5 ps-md-4">
                  <div className="footer-item">
                    <h4 className="text-white my-3 mt-md-0">Useful Links</h4>
                    <FooterNav navName="Home" NavURL="/"></FooterNav>
                    <FooterNav navName="About Us" NavURL="/aboutus"></FooterNav>
                    <FooterNav navName="Our Team" NavURL="/ourteam"></FooterNav>
                    <FooterNav
                      navName="Deals"
                      NavURL="/propertylist"
                    ></FooterNav>
                    <FooterNav navName="Gallery" NavURL="/gallery"></FooterNav>
                    <FooterNav
                      navName="Testimonials"
                      NavURL="/testimonials"
                    ></FooterNav>
                    <FooterNav
                      navName="Contact Us"
                      NavURL="/contact"
                    ></FooterNav>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4">
              <div className="footer-item">
                <h4 className="text-white mb-4">Contact Us</h4>

                <div className="row g-4">
                  <div className="col-lg-12">
                    <div className="d-flex">
                      <div className="btn-xl-square bg-primary text-white rounded p-4 me-4">
                        <i className="fas fa-map-marker-alt "></i>
                        <FontAwesomeIcon
                          icon={faMapMarkerAlt}
                          className="fa-2x"
                        />
                      </div>
                      <div>
                        <h4 className="text-white mb-0">Address</h4>
                        <p className="mb-0">
                          12 Campbell Road,
                          <br />
                          Canning Vale WA 6155
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="d-flex">
                      <div className="btn-xl-square bg-primary text-white rounded p-4 me-4">
                        <FontAwesomeIcon icon={faEnvelope} className="fa-2x" />
                      </div>
                      <div>
                        <p className="mb-0">
                          <Link href="mailto:guru@g2realty.com.au">
                            guru@g2realty.com.au
                          </Link>
                          <br />
                          <Link href="mailto:jag@g2realty.com.au">
                            jag@g2realty.com.au
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="d-flex">
                      <div className="btn-xl-square bg-primary text-white rounded p-4 me-4">
                        <FontAwesomeIcon icon={faPhone} className="fa-2x" />
                      </div>
                      <div>
                        <h4 className="text-white mb-0">Telephone</h4>
                        <p className="mb-0">0414717096 /0430319472</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Copywrite />
      <GoToTopButton />
    </div>
  );
}

export default Footer;
