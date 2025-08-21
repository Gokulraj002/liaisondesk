"use client";
import { useState, useEffect } from "react";

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState("mission");

  const stats = [
    { number: "500+", label: "Happy Clients", icon: "bi-people-fill" },
    { number: "1000+", label: "Properties Documented", icon: "bi-house-fill" },
    { number: "5+", label: "Years Experience", icon: "bi-calendar-check-fill" },
    { number: "24/7", label: "Support Available", icon: "bi-headset" },
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      position: "Founder & CEO",
      image: "/images/team/ceo.jpg",
      description: "Legal expert with 15+ years in property law",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "rajesh@Liaisondesk.com",
      },
    },
    {
      name: "Priya Sharma",
      position: "Head of Operations",
      image: "/images/team/operations.jpg",
      description: "Operations specialist ensuring smooth processes",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "priya@Liaisondesk.com",
      },
    },
    {
      name: "Amit Patel",
      position: "Legal Advisor",
      image: "/images/team/legal.jpg",
      description: "Property law specialist with extensive experience",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "amit@Liaisondesk.com",
      },
    },
    {
      name: "Sneha Reddy",
      position: "Client Relations Manager",
      image: "/images/team/relations.jpg",
      description: "Ensuring exceptional client experience",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "sneha@Liaisondesk.com",
      },
    },
  ];

  const values = [
    {
      icon: "bi-shield-check",
      title: "Trust & Transparency",
      description:
        "We believe in complete transparency in all our dealings and building lasting trust with our clients.",
    },
    {
      icon: "bi-lightning-charge",
      title: "Efficiency",
      description:
        "Our streamlined processes ensure quick turnaround times without compromising on quality.",
    },
    {
      icon: "bi-award",
      title: "Excellence",
      description:
        "We strive for excellence in every document we prepare and every service we provide.",
    },
    {
      icon: "bi-people",
      title: "Client-Centric",
      description:
        "Your needs are at the center of everything we do. We tailor our services to meet your specific requirements.",
    },
  ];

  const timeline = [
    {
      year: "2019",
      title: "Company Founded",
      description:
        "Liaisondesk was established with a vision to simplify property documentation.",
      icon: "bi-rocket-takeoff",
    },
    {
      year: "2020",
      title: "First 100 Clients",
      description:
        "Reached our first milestone of serving 100 satisfied clients across Bangalore.",
      icon: "bi-trophy",
    },
    {
      year: "2021",
      title: "Digital Transformation",
      description:
        "Launched online platform for seamless document tracking and client communication.",
      icon: "bi-laptop",
    },
    {
      year: "2022",
      title: "Expansion",
      description:
        "Extended services to cover entire Karnataka state with multiple office locations.",
      icon: "bi-geo-alt",
    },
    {
      year: "2023",
      title: "Excellence Award",
      description:
        "Received recognition for outstanding service in property documentation sector.",
      icon: "bi-award",
    },
    {
      year: "2024",
      title: "Technology Integration",
      description:
        "Integrated AI and automation to enhance accuracy and reduce processing time.",
      icon: "bi-cpu",
    },
  ];

  return (
    <div className="min-vh-100">
      {/* Hero Section */}
      <section
        className=" text-white py-5 position-relative overflow-hidden py-4"
        style={{ background: "#0A4A84" }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100 bg-gradient"
          style={{
            background:
              "linear-gradient(135deg, rgba(13, 110, 253, 0.8) 0%, rgba(108, 117, 125, 0.8) 100%)",
          }}
        ></div>
        <div className="container position-relative">
          <div className="row align-items-center min-vh-50">
            <div className="col-lg-8">
              <h1 className="display-3 fw-bold mb-4">About Liaisondesk</h1>
              <p className="lead mb-4 fs-4">
                Your trusted partner in property documentation and legal
                services. Simplifying complex paperwork with expertise and
                dedication.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a
                  href="#mission"
                  className="btn btn-light btn-lg fw-semibold text-primary"
                >
                  <i className="bi bi-arrow-down me-2"></i>
                  Learn More
                </a>
                <a
                  href="/contact"
                  className="btn btn-outline-light btn-lg fw-semibold"
                >
                  <i className="bi bi-telephone me-2"></i>
                  Contact Us
                </a>
              </div>
            </div>
            <div className="col-lg-4 text-center">
              <div className="bg-white bg-opacity-10 rounded-4 p-5 backdrop-blur">
                <i className="bi bi-building display-1 text-white mb-3"></i>
                <h3 className="h4 fw-bold mb-3">Since 2019</h3>
                <p className="mb-0 opacity-75">
                  Serving clients with dedication and excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="card border-0 shadow-sm h-100 text-center">
                  <div className="card-body p-4">
                    <div
                      className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                      style={{ width: "80px", height: "80px" }}
                    >
                      <i className={`${stat.icon} text-primary fs-2`}></i>
                    </div>
                    <h3 className="display-6 fw-bold text-primary mb-2">
                      {stat.number}
                    </h3>
                    <p className="text-muted fw-semibold mb-0">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section id="mission" className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold text-dark mb-3">
                  Our Foundation
                </h2>
                <p className="lead text-muted">
                  Built on strong values and clear vision
                </p>
              </div>

              {/* Tab Navigation */}
              <ul className="nav nav-pills nav-fill mb-4" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link fw-semibold py-3 ${
                      activeTab === "mission" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("mission")}
                    type="button"
                  >
                    <i className="bi bi-target me-2"></i>
                    Our Mission
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link fw-semibold py-3 ${
                      activeTab === "vision" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("vision")}
                    type="button"
                  >
                    <i className="bi bi-eye me-2"></i>
                    Our Vision
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link fw-semibold py-3 ${
                      activeTab === "story" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("story")}
                    type="button"
                  >
                    <i className="bi bi-book me-2"></i>
                    Our Story
                  </button>
                </li>
              </ul>

              {/* Tab Content */}
              <div className="tab-content">
                {activeTab === "mission" && (
                  <div className="card border-0 shadow-lg">
                    <div className="card-body p-5">
                      <div className="row align-items-center">
                        <div className="col-lg-8">
                          <h3 className="h4 fw-bold text-primary mb-4">
                            Our Mission
                          </h3>
                          <p className="lead mb-4">
                            To simplify property documentation processes and
                            make legal services accessible, transparent, and
                            efficient for every client.
                          </p>
                          <p className="text-muted">
                            We are committed to transforming the traditionally
                            complex world of property documentation into a
                            streamlined, user-friendly experience. Our mission
                            is to eliminate the stress and confusion often
                            associated with legal paperwork by providing expert
                            guidance, transparent processes, and reliable
                            solutions.
                          </p>
                        </div>
                        <div className="col-lg-4 text-center">
                          <div
                            className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center"
                            style={{ width: "150px", height: "150px" }}
                          >
                            <i className="bi bi-target display-4 text-primary"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "vision" && (
                  <div className="card border-0 shadow-lg">
                    <div className="card-body p-5">
                      <div className="row align-items-center">
                        <div className="col-lg-8">
                          <h3 className="h4 fw-bold text-success mb-4">
                            Our Vision
                          </h3>
                          <p className="lead mb-4">
                            To become India's most trusted and innovative
                            property documentation service provider, setting new
                            standards in the industry.
                          </p>
                          <p className="text-muted">
                            We envision a future where property documentation is
                            no longer a source of anxiety for property owners
                            and buyers. Through continuous innovation,
                            technology adoption, and unwavering commitment to
                            excellence, we aim to lead the transformation of the
                            legal services industry in India.
                          </p>
                        </div>
                        <div className="col-lg-4 text-center">
                          <div
                            className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center"
                            style={{ width: "150px", height: "150px" }}
                          >
                            <i className="bi bi-eye display-4 text-success"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "story" && (
                  <div className="card border-0 shadow-lg">
                    <div className="card-body p-5">
                      <div className="row align-items-center">
                        <div className="col-lg-8">
                          <h3 className="h4 fw-bold text-warning mb-4">
                            Our Story
                          </h3>
                          <p className="lead mb-4">
                            Founded in 2019 with a simple idea: make property
                            documentation accessible to everyone.
                          </p>
                          <p className="text-muted mb-3">
                            Liaisondesk was born from the personal experience of
                            our founder, who faced numerous challenges while
                            purchasing his first property. The complex
                            paperwork, unclear processes, and lack of
                            transparency in traditional legal services inspired
                            him to create a better solution.
                          </p>
                          <p className="text-muted">
                            What started as a small office in Bangalore with
                            just three team members has now grown into a trusted
                            name in property documentation across Karnataka. Our
                            journey has been fueled by the trust our clients
                            place in us and our commitment to continuous
                            improvement.
                          </p>
                        </div>
                        <div className="col-lg-4 text-center">
                          <div
                            className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center"
                            style={{ width: "150px", height: "150px" }}
                          >
                            <i className="bi bi-book display-4 text-warning"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold text-dark mb-3">
                  Our Core Values
                </h2>
                <p className="lead text-muted">
                  The principles that guide everything we do
                </p>
              </div>

              <div className="row g-4">
                {values.map((value, index) => (
                  <div key={index} className="col-lg-6">
                    <div className="card border-0 shadow-sm h-100">
                      <div className="card-body p-4">
                        <div className="d-flex align-items-start">
                          <div
                            className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-4 flex-shrink-0"
                            style={{ width: "60px", height: "60px" }}
                          >
                            <i
                              className={`${value.icon} text-primary fs-4`}
                            ></i>
                          </div>
                          <div>
                            <h4 className="h5 fw-bold mb-3">{value.title}</h4>
                            <p className="text-muted mb-0">
                              {value.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold text-dark mb-3">
                  Our Journey
                </h2>
                <p className="lead text-muted">
                  Key milestones in our growth story
                </p>
              </div>

              <div className="row">
                {timeline.map((item, index) => (
                  <div key={index} className="col-lg-4 col-md-6 mb-4">
                    <div className="card border-0 shadow-sm h-100">
                      <div className="card-body p-4 text-center">
                        <div
                          className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                          style={{ width: "70px", height: "70px" }}
                        >
                          <i className={`${item.icon} text-primary fs-3`}></i>
                        </div>
                        <h3 className="h4 fw-bold text-primary mb-2">
                          {item.year}
                        </h3>
                        <h4 className="h5 fw-bold mb-3">{item.title}</h4>
                        <p className="text-muted mb-0">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      {/* <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">Meet Our Team</h2>
            <p className="lead text-muted">
              The experts behind Liaisondesk's success
            </p>
          </div>

          <div className="row g-4">
            {team.map((member, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="position-relative">
                    <div
                      className="bg-gradient rounded-top d-flex align-items-center justify-content-center"
                      style={{
                        height: "250px",
                        background:
                          "linear-gradient(135deg, #e9ecef 0%, #f8f9fa 100%)",
                      }}
                    >
                      <div
                        className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: "120px", height: "120px" }}
                      >
                        <i
                          className="bi bi-person-fill text-primary"
                          style={{ fontSize: "4rem" }}
                        ></i>
                      </div>
                    </div>
                  </div>
                  <div className="card-body p-4 text-center">
                    <h5 className="fw-bold mb-2">{member.name}</h5>
                    <p className="text-primary fw-semibold mb-3">
                      {member.position}
                    </p>
                    <p className="text-muted small mb-4">
                      {member.description}
                    </p>

                    <div className="d-flex justify-content-center gap-2">
                      <a
                        href={member.social.linkedin}
                        className="btn btn-outline-primary btn-sm rounded-circle"
                        style={{ width: "40px", height: "40px" }}
                      >
                        <i className="bi bi-linkedin"></i>
                      </a>
                      <a
                        href={member.social.twitter}
                        className="btn btn-outline-info btn-sm rounded-circle"
                        style={{ width: "40px", height: "40px" }}
                      >
                        <i className="bi bi-twitter"></i>
                      </a>
                      <a
                        href={`mailto:${member.social.email}`}
                        className="btn btn-outline-success btn-sm rounded-circle"
                        style={{ width: "40px", height: "40px" }}
                      >
                        <i className="bi bi-envelope"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Why Choose Us */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold text-dark mb-3">
                  Why Choose Liaisondesk?
                </h2>
                <p className="lead text-muted">
                  What sets us apart in the industry
                </p>
              </div>

              <div className="row g-4">
                <div className="col-lg-4">
                  <div className="text-center">
                    <div
                      className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                      style={{ width: "100px", height: "100px" }}
                    >
                      <i className="bi bi-check-circle-fill text-success display-5"></i>
                    </div>
                    <h4 className="fw-bold mb-3">Proven Track Record</h4>
                    <p className="text-muted">
                      Over 1000+ successful property documentations with zero
                      legal issues reported.
                    </p>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="text-center">
                    <div
                      className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                      style={{ width: "100px", height: "100px" }}
                    >
                      <i className="bi bi-clock-fill text-info display-5"></i>
                    </div>
                    <h4 className="fw-bold mb-3">Quick Turnaround</h4>
                    <p className="text-muted">
                      Average processing time of 7-10 days, significantly faster
                      than industry standard.
                    </p>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="text-center">
                    <div
                      className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                      style={{ width: "100px", height: "100px" }}
                    >
                      <i className="bi bi-shield-fill-check text-warning display-5"></i>
                    </div>
                    <h4 className="fw-bold mb-3">100% Secure</h4>
                    <p className="text-muted">
                      Advanced security measures to protect your sensitive
                      documents and information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">
              What Our Clients Say
            </h2>
            <p className="lead text-muted">
              Real feedback from satisfied customers
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className="bi bi-star-fill text-warning me-1"
                      ></i>
                    ))}
                  </div>
                  <p className="mb-4">
                    "Liaisondesk made our property purchase so smooth. Their
                    team handled all documentation professionally and kept us
                    informed throughout the process."
                  </p>
                  <div className="d-flex align-items-center">
                    <div
                      className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{ width: "50px", height: "50px" }}
                    >
                      <i className="bi bi-person-fill text-primary"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0">Ramesh Gupta</h6>
                      <small className="text-muted">
                        Property Buyer, Bangalore
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className="bi bi-star-fill text-warning me-1"
                      ></i>
                    ))}
                  </div>
                  <p className="mb-4">
                    "Excellent service! They completed our property registration
                    in just 8 days. Highly recommend Liaisondesk for anyone
                    looking for reliable legal services."
                  </p>
                  <div className="d-flex align-items-center">
                    <div
                      className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{ width: "50px", height: "50px" }}
                    >
                      <i className="bi bi-person-fill text-success"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0">Anita Sharma</h6>
                      <small className="text-muted">
                        Business Owner, Mysore
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className="bi bi-star-fill text-warning me-1"
                      ></i>
                    ))}
                  </div>
                  <p className="mb-4">
                    "Their transparency and regular updates gave us confidence
                    throughout the process. Liaisondesk truly understands client
                    needs."
                  </p>
                  <div className="d-flex align-items-center">
                    <div
                      className="bg-info bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{ width: "50px", height: "50px" }}
                    >
                      <i className="bi bi-person-fill text-info"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0">Vikram Reddy</h6>
                      <small className="text-muted">
                        IT Professional, Hubli
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-dark mb-3">
              Certifications & Recognition
            </h2>
            <p className="lead text-muted">
              Our commitment to excellence is recognized
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            <div className="col-lg-3 col-md-6">
              <div className="card border-0 shadow-sm text-center h-100">
                <div className="card-body p-4">
                  <div
                    className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-award-fill text-warning fs-2"></i>
                  </div>
                  <h5 className="fw-bold mb-2">ISO 9001:2015</h5>
                  <p className="text-muted small">
                    Quality Management Certification
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="card border-0 shadow-sm text-center h-100">
                <div className="card-body p-4">
                  <div
                    className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-shield-check text-success fs-2"></i>
                  </div>
                  <h5 className="fw-bold mb-2">Data Security</h5>
                  <p className="text-muted small">
                    Certified for Data Protection
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="card border-0 shadow-sm text-center h-100">
                <div className="card-body p-4">
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-trophy-fill text-primary fs-2"></i>
                  </div>
                  <h5 className="fw-bold mb-2">Excellence Award</h5>
                  <p className="text-muted small">
                    Legal Services Excellence 2023
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="card border-0 shadow-sm text-center h-100">
                <div className="card-body p-4">
                  <div
                    className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-star-fill text-info fs-2"></i>
                  </div>
                  <h5 className="fw-bold mb-2">Customer Choice</h5>
                  <p className="text-muted small">Top Rated Service Provider</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 bg-secondary text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h2 className="display-6 fw-bold mb-3">
                Ready to Experience the Liaisondesk Difference?
              </h2>
              <p className="lead mb-0 opacity-75">
                Join hundreds of satisfied clients who trust us with their
                property documentation needs.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <div className="d-grid gap-2 d-lg-flex justify-content-lg-end">
                <a
                  href="/contact"
                  className="btn btn-light btn-lg fw-semibold text-dark px-4"
                >
                  <i className="bi bi-envelope me-2"></i>
                  Get Started Today
                </a>
                <a
                  href="tel:+919789284385"
                  className="btn btn-outline-light btn-lg fw-semibold px-4"
                >
                  <i className="bi bi-telephone me-2"></i>
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Info */}
      <section className="py-4 bg-light text-dark">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="d-flex align-items-center">
                <i className="bi bi-building me-3 fs-4"></i>
                <div>
                  <h6 className="fw-bold mb-0">Liaisondesk</h6>
                  <small className="opacity-75">
                    Turning Paperwork into Peace of Mind
                  </small>
                </div>
              </div>
            </div>
            <div className="col-md-6 text-md-end mt-3 mt-md-0 py-4">
              <div className="d-flex justify-content-md-end gap-3">
                <a
                  href="mailto:info@Liaisondesk.com"
                  className="text-dark text-decoration-none"
                >
                  <i className="bi bi-envelope me-1"></i>
                  info@Liaisondesk.com
                </a>
                <a
                  href="tel:+919789284385"
                  className="text-dark text-decoration-none"
                >
                  <i className="bi bi-telephone me-1"></i>
                  +91 97892 84385
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bootstrap Icons CDN */}
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.0/font/bootstrap-icons.min.css"
        rel="stylesheet"
      />
    </div>
  );
};

export default AboutUs;
