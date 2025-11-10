import { Card } from "@/components/ui/card";
import { Upload, Palette, Link2 } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      icon: Upload,
      title: "Send Photos/Videos",
      description: "via Drive / WhatsApp / WeTransfer",
    },
    {
      number: "2",
      icon: Palette,
      title: "We Design Your Digital Storybook",
      description: "layout + text + galleries",
    },
    {
      number: "3",
      icon: Link2,
      title: "You Receive Your Private Link",
      description: "share it or keep it personal",
    },
  ];

  return (
    <section className="py-20 md:py-32" data-testid="section-how-it-works">
      <div className="max-w-6xl mx-auto px-6">
        <h2 
          className="font-serif text-3xl md:text-5xl font-light text-center mb-6"
          data-testid="text-how-headline"
        >
          How It Works
        </h2>
        
        <p className="text-xl text-center text-muted-foreground mb-16">
          Simple 3-Step Process
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 0.2}s` }} data-testid={`step-${index}`}>
              <Card className="p-8 text-center h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-serif mb-6 mx-auto transition-transform duration-300 hover:scale-110">
                  {step.number}
                </div>
                
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto transition-all duration-300 hover:bg-primary/20">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 
                  className="text-xl font-semibold mb-3"
                  data-testid={`text-step-title-${index}`}
                >
                  {step.title}
                </h3>
                
                <p 
                  className="text-muted-foreground"
                  data-testid={`text-step-description-${index}`}
                >
                  {step.description}
                </p>
              </Card>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
