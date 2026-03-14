import { useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import gsap from "gsap";

const heroImages = ["/hero/1.jpg", "/hero/2.jpg", "/hero/3.jpg"];
const INTERVAL = 6000;
const FADE_DURATION = 1.8;

const HeroSection = () => {
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const currentRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const transition = useCallback((from: number, to: number) => {
    const fromImg = imgRefs.current[from];
    const toImg = imgRefs.current[to];
    if (!fromImg || !toImg) return;

    gsap.to(fromImg, {
      opacity: 0,
      duration: FADE_DURATION,
      ease: "power2.inOut",
    });
    gsap.fromTo(
      toImg,
      { opacity: 0 },
      {
        opacity: 1,
        duration: FADE_DURATION,
        ease: "power2.inOut",
      }
    );
  }, []);

  const advance = useCallback(() => {
    const prev = currentRef.current;
    const next = (prev + 1) % heroImages.length;
    currentRef.current = next;
    transition(prev, next);
  }, [transition]);

  useEffect(() => {
    imgRefs.current.forEach((img, i) => {
      if (img) gsap.set(img, { opacity: i === 0 ? 1 : 0 });
    });

    timerRef.current = setInterval(advance, INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [advance]);

  const handleScroll = () => {
    const el = document.querySelector("#tjenester");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Background images */}
      {heroImages.map((src, i) => (
        <img
          key={src}
          ref={(el) => { imgRefs.current[i] = el; }}
          src={src}
          alt=""
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{ opacity: 0, objectPosition: "center 60%" }}
        />
      ))}

      {/* 30% dark filter */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />

      {/* Content */}
      <div className="relative z-10 px-4 md:px-8 pb-24 pt-40 text-left">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Pålitelig og sikker
          <br />
          <span className="text-primary teal-glow-text">maskinentreprenør!</span>
        </h1>

        <p className="font-editorial text-primary text-lg md:text-xl mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          Graving, drenering og transport av masser i Møre og Romsdal!
        </p>

        <div className="opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <Button variant="hero" size="xl" onClick={handleScroll}>
            Se våre tjenester
          </Button>
        </div>
      </div>

      {/* Floating coordinate tracker */}
      <div className="absolute bottom-8 right-4 md:right-8 z-10 flex items-center gap-3 opacity-0 animate-fade-up" style={{ animationDelay: "1s" }}>
        <div className="w-2 h-2 bg-primary animate-glow-pulse" />
        <span className="font-body text-xs tracking-widest uppercase text-muted-foreground">
          62.4730° N, 6.3033° E — Skodje, Norway
        </span>
      </div>
    </section>
  );
};

export default HeroSection;
