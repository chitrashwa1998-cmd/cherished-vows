export default function ProductIntroSection() {
  return (
    <section className="py-20 md:py-32" data-testid="section-product-intro">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 
          className="font-serif text-3xl md:text-5xl font-light mb-12"
          data-testid="text-intro-headline"
        >
          Introducing the Digital Wedding Memory Website
        </h2>
        
        <p 
          className="text-xl md:text-2xl text-muted-foreground mb-12 font-light"
          data-testid="text-intro-description"
        >
          A private digital home for your entire wedding journey.
        </p>
        
        <div className="space-y-6 max-w-2xl mx-auto">
          <p className="text-2xl md:text-3xl font-serif text-muted-foreground line-through animate-fade-in animate-delay-100 opacity-0" data-testid="text-not-invitation">
            Not an invitation.
          </p>
          <p className="text-2xl md:text-3xl font-serif text-muted-foreground line-through animate-fade-in animate-delay-300 opacity-0" data-testid="text-not-drive">
            Not a Google Drive link.
          </p>
          <p 
            className="text-4xl md:text-5xl font-serif font-light text-foreground animate-scale-in animate-delay-500 opacity-0"
            data-testid="text-is-story"
          >
            A story.
          </p>
        </div>
      </div>
    </section>
  );
}
