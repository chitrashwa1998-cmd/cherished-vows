import { Cloud, MessageSquare, Instagram, FolderOpen } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    {
      icon: FolderOpen,
      text: "Photos scattered across 5 different Google Drive folders",
    },
    {
      icon: MessageSquare,
      text: "Reels get lost in WhatsApp groups",
    },
    {
      icon: Instagram,
      text: "Instagram compresses photo quality",
    },
    {
      icon: Cloud,
      text: "No emotional storytelling — just files",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-accent/30" data-testid="section-problem">
      <div className="max-w-6xl mx-auto px-6">
        <h2 
          className="font-serif text-3xl md:text-5xl font-light text-center mb-4"
          data-testid="text-problem-headline"
        >
          Because this is what usually happens after the wedding…
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 mb-16">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="flex items-start gap-4"
              data-testid={`problem-item-${index}`}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <problem.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-lg text-foreground/80 pt-2">{problem.text}</p>
            </div>
          ))}
        </div>
        
        <p 
          className="text-2xl md:text-4xl font-serif font-light text-center text-foreground"
          data-testid="text-problem-bold"
        >
          Memories deserve to be experienced, not stored.
        </p>
      </div>
    </section>
  );
}
