
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Headphones,
  ChevronDown,
  Building2,
  FileText,
  Globe,
} from "lucide-react";
import "./Contact.css";

/*
  STARTUP TAX INDIA CONTACT CONFIGURATION
*/
const CONTACT_INFO = {
  phone: "+91 9818105882",
  email: "info@satrtuptaxindia.com",
  address: "Sector 63, Noida, Uttar Pradesh, India",
  hours: "Monday – Saturday | 9:30 AM – 6:30 PM",
};

const services = [
  "GST Registration",
  "GST Return Filing",
  "Company Registration",
  "LLP Registration",
  "Annual Compliance",
  "NGO & Section 8 Registration",
  "Income Tax & TDS",
  "Other Services",
];

const faqs = [
  {
    question: "How can I get started with Startup Tax India?",
    answer:
      "Submit the enquiry form with your requirements. Our team can then review your enquiry and guide you through the next steps.",
  },
  {
    question: "Can I enquire about multiple services?",
    answer:
      "Yes. Select the service that best matches your requirement and explain any additional requirements in the message field.",
  },
  {
    question: "How do I know which service is right for my business?",
    answer:
      "Share a few details about your business and your requirement. Our team can help you understand the relevant services and process.",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setStatus("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[+]?[\d\s()-]{8,18}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.service) {
      newErrors.service = "Please select a service.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please describe your requirement.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Please enter at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      setStatus("");
      return;
    }

    /*
      Frontend enquiry event.
      Backend/email integration is still required to deliver enquiries.
    */
    window.dispatchEvent(
      new CustomEvent("gst:contact-submit", {
        detail: { ...formData },
      })
    );

    setStatus(
      "Your enquiry has been validated. Please connect the form to your email/backend service to receive enquiries."
    );
  };

  return (
    <main className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-container">
          <div className="contact-hero__content">
            <div className="contact-eyebrow">
              <MessageCircle size={15} />
              <span>WE'RE HERE TO HELP</span>
            </div>

            <h1>
              Let's Talk About
              <br />
              <span>Your Business.</span>
            </h1>

            <p>
              Have a question about registrations, taxation or compliance?
              Connect with our team and get the guidance you need to move
              your business forward.
            </p>

            <div className="contact-hero__actions">
              <a
                href="#contact-form"
                className="contact-btn contact-btn--primary"
              >
                Send an Enquiry
                <ArrowRight size={18} />
              </a>

              <a
                href="#contact-details"
                className="contact-btn contact-btn--outline"
              >
                Explore Contact Details
              </a>
            </div>

            <div className="contact-hero__trust">
              <span>
                <ShieldCheck size={17} />
                Professional Guidance
              </span>
              <span>
                <Headphones size={17} />
                Dedicated Support
              </span>
            </div>
          </div>

          <div className="contact-hero__visual">
            <div className="contact-hero__decor contact-hero__decor--one" />
            <div className="contact-hero__decor contact-hero__decor--two" />

            <div className="contact-visual-card">
              <div className="contact-visual-card__icon">
                <MessageCircle size={30} />
              </div>

              <span className="contact-visual-card__eyebrow">
                YOUR BUSINESS. OUR PRIORITY.
              </span>

              <h2>
                Every great business
                <span> starts with a conversation.</span>
              </h2>

              <p>
                Tell us what you need. We'll help you understand the
                next steps.
              </p>

              <div className="contact-visual-card__bottom">
                <div className="contact-avatar">
                  <Headphones size={19} />
                </div>
                <div>
                  <strong>Let's connect</strong>
                  <span>We're ready to listen.</span>
                </div>
                <ArrowRight size={20} />
              </div>
            </div>

            <div className="contact-floating contact-floating--top">
              <CheckCircle2 size={17} />
              Business Support
            </div>

            <div className="contact-floating contact-floating--bottom">
              <ShieldCheck size={18} />
              Trusted Guidance
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="contact-details" id="contact-details">
        <div className="contact-container">
          <div className="contact-section-heading">
            <span>GET IN TOUCH</span>
            <h2>We're Just a Message Away</h2>
            <p>
              Reach out through your preferred channel. We're here to
              understand your requirements.
            </p>
          </div>

          <div className="contact-details-grid">
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, "")}`}
              className="contact-info-card"
            >
              <div className="contact-info-card__icon contact-info-card__icon--blue">
                <Phone size={23} />
              </div>
              <span className="contact-info-card__label">CALL US</span>
              <h3>{CONTACT_INFO.phone}</h3>
              <p>Speak with our team</p>
              <span className="contact-info-card__link">
                Call us <ArrowRight size={15} />
              </span>
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="contact-info-card"
            >
              <div className="contact-info-card__icon contact-info-card__icon--green">
                <Mail size={23} />
              </div>
              <span className="contact-info-card__label">EMAIL US</span>
              <h3>{CONTACT_INFO.email}</h3>
              <p>Send us your requirements</p>
              <span className="contact-info-card__link">
                Email us <ArrowRight size={15} />
              </span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Sector+63+Noida+Uttar+Pradesh+India"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-info-card__icon contact-info-card__icon--purple">
                <MapPin size={23} />
              </div>
              <span className="contact-info-card__label">OUR OFFICE</span>
              <h3>Visit Our Office</h3>
              <p>{CONTACT_INFO.address}</p>
              <span className="contact-info-card__link">
                View on map <MapPin size={15} />
              </span>
            </a>

            <div className="contact-info-card">
              <div className="contact-info-card__icon contact-info-card__icon--orange">
                <Clock3 size={23} />
              </div>
              <span className="contact-info-card__label">WORKING HOURS</span>
              <h3>Business Hours</h3>
              <p>{CONTACT_INFO.hours}</p>
              <span className="contact-info-card__link">
                Plan your visit <Clock3 size={15} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section" id="contact-form">
        <div className="contact-container contact-form-layout">
          <div className="contact-form-intro">
            <span className="contact-form-intro__eyebrow">
              SEND US A MESSAGE
            </span>

            <h2>
              Tell Us What
              <br />
              <span>You Need.</span>
            </h2>

            <p>
              Complete the enquiry form and share your requirements.
              Providing accurate information will help us understand
              how we can assist you.
            </p>

            <div className="contact-form-points">
              <div>
                <span><CheckCircle2 size={18} /></span>
                <div>
                  <strong>Share your requirements</strong>
                  <p>Tell us about your business and service needs.</p>
                </div>
              </div>

              <div>
                <span><CheckCircle2 size={18} /></span>
                <div>
                  <strong>Get clear guidance</strong>
                  <p>Understand the process and next steps.</p>
                </div>
              </div>

              <div>
                <span><CheckCircle2 size={18} /></span>
                <div>
                  <strong>Move forward confidently</strong>
                  <p>Get support for your business requirements.</p>
                </div>
              </div>
            </div>

            <div className="contact-form-note">
              <ShieldCheck size={21} />
              <p>
                Please do not include passwords, OTPs or other
                confidential account credentials in this form.
              </p>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-card__heading">
              <div>
                <span>ENQUIRY FORM</span>
                <h3>How can we help you?</h3>
              </div>
              <div className="contact-form-card__heading-icon">
                <FileText size={23} />
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">
                    Full Name <span>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <small className="contact-field__error">
                      {errors.name}
                    </small>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">
                    Email Address <span>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <small className="contact-field__error">
                      {errors.email}
                    </small>
                  )}
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-phone">
                    Phone Number <span>*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 9818105882"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <small className="contact-field__error">
                      {errors.phone}
                    </small>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-company">
                    Company Name
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-service">
                  Select a Service <span>*</span>
                </label>

                <div className="contact-select-wrap">
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                  >
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option value={service} key={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={17} />
                </div>

                {errors.service && (
                  <small className="contact-field__error">
                    {errors.service}
                  </small>
                )}
              </div>

              <div className="contact-field">
                <div className="contact-message-label">
                  <label htmlFor="contact-message">
                    Your Message <span>*</span>
                  </label>
                  <span>{formData.message.length}/1000</span>
                </div>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  maxLength="1000"
                  placeholder="Tell us a little about your requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                />

                {errors.message && (
                  <small className="contact-field__error">
                    {errors.message}
                  </small>
                )}
              </div>

              <button type="submit" className="contact-submit-btn">
                Submit Your Enquiry
                <Send size={17} />
              </button>

              {status && (
                <div className="contact-form-status" role="status">
                  <CheckCircle2 size={18} />
                  <span>{status}</span>
                </div>
              )}

              <p className="contact-form-disclaimer">
                By submitting this form, you confirm that the information
                provided is accurate and may be used to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* WHY CONTACT US */}
      <section className="contact-why">
        <div className="contact-container">
          <div className="contact-section-heading">
            <span>WHY CONNECT WITH US</span>
            <h2>Business Support That Starts With Listening</h2>
            <p>
              We focus on understanding your requirements before
              recommending the next step.
            </p>
          </div>

          <div className="contact-why-grid">
            <article>
              <div><MessageCircle size={24} /></div>
              <h3>Clear Communication</h3>
              <p>
                Get understandable information about your service
                requirements and processes.
              </p>
            </article>

            <article>
              <div><Building2 size={24} /></div>
              <h3>Business-Focused Support</h3>
              <p>
                Discuss your business requirements and explore
                relevant compliance solutions.
              </p>
            </article>

            <article>
              <div><Globe size={24} /></div>
              <h3>Convenient Enquiries</h3>
              <p>
                Reach out through our contact form, email or phone
                using your preferred channel.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="contact-faq">
        <div className="contact-container contact-faq-layout">
          <div className="contact-faq-heading">
            <span>HAVE QUESTIONS?</span>
            <h2>Frequently Asked Questions</h2>
            <p>
              A few quick answers to help you get started.
            </p>
          </div>

          <div className="contact-faq-list">
            {faqs.map((faq, index) => (
              <div
                className={`contact-faq-item ${
                  openFaq === index ? "active" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  aria-expanded={openFaq === index}
                >
                  {faq.question}
                  <ChevronDown size={19} />
                </button>

                {openFaq === index && (
                  <div className="contact-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
