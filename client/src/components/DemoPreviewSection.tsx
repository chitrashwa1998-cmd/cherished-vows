import { Button } from "@/components/ui/button";
import mockupImage1 from "@assets/generated_images/Wedding_memory_website_mockup_1a4cf9eb.png";
import mockupImage2 from "@assets/generated_images/Digital_storybook_interface_preview_473605ad.png";

export default function DemoPreviewSection() {
  return (
    <section className="py-20 md:py-32" data-testid="section-demo">
      <div className="max-w-6xl mx-auto px-6">
        <h2 
          className="font-serif text-3xl md:text-5xl font-light text-center mb-6"
          data-testid="text-demo-headline"
        >
          See how your memories can look — just like a movie.
        </h2>
        
        <p className="text-xl text-center text-muted-foreground mb-12">
          Beautiful, cinematic, timeless.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div 
            className="rounded-md overflow-hidden shadow-lg hover-elevate"
            data-testid="mockup-desktop"
          >
            <img 
              src={mockupImage1} 
              alt="Digital memory website mockup" 
              className="w-full h-auto"
            />
          </div>
          
          <div 
            className="rounded-md overflow-hidden shadow-lg hover-elevate"
            data-testid="mockup-mobile"
          >
            <img 
              src={mockupImage2} 
              alt="Digital storybook interface" 
              className="w-full h-auto"
            />
          </div>
        </div>
        
        <div className="text-center">
          <Button 
            size="lg"
            data-testid="button-view-demo-preview"
          >
            View Demo Website
          </Button>
        </div>
      </div>
    </section>
  );
}
