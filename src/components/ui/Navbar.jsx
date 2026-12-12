import { useState, useEffect, useRef } from "react";
import { NAV_LINKS } from "../../data/portfolioData";
import ThemeSettings from "./ThemeSettings";

function Icon({ path, size = 17 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((n) => n.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!settingsOpen) return;

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setSettingsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSettingsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [settingsOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setSettingsOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      className="fixed bottom-4 sm:bottom-5 left-1/2 z-50 -translate-x-1/2 w-max max-w-[calc(100vw-1rem)]"
      aria-label="Main navigation"
    >
      {settingsOpen && (
        <ThemeSettings onClose={() => setSettingsOpen(false)} />
      )}

      <div
        className="theme-glass flex items-center justify-center gap-0.5 sm:gap-1 px-2 sm:px-3 py-1.5 sm:py-2 rounded-2xl overflow-x-auto no-scrollbar"
        style={{
          boxShadow:
            "0 8px 40px rgba(var(--color-primary-rgb), 0.35), 0 1px 0 rgba(var(--color-text-rgb), 0.08) inset",
        }}
      >
        {NAV_LINKS.map((link) => {
          const isActive = active === link.href.replace("#", "");
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              title={link.label}
              aria-label={link.label}
              className={`flex items-center gap-1 sm:gap-1.5 rounded-xl text-sm font-medium transition-all duration-200 shrink-0
                ${
                  isActive
                    ? "px-2.5 sm:px-3 py-2"
                    : "px-2 sm:px-2.5 py-2 opacity-60 hover:opacity-95"
                }`}
              style={{
                color: "var(--color-text)",
                ...(isActive
                  ? {
                      background:
                        "linear-gradient(135deg, rgba(var(--color-primary-rgb), 0.85), rgba(var(--color-primary-dark-rgb), 0.9))",
                      boxShadow:
                        "0 2px 12px rgba(var(--color-primary-rgb), 0.55)",
                    }
                  : {}),
              }}
            >
              <Icon path={link.icon} />
              <span
                className={
                  isActive
                    ? "text-[11px] sm:text-[12px] font-bold max-w-[72px] sm:max-w-none truncate"
                    : "hidden md:inline"
                }
              >
                {link.label}
              </span>
            </a>
          );
        })}

        {/* Divider */}
        <div
          className="w-px h-5 mx-0.5 shrink-0"
          style={{ background: "rgba(var(--color-text-rgb), 0.14)" }}
          aria-hidden="true"
        />

        {/* Theme Settings Toggle */}
        <button
          type="button"
          onClick={() => setSettingsOpen((prev) => !prev)}
          title="Theme Settings"
          aria-label="Theme Settings"
          aria-expanded={settingsOpen}
          className={`flex items-center gap-1.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer shrink-0
            ${
              settingsOpen
                ? "px-2.5 sm:px-3 py-2"
                : "px-2 sm:px-2.5 py-2 opacity-70 hover:opacity-100"
            }`}
          style={{
            color: "var(--color-text)",
            ...(settingsOpen
              ? {
                  background:
                    "linear-gradient(135deg, rgba(var(--color-primary-rgb), 0.85), rgba(var(--color-primary-dark-rgb), 0.9))",
                  boxShadow:
                    "0 2px 12px rgba(var(--color-primary-rgb), 0.55)",
                }
              : {}),
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={17}
            height={17}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
          </svg>
          <span className={settingsOpen ? "hidden sm:inline text-[12px] font-bold" : "hidden lg:inline text-[13px]"}>
            Theme
          </span>
        </button>
      </div>
    </nav>
  );
}
