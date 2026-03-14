import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Clock, Wrench } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Shield,
    title: "La fagfolk gjøre jobben",
    description: "For å sikre at jobben gjøres riktig, og for å unngå overraskelser er det alltid best å la fagfolk gjøre jobben.",
  },
  {
    icon: Clock,
    title: "Til avtalt tid og pris",
    description: "Vi holder det vi lover, og holder deg som kunde oppdatert til enhver tid.",
  },
  {
    icon: Wrench,
    title: "Fleksibel aktør",
    description: "Vi kartlegger kundens behov og tilpasser deretter en løsning som begge partner er fornøyd med.",
  },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const elements = sectionRef.current.querySelectorAll(".about-animate");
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

  return (
    <section id="om-oss" ref={sectionRef} className="relative py-24">
      {/* Header */}
      <div className="mb-16 about-animate px-4 md:px-8">
        <span className="font-body text-xs tracking-widest uppercase text-primary mb-4 block">
          Om oss
        </span>
        <h2 className="font-headline text-3xl md:text-5xl text-foreground mb-4">
          Velkommen til Fremi!
        </h2>
      </div>

      {/* About content with image */}
      <div className="grid md:grid-cols-2 gap-0 mb-24">
        {/* Image */}
        <div className="about-animate relative overflow-hidden aspect-[4/3] md:aspect-auto">
          <img
            src="/about.jpg"
            alt="Fremi maskinentreprenør"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/10" />
        </div>

        {/* Text content */}
        <div className="flex flex-col justify-center px-4 md:px-8 lg:px-16 py-12 md:py-16">
          <div className="about-animate">
            <p className="font-editorial text-xl md:text-2xl text-foreground leading-relaxed mb-6">
              Vi skal være ditt naturlige valg for å dekke etterspørselen etter en maskinentreprenør.
            </p>
          </div>
          <div className="about-animate">
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Fremi utfører grave-, og entreprenørtjenester innen privat- og næringsmarkedet i Møre og Romsdal og omegn. Det er bare å ta kontakt med oss angående arbeidsområder, vi er svært fleksible, og vi skreddersyr løsninger som er tilpasset våre kunder. Alt arbeid blir utført profesjonelt og med svært høy standard. Materialer som anvendes er av høy kvalitet fra kjente vareleverandører. Vår styrke er er tillit og fokus på beste løsninger samt alltid topp kvalitet.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Kontakt oss for en hyggelig og uforpliktende prat!
            </p>
          </div>
        </div>
      </div>

      {/* Values — full bleed */}
      <div className="grid md:grid-cols-3 gap-px bg-secondary/15">
        {values.map((value) => {
          const Icon = value.icon;
          return (
            <div key={value.title} className="about-animate group relative industrial-border bg-background p-8 md:p-10 overflow-hidden transition-colors duration-500 hover:bg-card/60">
              {/* Accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              <div className="w-10 h-10 flex items-center justify-center border border-secondary/30 text-primary mb-6 group-hover:border-primary/60 group-hover:teal-glow transition-all duration-500">
                <Icon size={20} strokeWidth={1.5} className="transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="font-headline text-lg text-foreground mb-3 group-hover:text-primary transition-colors duration-500">
                {value.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/70 transition-colors duration-500">
                {value.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AboutSection;
