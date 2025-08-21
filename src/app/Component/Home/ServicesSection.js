"use client";

const ServicesSection = () => {
  const services = [
    {
      icon: "bi-search",
      title: "Property Due Diligence",
      description:
        "Comprehensive property verification and title search services to ensure clear ownership.",
      features: [
        "Title Verification",
        "Legal Status Check",
        "Encumbrance Certificate",
        "Survey Settlement",
      ],
      price: "Starting from ₹5,000",
      color: "primary",
    },
    {
      icon: "bi-file-earmark-check",
      title: "Legal Documentation",
      description:
        "Professional drafting and review of all property-related legal documents.",
      features: [
        "Sale Agreement",
        "Power of Attorney",
        "Gift Deed",
        "Will & Testament",
      ],
      price: "Starting from ₹3,000",
      color: "success",
    },
    {
      icon: "bi-bank",
      title: "Registration Services",
      description:
        "Complete property registration assistance with government authorities.",
      features: [
        "Document Registration",
        "Stamp Duty Calculation",
        "Sub-Registrar Liaison",
        "NOC Procurement",
      ],
      price: "Starting from ₹8,000",
      color: "warning",
    },
    {
      icon: "bi-shield-check",
      title: "Legal Opinion",
      description:
        "Expert legal advice from qualified advocates for property transactions.",
      features: [
        "Legal Risk Assessment",
        "Title Opinion",
        "Compliance Check",
        "Advisory Services",
      ],
      price: "Starting from ₹4,000",
      color: "info",
    },
    {
      icon: "bi-building",
      title: "Approvals & NOCs",
      description:
        "Assistance with obtaining necessary approvals and clearances for properties.",
      features: [
        "BBMP Approvals",
        "RERA Compliance",
        "Environmental NOC",
        "Fire Safety",
      ],
      price: "Starting from ₹6,000",
      color: "danger",
    },
    {
      icon: "bi-graph-up",
      title: "Property Valuation",
      description:
        "Professional property valuation services for various purposes.",
      features: [
        "Market Valuation",
        "Bank Valuation",
        "Insurance Valuation",
        "Tax Assessment",
      ],
      price: "Starting from ₹2,500",
      color: "dark",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Consultation",
      description:
        "Free consultation to understand your requirements and provide guidance.",
    },
    {
      step: "02",
      title: "Document Collection",
      description:
        "Secure collection of all necessary documents through our digital platform.",
    },
    {
      step: "03",
      title: "Expert Review",
      description:
        "Thorough review and processing by our qualified legal professionals.",
    },
    {
      step: "04",
      title: "Completion & Delivery",
      description:
        "Timely completion and secure delivery of all processed documents.",
    },
  ];

  return (
    <div className="bg-light">
      {/* Services Header */}
      <section id="services" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <span className="badge bg-primary text-white px-3 py-2 rounded-pill mb-3">
                Our Expertise
              </span>
              <h2 className="display-5 fw-bold text-dark mb-4">
                Comprehensive Property Documentation Services
              </h2>
              <p className="lead text-muted mb-5">
                From initial property verification to final registration, we
                provide end-to-end documentation services with complete
                transparency and legal compliance.
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="row g-4">
            {services.map((service, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div
                      className={`bg-${service.color} bg-opacity-10 rounded-3 p-3 d-inline-flex mb-3`}
                    >
                      <i
                        className={`${service.icon} text-${service.color} fs-2`}
                      ></i>
                    </div>

                    <h5 className="card-title fw-bold text-dark mb-3">
                      {service.title}
                    </h5>

                    <p className="card-text text-muted mb-3">
                      {service.description}
                    </p>

                    <ul className="list-unstyled mb-4">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="d-flex align-items-center mb-2"
                        >
                          <i className="bi bi-check-circle text-success me-2"></i>
                          <small className="text-muted">{feature}</small>
                        </li>
                      ))}
                    </ul>

                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <small className="text-muted d-block">Pricing</small>
                        <span className="fw-bold text-dark">
                          {/* {service.price} */}
                        </span>
                      </div>
                      <button className={`btn btn-${service.color} btn-sm`}>
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center mb-5">
              <h3 className="display-6 fw-bold text-dark mb-3">How We Work</h3>
              <p className="lead text-muted">
                Our streamlined process ensures efficient handling of your
                property documentation needs
              </p>
            </div>
          </div>

          <div className="row g-4">
            {processSteps.map((step, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="text-center">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-4 d-inline-flex mb-3">
                    <span className="display-6 fw-bold text-primary">
                      {step.step}
                    </span>
                  </div>
                  <h6 className="fw-bold text-dark mb-2">{step.title}</h6>
                  <p className="text-muted small">{step.description}</p>
                </div>

                {index < processSteps.length - 1 && (
                  <div className="d-none d-lg-block position-absolute top-50 start-100 translate-middle-y">
                    <i className="bi bi-arrow-right text-primary fs-4"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h4 className="fw-bold mb-2">Ready to Get Started?</h4>
              <p className="mb-0 text-white-50">
                Connect with our documentation experts for a free consultation
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <div className="d-flex flex-column flex-sm-row gap-2 justify-content-lg-end">
                <a
                  href="tel:+919789284385"
                  className="btn btn-warning text-dark px-4"
                >
                  <i className="bi bi-telephone me-2"></i>
                  Call Now
                </a>
                <button className="btn btn-outline-light px-4">
                  <i className="bi bi-whatsapp me-2"></i>
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesSection;
