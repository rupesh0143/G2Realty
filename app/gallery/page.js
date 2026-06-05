import React from "react";
import PageHeader from "../component/pageheaders/PageHeader";
import QueryBtn from "../component/common/qeurybtn/QueryBtn";
import ImageGallery from "../component/imagegallery/ImageGallery";
import WOWProvider from "../component/common/wow-provider";

function Gallery() {
  return (
    <div>
      <WOWProvider />
      <PageHeader
        pageheading="Gallery"
        prevPageLink="/"
        prevpageName="Home"
        pagename="Gallery"
      />
      <div className="container-fluid blog py-5">
        <div className="container py-5">
          <div
            className="text-center mx-auto pb-5 wow animate__fadeInUp"
            data-wow-delay="0.2s"
            style={{ maxWidth: "800px" }}
          >
            <h4 className="text-primary">Gallery</h4>
            <h1 className="display-4 mb-4">Our Property Portfolio</h1>
          </div>
          <div
            className="row g-4 justify-content-center  wow animate__fadeInUp"
            data-wow-delay="0.4s"
          >
            <ImageGallery />
          </div>
        </div>
      </div>
      <QueryBtn />
    </div>
  );
}

export default Gallery;
