
import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Globe2,
  Headset,
  IndianRupee,
  Layers3,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./GSTSolutions.css";

const gstServices = [
  {
    icon: Building2,
    number: "01",
    title: "GST Registration",
    category: "Registration",
    description:
      "Get guidance with new GST registration, documentation and application preparation for your business.",
    features: ["New GST registration", "Documentation guidance", "Application support"],
  },
  {
    icon: FileText,
    number: "02",
    title: "GST Return Filing",
    category: "Return Filing",
    description:
      "Organise your GST return information and get professional assistance with periodic return filing.",
    features: ["GSTR-1 assistance", "GSTR-3B assistance", "Return reconciliation"],
  },
  {
    icon: Calculator,
    number: "03",
    title: "GST Reconciliation",
    category: "Compliance",
    description:
      "Review purchase and sales information to help identify differences and improve record accuracy.",
    features: ["Purchase reconciliation", "Sales reconciliation", "ITC review support"],
  },
  {
    icon: Wallet,
    number: "04",
    title: "Input Tax Credit",
    category: "Compliance",
    description:
      "Get assistance reviewing eligible input tax credit records and related documentation.",
    features: ["ITC data review", "Purchase record checks", "Reconciliation support"],
  },
  {
    icon: FileCheck2,
    number: "05",
    title: "GST Notice Assistance",
    category: "Advisory",
    description:
      "Understand GST notices and get assistance organising relevant records and response documentation.",
    features: ["Notice review", "Document preparation", "Response guidance"],
  },
  {
    icon: RefreshCw,
    number: "06",
    title: "GST Refund Assistance",
    category: "Advisory",
    description:
      "Get help understanding refund requirements and preparing supporting information for applications.",
    features: ["Refund eligibility review", "Document checklist", "Application assistance"],
  },
  {
    icon: IndianRupee,
    number: "07",
    title: "GST Payment Support",
    category: "Compliance",
    description:
      "Get assistance understanding tax liability records, payment preparation and reconciliation.",
    features: ["Liability review", "Payment guidance", "Ledger reconciliation"],
  },
  {
    icon: ClipboardCheck,
    number: "08",
    title: "GST Annual Compliance",
    category: "Return Filing",
    description:
      "Organise annual GST records and get guidance on applicable annual return requirements.",
    features: ["Annual data review", "Record reconciliation", "Return preparation support"],
  },
];

const solutionTabs = [
  {
    id: "startup",
    label: "Startups",
    icon: Lightbulb,
    heading: "Build your business on a compliant foundation.",
    description:
      "Starting a new venture? Get support understanding GST registration, invoicing, record keeping and your ongoing compliance responsibilities.",
    points: [
      "GST registration guidance",
      "Invoice and documentation support",
      "Return filing assistance",
      "Initial compliance planning",
    ],
  },
  {
    id: "small-business",
    label: "Small Businesses",
    icon: Store,
    heading: "Keep everyday business compliance organised.",
    description:
      "Manage recurring GST responsibilities with support for returns, purchase records, sales data and reconciliation.",
    points: [
      "Periodic return filing support",
      "Purchase and sales reconciliation",
      "Input tax credit review",
      "GST payment and ledger guidance",
    ],
  },
  {
    id: "enterprise",
    label: "Growing Enterprises",
    icon: Building2,
    heading: "Bring structure to complex compliance needs.",
    description:
      "Get coordinated GST support for growing operations, multiple business activities and more detailed compliance requirements.",
    points: [
      "Compliance process review",
      "Reconciliation assistance",
      "Notice and advisory support",
      "Annual compliance coordination",
    ],
  },
];

