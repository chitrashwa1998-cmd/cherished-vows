import mockupImage1 from "@assets/generated_images/Wedding_memory_website_mockup_1a4cf9eb.png";
import mockupImage2 from "@assets/generated_images/Digital_storybook_interface_preview_473605ad.png";

export default function DemoPreviewSection() {
  return (
    <section className="py-20 md:py-32" data-testid="section-demo">
      <div className="max-w-6xl mx-auto px-6">
        <h2 
          className="font-serif text-3xl md:text-5xl font-light text-center mb-6 animate-fade-in"
          data-testid="text-demo-headline"
        >
          See how your memories can look — just like a movie.
        </h2>
        
        <p className="text-xl text-center text-muted-foreground mb-12 animate-fade-in animate-delay-200">
          Beautiful, cinematic, timeless.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            className="group rounded-xl overflow-hidden card-elevated animate-slide-in-left animate-delay-300 shimmer cursor-pointer"
            data-testid="mockup-desktop"
          >
            <div className="relative overflow-hidden">
              <img 
                src={mockupImage1} 
                alt="Digital memory website mockup" 
                className="w-full h-auto transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
          
          <div 
            className="group rounded-xl overflow-hidden card-elevated animate-slide-in-right animate-delay-500 shimmer cursor-pointer"
            data-testid="mockup-mobile"
          >
            <div className="relative overflow-hidden">
              <img 
                src={mockupImage2} 
                alt="Digital storybook interface" 
                className="w-full h-auto transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
