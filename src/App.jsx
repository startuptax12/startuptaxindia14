
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./styles/global.css";

/* =========================================================
   SHARED COMPONENTS
========================================================= */

const Navbar = lazy(() => import("./components/Navbar/Navbar"));
const Footer = lazy(() => import("./components/Footer/Footer"));

const ScrollToTop = lazy(() =>
  import("./components/ScrollToTop/ScrollToTop")
);

/* =========================================================
   HOMEPAGE COMPONENTS
========================================================= */

const Hero = lazy(() => import("./components/Hero/Hero"));
const Stats = lazy(() => import("./components/Stats/Stats"));
const Services = lazy(() => import("./components/Services/Services"));

const HowItWorks = lazy(() =>
  import("./components/HowItWorks/HowItWorks")
);

const Industries = lazy(() =>
  import("./components/Industries/Industries")
);

const GSTCalculator = lazy(() =>
  import("./components/GSTCalculator/GSTCalculator")
);

const CompareStructures = lazy(() =>
  import("./components/CompareStructures/CompareStructures")
);

const Testimonials = lazy(() =>
  import("./components/Testimonials/Testimonials")
);

// Existing homepage Pricing section
const Pricing = lazy(() =>
  import("./components/Pricing/Pricing")
);

const FAQ = lazy(() => import("./components/FAQ/FAQ"));
const CTA = lazy(() => import("./components/CTA/CTA"));

// Existing homepage Contact section
const HomeContact = lazy(() =>
  import("./components/Contact/Contact")
);

/* =========================================================
   DEDICATED PAGES
========================================================= */

// About Us Page
const AboutUs = lazy(() =>
  import("./pages/AboutUs/AboutUs")
);

// Dedicated Services Page
const ServicesPage = lazy(() =>
  import("./pages/Services/Services")
);

// Dedicated GST Solutions Page
const GSTSolutions = lazy(() =>
  import("./pages/GSTSolutions/GSTSolutions")
);

// Dedicated FAQ Page
const FAQPage = lazy(() =>
  import("./pages/FAQ/FAQ")
);

// Dedicated Pricing Page
const PricingPage = lazy(() =>
  import("./pages/Pricing/Pricing")
);

// Dedicated Contact Page
const ContactPage = lazy(() =>
  import("./pages/Contact/Contact")
);

/* =========================================================
   PAGE LOADER
========================================================= */

function PageLoader() {
  return (
    <div className="page-loader">
      <div className="page-loader__spinner" />
      <span>Loading...</span>
    </div>
  );
}

/* =========================================================
   HOMEPAGE
========================================================= */

function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <Industries />
      <GSTCalculator />
      <CompareStructures />
      <Testimonials />

      {/* Existing Homepage Pricing Section */}
      <Pricing />

      <FAQ />
      <CTA />

      {/* Existing Homepage Contact Section */}
      <HomeContact />
    </>
  );
}

/* =========================================================
   NOT FOUND PAGE
========================================================= */

function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found__content">
        <span className="not-found__code">404</span>

        <h1>Page Not Found</h1>

        <p>
          Sorry, the page you are looking for does not exist
          or may have been moved.
        </p>

        <a href="/" className="not-found__button">
          Back to Home
        </a>
      </div>
    </section>
  );
}

/* =========================================================
   MAIN APPLICATION
========================================================= */

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <div className="gst-page">

          {/* Shared Navbar */}
          <Navbar />

          {/* Application Routes */}
          <main>
            <Routes>

              {/* Homepage */}
              <Route
                path="/"
                element={<HomePage />}
              />

              {/* About Us */}
              <Route
                path="/about-us"
                element={<AboutUs />}
              />

              {/* Services */}
              <Route
                path="/services"
                element={<ServicesPage />}
              />

              {/* GST Solutions */}
              <Route
                path="/gst-solutions"
                element={<GSTSolutions />}
              />

              {/* Dedicated FAQ */}
              <Route
                path="/faq"
                element={<FAQPage />}
              />

              {/* Dedicated Pricing */}
              <Route
                path="/pricing"
                element={<PricingPage />}
              />

              {/* Dedicated Contact */}
              <Route
                path="/contact"
                element={<ContactPage />}
              />

              {/* Invalid Routes */}
              <Route
                path="*"
                element={<NotFound />}
              />

            </Routes>
          </main>

          {/* Shared Footer */}
          <Footer />

          {/* Scroll To Top */}
          <ScrollToTop />

        </div>
      </Suspense>
    </BrowserRouter>
  );
}

/* =========================================================
   ES MODULE EXPORT
========================================================= */

export default App;
