
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  Layers,
  FileCheck,
  Receipt,
  Calculator,
  Building2,
  ShieldCheck,
  Headset,
  Clock3,
  Copy,
  Check,
  MessageCircle,
  Sparkles,
  ChevronRight,
  BookOpen,
  HelpCircle,
  SearchX,
} from "lucide-react";

import { faqCategories, faqQuestions } from "./faqData";
import "./FAQ.css";

const categoryIcons = {
  Layers,
  FileCheck,
  Receipt,
  Calculator,
  Building2,
  ShieldCheck,
  Headset,
};

const categoryNames = {
  registration: "GST Registration",
  returns: "GST Returns",
  payments: "GST Payments",
  business: "Business Setup",
  compliance: "Compliance",
  support: "Pricing & Support",
};

function FAQ() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeQuestion, setActiveQuestion] = useState(faqQuestions[0]);
  const [copied, setCopied] = useState(false);
  const explorerRef = useRef(null);

  const filteredQuestions = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return faqQuestions.filter((item) => {
      const matchesCategory =
        activeCategory === "all" ||
        item.category === activeCategory;

      const matchesSearch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        categoryNames[item.category].toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  useEffect(() => {
    if (
      !filteredQuestions.some(
        (item) => item.id === activeQuestion?.id
      )
    ) {
      setActiveQuestion(filteredQuestions[0] || null);
    }
  }, [filteredQuestions, activeQuestion]);

  useEffect(() => {
    const elements = document.querySelectorAll(".faq-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("faq-reveal--visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("faq-reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const selectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setSearchTerm("");
  };

  const selectQuestion = (question) => {
    setActiveQuestion(question);
    setCopied(false);
  };

  const scrollToExplorer = () => {
    explorerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setActiveCategory("all");
  };

  const clearSearch = () => {
    setSearchTerm("");
    setActiveCategory("all");
  };

  const copyAnswer = async () => {
    if (!activeQuestion?.answer) return;

    try {
      await navigator.clipboard.writeText(
        `${activeQuestion.question}\n\n${activeQuestion.answer}`
      );

      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const popularQuestions = faqQuestions.filter(
    (item) => item.popular
  );

  const relatedQuestions =
    activeQuestion?.related
      ?.map((id) => faqQuestions.find((item) => item.id === id))
      .filter(Boolean) || [];

  return (
    <div className="faq-page">
      {/* HERO */}
      <section className="faq-hero">
        <div className="faq-hero__orb faq-hero__orb--one" />
        <div className="faq-hero__orb faq-hero__orb--two" />

        <div className="faq-container faq-hero__grid">
          <div className="faq-hero__content">
            <div className="faq-eyebrow">
              <span />
              YOUR KNOWLEDGE CENTRE
            </div>

            <h1>
              Questions deserve
              <br />
              <span>clear answers.</span>
            </h1>

            <p>
              Explore practical answers to your GST, taxation and
              business compliance questions. Find the clarity you
              need to move your business forward.
            </p>

            <div className="faq-hero__search">
              <Search size={19} />

              <input
                type="search"
                placeholder="Search your question..."
                value={searchTerm}
                onChange={handleSearch}
                onFocus={scrollToExplorer}
                aria-label="Search frequently asked questions"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}

              <button
                type="button"
                className="faq-hero__search-button"
                onClick={scrollToExplorer}
              >
                Explore
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="faq-hero__meta">
              <span>
                <BookOpen size={15} />
                {faqQuestions.length}+ helpful answers
              </span>
              <span>
                <ShieldCheck size={15} />
                Business-focused guidance
              </span>
            </div>
          </div>

          <div className="faq-hero__visual">
            <div className="faq-hero__visual-ring" />

            <div className="faq-hero__main-card">
              <div className="faq-hero__card-top">
                <div className="faq-hero__card-icon">
                  <HelpCircle size={25} />
                </div>
                <span>KNOWLEDGE HUB</span>
              </div>

              <h3>
                What would you
                <br />
                like to understand?
              </h3>

              <p>
                Find answers, explore topics and make informed
                business decisions.
              </p>

              <div className="faq-hero__card-bottom">
                <span>Explore answers</span>
                <ArrowUpRight size={18} />
              </div>
            </div>

            <div className="faq-floating-card faq-floating-card--top">
              <div className="faq-floating-card__icon faq-floating-card__icon--green">
                <FileCheck size={18} />
              </div>
              <div>
                <strong>GST Registration</strong>
                <span>Start with the basics</span>
              </div>
            </div>

            <div className="faq-floating-card faq-floating-card--bottom">
              <div className="faq-floating-card__icon faq-floating-card__icon--blue">
                <Calculator size={18} />
              </div>
              <div>
                <strong>Tax & Compliance</strong>
                <span>Understand your obligations</span>
              </div>
            </div>

            <div className="faq-hero__spark">
              <Sparkles size={25} />
            </div>
          </div>
        </div>

        <div className="faq-hero__bottom">
          <span>START EXPLORING</span>
          <div />
          <span>01 / KNOWLEDGE</span>
        </div>
      </section>

      {/* CATEGORY EXPLORER */}
      <section className="faq-categories">
        <div className="faq-container">
          <div className="faq-section-heading faq-reveal">
            <div>
              <div className="faq-eyebrow">
                <span />
                EXPLORE BY TOPIC
              </div>

              <h2>
                Find your answer.
                <br />
                <span>Start with a category.</span>
              </h2>
            </div>

            <p>
              Choose a topic to explore questions and guidance
              related to your business requirements.
            </p>
          </div>

          <div className="faq-category-grid">
            {faqCategories
              .filter((category) => category.id !== "all")
              .map((category, index) => {
                const Icon = categoryIcons[category.icon];
                const count = faqQuestions.filter(
                  (item) => item.category === category.id
                ).length;

                return (
                  <button
                    type="button"
                    key={category.id}
                    className={`faq-category-card faq-reveal ${
                      activeCategory === category.id
                        ? "faq-category-card--active"
                        : ""
                    }`}
                    style={{ "--faq-delay": `${index * 70}ms` }}
                    onClick={() => {
                      selectCategory(category.id);
                      scrollToExplorer();
                    }}
                  >
                    <div className="faq-category-card__top">
                      <div className="faq-category-card__icon">
                        <Icon size={23} />
                      </div>

                      <ArrowUpRight size={18} />
                    </div>

                    <h3>{category.title}</h3>
                    <p>{category.description}</p>

                    <div className="faq-category-card__bottom">
                      <span>{count} Questions</span>
                      <ChevronRight size={16} />
                    </div>
                  </button>
                );
              })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ANSWER EXPLORER */}
      <section
        className="faq-explorer"
        ref={explorerRef}
        id="faq-explorer"
      >
        <div className="faq-container">
          <div className="faq-section-heading faq-reveal">
            <div>
              <div className="faq-eyebrow">
                <span />
                ANSWER EXPLORER
              </div>

              <h2>
                Let's get to the
                <br />
                <span>right answer.</span>
              </h2>
            </div>

            <p>
              Browse questions on the left and discover detailed
              answers on the right. Everything is organised to
              help you find information faster.
            </p>
          </div>

          <div className="faq-explorer__layout faq-reveal">
            {/* QUESTION PANEL */}
            <div className="faq-question-panel">
              <div className="faq-question-panel__header">
                <div>
                  <span>YOUR QUESTIONS</span>
                  <strong>{filteredQuestions.length} Results</strong>
                </div>

                <span className="faq-question-panel__badge">
                  <Sparkles size={13} />
                  Explore
                </span>
              </div>

              <div className="faq-question-panel__search">
                <Search size={16} />

                <input
                  type="search"
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={handleSearch}
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div className="faq-question-panel__filters">
                {faqCategories.map((category) => (
                  <button
                    type="button"
                    key={category.id}
                    className={
                      activeCategory === category.id
                        ? "faq-filter faq-filter--active"
                        : "faq-filter"
                    }
                    onClick={() =>
                      selectCategory(category.id)
                    }
                  >
                    {category.title}
                  </button>
                ))}
              </div>

              <div className="faq-question-list">
                {filteredQuestions.length > 0 ? (
                  filteredQuestions.map((question, index) => (
                    <button
                      type="button"
                      key={question.id}
                      className={`faq-question-item ${
                        activeQuestion?.id === question.id
                          ? "faq-question-item--active"
                          : ""
                      }`}
                      onClick={() => selectQuestion(question)}
                    >
                      <span className="faq-question-item__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="faq-question-item__text">
                        <strong>{question.question}</strong>
                        <small>
                          {categoryNames[question.category]}
                        </small>
                      </span>

                      <ChevronRight size={17} />
                    </button>
                  ))
                ) : (
                  <div className="faq-no-results">
                    <SearchX size={28} />
                    <strong>No matching questions</strong>
                    <p>
                      Try a different keyword or select another
                      category.
                    </p>
                    <button
                      type="button"
                      onClick={clearSearch}
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ANSWER PANEL */}
            <div className="faq-answer-panel">
              {activeQuestion ? (
                <>
                  <div className="faq-answer-panel__top">
                    <span className="faq-answer-panel__category">
                      {categoryNames[activeQuestion.category]}
                    </span>

                    <span className="faq-answer-panel__read">
                      <Clock3 size={14} />
                      {activeQuestion.readTime}
                    </span>
                  </div>

                  <div className="faq-answer-panel__number">
                    QUESTION /{" "}
                    {String(activeQuestion.id).padStart(2, "0")}
                  </div>

                  <h3>{activeQuestion.question}</h3>

                  <div className="faq-answer-panel__divider" />

                  <div className="faq-answer-panel__answer">
                    <span>THE ANSWER</span>
                    <p>{activeQuestion.answer}</p>
                  </div>

                  <div className="faq-answer-panel__actions">
                    <button
                      type="button"
                      className="faq-copy-button"
                      onClick={copyAnswer}
                    >
                      {copied ? (
                        <Check size={15} />
                      ) : (
                        <Copy size={15} />
                      )}
                      {copied ? "Copied" : "Copy answer"}
                    </button>

                    <a href="/#contact" className="faq-expert-link">
                      Need more help?
                      <ArrowUpRight size={15} />
                    </a>
                  </div>

                  {relatedQuestions.length > 0 && (
                    <div className="faq-related">
                      <span>YOU MAY ALSO WANT TO KNOW</span>

                      <div>
                        {relatedQuestions.map((related) => (
                          <button
                            type="button"
                            key={related.id}
                            onClick={() => selectQuestion(related)}
                          >
                            {related.question}
                            <ArrowUpRight size={14} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="faq-answer-empty">
                  <HelpCircle size={38} />
                  <h3>Select a question</h3>
                  <p>
                    Choose a question from the list to explore
                    its detailed answer.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR QUESTIONS */}
      <section className="faq-popular">
        <div className="faq-container">
          <div className="faq-section-heading faq-reveal">
            <div>
              <div className="faq-eyebrow">
                <span />
                MOST EXPLORED
              </div>

              <h2>
                Questions people
                <br />
                <span>ask the most.</span>
              </h2>
            </div>

            <p>
              Get quick access to some of the most commonly
              discussed GST and business compliance topics.
            </p>
          </div>

          <div className="faq-popular__grid">
            {popularQuestions.slice(0, 6).map((question, index) => (
              <button
                type="button"
                key={question.id}
                className="faq-popular-card faq-reveal"
                style={{ "--faq-delay": `${index * 70}ms` }}
                onClick={() => {
                  setActiveCategory("all");
                  setSearchTerm("");
                  selectQuestion(question);
                  scrollToExplorer();
                }}
              >
                <span className="faq-popular-card__number">
                  0{index + 1}
                </span>

                <h3>{question.question}</h3>

                <div>
                  <span>{categoryNames[question.category]}</span>
                  <ArrowUpRight size={17} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERT SUPPORT CTA */}
      <section className="faq-support">
        <div className="faq-container">
          <div className="faq-support__card faq-reveal">
            <div className="faq-support__decoration" />

            <div className="faq-support__content">
              <div className="faq-eyebrow faq-eyebrow--light">
                <span />
                PERSONAL GUIDANCE
              </div>

              <h2>
                Still have questions?
                <br />
                <span>Let's find the answer together.</span>
              </h2>

              <p>
                Every business is different. Talk to our team
                about your requirements and get guidance on the
                next steps for your business.
              </p>

              <div className="faq-support__actions">
                <a href="/#contact" className="faq-support__button">
                  Talk to an Expert
                  <ArrowRight size={17} />
                </a>

                <a
                  href="mailto:hello@gstsite.in"
                  className="faq-support__email"
                >
                  <MessageCircle size={17} />
                  Contact our team
                </a>
              </div>
            </div>

            <div className="faq-support__symbol">
              <Headset size={100} strokeWidth={1} />
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="faq-disclaimer">
        <div className="faq-container">
          <ShieldCheck size={16} />
          <p>
            Information on this page is for general guidance
            only and should not be treated as professional tax
            or legal advice. Applicability depends on the
            facts of each case and current regulations.
          </p>
        </div>
      </div>
    </div>
  );
}

export default FAQ;
