export default function ProductIntroSection() {
  return (
    <section className="py-20 md:py-32" data-testid="section-product-intro">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 
          className="font-serif text-3xl md:text-5xl font-light mb-12 animate-fade-in"
          data-testid="text-intro-headline"
        >
          Introducing the Digital Wedding Memory Website
        </h2>
        
        <p 
          className="text-xl md:text-2xl text-muted-foreground mb-12 font-light animate-fade-in animate-delay-200"
          data-testid="text-intro-description"
        >
          A private digital home for your entire wedding journey.
        </p>
        
        <div className="space-y-8 max-w-2xl mx-auto">
          <p className="text-2xl md:text-3xl font-serif text-muted-foreground line-through opacity-60 animate-slide-in-left animate-delay-300 transition-all duration-500 hover:opacity-40" data-testid="text-not-invitation">
            Not an invitation.
          </p>
          <p className="text-2xl md:text-3xl font-serif text-muted-foreground line-through opacity-60 animate-slide-in-right animate-delay-500 transition-all duration-500 hover:opacity-40" data-testid="text-not-drive">
            Not a Google Drive link.
          </p>
          <p 
            className="text-5xl md:text-6xl font-serif font-light gradient-text animate-scale-in animate-delay-700 animate-float"
            data-testid="text-is-story"
          >
            A story.
          </p>
        </div>
      </div>
    </section>
  );
}
