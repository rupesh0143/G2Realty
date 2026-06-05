import React from "react";
import Image from "next/image";
import QueryBtn from "../component/common/qeurybtn/QueryBtn";
import PageHeader from "../component/pageheaders/PageHeader";
import WOWProvider from "../component/common/wow-provider";

function OurTeams() {
  return (
    <div>
      <WOWProvider />
      <PageHeader
        pageheading="Our Team"
        prevPageLink="/"
        prevpageName="Home"
        pagename="Our Team"
      />
      <div className="container-fluid team py-5">
        <div className="container pb-4">
          <div
            className="text-center mx-auto pb-5 wow animate__fadeInUp"
            data-wow-delay="0.2s"
            style={{ maxWidth: "900px" }}
          >
            <h4 className="text-primary">G2 Realty Team</h4>
            <h1 className="display-4 mb-4">Meet Our Expert Team Members</h1>
          </div>
          <div className="row my-5">
            <div
              className="col-xl-6 wow animate__fadeInUp"
              data-wow-delay="0.2s"
            >
              <div className="border rounded p-4 h-100">
                <div className="row g-4 justify-content-center">
                  <div className="col-12">
                    <Image
                      src="/images/guru.jpeg"
                      width={585}
                      height={600}
                      className="img-fluid rounded w-100"
                      alt="g2realty guru"
                    />
                    <h5 className="mt-3">Guru Gill, Licensee/Principle</h5>
                    <p className="mt-2">
                      With a Master’s degree in Business Management and over six
                      years of hands-on experience in property management and
                      real estate sales, Guru Gill serves as the Director and
                      Licensee of <strong>G2 REALTY</strong>. Her passion lies
                      in connecting people with the right property
                      opportunities—whether it is buying a first home, investing
                      in real estate, or managing assets effectively.
                    </p>
                    <p>
                      Guru brings a strategic mindset, a people-first approach,
                      and deep industry knowledge to deliver tailored,
                      results-driven property solutions. Known for her
                      straightforward and practical approach to problem-solving,
                      she consistently identifies the best path forward and
                      ensures clients feel supported throughout the property
                      journey.
                    </p>
                    <p>
                      Highly respected as a portfolio manager, Guru is praised
                      for her commitment to day-to-day property care, while also
                      focusing on maximising returns and long-term capital
                      growth for her clients.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col-xl-6 wow animate__fadeInUp"
              data-wow-delay="0.4s"
            >
              <div className="border rounded p-4 h-100">
                <div className="row g-4 justify-content-center">
                  <div className="col-12">
                    <Image
                      src="/images/jagdeep.png"
                      width={585}
                      height={600}
                      className="img-fluid rounded w-100"
                      alt="g2realty guru"
                    />
                    <h5 className="mt-3">Jagdeep Singh, Director</h5>
                    <p className="mt-2">
                      With a strong foundation in customer service and a full
                      real estate licence, Jagdeep brings energy, reliability,
                      and excellence to his role in Trust Accounting at G2
                      REALTY. His ability to connect with a diverse range of
                      clients and deliver consistent, high-quality service makes
                      him a valued asset in both property management and rental
                      operations.
                    </p>
                    <p>
                      Jagdeep’s background in sales, combined with his attention
                      to detail and passion for property, ensures every
                      transaction is handled with precision and care. His
                      client-first approach and commitment to service excellence
                      set a high standard across all aspects of the rental
                      process.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <QueryBtn />
        </div>
      </div>
    </div>
  );
}

export default OurTeams;
