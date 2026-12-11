
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  FileCheck2,
  ShieldCheck,
  UsersRound,
  HandHeart,
  BadgeCheck,
  HeartHandshake,
  Globe2,
  Search,
  X,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  FileText,
  Headset,
  ChevronDown,
  Sparkles,
  Clock3,
  Shield,
  BriefcaseBusiness,
  SearchCheck,
  Send,
} from "lucide-react";

import "./Services.css";

const services = [
  {
    id: 1,
    title: "Private Limited Company",
    category: "Company Registration",
    description:
      "Start your business with a professionally structured Private Limited Company and guided incorporation support.",
    details:
      "Get assistance throughout the company incorporation process, from documentation and application preparation to registration support.",
    icon: Building2,
    color: "blue",
    features: [
      "Company name approval guidance",
      "Digital Signature Certificate (DSC) assistance",
      "Director Identification Number (DIN) guidance",
      "MCA incorporation documentation",
      "PAN and TAN application support",
      "Post-incorporation compliance guidance",
    ],
  },
  {
    id: 2,
    title: "GST Registration",
    category: "Tax & Compliance",
    description:
      "Get your GSTIN with guided documentation, application assistance and expert review.",
    details:
      "Get help understanding GST registration requirements, preparing the necessary documents and navigating the registration application.",
    icon: FileCheck2,
    color: "orange",
    features: [
      "GST registration eligibility guidance",
      "Document preparation assistance",
      "Application filing support",
      "GSTIN application tracking guidance",
      "Amendment and update assistance",
      "Basic GST compliance guidance",
    ],
  },
  {
    id: 3,
    title: "Trademark Registration",
    category: "Intellectual Property",
    description:
      "Search, file and protect your brand identity with trademark registration guidance.",
    details:
      "Understand the trademark registration process and get assistance with brand searches, application documentation and filing procedures.",
    icon: ShieldCheck,
    color: "green",
    features: [
      "Preliminary trademark search guidance",
      "Trademark class identification assistance",
      "Application documentation",
      "Trademark filing support",
      "Application status guidance",
      "Objection response assistance, where applicable",
    ],
  },
  {
    id: 4,
    title: "LLP Registration",
    category: "Company Registration",
    description:
      "Set up a Limited Liability Partnership with structured documentation and compliance support.",
    details:
      "Get guidance on forming an LLP, preparing partner details and completing the required registration documentation.",
    icon: UsersRound,
    color: "blue",
    features: [
      "LLP name approval guidance",
      "DSC and DIN/DPIN assistance",
      "Partner documentation",
      "LLP incorporation filing support",
      "LLP agreement guidance",
      "Post-registration compliance assistance",
    ],
  },
  {
    id: 5,
    title: "NGO Registration",
    category: "Special Registrations",
    description:
      "Get guidance for NGO formation, documentation and the applicable registration requirements.",
    details:
      "Explore the appropriate legal structure for your non-profit initiative and receive assistance with the relevant registration process.",
    icon: HandHeart,
    color: "orange",
    features: [
      "Structure selection guidance",
      "Trust, Society or Section 8 guidance",
      "Documentation checklist",
      "Registration application support",
      "Basic compliance guidance",
      "Registration process assistance",
    ],
  },
  {
    id: 6,
    title: "ISO Certification",
    category: "Certifications",
    description:
      "Get support with ISO documentation, certification coordination and ongoing compliance guidance.",
    details:
      "Understand the certification requirements relevant to your organisation and get assistance preparing for the certification process.",
    icon: BadgeCheck,
    color: "green",
    features: [
      "ISO standard selection guidance",
      "Documentation preparation support",
      "Process and policy guidance",
      "Certification coordination",
      "Audit preparation guidance",
      "Continual improvement support",
    ],
  },
  {
    id: 7,
    title: "CSR Registration",
    category: "Special Registrations",
    description:
      "Get guidance on CSR-1 registration and documentation for eligible organisations.",
    details:
      "Receive guidance on CSR-1 requirements, eligibility considerations and the documentation process for applicable organisations.",
    icon: HeartHandshake,
    color: "blue",
    features: [
      "CSR-1 eligibility guidance",
      "Document checklist",
      "Registration application support",
      "Entity detail verification guidance",
      "Application process assistance",
      "Post-registration guidance",
    ],
  },
  {
    id: 8,
    title: "Import Export Code",
    category: "Business & Trade",
    description:
      "Get IEC guidance for DGFT registration and international trade documentation.",
    details:
      "Get assistance understanding Import Export Code requirements and preparing the information required for the DGFT application.",
    icon: Globe2,
    color: "orange",
    features: [
      "IEC eligibility guidance",
      "DGFT application documentation",
      "Application filing support",
      "IEC application status guidance",
      "Modification assistance",
      "Basic import-export compliance guidance",
    ],
  },
];

