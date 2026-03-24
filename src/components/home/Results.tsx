import BeforeAfterSlider from "../shared/BeforeAfterSlider";
import { ScrollReveal } from "../shared/ScrollReveal";
import { motion } from "framer-motion";

export default function Results() {
  const results = [
    {
      before: "/images/result_eyebrows_before.png",
      after: "/images/result_eyebrows_after.png",
      title: "שם טיפול מובחר",
      desc: "[טקסט דמה המתאר את תוצאות הטיפול והשינוי שהושג]"
    },
    {
      before: "/images/result_lips_before.png",
      after: "/images/result_lips_after.png",
      title: "שם טיפול מובחר",
      desc: "[טקסט דמה המתאר את תוצאות הטיפול והשינוי שהושג]"
    },
    {
      before: "/images/result_eyebrows_before.png",
      after: "/images/result_eyebrows_after.png",
      title: "שם טיפול מובחר",
      desc: "[טקסט דמה המתאר את תוצאות הטיפול והשינוי שהושג]"
    },
    {
      before: "/images/result_lips_before.png",
      after: "/images/result_lips_after.png",
      title: "שם טיפול מובחר",
      desc: "[טקסט דמה המתאר את תוצאות הטיפול והשינוי שהושג]"
    }
  ];

  return (
    <section className="py-24 bg-interesting-luxury overflow-hidden border-t border-border/10">
      <div className="container px-4 mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-sans font-bold text-primary">תוצאות מדברות בעד עצמן</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans font-light">
              [טקסט דמה המתאר את התוצאות המרשימות שניתן להשיג בקליניקה באמצעות הפרוטוקולים המותאמים אישית.]
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Grid representing a more compact, modern look */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {results.map((result, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-full space-y-4"
            >
              <div className="shadow-xl rounded-2xl overflow-hidden border border-white/20 bg-white/5 backdrop-blur-sm">
                <BeforeAfterSlider before={result.before} after={result.after} />
              </div>
              <div className="space-y-1 text-center">
                <h3 className="text-lg md:text-xl font-bold text-primary font-sans">{result.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed px-4">{result.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
