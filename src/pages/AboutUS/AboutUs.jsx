
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Target,
  Eye,
  Lightbulb,
  Handshake,
  Users,
  FileCheck2,
  Clock3,
  CheckCircle2,
  Building2,
  TrendingUp,
  Sparkles,
  ChevronDown,
  MessageCircle,
  ClipboardCheck,
  Headset,
  Scale,
  HeartHandshake,
  BadgeCheck,
} from "lucide-react";

import "./AboutUs.css";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We believe every business relationship should be built on honesty, clarity, and transparent communication.",
  },
  {
    icon: Users,
    title: "Client First",
    description:
      "Your business goals matter. We focus on understanding your requirements and providing practical support.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description:
      "We embrace smarter processes and modern technology to make compliance simpler and more accessible.",
  },
  {
    icon: BadgeCheck,
    title: "Quality & Accuracy",
    description:
      "We value attention to detail and a responsible approach to documentation and compliance processes.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We aim to build lasting relationships by supporting businesses through different stages of their journey.",
  },
  {
    icon: HeartHandshake,
    title: "Responsible Service",
    description:
      "We approach every requirement with professionalism, care, and a commitment to dependable service.",
  },
];

const processSteps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Understand Your Needs",
    description:
      "We begin by understanding your business, your goals, and the compliance support you are looking for.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Plan the Right Solution",
    description:
      "We help identify the relevant requirements and explain the next steps in a clear and structured way.",
  },
  {
    number: "03",
    icon: FileCheck2,
    title: "Documentation & Execution",
    description:
      "We guide you through the required documentation and coordinate the process with attention to detail.",
  },
  {
    number: "04",
    icon: Headset,
    title: "Ongoing Support",
    description:
      "Our approach focuses on continued guidance so you can manage your business requirements with greater clarity.",
  },
];

