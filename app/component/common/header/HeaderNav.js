'use client'
import React, { useEffect } from "react";
import {
  faBars,
  faCommentDots,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function HeaderNav() {
  const pathname = usePathname();

  // Close mobile menu on page load and route change
  useEffect(() => {
    const closeMobileMenu = () => {
      const navbarCollapse = document.getElementById('navbarCollapse');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        // Use Bootstrap's collapse method to close the menu
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: false
        });
        bsCollapse.hide();
      }
    };

    // Close menu when component mounts (page load)
    closeMobileMenu();

    // Close menu when pathname changes (navigation)
    closeMobileMenu();
  }, [pathname]);

  // Handle navigation link click to close mobile menu
  const handleNavLinkClick = () => {
    const navbarCollapse = document.getElementById('navbarCollapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
        toggle: false
      });
      bsCollapse.hide();
    }
  };

  return (
    <div className="container-fluid nav-bar px-0 px-lg-4 py-lg-0 border-bottom">
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light">
          <Link href="/" className="navbar-brand p-0">
            <Image
              src="/images/logo.png"
              alt="G2Realty logo"
              className="mainlogo"
              width={280}
              height={78}
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span>
              <FontAwesomeIcon icon={faBars} />
            </span>
          </button>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav mx-0 mx-lg-auto">
              <Link
                href="/"
                className={`nav-item nav-link ${
                  pathname === "/" ? "active" : ""
                }`}
                onClick={handleNavLinkClick}
              >
                Home
              </Link>
              <Link
                href="/aboutus"
                className={`nav-item nav-link ${
                  pathname === "/aboutus" ? "active" : ""
                }`}
                onClick={handleNavLinkClick}
              >
                About Us
              </Link>
              <Link
                href="/services"
                className={`nav-item nav-link ${
                  pathname === "/services" ? "active" : ""
                }`}
                onClick={handleNavLinkClick}
              >
                Services
              </Link>
              <Link
                href="/ourteam"
                className={`nav-item nav-link ${
                  pathname === "/ourteam" ? "active" : ""
                }`}
                onClick={handleNavLinkClick}
              >
                Our Team
              </Link>
              <Link
                href="/propertylist"
                className={`nav-item nav-link ${
                  pathname === "/propertylist" ? "active" : ""
                }`}
                onClick={handleNavLinkClick}
              >
                Deals
              </Link>
              <Link
                href="/contact"
                className={`nav-item nav-link ${
                  pathname === "/contact" ? "active" : ""
                }`}
                onClick={handleNavLinkClick}
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="d-none d-xl-flex ">
            <Link
              href="/contact"
              className="btn headericonbg rounded-circle position-relative wow tada"
              data-wow-delay=".9s"
            >
              <FontAwesomeIcon
                icon={faPhoneAlt}
                className="fa-2x flex-1 fa-flip-horizontal"
              />
              <div
                className="position-absolute"
                style={{ top: " 7px", right: "12px" }}
              >
                <span>
                  <i className="fa fa-comment-dots "></i>
                  <FontAwesomeIcon
                    icon={faCommentDots}
                    className="text-secondary"
                  />
                </span>
              </div>
            </Link>
            <div className="d-innline-flex ms-3 align-self-center">
              <Link href="tel:0414717096">
                <span className="text-dark">Guru Gill: 0414717096</span>
              </Link>{" "}
              <br />
              <Link href="tel:0430319472">
                <span className="text-dark">Jagdeep Singh: 0430319472</span>
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default HeaderNav;
