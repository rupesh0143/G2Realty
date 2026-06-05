import React from "react";
import PageHeader from "../component/pageheaders/PageHeader";
import Image from "next/image";
import WOWProvider from "../component/common/wow-provider";

function OurServices() {
  return (
    <div>
      <WOWProvider />
      <PageHeader
        pageheading="Our Services"
        prevPageLink="/"
        prevpageName="Home"
        pagename="Our Services"
      />
      <div className="container-fluid feature bg-light py-5">
        <div className="container py-5">
          <div
            className="text-center mx-auto pb-5 wow animate__fadeInUp"
            data-wow-delay="0.2s"
            style={{ maxWidth: "800px" }}
          >
            <h4 className="text-primary">Our Services</h4>
            <h1 className="display-4 mb-4">
              Complete Real Estate Solutions Under One Roof
            </h1>
            <p className="mb-0">
              We offer a full range of property solutions tailored to your
              needs. Whether you&apos;re buying, renting, selling we’re here to
              help.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="bg-white p-3 rounded-3">
                <Image
                  src="/images/service1.jpg"
                  alt="Property Selling"
                  className="serviceimg"
                  width={385}
                  height={200}
                />
                <h4>🏠 Property Selling Services</h4>
                <ul className="text-dark lh-lg mt-3">
                  <li>Property Listing & Marketing</li>
                  <li>Professional Photography & Virtual Tours</li>
                  <li>Comparative Market Analysis (CMA)</li>
                  <li>Buyer Screening & Negotiation</li>
                  <li>End-to-End Sales Support</li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-white p-3 rounded-3">
                <Image
                  src="/images/service2.jpg"
                  alt="Property Selling"
                  className="serviceimg"
                  width={385}
                  height={200}
                />
                <h4>🏢 Rental & Leasing Services</h4>
                <ul className="text-dark lh-lg mt-3">
                  <li>Tenant Sourcing & Screening</li>
                  <li>Lease Agreement Drafting</li>
                  <li>Property Showings & Inspections</li>
                  <li>Rent Collection & Financial Reporting</li>
                </ul>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-white p-3 rounded-3">
                <Image
                  src="/images/service3.jpg"
                  alt="Property Selling"
                  className="serviceimg"
                  width={385}
                  height={200}
                />
                <h4>🏗️ Property Management</h4>
                <ul className="text-dark lh-lg mt-3">
                  <li>Day-to-Day Maintenance & Repairs</li>
                  <li>Tenant Relations</li>
                  <li>Regular Property Inspections</li>
                  <li>Expense & Income Tracking</li>
                  <li>Vacancy Marketing & Fill Rate Optimization</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="row">
            <div
              className="col-12 text-center wow animate__fadeInUp pt-5"
              data-wow-delay="0.2s"
            >
              <a
                className="btn btn-primary rounded-pill py-3 px-5"
                href="#!"
                data-bs-toggle="modal"
                data-bs-target="#QueryForm"
              >
                Get Free Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurServices;