const faqs = [
  {
    question: "What services does StartupTaxIndia provide?",
    answer:
      "StartupTaxIndia focuses on business registration, GST-related services, tax and compliance assistance, and other business support requirements. Contact our team to discuss the service relevant to your business.",
  },
  {
    question: "Can you help a newly started business?",
    answer:
      "Yes. We can help you understand the registration and compliance requirements relevant to your business stage and guide you through the next steps.",
  },
  {
    question: "Do you provide online assistance?",
    answer:
      "Our website is designed to make it easy to connect with us remotely. You can submit an enquiry through the contact section and discuss the process with our team.",
  },
  {
    question: "How do I get started?",
    answer:
      "Reach out through our contact form or contact details. Share a little about your business and the support you need, and our team can guide you on the next step.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

function SectionLabel({ children }) {
  return (
    <div className="about-label">
      <span className="about-label__line" />
      <span>{children}</span>
    </div>
  );
}

function AboutUs() {
  const [activeFaq, setActiveFaq] = useState(0);
  const reduceMotion = useReducedMotion();

  const animationProps = reduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.15 },
        variants: fadeUp,
      };

  return (
    <div className="about-page">
      {/* ==================== HERO SECTION START ==================== */}
      <section className="about-hero">
        <div className="about-hero__background" />

        <div className="about-container about-hero__inner">
          <motion.div
            className="about-hero__content"
            initial={reduceMotion ? false : { opacity: 0, y: 35 }}
            animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <SectionLabel>ABOUT STARTUPTAXINDIA</SectionLabel>

            <h1>
              Building stronger businesses
              <span> starts with the right support.</span>
            </h1>

            <p className="about-hero__description">
              We believe business compliance should be clear, organised, and
              easier to manage. Our goal is to help entrepreneurs and
              businesses move forward with confidence.
            </p>

            <div className="about-hero__actions">
              <a href="/#contact" className="about-button about-button--primary">
                Let's Talk About Your Business
                <ArrowRight size={18} />
              </a>

              <a href="#our-story" className="about-text-link">
                Discover Our Story
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="about-hero__trust">
              <div className="about-hero__trust-icon">
                <ShieldCheck size={19} />
              </div>
              <span>Clarity in compliance. Confidence in business.</span>
            </div>
          </motion.div>

          <motion.div
            className="about-hero__visual"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={reduceMotion ? {} : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="about-hero__image-wrap">
              <img
                src="/hero/hero-reveal.jpg"
                alt="StartupTaxIndia business and professional workspace"
                className="about-hero__image"
              />

              <div className="about-hero__image-overlay" />
            </div>

            <div className="about-hero__floating-card">
              <div className="about-hero__floating-icon">
                <TrendingUp size={21} />
              </div>
              <div>
                <strong>Grow with clarity</strong>
                <span>Support for your business journey</span>
              </div>
            </div>

            <div className="about-hero__decor about-hero__decor--one" />
            <div className="about-hero__decor about-hero__decor--two" />
          </motion.div>
        </div>

        <div className="about-hero__bottom">
          <span>01</span>
          <div />
          <span>OUR STORY</span>
        </div>
      </section>
      {/* ==================== HERO SECTION END ==================== */}

      {/* ==================== INTRODUCTION SECTION START ==================== */}
      <section className="about-intro" id="our-story">
        <div className="about-container about-intro__grid">
          <motion.div className="about-intro__heading" {...animationProps}>
            <SectionLabel>WHO WE ARE</SectionLabel>
            <h2>
              Making business
              <span> compliance simpler.</span>
            </h2>
          </motion.div>

          <motion.div className="about-intro__content" {...animationProps}>
            <p className="about-intro__lead">
              Every business has a vision. We believe administrative and
              compliance requirements should support that vision, not distract
              from it.
            </p>

            <p>
              StartupTaxIndia is focused on helping entrepreneurs, startups,
              and growing businesses navigate business registration, GST, and
              related compliance requirements. We aim to make the process more
              understandable through clear communication, structured guidance,
              and a client-focused approach.
            </p>

            <p>
              Whether you are starting a new venture or managing an established
              business, our aim is to help you understand your requirements and
              take the next step with confidence.
            </p>

            <a href="/#contact" className="about-inline-link">
              Connect with our team <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>
      {/* ==================== INTRODUCTION SECTION END ==================== */}

      {/* ==================== MISSION & VISION SECTION START ==================== */}
      <section className="about-purpose">
        <div className="about-container">
          <motion.div className="about-section-heading" {...animationProps}>
            <SectionLabel>OUR PURPOSE</SectionLabel>
            <h2>
              The principles behind
              <span> everything we do.</span>
            </h2>
            <p>
              Our purpose is rooted in helping businesses approach compliance
              with better understanding and confidence.
            </p>
          </motion.div>

          <div className="about-purpose__grid">
            <motion.article
              className="about-purpose-card about-purpose-card--mission"
              {...animationProps}
            >
              <div className="about-purpose-card__top">
                <div className="about-purpose-card__icon">
                  <Target size={27} />
                </div>
                <span>01 / OUR MISSION</span>
              </div>

              <h3>Make compliance easier to understand and manage.</h3>

              <p>
                Our mission is to provide accessible guidance and dependable
                support that helps entrepreneurs and businesses navigate
                essential registration and compliance processes.
              </p>

              <div className="about-purpose-card__bottom">
                <span>Clear guidance</span>
                <ArrowUpRight size={19} />
              </div>
            </motion.article>

            <motion.article
              className="about-purpose-card about-purpose-card--vision"
              {...animationProps}
            >
              <div className="about-purpose-card__top">
                <div className="about-purpose-card__icon">
                  <Eye size={27} />
                </div>
                <span>02 / OUR VISION</span>
              </div>

              <h3>Be a trusted support partner for growing businesses.</h3>

              <p>
                We aspire to build lasting relationships with businesses by
                making professional compliance support more approachable,
                organised, and focused on their needs.
              </p>

              <div className="about-purpose-card__bottom">
                <span>Long-term partnership</span>
                <ArrowUpRight size={19} />
              </div>
            </motion.article>
          </div>
        </div>
      </section>
      {/* ==================== MISSION & VISION SECTION END ==================== */}

      {/* ==================== VALUES SECTION START ==================== */}
      <section className="about-values">
        <div className="about-container">
          <motion.div className="about-section-heading" {...animationProps}>
            <SectionLabel>WHAT GUIDES US</SectionLabel>
            <h2>
              Values that shape
              <span> our work.</span>
            </h2>
            <p>
              The way we work matters as much as the services we provide.
              These principles guide our approach to every client interaction.
            </p>
          </motion.div>

          <motion.div
            className="about-values__grid"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.article
                  className="about-value-card"
                  variants={fadeUp}
                  key={value.title}
                >
                  <div className="about-value-card__top">
                    <div className="about-value-card__icon">
                      <Icon size={23} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{value.title}</h3>
                  <p>{value.description}</p>

                  <div className="about-value-card__line" />
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>
      {/* ==================== VALUES SECTION END ==================== */}

      {/* ==================== APPROACH SECTION START ==================== */}
      <section className="about-process">
        <div className="about-container">
          <div className="about-process__header">
            <motion.div {...animationProps}>
              <SectionLabel>HOW WE WORK</SectionLabel>
              <h2>
                A clear approach.
                <span> A better experience.</span>
              </h2>
            </motion.div>

            <motion.p {...animationProps}>
              We believe the right support starts with understanding your
              requirements and keeping every step clear.
            </motion.p>
          </div>

          <div className="about-process__grid">
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  className="about-process-card"
                  key={step.number}
                  {...animationProps}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <div className="about-process-card__top">
                    <span>{step.number}</span>
                    <div className="about-process-card__icon">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  {index !== processSteps.length - 1 && (
                    <div className="about-process-card__connector">
                      <ArrowRight size={17} />
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
      {/* ==================== APPROACH SECTION END ==================== */}

      {/* ==================== COMMITMENT SECTION START ==================== */}
      <section className="about-commitment">
        <div className="about-container about-commitment__grid">
          <motion.div className="about-commitment__content" {...animationProps}>
            <SectionLabel>OUR COMMITMENT</SectionLabel>

            <h2>
              More than a service.
              <span> A partner in your progress.</span>
            </h2>

            <p>
              Business requirements can sometimes feel complicated. We want
              to make your experience more organised by focusing on what
              matters: understanding your needs, explaining the process, and
              helping you move forward.
            </p>

            <ul className="about-commitment__list">
              <li>
                <CheckCircle2 size={19} />
                Clear communication at every stage
              </li>
              <li>
                <CheckCircle2 size={19} />
                Guidance based on your business requirements
              </li>
              <li>
                <CheckCircle2 size={19} />
                A structured approach to documentation
              </li>
              <li>
                <CheckCircle2 size={19} />
                Focus on long-term client relationships
              </li>
            </ul>

            <a href="/#services" className="about-button about-button--green">
              Explore Our Services <ArrowRight size={18} />
            </a>
          </motion.div>

          <motion.div className="about-commitment__visual" {...animationProps}>
            <div className="about-commitment__visual-main">
              <div className="about-commitment__visual-icon">
                <Building2 size={34} />
              </div>
              <span>BUILT AROUND YOUR BUSINESS</span>
              <h3>
                Your goals.
                <br />
                Our focused support.
              </h3>
              <p>
                A practical and people-focused approach to business compliance.
              </p>
              <div className="about-commitment__visual-decoration">
                <Sparkles size={72} />
              </div>
            </div>

            <div className="about-commitment__mini-card">
              <Scale size={21} />
              <span>Professional guidance</span>
            </div>
          </motion.div>
        </div>
      </section>
      {/* ==================== COMMITMENT SECTION END ==================== */}

      {/* ==================== FAQ SECTION START ==================== */}
      <section className="about-faq">
        <div className="about-container about-faq__grid">
          <motion.div className="about-faq__intro" {...animationProps}>
            <SectionLabel>HAVE QUESTIONS?</SectionLabel>
            <h2>
              A few things
              <span> you may want to know.</span>
            </h2>
            <p>
              Here are answers to some common questions about our approach
              and how to get started.
            </p>

            <a href="/#contact" className="about-inline-link">
              Ask us a question <ArrowUpRight size={17} />
            </a>
          </motion.div>

          <div className="about-faq__list">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <motion.div
                  className={`about-faq-item ${
                    isOpen ? "about-faq-item--active" : ""
                  }`}
                  key={faq.question}
                  {...animationProps}
                >
                  <button
                    type="button"
                    className="about-faq-item__question"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="about-faq-item__number">
                      0{index + 1}
                    </span>
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className="about-faq-item__chevron"
                    />
                  </button>

                  <div
                    className={`about-faq-item__answer ${
                      isOpen ? "about-faq-item__answer--open" : ""
                    }`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      {/* ==================== FAQ SECTION END ==================== */}

      {/* ==================== FINAL CTA SECTION START ==================== */}
      <section className="about-final-cta">
        <div className="about-container">
          <motion.div
            className="about-final-cta__card"
            {...animationProps}
          >
            <div className="about-final-cta__decor about-final-cta__decor--one" />
            <div className="about-final-cta__decor about-final-cta__decor--two" />

            <div className="about-final-cta__content">
              <span className="about-final-cta__eyebrow">
                <Sparkles size={15} /> LET'S BUILD SOMETHING BETTER
              </span>

              <h2>
                Ready to take the
                <span> next step in your business?</span>
              </h2>

              <p>
                Tell us what you are working on. Let's discuss how we can help
                you navigate your business requirements.
              </p>

              <div className="about-final-cta__actions">
                <a href="/#contact" className="about-button about-button--white">
                  Talk to Our Team <ArrowRight size={18} />
                </a>
                <a href="/#services" className="about-final-cta__link">
                  Explore services <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            <div className="about-final-cta__icon">
              <Handshake size={100} strokeWidth={1.1} />
            </div>
          </motion.div>
        </div>
      </section>
      {/* ==================== FINAL CTA SECTION END ==================== */}
    </div>
  );
}

export default AboutUs;