const steps = [
  {
    icon: Headset,
    number: "01",
    title: "Understand your needs",
    description:
      "We learn about your business, current GST status and the support you are looking for.",
  },
  {
    icon: FileText,
    number: "02",
    title: "Review your documents",
    description:
      "We help identify the relevant records and documents needed for your selected service.",
  },
  {
    icon: ClipboardCheck,
    number: "03",
    title: "Work on your compliance",
    description:
      "Our team coordinates the agreed service and keeps you informed about the process.",
  },
  {
    icon: BadgeCheck,
    number: "04",
    title: "Ongoing assistance",
    description:
      "Get guidance on the next steps and applicable recurring compliance requirements.",
  },
];

const benefits = [
  {
    icon: Users,
    title: "Professional guidance",
    description:
      "Get assistance from a team focused on business and GST compliance requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance-focused approach",
    description:
      "Keep relevant records, documentation and compliance activities organised.",
  },
  {
    icon: Zap,
    title: "Clear communication",
    description:
      "Understand what information is required and what the next step involves.",
  },
  {
    icon: Globe2,
    title: "Business-focused support",
    description:
      "Choose support based on your business stage, activity and requirements.",
  },
];

const industries = [
  { icon: ShoppingBag, name: "Retail & E-commerce" },
  { icon: Building2, name: "Manufacturing" },
  { icon: Layers3, name: "IT & Technology" },
  { icon: TrendingUp, name: "Professional Services" },
  { icon: Store, name: "Traders & Distributors" },
  { icon: Globe2, name: "Import & Export" },
];

const faqs = [
  {
    question: "What is GST and why does my business need to understand it?",
    answer:
      "Goods and Services Tax (GST) is India's indirect tax system on the supply of goods and services. Businesses should understand the registration, invoicing, record-keeping, payment and return requirements that apply to their activities.",
  },
  {
    question: "Does every business need GST registration?",
    answer:
      "Not every business has the same registration requirement. Applicability can depend on turnover, business activity, location and specific provisions. Your eligibility should be reviewed against the current GST rules before applying.",
  },
  {
    question: "What information is generally needed for GST registration?",
    answer:
      "The documents can vary by business constitution and circumstances. Common information includes PAN, identity and address details, business address proof, bank details and supporting business documents.",
  },
  {
    question: "Can you help with pending GST returns?",
    answer:
      "We can review your situation and discuss the applicable return requirements, available records and possible next steps. The work required depends on the period and nature of the pending compliance.",
  },
  {
    question: "Can you help me understand a GST notice?",
    answer:
      "Yes. We can help review the notice, understand the information requested and organise supporting records. The appropriate response depends on the notice and the facts of your case.",
  },
  {
    question: "How do I get started?",
    answer:
      "Contact our team with a brief description of your business and GST requirement. We will help identify the relevant service and explain the information needed to proceed.",
  },
];

