import React from "react";

function PageHeader(props) {
  return (
    <div
      className="container-fluid dealsbg wow animage__fadeInUp"
      data-wow-delay="0.2s"
    >
      <div className="container text-center py-5" style={{ maxWidth: "900px" }}>
        <h4
          className="text-white display-4 mb-4 wow animage__fadeInDown"
          data-wow-delay="0.3s"
        >
          {props.pageheading}
        </h4>
        <ol
          className="breadcrumb d-flex justify-content-center mb-0 wow animage__fadeInDown"
          data-wow-delay="0.4s"
        >
          <li className="breadcrumb-item">
            <a href={props.prevPageLink}>{props.prevpageName}</a>
          </li>
          <li className="breadcrumb-item active">{props.pagename}</li>
        </ol>
      </div>
    </div>
  );
}

export default PageHeader;
