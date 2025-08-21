"use client";

import React, { useState, useEffect } from "react";
import "./Header.css";

const Headertop = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", checkMobile);

    // Set initial values
    checkMobile();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <div className={`header-top ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between px-3 py-2">
          <div className="d-flex align-items-center gap-3 mb-2 mb-md-0">
            <div className="d-flex align-items-center contact-item">
              <i className="bi bi-telephone me-2"></i>
              <a
                href="tel:+919876543210"
                className="text-white text-decoration-none"
              >
                +91 9876543210
              </a>
            </div>
            <div className="d-none d-md-flex align-items-center contact-item">
              <span className="vr me-2"></span>
            </div>
            <div className="d-flex align-items-center contact-item">
              <i className="bi bi-envelope me-2"></i>
              <a
                href="mailto:info@liaisondesk.com"
                className="text-white text-decoration-none"
              >
                info@liaisondesk.com
              </a>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3 social-icons">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="bi bi-facebook"></i>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="bi bi-instagram"></i>
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <i className="bi bi-whatsapp"></i>
            </a>
            <a href="#" aria-label="Search">
              <i className="bi bi-search"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Headertop;
