import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopyright } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import React from "react";

function Copywrite() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="container-fluid copyright py-4">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-12 text-center mb-md-0">
            <small className="text-body">
              <Link href="https://g2realty.com.au/" className="text-white">
                <FontAwesomeIcon
                  icon={faCopyright}
                  className="text-light me-2"
                />
                {currentYear}
                <span> G2Realty</span>
              </Link>
              , All right reserved.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Copywrite;
