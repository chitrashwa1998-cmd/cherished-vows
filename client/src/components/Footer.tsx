export default function Footer() {
  return (
    <footer className="py-16 bg-accent/30" data-testid="footer">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p 
          className="font-serif text-xl md:text-2xl font-light text-muted-foreground"
          data-testid="text-footer-tagline"
        >
          Photographers capture moments.
          <br />
          We preserve memories.
        </p>
        
        <div className="mt-8 text-sm text-muted-foreground">
          <p data-testid="text-copyright">© 2025 Digital Wedding Memories. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
