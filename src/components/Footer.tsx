import { Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Forside", href: "#hero" },
  { label: "Tjenester", href: "#tjenester" },
  { label: "Om oss", href: "#om-oss" },
  { label: "Kontakt", href: "#kontakt" },
];

const Footer = () => {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-secondary/15 px-4 md:px-8 pt-16 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand */}
        <div>
          <div className="font-headline text-2xl text-foreground tracking-wider mb-4">
            FREMI
          </div>
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            Pålitelig og sikker maskinentreprenør i Møre og Romsdal.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-headline text-sm text-foreground tracking-widest uppercase mb-4">
            Hurtiglenker
          </h4>
          <nav className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                className="font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300 text-left"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-headline text-sm text-foreground tracking-widest uppercase mb-4">
            Kontakt
          </h4>
          <div className="flex flex-col gap-3">
            <a href="mailto:fro-fre@outlook.com" className="flex items-center gap-3 font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
              <Mail size={14} strokeWidth={1.5} />
              fro-fre@outlook.com
            </a>
            <a href="tel:+4792604072" className="flex items-center gap-3 font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
              <Phone size={14} strokeWidth={1.5} />
              926 04 072
            </a>
            <span className="flex items-center gap-3 font-body text-sm text-muted-foreground">
              <MapPin size={14} strokeWidth={1.5} />
              6260 Skodje
            </span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-secondary/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs text-muted-foreground tracking-wide">
          © {new Date().getFullYear()} Fremi v/ Frode Fremmerlid. Orgnr 912 166 805. Alle rettigheter reservert.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