const categories = [
  "All Services",
  "Company Registration",
  "Tax & Compliance",
  "Intellectual Property",
  "Special Registrations",
  "Certifications",
  "Business & Trade",
];

const processSteps = [
  {
    number: "01",
    title: "Share Your Requirement",
    description:
      "Tell us about your business, goals and the service you are looking for.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Understand the Process",
    description:
      "Our team helps you understand the applicable requirements and documentation.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Documentation & Support",
    description:
      "Get assistance preparing information and completing the relevant application process.",
    icon: FileText,
  },
  {
    number: "04",
    title: "Ongoing Guidance",
    description:
      "Receive guidance on the next steps and applicable compliance responsibilities.",
    icon: Headset,
  },
];

const faqs = [
  {
    question: "How do I choose the right service for my business?",
    answer:
      "It depends on your business structure, activities and requirements. Contact our team with a brief description of your plans and we can help you understand which service may be relevant.",
  },
  {
    question: "What documents will I need?",
    answer:
      "Documents vary by service and applicant. Common requirements may include identity and address details, business information and supporting documents. We will share a relevant checklist after understanding your requirement.",
  },
  {
    question: "Can I enquire about more than one service?",
    answer:
      "Yes. You can discuss multiple requirements with our team. Mention all the services you are interested in when submitting your enquiry.",
  },
  {
    question: "How long does the registration process take?",
    answer:
      "Timelines depend on the service, document readiness, application accuracy and the relevant authority's processing time. We can explain the expected process for your particular requirement.",
  },
  {
    question: "Do you provide support after registration?",
    answer:
      "We can guide you on applicable post-registration steps and compliance requirements. The exact scope of support depends on the service you select.",
  },
  {
    question: "How can I get a quotation?",
    answer:
      "Use any Make an Enquiry button or the contact section on this page. Share your requirement and our team can discuss the applicable scope and pricing with you.",
  },
];

function ServicesLabel({ children }) {
  return (
    <div className="sp-label">
      <span />
      {children}
    </div>
  );
}

