import { Phone, MapPin, Clock, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <div className="bg-background min-h-screen py-16 pt-32">
      <div className="container px-4 mx-auto">
        <header className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-sans font-bold text-primary">צרו קשר</h1>
          <div className="w-24 h-1 gradient-brand mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg font-sans font-light">[טקסט דמה המזמין את הגולשת ליצור קשר עם הקליניקה לבירורים וקביעת תורים.]</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info Side */}
          <div className="space-y-8 font-sans font-light">
            <h2 className="text-3xl font-sans font-bold text-primary mb-6">פרטי התקשרות</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-primary">איפה אנחנו נמצאים</h3>
                  <p className="text-muted-foreground">[כתובת דמה]</p>
                  <p className="text-muted-foreground">[כתובת דמה]</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-primary">טלפון לתיאום פגישה</h3>
                  <p className="text-muted-foreground font-sans">05X-XXXXXXX</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Clock size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-primary">שעות פעילות</h3>
                  <p className="text-muted-foreground font-sans">[טקסט דמה המפרט שעות פעילות או מידע רלוונטי נוסף]</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Instagram size={20} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-primary">עקבו אחריי</h3>
                  <a href="https://www.instagram.com/ortal.abitbol/" className="text-accent underline-offset-4 hover:underline font-sans">@ortal.abitbol</a>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <Button size="lg" className="rounded-full px-12 h-14 text-lg font-bold shadow-lg w-full sm:w-auto">
                <a href="https://wa.me/9725XXXXXXXX" target="_blank" rel="noreferrer">
                  דברי איתי בווצאפ
                </a>
              </Button>
            </div>
          </div>

          {/* Map Placeholder Side */}
          <div className="aspect-square bg-surface rounded-3xl border border-border/50 flex flex-col items-center justify-center p-12 text-center shadow-inner overflow-hidden relative">
            <div className="absolute inset-0 opacity-10 grayscale">
              <img src="/images/clinic_interior.png" alt="Clinic Interior" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="h-20 w-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary">
                <MapPin size={40} />
              </div>
              <h3 className="text-2xl font-bold font-sans">נתראה בקליניקה</h3>
              <p className="text-muted-foreground font-sans">[טקסט דמה הממחיש את האווירה בקליניקה והזמנה לביקור.]</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
