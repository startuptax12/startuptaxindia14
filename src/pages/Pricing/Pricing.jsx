
import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Check,
  FileText,
  Building2,
  Handshake,
  BriefcaseBusiness,
  IndianRupee,
  Sparkles,
} from "lucide-react";

import { pricing } from "../../data/siteData";
import "./Pricing.css";

const categories = [
  "All Services",
  "Company Registration",
  "NGO & Section 8",
  "Annual Compliance",
  "Other Registrations",
];

const getCategory = (name = "") => {
  const value = name.toLowerCase();

  if (value.includes("annual compliance")) {
    return "Annual Compliance";
  }

  if (
    value.includes("ngo") ||
    value.includes("section 8") ||
    value.includes("12a") ||
    value.includes("80g") ||
    value.includes("csr") ||
    value.includes("e-anudaan")
  ) {
    return "NGO & Section 8";
  }

  if (
    value.includes("company registration") ||
    value.includes("pvt ltd") ||
    value.includes("llp registration") ||
    value.includes("opc registration")
  ) {
    return "Company Registration";
  }

  return "Other Registrations";
};

const getIcon = (category) => {
  switch (category) {
    case "Company Registration":
      return Building2;
    case "NGO & Section 8":
      return Handshake;
    case "Annual Compliance":
      return FileText;
    default:
      return BriefcaseBusiness;
  }
};

const formatPrice = (price) => {
  if (typeof price === "number") {
    return `₹${price.toLocaleString("en-IN")}`;
  }

  return String(price ?? "Contact us");
};

const Pricing = () => {
  const [activeCategory, setActiveCategory] = useState("All Services");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = useMemo(() => {
    return pricing.filter((service) => {
      const category = getCategory(service.name);

      const matchesCategory =
        activeCategory === "All Services" ||
        category === activeCategory;

      const searchText = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        service.name.toLowerCase().includes(searchText) ||
        service.description?.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <main className="pricing-page">
      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="pricing-container">
          <div className="pricing-hero__content">
            <div className="pricing-eyebrow">
              <Sparkles size={15} />
              <span>TRANSPARENT & SIMPLE PRICING</span>
            </div>

            <h1>
              The Right Support.
              <br />
              <span>The Right Price.</span>
            </h1>

            <p>
              Explore our professional business registration, GST,
              compliance and documentation services. Get transparent
              pricing and expert support for every stage of your business.
            </p>

            <div className="pricing-hero__actions">
              <a href="#pricing-services" className="pricing-btn pricing-btn--primary">
                Explore Our Services
                <ArrowRight size={18} />
              </a>

              <a href="/#contact" className="pricing-btn pricing-btn--outline">
                Talk to an Expert
              </a>
            </div>

            <div className="pricing-trust">
              <span>
                <ShieldCheck size={17} />
                Transparent Pricing
              </span>
              <span>
                <Check size={17} />
                Expert Assistance
              </span>
              <span>
                <Check size={17} />
                Reliable Support
              </span>
            </div>
          </div>

          <div className="pricing-hero__visual">
            <div className="pricing-hero__circle pricing-hero__circle--one" />
            <div className="pricing-hero__circle pricing-hero__circle--two" />

            <div className="pricing-hero-card">
              <div className="pricing-hero-card__icon">
                <IndianRupee size={28} />
              </div>

              <span className="pricing-hero-card__label">
                BUSINESS COMPLIANCE
              </span>

              <h3>Clarity in every step.</h3>

              <p>
                Professional guidance and straightforward pricing
                to help your business move forward.
              </p>

              <div className="pricing-hero-card__footer">
                <ShieldCheck size={19} />
                <span>Your compliance partner</span>
              </div>
            </div>

            <div className="pricing-floating pricing-floating--top">
              <Check size={16} />
              Trusted Guidance
            </div>

            <div className="pricing-floating pricing-floating--bottom">
              <FileText size={17} />
              Business Solutions
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="pricing-services" id="pricing-services">
        <div className="pricing-container">
          <div className="pricing-section-heading">
            <span className="pricing-section-heading__eyebrow">
              OUR SERVICE PRICING
            </span>

            <h2>
              Find the Right Service
              <span> for Your Business</span>
            </h2>

            <p>
              Choose from our range of professional services designed
              to simplify your business registration and compliance.
            </p>
          </div>

          {/* Search */}
          <div className="pricing-toolbar">
            <div className="pricing-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search for a service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {searchTerm && (
                <button
                  type="button"
                  className="pricing-search__clear"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <span className="pricing-results">
              {filteredServices.length} Services Available
            </span>
          </div>

          {/* Category Filters */}
          <div className="pricing-filters">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`pricing-filter ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Service Cards */}
          {filteredServices.length > 0 ? (
            <div className="pricing-grid">
              {filteredServices.map((service, index) => {
                const category = getCategory(service.name);
                const ServiceIcon = getIcon(category);

                return (
                  <article
                    className="pricing-card"
                    key={service.name || index}
                  >
                    <div className="pricing-card__top">
                      <div className="pricing-card__icon">
                        <ServiceIcon size={23} />
                      </div>

                      <span className="pricing-card__category">
                        {category}
                      </span>
                    </div>

                    <h3>{service.name}</h3>

                    <p className="pricing-card__description">
                      {service.description}
                    </p>

                    <div className="pricing-card__price">
                      <span className="pricing-card__price-label">
                        Starting from
                      </span>
                      <strong>{formatPrice(service.price)}</strong>
                    </div>

                    <div className="pricing-card__divider" />

                    <span className="pricing-card__features-title">
                      What's included
                    </span>

                    <ul className="pricing-card__features">
                      {(service.features || []).map((feature, featureIndex) => (
                        <li key={featureIndex}>
                          <span className="pricing-card__check">
                            <Check size={13} />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={`/#contact`}
                      className="pricing-card__button"
                      aria-label={`Enquire about ${service.name}`}
                    >
                      Get Started
                      <ArrowRight size={17} />
                    </a>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="pricing-empty">
              <Search size={32} />
              <h3>No services found</h3>
              <p>Try another search term or select a different category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("All Services");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="pricing-contact">
        <div className="pricing-container">
          <div className="pricing-contact__content">
            <div className="pricing-contact__icon">
              <ShieldCheck size={27} />
            </div>

            <div>
              <h2>Need help choosing the right service?</h2>
              <p>
                Our team is here to help you find the right solution
                for your business requirements.
              </p>
            </div>
          </div>

          <a href="/#contact" className="pricing-contact__button">
            Contact Our Team
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Pricing;