function GSTSolutions() {
  const [activeTab, setActiveTab] = useState("startup");
  const [activeFaq, setActiveFaq] = useState(0);
  const [selectedService, setSelectedService] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const elements = document.querySelectorAll(".gst-solutions-page .gst-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const categories = ["All", "Registration", "Return Filing", "Compliance", "Advisory"];

  const filteredServices = gstServices.filter((service) => {
    const matchesCategory =
      selectedService === "All" || service.category === selectedService;

    const searchValue = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !searchValue ||
      service.title.toLowerCase().includes(searchValue) ||
      service.description.toLowerCase().includes(searchValue) ||
      service.category.toLowerCase().includes(searchValue);

    return matchesCategory && matchesSearch;
  });

  const currentSolution =
    solutionTabs.find((tab) => tab.id === activeTab) || solutionTabs[0];

  const handleEnquiry = () => {
    window.location.href = "/#contact";
  };

  return (
    <div className="gst-solutions-page">
      {/* HERO */}
      <section className="gs-hero">
        <div className="gs-hero__orb gs-hero__orb--one" />
        <div className="gs-hero__orb gs-hero__orb--two" />

        <div className="gs-container gs-hero__grid">
          <div className="gs-hero__content gst-reveal">
            <div className="gs-eyebrow">
              <span />
              GST SOLUTIONS FOR EVERY BUSINESS
            </div>

            <h1>
              Simplifying GST.
              <span>Strengthening</span>
              Your Business.
            </h1>

            <p>
              From GST registration to recurring compliance, get the guidance
              and professional support you need to manage your business tax
              responsibilities with greater clarity.
            </p>

            <div className="gs-hero__actions">
              <button className="gs-btn gs-btn--green" onClick={handleEnquiry}>
                Discuss Your GST Requirement <ArrowRight size={17} />
              </button>
              <a href="#gst-services" className="gs-link">
                Explore GST Services <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="gs-hero__trust">
              <ShieldCheck size={17} />
              Business-focused guidance. Clear communication. Organised support.
            </div>
          </div>

          <div className="gs-hero__visual gst-reveal">
            <div className="gs-hero__visual-card">
              <div className="gs-hero__visual-top">
                <div>
                  <span className="gs-live-dot" />
                  GST COMPLIANCE OVERVIEW
                </div>
                <span className="gs-hero__visual-menu">•••</span>
              </div>

              <div className="gs-hero__visual-heading">
                <span>Your business</span>
                <strong>Compliance, organised.</strong>
              </div>

              <div className="gs-hero__visual-stats">
                <div>
                  <span className="gs-visual-icon gs-visual-icon--green">
                    <FileCheck2 size={19} />
                  </span>
                  <div>
                    <small>GST Returns</small>
                    <strong>Filing support</strong>
                  </div>
                  <CheckCircle2 size={17} className="gs-check-icon" />
                </div>
                <div>
                  <span className="gs-visual-icon gs-visual-icon--blue">
                    <Calculator size={19} />
                  </span>
                  <div>
                    <small>Reconciliation</small>
                    <strong>Record review</strong>
                  </div>
                  <CheckCircle2 size={17} className="gs-check-icon" />
                </div>
                <div>
                  <span className="gs-visual-icon gs-visual-icon--orange">
                    <ShieldCheck size={19} />
                  </span>
                  <div>
                    <small>GST Guidance</small>
                    <strong>Business support</strong>
                  </div>
                  <CheckCircle2 size={17} className="gs-check-icon" />
                </div>
              </div>

              <div className="gs-hero__visual-footer">
                <span><BadgeCheck size={15} /> Structured assistance</span>
                <span>Startup Tax India</span>
              </div>
            </div>

            <div className="gs-floating-note">
              <span><Headset size={20} /></span>
              <div>
                <strong>Expert assistance</strong>
                <small>Support for your GST needs</small>
              </div>
            </div>

            <div className="gs-hero__caption">
              <span /> Your business journey, supported.
            </div>
          </div>
        </div>

        <div className="gs-hero__bottom">
          <span>GST REGISTRATION</span>
          <i />
          <span>RETURN FILING</span>
          <i />
          <span>COMPLIANCE SUPPORT</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="gs-intro">
        <div className="gs-container gs-intro__grid">
          <div className="gst-reveal">
            <div className="gs-eyebrow"><span /> ONE PLACE FOR GST SUPPORT</div>
            <h2>
              GST compliance made
              <span> clearer and simpler.</span>
            </h2>
          </div>
          <div className="gst-reveal">
            <p>
              GST responsibilities can involve registrations, periodic
              returns, reconciliations, documentation and ongoing reviews.
              Startup Tax India helps you understand the support relevant to
              your business and coordinate the next steps.
            </p>
            <a href="#gst-services" className="gs-link">
              Find the right service <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES DIRECTORY */}
      <section className="gs-services" id="gst-services">
        <div className="gs-container">
          <div className="gs-section-heading gst-reveal">
            <div className="gs-eyebrow"><span /> OUR GST SERVICES</div>
            <h2>
              Everything you need for
              <span> GST compliance.</span>
            </h2>
            <p>
              Explore our GST support services and find the assistance that
              matches your business requirements.
            </p>
          </div>

          <div className="gs-service-toolbar gst-reveal">
            <div className="gs-filters" role="group" aria-label="Filter GST services">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`gs-filter ${selectedService === category ? "gs-filter--active" : ""}`}
                  onClick={() => setSelectedService(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>

            <label className="gs-search">
              <span className="sr-only">Search GST services</span>
              <input
                type="search"
                placeholder="Search GST services..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
              <Calculator size={17} />
            </label>
          </div>

          <div className="gs-service-count">
            Showing <strong>{filteredServices.length}</strong> services
          </div>

          <div className="gs-service-grid">
            {filteredServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="gs-service-card gst-reveal"
                  key={service.number}
                  style={{ "--gs-delay": `${(index % 4) * 75}ms` }}
                >
                  <div className="gs-service-card__top">
                    <span className="gs-service-card__icon">
                      <Icon size={22} />
                    </span>
                    <span className="gs-service-card__number">{service.number}</span>
                  </div>

                  <span className="gs-service-card__category">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <Check size={14} /> {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="gs-service-card__link"
                    onClick={handleEnquiry}
                  >
                    Enquire about this service <ArrowUpRight size={16} />
                  </button>
                </article>
              );
            })}
          </div>

          {filteredServices.length === 0 && (
            <div className="gs-no-results">
              <SearchIcon />
              <h3>No matching services found</h3>
              <p>Try another keyword or choose a different category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedService("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BUSINESS SOLUTIONS */}
      <section className="gs-solutions">
        <div className="gs-container">
          <div className="gs-section-heading gst-reveal">
            <div className="gs-eyebrow"><span /> SOLUTIONS FOR YOUR BUSINESS</div>
            <h2>
              Different businesses.
              <span> The right GST support.</span>
            </h2>
            <p>
              Your GST requirements depend on your business model, activities
              and stage of growth. Explore the type of support that may be
              relevant to you.
            </p>
          </div>

          <div className="gs-solution-panel gst-reveal">
            <div className="gs-solution-tabs" role="tablist" aria-label="Business type">
              {solutionTabs.map((tab) => {
                const Icon = tab.icon;

                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`gs-solution-tab ${activeTab === tab.id ? "gs-solution-tab--active" : ""}`}
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={19} />
                    {tab.label}
                    <ArrowRight size={15} />
                  </button>
                );
              })}
            </div>

            <div className="gs-solution-content" role="tabpanel">
              <span className="gs-solution-content__label">
                {currentSolution.label} GST support
              </span>
              <h3>{currentSolution.heading}</h3>
              <p>{currentSolution.description}</p>

              <div className="gs-solution-points">
                {currentSolution.points.map((point) => (
                  <div key={point}>
                    <CheckCircle2 size={17} /> {point}
                  </div>
                ))}
              </div>

              <button className="gs-btn gs-btn--green" onClick={handleEnquiry}>
                Find your solution <ArrowRight size={17} />
              </button>
            </div>

            <div className="gs-solution-decoration">
              <Building2 size={130} strokeWidth={0.7} />
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="gs-industries">
        <div className="gs-container">
          <div className="gs-industries__heading gst-reveal">
            <div>
              <div className="gs-eyebrow"><span /> INDUSTRIES WE SUPPORT</div>
              <h2>
                GST guidance across
                <span> business sectors.</span>
              </h2>
            </div>
            <p>
              We help businesses understand and organise GST-related
              responsibilities across different industries.
            </p>
          </div>

          <div className="gs-industry-grid">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <div
                  className="gs-industry-card gst-reveal"
                  key={industry.name}
                  style={{ "--gs-delay": `${index * 65}ms` }}
                >
                  <span><Icon size={22} /></span>
                  <strong>{industry.name}</strong>
                  <ArrowUpRight size={16} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="gs-process">
        <div className="gs-container">
          <div className="gs-section-heading gst-reveal">
            <div className="gs-eyebrow"><span /> HOW WE WORK</div>
            <h2>
              A clear process.
              <span> From enquiry to assistance.</span>
            </h2>
            <p>
              We keep the process structured so you know what information is
              required and what happens next.
            </p>
          </div>

          <div className="gs-process-grid">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  className="gs-process-card gst-reveal"
                  key={step.number}
                  style={{ "--gs-delay": `${index * 90}ms` }}
                >
                  <div className="gs-process-card__top">
                    <span><Icon size={22} /></span>
                    <strong>{step.number}</strong>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="gs-benefits">
        <div className="gs-container gs-benefits__grid">
          <div className="gs-benefits__intro gst-reveal">
            <div className="gs-eyebrow"><span /> THE STARTUP TAX INDIA APPROACH</div>
            <h2>
              More clarity.
              <span> Better organised compliance.</span>
            </h2>
            <p>
              GST support should be understandable, coordinated and relevant
              to your business. Our approach focuses on helping you make
              informed decisions about the next steps.
            </p>
            <button className="gs-btn gs-btn--green" onClick={handleEnquiry}>
              Talk to our team <ArrowRight size={17} />
            </button>
          </div>

          <div className="gs-benefit-grid">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  className="gs-benefit-card gst-reveal"
                  key={benefit.title}
                  style={{ "--gs-delay": `${index * 80}ms` }}
                >
                  <span><Icon size={22} /></span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="gs-faq" id="gst-faq">
        <div className="gs-container gs-faq__grid">
          <div className="gs-faq__intro gst-reveal">
            <div className="gs-eyebrow"><span /> GOT QUESTIONS?</div>
            <h2>
              GST questions,
              <span> answered clearly.</span>
            </h2>
            <p>
              Find answers to common questions about GST services and
              compliance support. For advice on your circumstances, contact
              our team.
            </p>
            <button className="gs-btn gs-btn--outline" onClick={handleEnquiry}>
              Ask a question <ArrowRight size={16} />
            </button>
          </div>

          <div className="gs-faq-list gst-reveal">
            {faqs.map((faq, index) => (
              <div
                className={`gs-faq-item ${activeFaq === index ? "gs-faq-item--active" : ""}`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="gs-faq-item__question"
                  aria-expanded={activeFaq === index}
                  onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{faq.question}</strong>
                  <ChevronDown size={19} />
                </button>
                <div
                  className={`gs-faq-item__answer ${activeFaq === index ? "gs-faq-item__answer--open" : ""}`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gs-cta">
        <div className="gs-container">
          <div className="gs-cta__card gst-reveal">
            <div className="gs-cta__decoration gs-cta__decoration--one" />
            <div className="gs-cta__decoration gs-cta__decoration--two" />

            <div className="gs-cta__content">
              <span><Zap size={15} /> LET'S GET YOUR GST REQUIREMENTS ORGANISED</span>
              <h2>
                Ready to simplify
                <span> your GST journey?</span>
              </h2>
              <p>
                Tell us about your business and the GST assistance you need.
                Our team will help you understand the next steps.
              </p>
              <button className="gs-btn gs-btn--white" onClick={handleEnquiry}>
                Discuss Your Requirement <ArrowRight size={17} />
              </button>
            </div>

            <div className="gs-cta__symbol">
              <ShieldCheck size={115} strokeWidth={0.8} />
            </div>
          </div>
        </div>
      </section>

      <div className="gs-disclaimer">
        <div className="gs-container">
          GST requirements depend on applicable laws and the facts of each
          business. Service scope and applicability should be confirmed
          individually. This page provides general information and is not a
          substitute for professional tax advice.
        </div>
      </div>
    </div>
  );
}

function SearchIcon() {
  return <Calculator size={28} aria-hidden="true" />;
}

export default GSTSolutions;
