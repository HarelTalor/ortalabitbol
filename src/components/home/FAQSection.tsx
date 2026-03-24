import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "[שאלת דמה נפוצה?]",
    answer: "[כאן תופיע תשובת דמה המפרטת את המידע הרלוונטי לשאלה שנשאלה, במטרה להציג את סידור התוכן והעיצוב של אזור השאלות והתשובות בסקיצה.]"
  },
  {
    question: "[שאלת דמה נפוצה?]",
    answer: "[כאן תופיע תשובת דמה המפרטת את המידע הרלוונטי לשאלה שנשאלה, במטרה להציג את סידור התוכן והעיצוב של אזור השאלות והתשובות בסקיצה.]"
  },
  {
    question: "[שאלת דמה נפוצה?]",
    answer: "[כאן תופיע תשובת דמה המפרטת את המידע הרלוונטי לשאלה שנשאלה, במטרה להציג את סידור התוכן והעיצוב של אזור השאלות והתשובות בסקיצה.]"
  },
  {
    question: "[שאלת דמה נפוצה?]",
    answer: "[כאן תופיע תשובת דמה המפרטת את המידע הרלוונטי לשאלה שנשאלה, במטרה להציג את סידור התוכן והעיצוב של אזור השאלות והתשובות בסקיצה.]"
  }
];

export default function FAQSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="container px-4 mx-auto max-w-3xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-primary">שאלות נפוצות</h2>
          <div className="w-24 h-1 gradient-brand mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-sans font-light">
            [טקסט דמה המציג את אזור השאלות הנפוצות של הקליניקה.]
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`} 
              className="border border-primary/10 rounded-2xl bg-white px-6 shadow-sm overflow-hidden"
              style={{ backgroundColor: 'white' }}
            >
              <AccordionTrigger 
                className="text-right hover:no-underline py-5 font-bold text-lg hover:text-primary transition-colors text-foreground font-sans"
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-right pb-6 text-muted-foreground leading-relaxed text-base font-sans font-light">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
