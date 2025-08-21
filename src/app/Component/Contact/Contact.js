"use client";
import { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 2000);
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-3">Contact Us</h1>
              <p className="lead mb-0">
                Ready to simplify your property documentation? Get in touch with
                our expert team today.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <div className="bg-white bg-opacity-10 rounded-3 p-4 backdrop-blur">
                <h5 className="fw-bold mb-3">Quick Contact</h5>
                <div className="d-flex align-items-center mb-2">
                  <i className="bi bi-telephone-fill me-2"></i>
                  <span>+91 97892 84385</span>
                </div>
                <div className="d-flex align-items-center">
                  <i className="bi bi-envelope-fill me-2"></i>
                  <span>info@Liaisondesk.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Contact Form */}
            <div className="col-lg-8">
              <div className="card shadow-lg border-0 h-100">
                <div className="card-body p-5">
                  <h2 className="h3 fw-bold text-dark mb-4">
                    Send us a Message
                  </h2>

                  {submitted && (
                    <div
                      className="alert alert-success alert-dismissible fade show"
                      role="alert"
                    >
                      <i className="bi bi-check-circle-fill me-2"></i>
                      <strong>Thank you!</strong> Your message has been sent
                      successfully. We'll get back to you soon.
                      <button
                        type="button"
                        className="btn-close"
                        onClick={() => setSubmitted(false)}
                      ></button>
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label
                          htmlFor="name"
                          className="form-label fw-semibold"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="col-md-6">
                        <label
                          htmlFor="email"
                          className="form-label fw-semibold"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          className="form-control form-control-lg"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="col-md-6">
                        <label
                          htmlFor="phone"
                          className="form-label fw-semibold"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          className="form-control form-control-lg"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>

                      <div className="col-md-6">
                        <label
                          htmlFor="subject"
                          className="form-label fw-semibold"
                        >
                          Subject *
                        </label>
                        <select
                          className="form-select form-select-lg"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select a subject</option>
                          <option value="property-documentation">
                            Property Documentation
                          </option>
                          <option value="legal-consultation">
                            Legal Consultation
                          </option>
                          <option value="title-verification">
                            Title Verification
                          </option>
                          <option value="registration-services">
                            Registration Services
                          </option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label
                          htmlFor="message"
                          className="form-label fw-semibold"
                        >
                          Message *
                        </label>
                        <textarea
                          className="form-control form-control-lg"
                          id="message"
                          name="message"
                          rows="5"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          placeholder="Tell us about your property documentation needs..."
                        ></textarea>
                      </div>

                      <div className="col-12 pt-4 d-block text-center">
                        <button
                          type="submit"
                          className="btn btn-primary w-50  px-5 py-3 fw-semibold text-uppercase letter-spacing-1"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                              ></span>
                              Sending...
                            </>
                          ) : (
                            <>
                              <i className="bi bi-send me-2"></i>
                              Send Message
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="col-lg-4">
              <div className="row g-4">
                {/* Contact Details Card */}
                <div className="col-12">
                  <div className="card shadow border-0 h-100">
                    <div className="card-body p-4">
                      <h3 className="h5 fw-bold text-primary mb-4">
                        <i className="bi bi-geo-alt-fill me-2"></i>
                        Contact Information
                      </h3>

                      <div className="mb-4">
                        <h6 className="fw-semibold text-dark mb-2">Phone</h6>
                        <a
                          href="tel:+919789284385"
                          className="text-decoration-none text-dark"
                        >
                          <i className="bi bi-telephone text-primary me-2"></i>
                          +91 97892 84385
                        </a>
                      </div>

                      <div className="mb-4">
                        <h6 className="fw-semibold text-dark mb-2">Email</h6>
                        <a
                          href="mailto:info@Liaisondesk.com"
                          className="text-decoration-none text-dark"
                        >
                          <i className="bi bi-envelope text-primary me-2"></i>
                          info@Liaisondesk.com
                        </a>
                      </div>

                      <div className="mb-4">
                        <h6 className="fw-semibold text-dark mb-2">Address</h6>
                        <p className="text-muted mb-0">
                          <i className="bi bi-building text-primary me-2"></i>
                          123 Business District
                          <br />
                          Bangalore, Karnataka 560001
                          <br />
                          India
                        </p>
                      </div>

                      <div>
                        <h6 className="fw-semibold text-dark mb-2">
                          Business Hours
                        </h6>
                        <p className="text-muted mb-0">
                          <i className="bi bi-clock text-primary me-2"></i>
                          Monday - Saturday: 9:00 AM - 6:00 PM
                          <br />
                          Sunday: Closed
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Services Card */}
                <div className="col-12">
                  <div className="card shadow border-0 h-100">
                    <div className="card-body p-4">
                      <h3 className="h5 fw-bold text-primary mb-4">
                        <i className="bi bi-briefcase-fill me-2"></i>
                        Our Services
                      </h3>

                      <ul className="list-unstyled">
                        <li className="mb-2">
                          <i className="bi bi-check-circle text-success me-2"></i>
                          Property Documentation
                        </li>
                        <li className="mb-2">
                          <i className="bi bi-check-circle text-success me-2"></i>
                          Title Verification
                        </li>
                        <li className="mb-2">
                          <i className="bi bi-check-circle text-success me-2"></i>
                          Legal Consultation
                        </li>
                        <li className="mb-2">
                          <i className="bi bi-check-circle text-success me-2"></i>
                          Registration Services
                        </li>
                        <li className="mb-0">
                          <i className="bi bi-check-circle text-success me-2"></i>
                          Due Diligence Reports
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* CTA Card */}
                {/* <div className="col-12">
                  <div
                    className="card bg-gradient text-white border-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #0d6efd 0%, #0b5ed7 100%)",
                    }}
                  >
                    <div className="card-body p-4 text-center">
                      <h5 className="fw-bold mb-3">Need Immediate Help?</h5>
                      <p className="mb-3 opacity-75">
                        Our experts are standing by to assist you with your
                        property documentation needs.
                      </p>
                      <a
                        href="tel:+919789284385"
                        className="btn btn-light btn-lg fw-semibold text-primary"
                      >
                        <i className="bi bi-telephone-fill me-2"></i>
                        Call Now
                      </a>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="text-center mb-5">
                <h2 className="h3 fw-bold text-dark mb-3">Find Us</h2>
                <p className="text-muted">
                  Visit our office for in-person consultations
                </p>
              </div>

              <div className="card shadow border-0">
                <div className="card-body p-0">
                  <div className="ratio ratio-21x9">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.56865793906!2d77.46612683671875!3d12.953945800000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1692123456789!5m2!1sen!2sin"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Office Location"
                      className="rounded"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="text-center mb-5">
                <h2 className="h3 fw-bold text-dark mb-3">
                  Frequently Asked Questions
                </h2>
                <p className="text-muted">Quick answers to common questions</p>
              </div>

              <div className="accordion accordion-flush" id="faqAccordion">
                <div className="accordion-item border-0 shadow-sm mb-3 rounded">
                  <h3 className="accordion-header" id="faq1">
                    <button
                      className="accordion-button fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapse1"
                    >
                      How long does property documentation take?
                    </button>
                  </h3>
                  <div
                    id="collapse1"
                    className="accordion-collapse collapse show"
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body text-muted">
                      Typically, property documentation takes 7-15 business days
                      depending on the complexity of the case and government
                      processing times.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 shadow-sm mb-3 rounded">
                  <h3 className="accordion-header" id="faq2">
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapse2"
                    >
                      What documents do I need to bring?
                    </button>
                  </h3>
                  <div
                    id="collapse2"
                    className="accordion-collapse collapse"
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body text-muted">
                      You'll need property title documents, identity proof,
                      address proof, and any existing agreements. We'll provide
                      a complete checklist after initial consultation.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 shadow-sm mb-3 rounded">
                  <h3 className="accordion-header" id="faq3">
                    <button
                      className="accordion-button collapsed fw-semibold"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapse3"
                    >
                      Do you handle commercial properties?
                    </button>
                  </h3>
                  <div
                    id="collapse3"
                    className="accordion-collapse collapse"
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body text-muted">
                      Yes, we handle both residential and commercial property
                      documentation, including offices, retail spaces, and
                      industrial properties.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center">
                <div className="card-body p-4">
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-telephone-fill text-primary fs-3"></i>
                  </div>
                  <h5 className="fw-bold mb-3">Call Us</h5>
                  <p className="text-muted mb-3">
                    Speak directly with our experts
                  </p>
                  <a
                    href="tel:+919789284385"
                    className="btn btn-outline-primary fw-semibold"
                  >
                    +91 97892 84385
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center">
                <div className="card-body p-4">
                  <div
                    className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-envelope-fill text-success fs-3"></i>
                  </div>
                  <h5 className="fw-bold mb-3">Email Us</h5>
                  <p className="text-muted mb-3">
                    Send us your queries anytime
                  </p>
                  <a
                    href="mailto:info@Liaisondesk.com"
                    className="btn btn-outline-success fw-semibold"
                  >
                    info@Liaisondesk.com
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center">
                <div className="card-body p-4">
                  <div
                    className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <i className="bi bi-geo-alt-fill text-warning fs-3"></i>
                  </div>
                  <h5 className="fw-bold mb-3">Visit Us</h5>
                  <p className="text-muted mb-3">Meet us at our office</p>
                  <button className="btn btn-outline-warning fw-semibold">
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h2 className="h3 fw-bold mb-3">Ready to Get Started?</h2>
              <p className="lead mb-0 opacity-75">
                Let us handle your property documentation while you focus on
                what matters most.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <a
                href="tel:+919789284385"
                className="btn btn-light btn-lg fw-semibold text-dark px-4"
              >
                <i className="bi bi-telephone-fill me-2"></i>
                Get Free Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bootstrap Icons CDN - Add to your layout or _document.js */}
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.0/font/bootstrap-icons.min.css"
        rel="stylesheet"
      />
    </div>
  );
};

export default ContactUs;
