import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const offeringsLinks = [
  { to: "/offerings/school-kids", label: "School Kids" },
  { to: "/offerings/college-students", label: "College Students" },
  { to: "/offerings/family-group", label: "Family Group" },
  { to: "/offerings/professionals", label: "Professionals" },
  { to: "/offerings/customized-group", label: "Customized Group" },
];

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/why", label: "Why Conversation Space" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/gallery", label: "Gallery" },
  { to: "/membership", label: "Membership" },
  { to: "/contact", label: "Contact Us" },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileOfferingsOpen, setMobileOfferingsOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const location = useLocation();

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="container-soft mt-2 md:mt-4 px-4">
        <nav className="glass rounded-full px-4 py-2 md:px-5 md:py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 bg-transparent border-0 p-0 shadow-none">
            <img
              src={logo}
              alt="E & E Space — Explore Emotions logo"
              className="h-7 md:h-9 w-auto bg-transparent"
            />
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
            {navLinks.slice(0, 2).map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`hover:text-primary transition-smooth text-sm ${isActive(l.to) ? "text-primary font-medium" : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}

            {/* Mega Dropdown — Our Offerings */}
            <li className="relative" onMouseEnter={() => setDesktopDropdownOpen(true)} onMouseLeave={() => setDesktopDropdownOpen(false)}>
              <Link
                to="/offerings"
                className={`flex items-center gap-1 hover:text-primary transition-smooth text-sm ${isActive("/offerings") ? "text-primary font-medium" : ""}`}
              >
                Our Offerings <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${desktopDropdownOpen ? "rotate-180" : ""}`} />
              </Link>

              <AnimatePresence>
                {desktopDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 glass rounded-2xl shadow-card-soft border border-border/60 overflow-hidden py-2 z-50"
                  >
                    {offeringsLinks.map((o) => (
                      <Link
                        key={o.to}
                        to={o.to}
                        className={`block px-4 py-2.5 text-sm hover:bg-primary/8 hover:text-primary transition-smooth ${isActive(o.to) ? "text-primary font-medium bg-primary/5" : "text-foreground/80"}`}
                        onClick={() => setDesktopDropdownOpen(false)}
                      >
                        {o.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {navLinks.slice(2).map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`hover:text-primary transition-smooth text-sm ${isActive(l.to) ? "text-primary font-medium" : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:block shrink-0">
            <Button asChild variant="hero" size="sm">
              <Link to="/membership">Become a Member</Link>
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass mt-2 rounded-3xl p-5 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.slice(0, 2).map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-2.5 rounded-xl text-sm hover:bg-primary/8 hover:text-primary transition-smooth ${isActive(l.to) ? "text-primary font-medium bg-primary/5" : "text-foreground/80"}`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}

                {/* Mobile Offerings Accordion */}
                <li>
                  <button
                    onClick={() => setMobileOfferingsOpen(!mobileOfferingsOpen)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm hover:bg-primary/8 hover:text-primary transition-smooth ${isActive("/offerings") ? "text-primary font-medium bg-primary/5" : "text-foreground/80"}`}
                  >
                    Our Offerings
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileOfferingsOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileOfferingsOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden ml-3 border-l-2 border-primary/20 pl-3 mt-1 space-y-0.5"
                      >
                        <li>
                          <Link
                            to="/offerings"
                            onClick={() => { setMobileOpen(false); setMobileOfferingsOpen(false); }}
                            className={`block px-3 py-2 rounded-xl text-sm hover:bg-primary/8 hover:text-primary transition-smooth ${location.pathname === "/offerings" ? "text-primary font-medium" : "text-foreground/70"}`}
                          >
                            All Offerings
                          </Link>
                        </li>
                        {offeringsLinks.map((o) => (
                          <li key={o.to}>
                            <Link
                              to={o.to}
                              onClick={() => { setMobileOpen(false); setMobileOfferingsOpen(false); }}
                              className={`block px-3 py-2 rounded-xl text-sm hover:bg-primary/8 hover:text-primary transition-smooth ${isActive(o.to) ? "text-primary font-medium bg-primary/5" : "text-foreground/70"}`}
                            >
                              {o.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>

                {navLinks.slice(2).map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-2.5 rounded-xl text-sm hover:bg-primary/8 hover:text-primary transition-smooth ${isActive(l.to) ? "text-primary font-medium bg-primary/5" : "text-foreground/80"}`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}

                <li className="pt-1">
                  <Button asChild variant="hero" className="w-full">
                    <Link to="/membership" onClick={() => setMobileOpen(false)}>
                      Become a Member
                    </Link>
                  </Button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
