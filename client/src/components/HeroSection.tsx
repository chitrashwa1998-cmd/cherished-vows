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
          className="font-serif font-light text-5xl md:text-7xl text-white mb-6 leading-tight animate-fade-in-up drop-shadow-lg"
          data-testid="text-hero-headline"
        >
          Your Love Story Deserves More Than a Folder of Photos.
        </h1>
        
        <p 
          className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light animate-fade-in-up animate-delay-300 drop-shadow-md"
          data-testid="text-hero-subheadline"
        >
          A cinematic digital memory website that preserves your story — not just your pictures.
        </p>
      </div>
    </section>
  );
}
