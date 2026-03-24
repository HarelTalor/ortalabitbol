import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const allTreatments = [
  {
    category: "שם קטגוריית טיפול",
    items: [
      { name: "שם טיפול מובחר", price: "₪₪₪", desc: "[טקסט דמה המתאר את השיטה, המכשור והתוצאה המצופה מהטיפול הספציפי]" },
      { name: "שם טיפול מובחר", price: "₪₪₪", desc: "[טקסט דמה המתאר את השיטה, המכשור והתוצאה המצופה מהטיפול הספציפי]" },
      { name: "שם טיפול מובחר", price: "₪₪₪", desc: "[טקסט דמה המתאר את השיטה, המכשור והתוצאה המצופה מהטיפול הספציפי]" }
    ]
  },
  {
    category: "שם קטגוריית טיפול",
    items: [
      { name: "שם טיפול מובחר", price: "₪₪₪", desc: "[טקסט דמה המתאר את השיטה, המכשור והתוצאה המצופה מהטיפול הספציפי]" },
      { name: "שם טיפול מובחר", price: "₪₪₪", desc: "[טקסט דמה המתאר את השיטה, המכשור והתוצאה המצופה מהטיפול הספציפי]" },
      { name: "שם טיפול מובחר", price: "₪₪₪", desc: "[טקסט דמה המתאר את השיטה, המכשור והתוצאה המצופה מהטיפול הספציפי]" }
    ]
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
};

export default function Treatments() {
  return (
    <div className="bg-background min-h-screen py-16 pt-32">
      <div className="container px-4 mx-auto">
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 space-y-4"
        >
          <h1 className="text-4xl md:text-6xl font-sans font-bold text-primary">תפריט טיפולים</h1>
          <div className="w-24 h-1 gradient-brand mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans font-light">
            [טקסט דמה המציג את תפריט הטיפולים והגישה המקצועית של הקליניקה בבחירת הפרוטוקולים למטופלות]
          </p>
        </motion.header>

        <div className="space-y-24">
          {allTreatments.map((category, idx) => (
            <motion.div 
              key={idx} 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-8"
            >
              <motion.h2 variants={item} className="text-2xl md:text-3xl font-sans font-bold border-b border-primary/20 pb-2 inline-block">
                {category.category}
              </motion.h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((treatment, i) => (
                  <motion.div key={i} variants={item}>
                    <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-surface group rounded-3xl overflow-hidden">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                        <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors font-sans">{treatment.name}</CardTitle>
                        <span className="text-primary font-bold text-xl">{treatment.price}</span>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground leading-relaxed min-h-[60px] font-sans font-light">{treatment.desc}</p>
                        <Button variant="link" className="p-0 h-auto mt-6 text-primary font-bold group-hover:translate-x-[-4px] transition-transform" asChild>
                          <a href={`https://wa.me/9725XXXXXXXX?text=היי אורטל, אשמח לקבוע תור ל${treatment.name}`}>
                            קבעי תור עכשיו ←
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-[3.5rem] gradient-brand text-white text-center shadow-2xl relative overflow-hidden group/cta"
        >
          {/* Subtle decorative glow */}
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover/cta:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <h2 className="text-3xl md:text-4xl font-sans font-bold mb-4">[מתלבטת איזה טיפול הכי נכון עבורך?]</h2>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed font-sans font-light">
            [טקסט דמה המזמין את המטופלת ליצור קשר לתיאום אבחון אישי והתאמת פרוטוקול טיפול אישי המדויק לצרכים שלה.]
          </p>
          <Button size="lg" variant="secondary" className="rounded-full px-12 h-16 text-lg font-bold shadow-xl shimmer bg-white text-primary border-none hover:scale-105 active:scale-95 transition-all">
            <a href="https://wa.me/9725XXXXXXXX" target="_blank" rel="noreferrer">
              צרי קשר לאבחון אישי
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
