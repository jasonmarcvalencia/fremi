import { useEffect, useRef, useState } from "react";
import { Menu, X, Mail, Phone, ChevronDown } from "lucide-react";

const serviceItems = [
  { label: "Graving", href: "#tjenester" },
  { label: "Drenering", href: "#tjenester" },
  { label: "Tomteutgraving", href: "#tjenester" },
  { label: "Massetransport", href: "#tjenester" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openDropdown = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setServicesOpen(true);
  };

  const closeDropdown = () => {
    dropdownTimeout.current = setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        mobileOpen
          ? "bg-background"
          : scrolled
            ? "bg-background/95 backdrop-blur-md"
            : "bg-transparent"
      }`}
    >
      {/* Topbar — hidden on mobile */}
      <div className="hidden md:block transition-all duration-500">
        <div className="flex items-center justify-end gap-6 px-8 h-9">
          <a
            href="mailto:fro-fre@outlook.com"
            className="hidden sm:flex items-center gap-2 text-xs font-body text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail size={12} strokeWidth={1.5} />
            fro-fre@outlook.com
          </a>
          <a
            href="tel:+4792604072"
            className="flex items-center gap-2 text-xs font-body text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone size={12} strokeWidth={1.5} />
            926 04 072
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav>
        <div className="flex items-center justify-between px-4 md:px-8 h-14 md:h-16">
          {/* Logo */}
          <button onClick={() => scrollTo("#top")} className="font-headline text-xl md:text-2xl text-foreground tracking-wider">
            FREMI
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            <button
              onClick={() => scrollTo("#hero")}
              className="text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              Forside
            </button>

            {/* Tjenester with dropdown */}
            <div
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={closeDropdown}
            >
              <button
                onClick={() => scrollTo("#tjenester")}
                className="flex items-center gap-1.5 text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                Tjenester
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Dropdown */}
              <div
                className={`absolute top-full left-0 pt-2 transition-all duration-300 ${
                  servicesOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="bg-background/95 backdrop-blur-md border border-secondary/20 min-w-48 py-2">
                  {serviceItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => scrollTo(item.href)}
                      className="w-full text-left px-5 py-2.5 text-sm font-body text-muted-foreground hover:text-primary hover:bg-card/60 transition-colors duration-200"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollTo("#om-oss")}
              className="text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              Om oss
            </button>

            <button
              onClick={() => scrollTo("#kontakt")}
              className="text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              Kontakt
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-foreground"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-secondary/20">
          <div className="flex flex-col py-6 px-4 gap-1">
            <button
              onClick={() => scrollTo("#hero")}
              className="text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors text-left py-3"
            >
              Forside
            </button>

            {/* Mobile Tjenester with sub-items */}
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="flex items-center justify-between text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors text-left py-3"
            >
              Tjenester
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="flex flex-col pl-4 border-l border-secondary/15 ml-2 gap-1">
                <button
                  onClick={() => scrollTo("#tjenester")}
                  className="text-sm font-body text-primary hover:text-primary/80 transition-colors text-left py-2"
                >
                  Alle tjenester
                </button>
                {serviceItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollTo(item.href)}
                    className="text-sm font-body text-muted-foreground hover:text-primary transition-colors text-left py-2"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={() => scrollTo("#om-oss")}
              className="text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors text-left py-3"
            >
              Om oss
            </button>
            <button
              onClick={() => scrollTo("#kontakt")}
              className="text-sm font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors text-left py-3"
            >
              Kontakt
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
