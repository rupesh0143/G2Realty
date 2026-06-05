import {
  faArrowRight,
  faCalendarDay,
  faDollarSign,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { formatDate } from "../../../lib/dateUtils";

function Deals(props) {
  // Use reflinkListing if provided, otherwise fallback to reflink
  const link = props.reflinkListing || "#";
  // Default showMoreDetails to true for backward compatibility
  const showMoreDetails = props.showMoreDetails !== false;
  
  // Check if link is a valid external URL
  const isExternalLink = link && link !== "#" && (link.startsWith('http://') || link.startsWith('https://'));
  
  return (
    <div className="testimonial-item bg-light rounded">
      <div className="col-12 wow animate__fadeInUp" data-wow-delay="0.3s">
        <div className="blog-item">
          <div className="blog-img">
            <img
              src={`${props.propertyImg}?t=${Date.now()}`}
              className="img-fluid rounded-top w-100"
              alt={props.propertyName}
              style={{ 
                height: '250px', 
                objectFit: 'cover',
                transform: 'none',
                width: '100%'
              }}
              onError={(e) => {
                console.warn('Image not found:', props.propertyImg);
                e.target.src = '/images/properties/g1.jpg';
              }}
            />
            <div className={`blog-categiry py-2 px-4 ${props.propertyStatus}`}>
              <span>{props.propertyStatus}</span>
            </div>
          </div>
          <div className="blog-content p-3">
            <div className="blog-comment d-flex justify-content-between mb-3">
              <div className="small">
                <FontAwesomeIcon
                  icon={faCalendarDay}
                  className="text-primary"
                />
                <span className="ps-1">{formatDate(props.propertyListingDate)}</span>
              </div>
              <div className="small">
                <FontAwesomeIcon icon={faDollarSign} className="text-primary" />
                <span className="ps-1">{props.propertyAmount}</span>
              </div>
            </div>
            <Link
              href={link}
              className="h6 d-inline-block mb-2"
              target={isExternalLink ? "_blank" : "_self"}
              rel={isExternalLink ? "noopener noreferrer" : undefined}
            >
              {props.propertyName}
            </Link>
            <p className="mb-3">{props.propertyAddress}</p>
            {showMoreDetails && (
              <>
                {isExternalLink ? (
                  <Link 
                    href={link} 
                    className="btn p-0" 
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="pe-1">More Details</span>
                    <FontAwesomeIcon icon={faArrowRight} />
                  </Link>
                ) : (
                  <span className="btn p-0 text-muted" style={{ cursor: 'not-allowed' }}>
                    <span className="pe-1">No Link Available</span>
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Deals;
