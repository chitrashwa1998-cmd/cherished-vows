import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(`[data-testid="${sectionId}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'Home', section: 'section-hero' },
    { label: 'The Problem', section: 'section-problem' },
    { label: 'Our Solution', section: 'section-product-intro' },
    { label: 'Features', section: 'section-features' },
    { label: 'Gallery', section: 'section-demo' },
    { label: 'How It Works', section: 'section-how-it-works' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm' 
          : 'bg-transparent'
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('section-hero')}
            className={`font-serif text-2xl font-light hover-elevate px-4 py-2 rounded-md transition-colors ${
              scrolled ? 'text-foreground' : 'text-white'
            }`}
            data-testid="button-logo"
          >
            Digital Memories
          </button>
          
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(item.section)}
                className={`px-4 py-2 text-sm hover-elevate rounded-md transition-colors ${
                  scrolled 
                    ? 'text-foreground/80 hover:text-foreground' 
                    : 'text-white/90 hover:text-white'
                }`}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            className={`md:hidden px-4 py-2 hover-elevate rounded-md transition-colors ${
              scrolled ? 'text-foreground' : 'text-white'
            }`}
            data-testid="button-menu"
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
