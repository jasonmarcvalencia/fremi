import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const phases = [
  {
    number: "01",
    title: "Kartlegging",
    description:
      "Vi kartlegger kundens behov og tilpasser deretter en løsning som begge parter er fornøyd med.",
  },
  {
    number: "02",
    title: "Utførelse",
    description:
      "Alt arbeid blir utført profesjonelt og med svært høy standard. Materialer som anvendes er av høy kvalitet fra kjente vareleverandører.",
  },
  {
    number: "03",
    title: "Levering",
    description:
      "Vi holder det vi lover, og holder deg som kunde oppdatert til enhver tid. Til avtalt tid og pris.",
  },
];

const ProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return;

    const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];
    const dots = dotRefs.current.filter(Boolean) as HTMLDivElement[];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * phases.length}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      // Vertical progress line
      tl.fromTo(
        lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", duration: phases.length },
        0
      );

      panels.forEach((panel, i) => {
        const number = panel.querySelector(".phase-num");
        const title = panel.querySelector(".phase-title");
        const desc = panel.querySelector(".phase-desc");
        const line = panel.querySelector(".phase-line");

        if (i === 0) {
          // First: start visible, animate out
          tl.fromTo(number, { opacity: 1, y: 0 }, { opacity: 1, y: 0, duration: 0.5 }, 0);
          tl.fromTo(title, { opacity: 1, x: 0 }, { opacity: 1, x: 0, duration: 0.5 }, 0);
          tl.fromTo(desc, { opacity: 1, y: 0 }, { opacity: 1, y: 0, duration: 0.5 }, 0);
          tl.fromTo(line, { scaleX: 1 }, { scaleX: 1, duration: 0.5 }, 0);

          // Activate first dot
          tl.to(dots[0], { backgroundColor: "hsl(17 100% 56%)", scale: 1.4, duration: 0.1 }, 0);

          tl.to(number, { opacity: 0, y: -30, duration: 0.3, ease: "power2.in" }, 0.7);
          tl.to(title, { opacity: 0, x: -30, duration: 0.3, ease: "power2.in" }, 0.7);
          tl.to(desc, { opacity: 0, y: 20, duration: 0.3, ease: "power2.in" }, 0.7);
          tl.to(line, { scaleX: 0, duration: 0.3, ease: "power2.in" }, 0.7);

          // Deactivate first dot
          tl.to(dots[0], { scale: 1, duration: 0.2 }, 0.9);
        } else {
          const offset = i;

          // Activate dot
          tl.to(dots[i], { backgroundColor: "hsl(17 100% 56%)", scale: 1.4, duration: 0.2 }, offset);

          // Animate in
          tl.fromTo(number, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, offset);
          tl.fromTo(title, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, offset + 0.05);
          tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power3.out" }, offset + 0.1);
          tl.fromTo(desc, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, offset + 0.15);

          // Animate out (except last)
          if (i < panels.length - 1) {
            tl.to(number, { opacity: 0, y: -30, duration: 0.3, ease: "power2.in" }, offset + 0.7);
            tl.to(title, { opacity: 0, x: -30, duration: 0.3, ease: "power2.in" }, offset + 0.7);
            tl.to(desc, { opacity: 0, y: 20, duration: 0.3, ease: "power2.in" }, offset + 0.7);
            tl.to(line, { scaleX: 0, duration: 0.3, ease: "power2.in" }, offset + 0.7);
            tl.to(dots[i], { scale: 1, duration: 0.2 }, offset + 0.9);
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-background overflow-hidden"
    >
      {/* Left sidebar — fixed labels + vertical timeline */}
      <div className="absolute top-0 bottom-0 left-4 md:left-8 z-20 flex flex-col items-center py-8">
        <span className="font-body text-xs tracking-widest uppercase text-primary mb-8 [writing-mode:vertical-lr] rotate-180">
          Prosess
        </span>

        {/* Vertical timeline */}
        <div className="relative flex-1 w-px">
          <div className="absolute inset-0 bg-secondary/15" />
          <div
            ref={lineRef}
            className="absolute top-0 left-0 w-full bg-primary origin-top"
            style={{ height: "100%", transform: "scaleY(0)" }}
          />
          {/* Dots */}
          {phases.map((phase, i) => (
            <div
              key={phase.number}
              ref={(el) => { dotRefs.current[i] = el; }}
              className="absolute left-1/2 -translate-x-1/2 w-3 h-3 border-2 border-secondary/30 bg-background transition-colors"
              style={{ top: `${(i / (phases.length - 1)) * 100}%` }}
            />
          ))}
        </div>
      </div>

      {/* Right label */}
      <div className="absolute top-8 right-4 md:right-8 z-20">
        <span className="font-body text-xs tracking-widest uppercase text-muted-foreground">
          Slik jobber vi
        </span>
      </div>

      {/* Stacked panels */}
      <div className="relative min-h-screen flex items-center pl-16 md:pl-24 pr-4 md:pr-8">
        {phases.map((phase, i) => (
          <div
            key={phase.number}
            ref={(el) => { panelRefs.current[i] = el; }}
            className="absolute inset-0 flex items-center pl-16 md:pl-24 pr-4 md:pr-8"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16 w-full">
              {/* Left: number */}
              <div className="flex-shrink-0">
                <span className="phase-num font-headline text-8xl md:text-[10rem] lg:text-[14rem] text-primary/15 leading-none select-none">
                  {phase.number}
                </span>
              </div>

              {/* Right: content */}
              <div className="flex-1 max-w-2xl">
                <div className="phase-line h-px w-full max-w-xs bg-primary/40 mb-6 origin-left" />
                <h3 className="phase-title font-headline text-3xl md:text-5xl lg:text-6xl text-foreground mb-6">
                  {phase.title}
                </h3>
                <p className="phase-desc font-body text-base md:text-lg text-muted-foreground leading-relaxed">
                  {phase.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom right: current step label */}
      <div className="absolute bottom-8 right-4 md:right-8 z-20">
        <span className="font-editorial text-sm text-muted-foreground/40 italic">
          Fra planlegging til ferdig resultat
        </span>
      </div>
    </div>
  );
};

export default ProcessSection;
