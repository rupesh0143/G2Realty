import Link from "next/link";
import React from "react";
import QueryForm from "../queryform/QueryForm";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram } from "@fortawesome/free-brands-svg-icons";

function HeaderTop() {
  return (
    <div>
      <div className="container-fluid topbar px-0 px-lg-4 darkbluebg py-2 d-none d-lg-block">
        <div className="container">
          <div className="row gx-0 align-items-center">
            <div className="col-lg-8 text-center text-lg-start mb-lg-0">
              <div className="d-flex flex-wrap">
                <div className="ps-3">
                  <Link
                    href="mailto:guru@g2realty.com.au,"
                    className="text-white small"
                  >
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="text-white me-2"
                    />
                    guru@g2realty.com.au,
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-4 text-center text-lg-end">
              <div className="d-flex justify-content-end align-items-center">
                <div className="d-flex">
                  <Link
                    className="btn p-0 text-white  me-3"
                    href="https://www.facebook.com/profile.php?id=100052005914353"
                    target="_blank"
                  >
                    <FontAwesomeIcon icon={faFacebookF} />
                  </Link>

                  <Link
                    className="btn p-0 text-white  me-3"
                    href="https://www.instagram.com/g2realtypty?igsh=MTAxeTZyeW41b2lz&utm_source=qr"
                    target="_blank"
                  >
                    <FontAwesomeIcon icon={faInstagram} />
                  </Link>
                </div>
                <button
                  type="button"
                  className="btn btn-primary rounded-pill py-2 px-4 ms-3 flex-shrink-0"
                  data-bs-toggle="modal"
                  data-bs-target="#QueryForm"
                >
                  Get a Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Modal Search Start --> */}
      <div
        className="modal fade"
        id="QueryForm"
        tabIndex="-1"
        role="dialog"
        aria-labelledby="QueryFormLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="QueryFormLabel">
                Get a Free Quote
              </h5>
              <button
                type="button"
                className="bg-primary btn text-white ms-auto fs-5"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                &times;
              </button>
            </div>
            <div className="modal-body bg-light">
              <QueryForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeaderTop;
