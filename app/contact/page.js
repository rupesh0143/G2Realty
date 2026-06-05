import React from "react";
import QueryForm from "../component/common/queryform/QueryForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faMapMarker,
  faMapMarkerAlt,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";
import PageHeader from "../component/pageheaders/PageHeader";
import WOWProvider from "../component/common/wow-provider";

function CopntactUs() {
  return (
    <>
      <WOWProvider />
      <PageHeader
        pageheading="Contact Us"
        prevPageLink="/"
        prevpageName="Home"
        pagename="Contact Us"
      />

      <div className="container-fluid contact bg-light py-5">
        <div className="container pb-4">
          <div
            className="text-center mx-auto pb-5 wow animate__fadeInUp"
            data-wow-delay="0.2s"
            style={{ maxWidth: "800px" }}
          >
            <h4 className="text-primary">Contact Us</h4>
            <h1 className="display-4 mb-4">If you have any query</h1>
          </div>
          <div className="row g-5 justify-content-center">
            <div
              className="col-xl-8 wow animate__fadeInUp"
              data-wow-delay="0.3s"
            >
              <QueryForm />
            </div>
            <div className="col-12">
              <div>
                <div className="row g-4 my-4">
                  <div
                    className="col-md-6 col-lg-4 wow animate__fadeInUp"
                    data-wow-delay="0.2s"
                  >
                    <div className="contact-add-item d-flex gap-2">
                      <div className="contact-icon text-primary mb-4">
                        <FontAwesomeIcon
                          icon={faMapMarkerAlt}
                          className="fa-2x"
                        ></FontAwesomeIcon>
                      </div>
                      <div>
                        <h4>Address</h4>
                        <p className="mb-0">
                          12 Campbell Road, Canning Vale WA 6155
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="col-md-6 col-lg-4 wow animate__fadeInUp"
                    data-wow-delay="0.2s"
                  >
                    <div className="contact-add-item d-flex gap-2">
                      <div className="contact-icon text-primary mb-4">
                        <FontAwesomeIcon
                          icon={faEnvelope}
                          className="fa-2x"
                        ></FontAwesomeIcon>
                      </div>
                      <div>
                        <h4>Mail Us</h4>
                        <p className="mb-0">
                          guru@g2realty.com.au,
                          <br />
                          jag@g2realty.com.au
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="col-md-6 col-lg-4 wow animate__fadeInUp"
                    data-wow-delay="0.2s"
                  >
                    <div className="contact-add-item d-flex gap-2">
                      <div className="contact-icon text-primary mb-4">
                        <FontAwesomeIcon
                          icon={faPhoneAlt}
                          className="fa-2x fa-flip-horizontal"
                        ></FontAwesomeIcon>
                      </div>
                      <div>
                        <h4>Telephone</h4>
                        <p className="mb-0">
                          Guru Gill: 0414717096
                          <br />
                          Jagdeep Singh: 0430319472
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 wow animate__fadeInUp" data-wow-delay="0.2s">
              <div className="rounded">
                <iframe
                  className="rounded w-100"
                  style={{ height: "400px" }}
                  referrerPolicy="no-referrer"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d98243.62278045315!2d115.90113031729149!3d-32.08629926973421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a32960c055cfa99%3A0xe01ffbbbba373b53!2s12%20Campbell%20Rd%2C%20Canning%20Vale%20WA%206155%2C%20Australia!5e0!3m2!1sen!2sin!4v1750217738192!5m2!1sen!2sin"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CopntactUs;
