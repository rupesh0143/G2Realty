import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { url } from "inspector";
import React from "react";

function FooterNav(props) {
  return (
    <a href={props.NavURL} className="mb-2">
      <FontAwesomeIcon icon={faAngleRight} className="me-2" />
      {props.navName}
    </a>
  );
}

export default FooterNav;
