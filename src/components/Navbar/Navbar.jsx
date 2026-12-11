
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const navbarLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "GST Solutions", href: "/gst-solutions" },
  { label: "FAQ", href: "/faq" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 820) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleNavigation = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`gst-navbar ${
        isScrolled ? "gst-navbar--scrolled" : ""
      }`}
    >
      <div className="gst-navbar__container">

        {/* LOGO */}
        <Link
          to="/"
          className="gst-navbar__brand"
          onClick={handleNavigation}
          aria-label="Startup Tax India Home"
        >
          <img
            src="/logo.png"
            alt="Startup Tax India"
            className="gst-navbar__logo"
          />
        </Link>

        {/* NAVIGATION */}
        <nav
          id="gst-navbar-menu"
          className={`gst-navbar__menu ${
            menuOpen ? "gst-navbar__menu--open" : ""
          }`}
          aria-label="Main navigation"
        >
          {navbarLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="gst-navbar__link"
              onClick={handleNavigation}
            >
              {link.label}
            </Link>
          ))}

          {/* TALK TO EXPERT - CONTACT PAGE */}
          <Link
            to="/contact"
            className="gst-navbar__cta"
            onClick={handleNavigation}
          >
            Talk to Expert
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="gst-navbar__toggle"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="gst-navbar-menu"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          {menuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>

      </div>
    </header>
  );
}
