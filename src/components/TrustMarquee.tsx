const TrustMarquee = () => {
  const items = [
    "Sentral Godkjenning",
    "Norsk Standard",
    "Profesjonell utførelse",
    "Høy kvalitet",
    "Kjente vareleverandører",
    "Fleksibel aktør",
    "Til avtalt tid og pris",
  ];

  return (
    <section className="relative overflow-hidden border-y border-secondary/15 bg-background py-6">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 mx-8 text-sm font-body tracking-widest uppercase text-muted-foreground"
          >
            <span className="w-1.5 h-1.5 bg-primary inline-block" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};

export default TrustMarquee;
