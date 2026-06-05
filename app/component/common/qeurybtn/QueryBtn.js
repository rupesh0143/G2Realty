import Link from "next/link";
import React from "react";

function QueryBtn() {
  return (
    <div className="container-fluid pb-5 mb-5 bg-white">
      <div className="container">
        <div className="row">
          <div
            className="col-12 text-center wow animate__fadeInUp"
            data-wow-delay="0.2s"
          >
            <Link
              className="btn btn-primary rounded-pill py-3 px-5"
              href="#!"
              data-bs-toggle="modal"
              data-bs-target="#QueryForm"
            >
              Get Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QueryBtn;
