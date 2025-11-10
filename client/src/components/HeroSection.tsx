import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Romantic_golden_hour_couple_embrace_fe183aad.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 
          className="font-serif font-light text-5xl md:text-7xl text-white mb-6 leading-tight"
          data-testid="text-hero-headline"
        >
          Your Love Story Deserves More Than a Folder of Photos.
        </h1>
        
        <p 
          className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-light"
          data-testid="text-hero-subheadline"
        >
          A cinematic digital memory website that preserves your story — not just your pictures.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 min-w-[200px]"
            data-testid="button-view-demo"
          >
            View Demo
          </Button>
          <Button 
            size="lg"
            className="min-w-[200px]"
            data-testid="button-book"
          >
            Book Your Digital Memory Website
          </Button>
        </div>
      </div>
    </section>
  );
}
