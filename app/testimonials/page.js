import React from "react";
import PageHeader from "../component/pageheaders/PageHeader";
import QueryBtn from "../component/common/qeurybtn/QueryBtn";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import WOWProvider from "../component/common/wow-provider";

function Testimonials() {
  return (
    <div>
      <WOWProvider />
      <PageHeader
        pageheading="Testimonial"
        prevPageLink="/"
        prevpageName="Home"
        pagename="Testimonial"
      />

      <div className="container-fluid testimonial pt-3">
        <div className="container py-5">
          <div
            className="text-center mx-auto pb-4 wow animate__fadeInUp"
            data-wow-delay="0.2s"
            style={{ maxWidth: "1000px" }}
          >
            <h4 className="text-primary">Testimonial</h4>
            <h1 className="display-4 mb-4">What Our Customers are Saying</h1>
            <p className="mb-0">
              Our clients are at the heart of everything we do.
            </p>
          </div>
          <div className="row py-4">
            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay="0.3s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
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
                  Guru’s knowledge of the market is outstanding. The whole
                  settlement process was very smooth and she was always
                  available to help. Highly recommend. Thanks!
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay="0.4s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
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
                  Guru was extremely helpful throughout our purchase. She is
                  genuine and kept us informed at every stage, even after
                  settlement…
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay="0.2s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">Seller of house</h4>
                <p className="mb-3">Piara Waters, WA</p>
                <div className="d-flex text-primary mb-3">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="mb-0">
                  Guru was absolutely phenomenal. Her deep local‑market
                  knowledge and excellent communication made our sale seamless…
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".3s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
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
                  I recently sold my house with Guru Gill and couldn’t be
                  happier. She was professional and kept me informed at every
                  step…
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".4s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">Buyer of apartment</h4>
                <p className="mb-3">Thornlie, WA</p>
                <div className="d-flex text-primary mb-3">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="mb-0">
                  Guru is very professional in her approach.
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".2s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">Buyer of house</h4>
                <p className="mb-3">Byford, WA</p>
                <div className="d-flex text-primary mb-3">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="mb-0">
                  Guru was a pleasure to deal with and made a stressful
                  situation much easier to manage. 🙂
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".3s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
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
                  Guru’s friendly, efficient guidance and strong market
                  knowledge helped us through the whole process…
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".4s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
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
                  Guru Gill made the home‑selling process a breeze. She provided
                  expert advice and steered us in the right direction. Her
                  market knowledge and responsiveness were incredible.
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".2s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">Seller of house</h4>
                <p className="mb-3">Gosnells, WA</p>
                <div className="d-flex text-primary mb-3">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="mb-0">
                  We recommend Guru as a great agent to buy or sell property.
                  She sold our home in a timely manner…
                  <a
                    href="https://www.realestate.com.au/agent/guru-gill-3591140"
                    target="_blank"
                    className="alttext"
                  >
                    Read&nbsp;more…
                  </a>
                </p>
              </div>
            </div>

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".3s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">Buyer of house</h4>
                <p className="mb-3">Gosnells, WA</p>
                <div className="d-flex text-primary mb-3">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="mb-0">
                  A great experience with Guru. We’ll definitely buy another
                  house through her. Five stars!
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".4s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">
                  Buyer of duplex/semi‑detached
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
                  Thank you, Guru, for your great work. Your hard work helped us
                  secure this property. Highly recommended…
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

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".2s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">Seller of house</h4>
                <p className="mb-3">Camillo, WA</p>
                <div className="d-flex text-primary mb-3">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="mb-0">
                  Professional and personable. Guru provided timely responses
                  and handled a challenging sale with skill and expertise.
                  <a
                    href="https://www.realestate.com.au/agent/guru-gill-3591140"
                    target="_blank"
                    className="alttext"
                  >
                    Read&nbsp;more…
                  </a>
                </p>
              </div>
            </div>

            <div
              className="col-12 mb-3 wow animate__fadeInUp"
              data-wow-delay=".3s"
            >
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">Buyer of house</h4>
                <p className="mb-3">Seville Grove, WA</p>
                <div className="d-flex text-primary mb-3">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="mb-0">
                  Guru was very accommodating. She answered all our queries and
                  offered options.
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

            <div className="col-12 wow animate__fadeInUp" data-wow-delay=".4s">
              <div className="d-flex flex-column my-auto text-start p-4 bg-light shadow-sm rounded-3 h-100">
                <h4 className="text-dark mb-0">Buyer of house</h4>
                <p className="mb-3">Byford, WA</p>
                <div className="d-flex text-primary mb-3">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <p className="mb-0">
                  Very helpful and understanding.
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
      </div>
      <QueryBtn />
    </div>
  );
}

export default Testimonials;
