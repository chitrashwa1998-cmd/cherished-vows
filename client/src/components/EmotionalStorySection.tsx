export default function EmotionalStorySection() {
  return (
    <section className="py-20 md:py-32 bg-accent/30" data-testid="section-emotional">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p 
          className="font-serif text-2xl md:text-4xl font-light leading-relaxed mb-8 animate-fade-in opacity-0"
          data-testid="text-emotional-main"
        >
          Years from now, when memories fade,
          <br />
          this website will bring every moment back.
        </p>
        
        <div className="space-y-4 text-xl md:text-2xl text-muted-foreground">
          <p className="line-through animate-fade-in animate-delay-200 opacity-0" data-testid="text-not-scattered">
            Not as scattered files.
          </p>
          <p className="line-through animate-fade-in animate-delay-300 opacity-0" data-testid="text-not-lost">
            Not as lost videos.
          </p>
          <p 
            className="text-2xl md:text-3xl font-serif text-foreground no-underline animate-scale-in animate-delay-500 opacity-0"
            data-testid="text-as-story"
          >
            But as a story you can relive.
          </p>
        </div>
      </div>
    </section>
  );
}
