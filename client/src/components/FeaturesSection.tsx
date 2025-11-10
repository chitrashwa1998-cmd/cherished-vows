import { Card } from "@/components/ui/card";
import { BookOpen, Camera, Video, Mail, Lock, Link2 } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: BookOpen,
      title: "Storybook Timeline",
      description: "Your love story divided into chapters — \"How we met\", \"The proposal\", \"The Wedding\".",
    },
    {
      icon: Camera,
      title: "Cinematic Gallery",
      description: "Photos presented beautifully, with lightbox view, full quality.",
    },
    {
      icon: Video,
      title: "Video Moments",
      description: "Reels, clips, teasers — all in one place.",
    },
    {
      icon: Mail,
      title: "Personal Letters",
      description: "Write letters to each other and store them forever.",
    },
    {
      icon: Lock,
      title: "Private Access",
      description: "Password protection — you decide who can view it.",
    },
    {
      icon: Link2,
      title: "Lifetime Link",
      description: "One link that lives forever. Zero expiry.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-accent/30" data-testid="section-features">
      <div className="max-w-7xl mx-auto px-6">
        <h2 
          className="font-serif text-3xl md:text-5xl font-light text-center mb-16"
          data-testid="text-features-headline"
        >
          Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 group hover-elevate transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 animate-fade-in-up cursor-pointer"
              style={{ animationDelay: `${index * 0.15}s` }}
              data-testid={`card-feature-${index}`}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-125 group-hover:bg-primary/20 group-hover:rotate-6">
                <feature.icon className="w-6 h-6 text-primary transition-all duration-500 group-hover:scale-110" />
              </div>
              
              <h3 
                className="text-xl font-semibold mb-3"
                data-testid={`text-feature-title-${index}`}
              >
                {feature.title}
              </h3>
              
              <p 
                className="text-muted-foreground leading-relaxed"
                data-testid={`text-feature-description-${index}`}
              >
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
