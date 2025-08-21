"use client";

const HeroSection = () => {
  return (
    <section className="bg-primary text-white py-5 min-vh-100 d-flex align-items-center position-relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container position-relative">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6">
            <div className="pe-lg-5">
              <span className="badge bg-warning text-dark px-3 py-2 rounded-pill mb-3 fs-6">
                🏠 Trusted Documentation Partner
              </span>

              <h1 className="display-4 fw-bold mb-4 lh-1">
                Property Documentation Made
                <span className="text-warning d-block">Simple & Secure</span>
              </h1>

              <p className="lead mb-4 text-white-50">
                Complete end-to-end real estate documentation services with
                expert legal guidance. From property verification to
                registration - we handle it all digitally.
              </p>

              <div className="row g-3 mb-5">
                <div className="col-md-6">
                  <div className="d-flex align-items-center">
                    <div className="bg-success rounded-circle p-2 me-3">
                      <i className="bi bi-check-lg text-white"></i>
                    </div>
                    <div>
                      <small className="text-white-50 d-block">
                        100% Legal Compliance
                      </small>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex align-items-center">
                    <div className="bg-info rounded-circle p-2 me-3">
                      <i className="bi bi-shield-check text-white"></i>
                    </div>
                    <div>
                      <small className="text-white-50 d-block">
                        Secure & Confidential
                      </small>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex align-items-center">
                    <div className="bg-warning rounded-circle p-2 me-3">
                      <i className="bi bi-clock text-dark"></i>
                    </div>
                    <div>
                      <small className="text-white-50 d-block">
                        Quick Processing
                      </small>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex align-items-center">
                    <div className="bg-danger rounded-circle p-2 me-3">
                      <i className="bi bi-headset text-white"></i>
                    </div>
                    <div>
                      <small className="text-white-50 d-block">
                        24/7 Support
                      </small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column flex-sm-row gap-3">
                <a
                  href="tel:+919789284385"
                  className="btn btn-warning btn-lg px-4 py-3 text-dark fw-semibold"
                >
                  <i className="bi bi-telephone-fill me-2"></i>
                  Call Now: +91 97892 84385
                </a>
                <a
                  href="#services"
                  className="btn btn-outline-light btn-lg px-4 py-3"
                >
                  View Services
                  <i className="bi bi-arrow-down ms-2"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mt-5 mt-lg-0">
            <div className="position-relative">
              <div className="card border-0 shadow-lg">
                <div className="card-body p-4">
                  <div className="text-center mb-4">
                    <div className="bg-primary bg-opacity-10 rounded-circle p-3 d-inline-flex">
                      <i className="bi bi-file-earmark-text text-primary fs-1"></i>
                    </div>
                    <h4 className="text-dark mt-3">Get Free Consultation</h4>
                    <p className="text-muted">
                      Speak with our documentation experts
                    </p>
                  </div>

                  <form className="row g-3">
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Full Name"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="Phone Number"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email Address"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <select className="form-select" required>
                        <option value="">Select Service Required</option>
                        <option value="property-verification">
                          Property Verification
                        </option>
                        <option value="sale-agreement">Sale Agreement</option>
                        <option value="registration">
                          Property Registration
                        </option>
                        <option value="legal-opinion">Legal Opinion</option>
                        <option value="loan-documentation">
                          Loan Documentation
                        </option>
                      </select>
                    </div>
                    <div className="col-12">
                      <textarea
                        className="form-control"
                        rows="3"
                        placeholder="Brief description of your requirement"
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-primary w-100 py-3"
                      >
                        <i className="bi bi-send me-2"></i>
                        Schedule Free Consultation
                      </button>
                    </div>
                  </form>

                  <div className="text-center mt-3">
                    <small className="text-muted">
                      <i className="bi bi-lock me-1"></i>
                      Your information is 100% secure
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
