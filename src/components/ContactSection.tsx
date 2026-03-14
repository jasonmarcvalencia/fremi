import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    consent: false,
  });

  useEffect(() => {
    if (!sectionRef.current) return;

    const elements = sectionRef.current.querySelectorAll(".contact-animate");
    elements.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would go here
    console.log("Form submitted:", formData);
  };

  return (
    <section id="kontakt" ref={sectionRef} className="section-padding relative border-t border-secondary/15">
      <div>
        {/* Header */}
        <div className="mb-16 contact-animate">
          <span className="font-body text-xs tracking-widest uppercase text-primary mb-4 block">
            Kontakt
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-foreground mb-4">
            Kontakt oss
          </h2>
          <p className="font-editorial text-muted-foreground text-lg md:text-xl">
            Kontakt oss for en hyggelig og uforpliktende prat!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Contact info */}
          <div className="contact-animate">
            <div className="flex flex-col gap-8">
              <a
                href="mailto:fro-fre@outlook.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-secondary/30 text-primary group-hover:border-primary/50 transition-colors">
                  <Mail size={18} strokeWidth={1.5} />
                </div>
                <span className="font-body text-muted-foreground group-hover:text-foreground transition-colors">
                  fro-fre@outlook.com
                </span>
              </a>

              <a
                href="tel:+4792604072"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-secondary/30 text-primary group-hover:border-primary/50 transition-colors">
                  <Phone size={18} strokeWidth={1.5} />
                </div>
                <span className="font-body text-muted-foreground group-hover:text-foreground transition-colors">
                  926 04 072
                </span>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-secondary/30 text-primary">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>
                <span className="font-body text-muted-foreground">
                  6260 Skodje
                </span>
              </div>

              <div className="mt-4 pt-8 border-t border-secondary/15">
                <p className="font-body text-xs text-muted-foreground tracking-wide">
                  Orgnr 912 166 805
                </p>
                <p className="font-body text-xs text-muted-foreground tracking-wide mt-1">
                  Fremi v/ Frode Fremmerlid
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="contact-animate flex flex-col gap-6">
            <div>
              <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                Ditt navn *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-transparent border border-secondary/30 px-4 py-3 font-body text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                placeholder="Fullt navn"
              />
            </div>

            <div>
              <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                Din epost *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-transparent border border-secondary/30 px-4 py-3 font-body text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                placeholder="din@epost.no"
              />
            </div>

            <div>
              <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                Ditt telefonnummer
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-transparent border border-secondary/30 px-4 py-3 font-body text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                placeholder="Telefonnummer"
              />
            </div>

            <div>
              <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">
                Din forespørsel *
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-transparent border border-secondary/30 px-4 py-3 font-body text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Beskriv ditt prosjekt..."
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                className="mt-1 accent-primary"
              />
              <span className="font-body text-xs text-muted-foreground">
                Jeg godtar at opplysningene brukes til kontakt
              </span>
            </label>

            <Button variant="hero" size="lg" type="submit" className="self-start mt-2 gap-3">
              <Send size={16} />
              Send forespørsel
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
