// src/app/Component/Header/Footer.js
"use client";

import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer
      className="footer bg-dark text-light"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="footer-top py-5">
        <div className="container">
          <div className="row gy-4">
            {/* About */}
            <div className="col-lg-4 col-md-6">
              <h5
                className="text-primary mb-4 border-bottom pb-2"
                style={{ fontWeight: 600 }}
              >
                About Liaisondesk
              </h5>
              <p className="small-text text-white">
                A Bangalore-based startup offering an online documentation
                service platform for real estate properties. Launched in 2019,
                we simplify property-related legal work through digital
                solutions across Bangalore.
              </p>
              <div className="mt-3">
                <Link
                  href="/about"
                  className="btn btn-sm btn-outline-light px-3"
                  style={{ borderRadius: "20px" }}
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">
              <h5
                className="text-primary mb-4 border-bottom pb-2"
                style={{ fontWeight: 600 }}
              >
                Quick Links
              </h5>
              <ul className="list-unstyled footer-links mb-0">
                <li className="mb-2">
                  <Link
                    href="/about"
                    className="text-decoration-none text-white small-text"
                  >
                    About Us
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/contact"
                    className="text-decoration-none text-white small-text"
                  >
                    Contact Us
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/terms"
                    className="text-decoration-none text-white small-text"
                  >
                    Terms & Conditions
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/refund"
                    className="text-decoration-none text-white small-text"
                  >
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-decoration-none text-white small-text"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="col-lg-3 col-md-6">
              <h5
                className="text-primary mb-4 border-bottom pb-2"
                style={{ fontWeight: 600 }}
              >
                Our Services
              </h5>
              <ul className="list-unstyled footer-links mb-0">
                <li className="mb-2">
                  <Link
                    href="/bbmp/khata-registration"
                    className="text-decoration-none text-white small-text"
                  >
                    BBMP Khata Services
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/sub-registrar/sale-deed-registration"
                    className="text-decoration-none text-white small-text"
                  >
                    Sale Deed Registration
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/taluk/rtc"
                    className="text-decoration-none text-white small-text"
                  >
                    RTC & Mutation
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/agreements/rental-agreement"
                    className="text-decoration-none text-white small-text"
                  >
                    Rental Agreements
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gram-panchayat/khata-registration"
                    className="text-decoration-none text-white small-text"
                  >
                    Gram Panchayat Services
                  </Link>
                </li>
              </ul>
            </div>

            {/* Location & Social */}
            <div className="col-lg-3 col-md-6">
              <h5
                className="text-primary mb-4 border-bottom pb-2"
                style={{ fontWeight: 600 }}
              >
                Find Us
              </h5>

              {/* Google Map */}
              <div
                className="rounded overflow-hidden shadow-sm mb-4"
                style={{ height: "150px" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.222066890386!2d77.58585687594335!3d12.93975011567356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae154bff40915d%3A0xe5c42e9b13e0c74!2sAGB%20layout!5e0!3m2!1sen!2sin!4v1623155985175!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Liaisondesk Office Location"
                ></iframe>
              </div>

              {/* Social Icons */}
              <h6 className="text-white mb-3">Follow Us</h6>
              <div className="social-icons d-flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-light fs-5"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-light fs-5"
                >
                  <i className="bi bi-instagram"></i>
                </a>
                <a
                  href="https://wa.me/9197892844385"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="text-light fs-5"
                >
                  <i className="bi bi-whatsapp"></i>
                </a>
                <a
                  href="https://linkedin.com/company/Liaisondesk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-light fs-5"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div
        className="footer-bottom text-center py-3"
        style={{ backgroundColor: "#1a1a1a", borderTop: "1px solid #333" }}
      >
        <div className="container">
          <small className="text-white">
            © {new Date().getFullYear()}{" "}
            <span className="text-primary fw-bold">Liaisondesk</span>. All
            rights reserved. Designed & Developed by{" "}
            <strong className="text-primary">A2ZSMS Services</strong>
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
