import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ScrollReveal } from "../shared/ScrollReveal";

const treatmentPreviews = [
  {
    title: "[שם טיפול מובחר]",
    description: "[טקסט דמה המתאר את הטיפול, יתרונותיו והתוצאות הצפויות ממנו בגרסת הסקיצה.]",
    image: "/images/luxury_treatment.png",
  },
  {
    title: "[שם טיפול מובחר]",
    description: "[טקסט דמה המתאר את הטיפול, יתרונותיו והתוצאות הצפויות ממנו בגרסת הסקיצה.]",
    image: "/images/luxury_treatment.png",
  },
  {
    title: "[שם טיפול מובחר]",
    description: "[טקסט דמה המתאר את הטיפול, יתרונותיו והתוצאות הצפויות ממנו בגרסת הסקיצה.]",
    image: "/images/luxury_treatment.png",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
};

export default function TreatmentPreview() {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-sans font-bold text-primary">קליניקה של תוצאות</h2>
            <div className="w-24 h-1 gradient-brand mx-auto rounded-full" />
            <p className="text-muted-foreground text-lg max-w-xl mx-auto font-sans font-light">
               [טקסט דמה המציג את מגוון הטיפולים המקצועיים והמתקדמים בקליניקה.]
            </p>
          </div>
        </ScrollReveal>

        {/* Desktop Grid / Mobile Horizontal Scroll with Pop Animation */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible pb-8 md:pb-0 hide-scrollbar snap-x snap-mandatory"
        >
          {treatmentPreviews.map((treatment, index) => (
            <motion.div key={index} variants={item} className="flex-shrink-0 w-[85vw] md:w-full snap-center">
              <Card className="h-full border-none shadow-lg rounded-[2.5rem] overflow-hidden bg-white/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={treatment.image} 
                    alt={treatment.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <CardHeader className="pt-6">
                  <CardTitle className="text-2xl font-sans font-bold text-primary">{treatment.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 line-clamp-2 font-sans font-light">
                    {treatment.description}
                  </p>
                  <div className="flex gap-4">
                    <Button variant="link" className="p-0 h-auto text-primary font-bold group-hover:translate-x-[-4px] transition-transform" asChild>
                      <Link to="/treatments">פרטים נוספים ←</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
            <Button variant="outline" className="rounded-full border-primary/20 px-10 h-12 text-primary hover:bg-primary hover:text-white transition-all font-sans" asChild>
                <Link to="/treatments">כל הטיפולים</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
