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
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            className="rounded-lg overflow-hidden shadow-xl hover-elevate transition-all duration-700 hover:scale-110 hover:shadow-2xl animate-slide-in-left shimmer cursor-pointer"
            data-testid="mockup-desktop"
          >
            <img 
              src={mockupImage1} 
              alt="Digital memory website mockup" 
              className="w-full h-auto transition-transform duration-1000 hover:scale-125"
            />
          </div>
          
          <div 
            className="rounded-lg overflow-hidden shadow-xl hover-elevate transition-all duration-700 hover:scale-110 hover:shadow-2xl animate-slide-in-right animate-delay-300 shimmer cursor-pointer"
            data-testid="mockup-mobile"
          >
            <img 
              src={mockupImage2} 
              alt="Digital storybook interface" 
              className="w-full h-auto transition-transform duration-1000 hover:scale-125"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
