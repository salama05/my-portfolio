import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Logo } from "./Logo";
import { CloseIcon, MenuIcon } from "./Icons";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/services", label: "Services" },
    { to: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed top-0 w-full glass-nav z-50" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <div className="flex items-center">
            <Logo variant="light" size="md" />
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={isActive(to) ? "nav-link-active" : "nav-link"}
                aria-current={isActive(to) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl p-2.5 text-slate-700 hover:text-primary hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`md:hidden mobile-menu-drawer ${mobileOpen ? "mobile-menu-open" : "mobile-menu-closed"}`}
        aria-hidden={!mobileOpen}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={
                isActive(to)
                  ? "block px-3 py-2 rounded-lg text-primary font-semibold bg-primary-light"
                  : "block px-3 py-2 rounded-lg text-slate-700 hover:text-primary hover:bg-primary-light font-medium transition-colors"
              }
              aria-current={isActive(to) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
