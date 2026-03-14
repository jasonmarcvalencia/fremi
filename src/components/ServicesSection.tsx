import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shovel, Droplets, Mountain, Truck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Shovel,
    title: "Graving",
    image: "/image/1.jpg",
    imagePosition: "center 70%",
    description:
      "Vi utfører alt innen grunnarbeid og graving. Trenger du hjelp ved planering for grunnmur er vi de rette til saken. Vi graver også grøfter for legging av vann- og avløpsrør. Velg oss, og du får en solid aktør innen grunn- og betong!",
  },
  {
    icon: Droplets,
    title: "Drenering",
    image: "/image/2.jpg",
    imagePosition: "center 60%",
    description:
      "God drenering rundt huset hindrer fukt- og kondensskader i grunnmuren. Om du kun isolerer innvendig er faren større for at det oppstår fukt. Vi tar jobben for deg!",
  },
  {
    icon: Mountain,
    title: "Tomteutgraving",
    image: "/image/3.jpg",
    imagePosition: "center 55%",
    description:
      "Vi graver tomtene for deg! Et bra resultat krever godt grunnarbeid. Vi utfører alltid grunnarbeid i henhold til Norsk Standard og vi har lang erfaring innen faget!",
  },
  {
    icon: Truck,
    title: "Massetransport",
    image: "/image/4.jpg",
    imagePosition: "center 45%",
    description:
      "Vi sørger for at overskuddsmasse etter graving blir fraktet vekk. Vi skaffer også jord, stein og singel ved behov. Ta kontakt for priser.",
  },
];

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll(".service-card");

    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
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
    <section
      id="tjenester"
      ref={sectionRef}
      className="relative py-24"
    >
      {/* Section header */}
      <div className="mb-20 px-4 md:px-8">
        <span className="font-body text-xs tracking-widest uppercase text-primary mb-4 block">
          Tjenester
        </span>
        <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl text-foreground">
          Graving, drenering og transport
          <br className="hidden md:block" />
          <span className="text-primary"> av masser i Møre og Romsdal!</span>
        </h2>
      </div>

      {/* Service rows */}
      <div ref={cardsRef} className="flex flex-col border-t border-secondary/15">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className="service-card group relative border-b border-secondary/15 overflow-hidden transition-colors duration-500 hover:bg-card/40"
            >
              {/* Hover accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-0 bg-primary transition-all duration-500 group-hover:w-1 z-10" />

              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 px-4 md:px-8 py-10 md:py-14">
                {/* Number */}
                <div className="md:w-32 lg:w-40 flex-shrink-0">
                  <span className="font-headline text-5xl md:text-7xl lg:text-8xl text-secondary/10 leading-none select-none group-hover:text-primary/20 transition-colors duration-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Vertical divider */}
                <div className="hidden md:block w-px h-20 bg-secondary/15 group-hover:bg-primary/40 transition-colors duration-500 flex-shrink-0 mx-8 lg:mx-12" />

                {/* Icon */}
                <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center border border-secondary/20 text-primary group-hover:border-primary/60 transition-all duration-500">
                  <Icon size={26} strokeWidth={1.5} />
                </div>

                {/* Content */}
                <div className="flex-1 md:ml-8 lg:ml-12">
                  <h3 className="font-headline text-xl md:text-2xl lg:text-3xl text-foreground mb-3 group-hover:text-primary transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl group-hover:text-foreground/70 transition-colors duration-500">
                    {service.description}
                  </p>
                </div>

                {/* Image — slides in from right on hover */}
                <div className="hidden md:block relative w-64 lg:w-80 h-32 lg:h-40 flex-shrink-0 ml-8 lg:ml-12 overflow-hidden opacity-0 translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                    style={{ objectPosition: service.imagePosition }}
                  />
                  <div className="absolute inset-0 border border-primary/20" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;