function ServiceCard({ service, onDetails, onEnquiry }) {
  const Icon = service.icon;

  return (
    <article className="sp-card">
      <div className="sp-card__top">
        <div className={`sp-card__icon sp-card__icon--${service.color}`}>
          <Icon size={21} strokeWidth={1.8} />
        </div>
        <span className="sp-card__number">
          {String(service.id).padStart(2, "0")}
        </span>
      </div>

      <span className="sp-card__category">{service.category}</span>

      <h3>{service.title}</h3>
      <p>{service.description}</p>

      <div className="sp-card__actions">
        <button
          type="button"
          className="sp-card__details"
          onClick={() => onDetails(service)}
        >
          Explore service <ArrowUpRight size={14} />
        </button>

        <button
          type="button"
          className="sp-button sp-button--green sp-card__enquiry"
          onClick={() => onEnquiry(service)}
        >
          Make an Enquiry <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}

function ServiceModal({ service, onClose, onEnquiry }) {
  useEffect(() => {
    if (!service) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [service, onClose]);

  if (!service) return null;

  const Icon = service.icon;

  return (
    <div
      className="sp-modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="sp-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sp-modal-title"
      >
        <button
          type="button"
          className="sp-modal__close"
          onClick={onClose}
          aria-label="Close service details"
        >
          <X size={19} />
        </button>

        <div className={`sp-card__icon sp-card__icon--${service.color}`}>
          <Icon size={24} />
        </div>

        <span className="sp-modal__category">{service.category}</span>
        <h2 id="sp-modal-title">{service.title}</h2>
        <p className="sp-modal__description">{service.details}</p>

        <h3>How we can help</h3>

        <ul className="sp-modal__features">
          {service.features.map((feature) => (
            <li key={feature}>
              <CheckCircle2 size={17} />
              {feature}
            </li>
          ))}
        </ul>

        <p className="sp-modal__note">
          The exact scope, eligibility and requirements depend on your
          circumstances and the applicable authority's rules.
        </p>

        <button
          type="button"
          className="sp-button sp-button--green sp-modal__button"
          onClick={() => onEnquiry(service)}
        >
          Enquire About This Service <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("All Services");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedService, setSelectedService] = useState(null);
  const [activeFaq, setActiveFaq] = useState(0);

  const filteredServices = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return services.filter((service) => {
      const matchesCategory =
        activeCategory === "All Services" ||
        service.category === activeCategory;

      const matchesSearch =
        !search ||
        service.title.toLowerCase().includes(search) ||
        service.category.toLowerCase().includes(search) ||
        service.description.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const handleEnquiry = (service) => {
    const serviceName = service?.title || "General Enquiry";

    window.location.href = `/#contact?service=${encodeURIComponent(
      serviceName
    )}`;
  };

  return (
    <div className="sp-page">
      {/* HERO */}
      <section className="sp-hero">
        <div className="sp-hero__orb sp-hero__orb--one" />
        <div className="sp-hero__orb sp-hero__orb--two" />

        <div className="sp-container sp-hero__grid">
          <div className="sp-hero__content">
            <ServicesLabel>OUR SERVICES</ServicesLabel>

            <h1>
              Everything Your Business Needs.
              <span> All in One Place.</span>
            </h1>

            <p>
              From starting your company to managing essential registrations
              and compliance requirements, get professional guidance at every
              important step of your business journey.
            </p>

            <div className="sp-hero__actions">
              <a href="/#contact" className="sp-button sp-button--green">
                Discuss Your Requirement <ArrowRight size={16} />
              </a>

              <a href="#service-directory" className="sp-text-link">
                Explore All Services <ArrowRight size={15} />
              </a>
            </div>

            <div className="sp-hero__trust">
              <ShieldCheck size={18} />
              <span>
                Guided documentation. Clear communication. Business-focused
                support.
              </span>
            </div>
          </div>

          <div className="sp-hero__visual">
            <div className="sp-hero__image">
              <img
                src="/Hero/hero-reveal.jpg"
                alt="Professional business and compliance consultation"
              />
            </div>

            <div className="sp-hero__floating">
              <div className="sp-hero__floating-icon">
                <BriefcaseBusiness size={21} />
              </div>
              <div>
                <strong>Business Support</strong>
                <span>From idea to incorporation</span>
              </div>
            </div>

            <div className="sp-hero__image-caption">
              <Sparkles size={14} />
              Your business journey, supported.
            </div>
          </div>
        </div>

        <div className="sp-hero__bottom">
          <span>STARTUP TAX INDIA</span>
          <span className="sp-hero__bottom-line" />
          <span>BUSINESS & COMPLIANCE SOLUTIONS</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="sp-intro">
        <div className="sp-container sp-intro__grid">
          <div>
            <ServicesLabel>WHAT WE OFFER</ServicesLabel>
            <h2>
              The right support for
              <span> every business milestone.</span>
            </h2>
          </div>

          <p>
            Every business has different requirements. Whether you are an
            aspiring entrepreneur, an established company or a non-profit
            organisation, our service offerings are designed to help you
            understand the processes, prepare documentation and move forward
            with greater clarity.
          </p>
        </div>
      </section>

      {/* SERVICE DIRECTORY */}
      <section className="sp-directory" id="service-directory">
        <div className="sp-container">
          <div className="sp-directory__heading">
            <div>
              <ServicesLabel>OUR SERVICE DIRECTORY</ServicesLabel>
              <h2>Explore Our Services</h2>
              <p>
                Find the service that matches your current business
                requirement.
              </p>
            </div>

            <div className="sp-search">
              <Search size={18} />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search services..."
                aria-label="Search services"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="sp-filters" aria-label="Filter services by category">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`sp-filter ${
                  activeCategory === category ? "sp-filter--active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="sp-results">
            <span>
              Showing <strong>{filteredServices.length}</strong> of{" "}
              <strong>{services.length}</strong> services
            </span>

            {(activeCategory !== "All Services" || searchTerm) && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All Services");
                  setSearchTerm("");
                }}
              >
                Reset filters <X size={13} />
              </button>
            )}
          </div>

          {filteredServices.length > 0 ? (
            <div className="sp-grid">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onDetails={setSelectedService}
                  onEnquiry={handleEnquiry}
                />
              ))}
            </div>
          ) : (
            <div className="sp-empty">
              <SearchCheck size={35} />
              <h3>No matching services found</h3>
              <p>Try another keyword or select a different category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("All Services");
                }}
              >
                Show All Services
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE OUR SERVICES */}
      <section className="sp-benefits">
        <div className="sp-container">
          <div className="sp-section-heading">
            <ServicesLabel>THE STARTUP TAX INDIA APPROACH</ServicesLabel>
            <h2>
              More clarity. Less complexity.
              <span> Better business decisions.</span>
            </h2>
            <p>
              Understanding registrations and compliance should not feel
              overwhelming. We focus on making the process easier to
              understand, one step at a time.
            </p>
          </div>

          <div className="sp-benefits__grid">
            <article className="sp-benefit">
              <div><ClipboardCheck size={22} /></div>
              <h3>Structured Documentation</h3>
              <p>
                Understand the documents and information required for your
                selected service.
              </p>
            </article>

            <article className="sp-benefit">
              <div><MessageCircle size={22} /></div>
              <h3>Clear Communication</h3>
              <p>
                Get a clearer understanding of the process, requirements and
                next steps.
              </p>
            </article>

            <article className="sp-benefit">
              <div><Shield size={22} /></div>
              <h3>Compliance Guidance</h3>
              <p>
                Learn about relevant registration and compliance
                responsibilities for your business.
              </p>
            </article>

            <article className="sp-benefit">
              <div><Headset size={22} /></div>
              <h3>Dedicated Assistance</h3>
              <p>
                Discuss your requirements and get support throughout the
                agreed service process.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sp-process">
        <div className="sp-container">
          <div className="sp-section-heading">
            <ServicesLabel>HOW IT WORKS</ServicesLabel>
            <h2>
              A simple process.
              <span> A clearer way forward.</span>
            </h2>
            <p>
              We follow a structured approach to understand your needs and
              guide you through the relevant steps.
            </p>
          </div>

          <div className="sp-process__grid">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="sp-process-card" key={step.number}>
                  <div className="sp-process-card__top">
                    <div><Icon size={21} /></div>
                    <span>{step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUPPORT AREAS */}
      <section className="sp-support">
        <div className="sp-container sp-support__grid">
          <div className="sp-support__visual">
            <img
              src="/Hero/hero-reveal.jpg"
              alt="Business consultation and professional planning"
              loading="lazy"
            />
            <div className="sp-support__image-tag">
              <CheckCircle2 size={17} />
              <span>One point of contact for your enquiry</span>
            </div>
          </div>

          <div className="sp-support__content">
            <ServicesLabel>BUILT AROUND YOUR REQUIREMENTS</ServicesLabel>
            <h2>
              Your business goals deserve
              <span> the right guidance.</span>
            </h2>
            <p>
              Choosing the right registration or compliance service begins
              with understanding your business. Tell us what you are planning
              to do, and we can help you identify the relevant process and
              information you may need.
            </p>

            <ul>
              <li><CheckCircle2 size={17} /> Discuss your business requirements</li>
              <li><CheckCircle2 size={17} /> Understand applicable documentation</li>
              <li><CheckCircle2 size={17} /> Get clarity on the next steps</li>
            </ul>

            <a href="/#contact" className="sp-button sp-button--green">
              Talk to Our Team <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sp-faq">
        <div className="sp-container sp-faq__grid">
          <div className="sp-faq__intro">
            <ServicesLabel>FREQUENTLY ASKED QUESTIONS</ServicesLabel>
            <h2>
              Questions?
              <span> We have answers.</span>
            </h2>
            <p>
              Here are answers to some common questions about our services
              and the enquiry process.
            </p>
            <a href="/#contact" className="sp-text-link">
              Have another question? Contact us <ArrowRight size={15} />
            </a>
          </div>

          <div className="sp-faq__list">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <article
                  className={`sp-faq-item ${
                    isOpen ? "sp-faq-item--active" : ""
                  }`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="sp-faq-item__question"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{faq.question}</strong>
                    <ChevronDown size={18} />
                  </button>

                  <div
                    className={`sp-faq-item__answer ${
                      isOpen ? "sp-faq-item__answer--open" : ""
                    }`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sp-cta">
        <div className="sp-container">
          <div className="sp-cta__card">
            <div className="sp-cta__decoration" />

            <div className="sp-cta__content">
              <span><Sparkles size={15} /> LET'S BUILD SOMETHING GREAT</span>
              <h2>
                Ready to take the
                <span> next step?</span>
              </h2>
              <p>
                Tell us what your business needs. Start a conversation with
                our team and get guidance on the right service for your
                requirements.
              </p>

              <a href="/#contact" className="sp-button sp-button--white">
                Start Your Enquiry <ArrowRight size={16} />
              </a>
            </div>

            <div className="sp-cta__symbol">
              <BriefcaseBusiness size={105} strokeWidth={1} />
            </div>
          </div>
        </div>
      </section>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onEnquiry={handleEnquiry}
      />
    </div>
  );
}
