"use client";

import React, { useEffect, useState } from "react";
import Headertop from "./Headertop";
import "./Header.css";
import Link from "next/link";
import "animate.css";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [activeMenu, setActiveMenu] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");

    // Sticky header functionality
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };

    // Check if mobile on initial load and resize
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", checkMobile);

    // Set initial values
    checkMobile();
    setActiveMenu(window.location.pathname);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const menuData = [
    {
      title: "BBMP SERVICES",
      subcategories: [
        { label: "Khata Registration", link: "/bbmp/khata-registration" },
        { label: "Khata Transfer", link: "/bbmp/khata-transfer" },
        { label: "Khata Amalgamation", link: "/bbmp/khata-amalgamation" },
        { label: "Khata Bifurcation", link: "/bbmp/khata-bifurcation" },
        {
          label: "Khata Extract & Certificate",
          link: "/bbmp/khata-extract-certificate",
        },
        {
          label: "BBMP Building Plan Approval",
          link: "/bbmp/building-plan-approval",
        },
        { label: "BBMP Tax Payments", link: "/bbmp/tax-payments" },
      ],
    },
    {
      title: "SUB REGISTRAR SERVICES",
      subcategories: [
        {
          label: "Sale Deed Registration",
          link: "/sub-registrar/sale-deed-registration",
        },
        {
          label: "Sale Agreement Registration",
          link: "/sub-registrar/sale-agreement-registration",
        },
        {
          label: "Power Of Attorney Registration",
          link: "/sub-registrar/power-of-attorney",
        },
        { label: "Gift Deed Registration", link: "/sub-registrar/gift-deed" },
        {
          label: "Partition Deed Registration",
          link: "/sub-registrar/partition-deed",
        },
        {
          label: "Release Deed Registration",
          link: "/sub-registrar/release-deed",
        },
        {
          label: "Exchange Deed Registration",
          link: "/sub-registrar/exchange-deed",
        },
        {
          label: "Cancellation Deed Registration",
          link: "/sub-registrar/cancellation-deed",
        },
        { label: "Certified Copies", link: "/sub-registrar/certified-copies" },
        {
          label: "Encumbrance Certificate",
          link: "/sub-registrar/encumbrance-certificate",
        },
      ],
    },
    {
      title: "TALUK OFFICE SERVICES",
      subcategories: [
        { label: "RTC", link: "/taluk/rtc" },
        { label: "Mutation Register Copies", link: "/taluk/mutation-register" },
        { label: "Land Survey", link: "/taluk/land-survey" },
        {
          label: "Property Survey Documents",
          link: "/taluk/property-survey-documents",
        },
        { label: "Land Conversion", link: "/taluk/land-conversion" },
        { label: "Family Tree", link: "/taluk/family-tree" },
        { label: "Layout Approval", link: "/taluk/layout-approval" },
        { label: "Land Podi", link: "/taluk/land-podi" },
        { label: "11E Sketch", link: "/taluk/11e-sketch" },
      ],
    },
    {
      title: "AC&DC OFFICE",
      subcategories: [
        { label: "Ac&dc Office", link: "/ac-office/ac&dc-office" },
      ],
    },
    {
      title: "GRAM PANCHAYAT",
      subcategories: [
        {
          label: "Gram Panchayat Khata Registration",
          link: "/gram-panchayat/khata-registration",
        },
        {
          label: "Gram Panchayat Khata Transfer",
          link: "/gram-panchayat/khata-transfer",
        },
        {
          label: "Gram Panchayat Khata Amalgamation",
          link: "/gram-panchayat/khata-amalgamation",
        },
        {
          label: "Gram Panchayat Khata Bifurcation",
          link: "/gram-panchayat/khata-befurcation",
        },
        {
          label: "Gram Panchayat Khata Extract & Certificate",
          link: "/gram-panchayat/khata-extract-certificate",
        },
        {
          label: "Gram Panchayat Building Plan Approval",
          link: "/gram-panchayat/building-plan-approval",
        },
        {
          label: "Gram Panchayat Tax Payments",
          link: "/gram-panchayat/tax-payments",
        },
      ],
    },
    {
      title: "AGREEMENTS & DRAFTS",
      subcategories: [
        { label: "Rental Agreement", link: "/agreements/rental-agreement" },
        { label: "Lease Agreement", link: "/agreements/lease-agreement" },
        {
          label: "Construction Agreement",
          link: "/agreements/construction-agreement",
        },
        { label: "M.O.U Agreement", link: "/agreements/mou-agreement" },
        {
          label: "Material Transfer Agreement",
          link: "/agreements/material-transfer-agreement",
        },
        { label: "Vendor Agreement", link: "/agreements/vendor-agreement" },
        {
          label: "Joint Development Agreement",
          link: "/agreements/joint-development-agreement",
        },
      ],
    },
  ];

  const closeDropdown = () => {
    // Close all Bootstrap dropdowns
    document.querySelectorAll(".dropdown-menu.show").forEach((menu) => {
      menu.classList.remove("show");
    });

    // Close navbar on mobile after selection
    const navbarCollapse = document.getElementById("mainNavbar");
    if (navbarCollapse && navbarCollapse.classList.contains("show")) {
      // Use Bootstrap's collapse method to properly close the navbar
      const bsCollapse = new window.bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  };

  return (
    <>
      <Headertop />
      <nav
        className={`navbar navbar-expand-xl bg-light border-bottom main-navbar ${
          isSticky ? "sticky-top shadow-sm" : ""
        }`}
      >
        <div className="container">
          <Link
            className="navbar-brand d-flex align-items-center"
            href="/"
            onClick={() => setActiveMenu("/")}
          >
            <img src="/logo2.png" alt="Logo" className="me-2 logo-img" />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fw-bold">
              <li className="nav-item">
                <Link
                  className={`nav-link mx-2 ${
                    activeMenu === "/" ? "active text-primary" : ""
                  }`}
                  href="/"
                  onClick={() => {
                    setActiveMenu("/");
                    closeDropdown();
                  }}
                >
                  HOME
                </Link>
              </li>

              {menuData.map((menu, index) =>
                Array.isArray(menu.subcategories) ? (
                  <li key={index} className="nav-item dropdown">
                    <a
                      className={`nav-link dropdown-toggle mx-2 ${
                        activeMenu.startsWith(
                          menu.subcategories[0].link.split("/")[1]
                        )
                          ? "active text-primary"
                          : ""
                      }`}
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      {menu.title}
                    </a>
                    <ul
                      className={`dropdown-menu animate__animated animate__fadeIn shadow-sm ${
                        menu.title === "AGREEMENTS & DRAFTS" && !isMobile
                          ? "custom-dropdown-left"
                          : ""
                      }`}
                    >
                      {menu.subcategories.map((sub, subIndex) => (
                        <li key={subIndex}>
                          <Link
                            className={`dropdown-item ${
                              activeMenu === sub.link ? "active" : ""
                            }`}
                            href={sub.link}
                            onClick={() => {
                              setActiveMenu(sub.link);
                              closeDropdown();
                            }}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={index} className="nav-item">
                    <Link
                      className={`nav-link mx-2 ${
                        activeMenu === menu.link ? "active text-primary" : ""
                      }`}
                      href={menu.link}
                      onClick={() => {
                        setActiveMenu(menu.link);
                        closeDropdown();
                      }}
                    >
                      {menu.title}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
