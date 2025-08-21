"use client";

import { useState } from "react";

const AboutContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    location: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const stats = [
    {
      number: "5000+",
      label: "Properties Documented",
      icon: "bi-house-check",
    },
    {
      number: "98%",
      label: "Success Rate",
      icon: "bi-graph-up-arrow",
    },
    {
      number: "48hrs",
      label: "Average Processing Time",
      icon: "bi-clock",
    },
    {
      number: "24/7",
      label: "Customer Support",
      icon: "bi-headset",
    },
  ];

  const team = [
    {
      name: "Advocate Rajesh Kumar",
      role: "Senior Legal Advisor",
      experience: "15+ Years",
      specialization: "Property Law",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: "CA Priya Sharma",
      role: "Financial Consultant",
      experience: "12+ Years",
      specialization: "Tax & Compliance",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b2e2d3a5?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: "Advocate Suresh Reddy",
      role: "Registration Expert",
      experience: "10+ Years",
      specialization: "Document Registration",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    },
  ];

  const testimonials = [
    {
      name: "Ramesh Gupta",
      role: "Property Investor",
      rating: 5,
      text: "Excellent service! They handled my property documentation with complete professionalism. Highly recommended for anyone looking for hassle-free property services.",
    },
    {
      name: "Meera Patel",
      role: "First-time Buyer",
      rating: 5,
      text: "Being a first-time property buyer, I was confused about the documentation process. Their team guided me through everything step by step.",
    },
    {
      name: "Karthik Rao",
      role: "Real Estate Developer",
      rating: 5,
      text: "We've been working with them for multiple projects. Their attention to detail and timely delivery is commendable. Great team!",
    },
  ];

  return (
    <div>
      {/* About Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div>
                <span className="badge bg-primary text-white px-3 py-2 rounded-pill mb-3">
                  About PropertyDesk Pro
                </span>
                <h2 className="display-6 fw-bold text-dark mb-4">
                  Your Trusted Partner in Property Documentation
                </h2>
                <p className="lead text-muted mb-4">
                  Established in 2019, PropertyDesk Pro has been revolutionizing
                  the real estate documentation landscape in Bangalore and
                  across Karnataka. We specialize in making complex legal
                  procedures simple and accessible.
                </p>

                <div className="row g-3 mb-4">
                  <div className="col-sm-6">
                    <div className="d-flex align-items-center">
                      <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3">
                        <i className="bi bi-award text-success"></i>
                      </div>
                      <div>
                        <h6 className="mb-0 fw-semibold">
                          Certified Professionals
                        </h6>
                        <small className="text-muted">
                          Licensed advocates & experts
                        </small>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex align-items-center">
                      <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3">
                        <i className="bi bi-shield-lock text-info"></i>
                      </div>
                      <div>
                        <h6 className="mb-0 fw-semibold">Secure Processing</h6>
                        <small className="text-muted">
                          Bank-grade security
                        </small>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <span className="badge bg-light text-dark px-3 py-2">
                    Property Verification
                  </span>
                  <span className="badge bg-light text-dark px-3 py-2">
                    Legal Documentation
                  </span>
                  <span className="badge bg-light text-dark px-3 py-2">
                    Registration Services
                  </span>
                  <span className="badge bg-light text-dark px-3 py-2">
                    Legal Consultation
                  </span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row g-3">
                {stats.map((stat, index) => (
                  <div key={index} className="col-6">
                    <div className="card border-0 text-center p-4 bg-light">
                      <div className="card-body">
                        <i
                          className={`${stat.icon} text-primary fs-1 mb-2`}
                        ></i>
                        <h4 className="fw-bold text-primary mb-1">
                          {stat.number}
                        </h4>
                        <p className="text-muted small mb-0">{stat.label}</p>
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
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center mb-5">
              <h3 className="display-6 fw-bold text-dark mb-3">
                Meet Our Expert Team
              </h3>
              <p className="lead text-muted">
                Our qualified professionals bring years of experience in
                property law and documentation
              </p>
            </div>
          </div>

          <div className="row g-4">
            {team.map((member, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="card border-0 text-center shadow-sm">
                  <div className="card-body p-4">
                    <div
                      className="position-relative mx-auto mb-3"
                      style={{ width: "100px", height: "100px" }}
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        className="rounded-circle w-100 h-100 object-fit-cover"
                      />
                    </div>
                    <h6 className="fw-bold text-dark mb-1">{member.name}</h6>
                    <p className="text-primary fw-semibold mb-1">
                      {member.role}
                    </p>
                    <small className="text-muted d-block mb-2">
                      {member.experience} Experience
                    </small>
                    <span className="badge bg-light text-dark">
                      {member.specialization}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center mb-5">
              <h3 className="display-6 fw-bold text-dark mb-3">
                What Our Clients Say
              </h3>
              <p className="lead text-muted">
                Read testimonials from our satisfied clients across Bangalore
              </p>
            </div>
          </div>

          <div className="row g-4">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="col-lg-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4">
                    <div className="d-flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i
                          key={i}
                          className="bi bi-star-fill text-warning me-1"
                        ></i>
                      ))}
                    </div>
                    <p className="card-text text-muted mb-4">
                      "{testimonial.text}"
                    </p>
                    <div>
                      <h6 className="fw-bold text-dark mb-1">
                        {testimonial.name}
                      </h6>
                      <small className="text-muted">{testimonial.role}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="pe-lg-4">
                <span className="badge bg-warning text-dark px-3 py-2 rounded-pill mb-3">
                  Get In Touch
                </span>
                <h3 className="display-6 fw-bold mb-4">
                  Ready to Start Your Property Documentation Journey?
                </h3>
                <p className="lead text-white-50 mb-4">
                  Contact our experts today for professional property
                  documentation services. We're here to make your property
                  transactions smooth and legally compliant.
                </p>

                <div className="row g-4">
                  <div className="col-sm-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3 mt-1">
                        <i className="bi bi-telephone text-warning"></i>
                      </div>
                      <div>
                        <h6 className="fw-semibold mb-1">Call Us</h6>
                        <p className="text-white-50 mb-0">+91 97892 84385</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3 mt-1">
                        <i className="bi bi-envelope text-warning"></i>
                      </div>
                      <div>
                        <h6 className="fw-semibold mb-1">Email Us</h6>
                        <p className="text-white-50 mb-0">
                          info@propertydeskpro.com
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3 mt-1">
                        <i className="bi bi-geo-alt text-warning"></i>
                      </div>
                      <div>
                        <h6 className="fw-semibold mb-1">Visit Us</h6>
                        <p className="text-white-50 mb-0">
                          Bangalore, Karnataka
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3 mt-1">
                        <i className="bi bi-clock text-warning"></i>
                      </div>
                      <div>
                        <h6 className="fw-semibold mb-1">Working Hours</h6>
                        <p className="text-white-50 mb-0">
                          Mon-Sat: 9 AM - 7 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card border-0">
                <div className="card-body p-4">
                  <h5 className="card-title text-dark fw-bold mb-4">
                    Send Us a Message
                  </h5>
                  <form onSubmit={handleSubmit} className="row g-3">
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <select
                        className="form-select"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Service</option>
                        <option value="property-verification">
                          Property Verification
                        </option>
                        <option value="legal-documentation">
                          Legal Documentation
                        </option>
                        <option value="registration-services">
                          Registration Services
                        </option>
                        <option value="legal-opinion">Legal Opinion</option>
                        <option value="approvals-noc">Approvals & NOC</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control"
                        name="location"
                        placeholder="Property Location"
                        value={formData.location}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        className="form-control"
                        rows="4"
                        name="message"
                        placeholder="Tell us about your requirements..."
                        value={formData.message}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-primary w-100 py-3"
                      >
                        <i className="bi bi-send me-2"></i>
                        Send Message
                      </button>
                    </div>
                  </form>

                  <div className="text-center mt-3">
                    <small className="text-muted">
                      <i className="bi bi-shield-check me-1"></i>
                      We respect your privacy and never share your information
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-4 bg-primary">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <div className="d-flex align-items-center">
                <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3">
                  <i className="bi bi-lightning text-warning fs-5"></i>
                </div>
                <div>
                  <h6 className="text-white fw-bold mb-0">
                    Need Urgent Assistance?
                  </h6>
                  <small className="text-white-50">
                    Our experts are available for emergency consultations
                  </small>
                </div>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end mt-2 mt-lg-0">
              <a
                href="tel:+919789284385"
                className="btn btn-warning text-dark px-4"
              >
                <i className="bi bi-telephone-fill me-2"></i>
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutContactSection;
