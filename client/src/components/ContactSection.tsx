
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

export default function ContactSection() {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7892002478",
      link: "tel:+917892002478"
    },
    {
      icon: Mail,
      label: "Email",
      value: "tribex@tribexgroup.in",
      link: "mailto:tribex@tribexgroup.in"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Bangalore, India",
      link: null
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@tribex.media",
      link: "https://instagram.com/tribex.media"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-accent/30" data-testid="section-contact">
      <div className="max-w-4xl mx-auto px-6">
        <h2 
          className="font-serif text-3xl md:text-5xl font-light text-center mb-6"
          data-testid="text-contact-headline"
        >
          Get In Touch
        </h2>
        
        <p className="text-xl text-center text-muted-foreground mb-16">
          Let's create your digital story together
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactInfo.map((item, index) => (
            <Card 
              key={index}
              className="p-8 group hover-elevate transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-contact-${index}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex-1">
                  <h3 
                    className="text-sm font-medium text-muted-foreground mb-1"
                    data-testid={`text-contact-label-${index}`}
                  >
                    {item.label}
                  </h3>
                  {item.link ? (
                    <a 
                      href={item.link}
                      className="text-lg font-semibold hover:text-primary transition-colors"
                      target={item.label === "Instagram" ? "_blank" : undefined}
                      rel={item.label === "Instagram" ? "noopener noreferrer" : undefined}
                      data-testid={`text-contact-value-${index}`}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p 
                      className="text-lg font-semibold"
                      data-testid={`text-contact-value-${index}`}
                    >
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
