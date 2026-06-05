import React from "react";
import Link from "next/link";

function ConsultBtn() {
  return (
    <div className="container-fluid pb-5 bg-white">
      <div className="container">
        <div className="row">
          <div
            className="col-12 text-center wow fadeInUp"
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

export default ConsultBtn;
