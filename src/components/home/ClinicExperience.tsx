import { ScrollReveal } from "../shared/ScrollReveal";

const steps = [
  {
    number: "01",
    title: "[שלב דמה]",
    desc: "[טקסט דמה המתאר את השלב הראשון בתהליך הטיפולי בקליניקה.]"
  },
  {
    number: "02",
    title: "[שלב דמה]",
    desc: "[טקסט דמה המתאר את השלב השני בתהליך הטיפולי בקליניקה.]"
  },
  {
    number: "03",
    title: "[שלב דמה]",
    desc: "[טקסט דמה המתאר את השלב השלישי בתהליך הטיפולי בקליניקה.]"
  },
  {
    number: "04",
    title: "[שלב דמה]",
    desc: "[טקסט דמה המתאר את השלב הרביעי בתהליך הטיפולי בקליניקה.]"
  }
];

export default function ClinicExperience() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-primary">חווית הטיפולים של אורטל אביטבול</h2>
          <div className="w-24 h-1 gradient-brand mx-auto rounded-full" />
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto font-sans font-light">
            [טקסט דמה המתאר את חוויית הטיפול המקצועית והיוקרתית בקליניקה.]
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 0.1}>
              <div className="relative group p-6 rounded-3xl bg-surface/50 border border-primary/5 md:bg-transparent md:border-none md:p-0">
                <div className="text-5xl md:text-7xl font-sans font-bold text-primary/10 absolute -top-4 -right-2 md:-top-10 md:-right-4 group-hover:text-primary/20 transition-colors">
                  {step.number}
                </div>
                <div className="space-y-2 md:space-y-4 relative z-10">
                  <h3 className="text-lg md:text-xl font-bold border-r-2 border-secondary pr-3 md:pr-4 font-sans uppercase tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed pr-3 md:pr-4 line-clamp-3 md:line-clamp-none font-sans font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
