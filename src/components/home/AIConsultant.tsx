import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    id: 1,
    question: "[שאלת דמה לאבחון העור?]",
    options: [
      { label: "[אפשרות דמה]", value: "option1" },
      { label: "[אפשרות דמה]", value: "option2" },
      { label: "[אפשרות דמה]", value: "option3" },
      { label: "[אפשרות דמה]", value: "option4" }
    ]
  },
  {
    id: 2,
    question: "[שאלת דמה לאבחון העור?]",
    options: [
      { label: "[אפשרות דמה]", value: "option1" },
      { label: "[אפשרות דמה]", value: "option2" },
      { label: "[אפשרות דמה]", value: "option3" },
      { label: "[אפשרות דמה]", value: "option4" }
    ]
  }
];

const recommendations: Record<string, { title: string; desc: string }> = {
  "option1": { title: "[שם טיפול מומלץ]", desc: "[טקסט דמה המתאר את ההמלצה האישית שנוצרה עבור המטופלת מהמערכת החכמה.]" },
  "option2": { title: "[שם טיפול מומלץ]", desc: "[טקסט דמה המתאר את ההמלצה האישית שנוצרה עבור המטופלת מהמערכת החכמה.]" },
  "option3": { title: "[שם טיפול מומלץ]", desc: "[טקסט דמה המתאר את ההמלצה האישית שנוצרה עבור המטופלת מהמערכת החכמה.]" },
  "option4": { title: "[שם טיפול מומלץ]", desc: "[טקסט דמה המתאר את ההמלצה האישית שנוצרה עבור המטופלת מהמערכת החכמה.]" }
};

export default function AIConsultant() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setIsFinished(false);
  };

  const getRecommendation = () => {
    const primaryGoal = answers[0];
    return recommendations[primaryGoal] || recommendations["option1"];
  };

  return (
    <section className="py-24 bg-interesting-luxury border-t border-border/50 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.03] pointer-events-none">
         <Sparkles className="w-full h-full text-primary" />
      </div>
      
      <div className="container px-4 mx-auto max-w-4xl relative">
        <div className="flex flex-col items-center justify-center gap-3 mb-8 text-center">
          <Sparkles className="text-secondary animate-pulse" size={24} />
          <h2 className="text-2xl md:text-4xl font-sans font-bold text-primary">מערכת אבחון חכמה</h2>
          <p className="text-muted-foreground font-sans font-light">[טקסט דמה המציג את ערך מערכת האבחון החכמה בהתאמת הטיפול ללקוחה.]</p>
        </div>

        <Card className="border-none bg-white/40 backdrop-blur-xl overflow-hidden min-h-[400px] flex flex-col justify-center shadow-2xl rounded-[3rem] border border-white/20">
          <CardContent className="p-8 md:p-12 text-center">
            {!isFinished ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                  <p className="text-secondary font-medium font-sans uppercase tracking-widest text-sm">שלב {currentStep + 1} מתוך {steps.length}</p>
                  <h3 className="text-2xl md:text-3xl font-sans font-bold text-primary">{steps[currentStep].question}</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {steps[currentStep].options.map((option) => (
                    <Button
                      key={option.value}
                      variant="outline"
                      className="h-16 text-lg rounded-2xl border-primary/10 hover:border-secondary hover:bg-secondary/5 transition-all text-primary/80 md:px-8 font-sans"
                      onClick={() => handleAnswer(option.value)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>

                {currentStep > 0 && (
                  <Button variant="ghost" className="mt-4 text-muted-foreground hover:text-primary" onClick={() => setCurrentStep(currentStep - 1)}>
                    חזרה לשלב הקודם
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-8 animate-in fade-in zoom-in duration-500">
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-secondary/10 text-secondary mb-2">
                  <Sparkles size={40} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl font-sans font-bold text-primary">[ההמלצה האישית שלי:]</h3>
                  <div className="p-8 rounded-[2.5rem] gradient-brand text-white shadow-xl shimmer">
                    <p className="text-2xl font-bold mb-3 font-sans">{getRecommendation().title}</p>
                    <p className="text-lg opacity-90 leading-relaxed font-sans font-light">{getRecommendation().desc}</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button size="lg" className="rounded-full px-10 h-14 text-lg font-bold shadow-lg bg-primary text-white hover:scale-105 transition-transform" asChild>
                    <a href={`https://wa.me/9725XXXXXXXX?text=היי אורטל, המערכת החכמה המליצה לי על ${getRecommendation().title}, אשמח לשמוע עוד.`} target="_blank" rel="noreferrer">
                      בואי נדבר על זה
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="rounded-full px-10 h-14 text-lg border-primary/20 text-primary" onClick={reset}>
                    התחילי מהתחלה
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
