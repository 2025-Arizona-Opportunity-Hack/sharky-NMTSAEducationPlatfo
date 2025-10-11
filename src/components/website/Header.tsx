import { useState } from 'react';
import { Button } from '../ui/button';
import { Music, Menu, X } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface HeaderProps {
  onOpenLogin: () => void;
}

export function Header({ onOpenLogin }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Programs', href: '#programs' },
    { label: 'Funding', href: '#funding' },
    { label: 'Get Involved', href: '#get-involved' },
    { label: 'Resources', href: '#resources' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            {/* Use ImageWithFallback so the logo gracefully degrades */}
            <ImageWithFallback
              src="/nmtsa-logo.png"
              alt="NMTSA Logo"
              className="h-12 w-auto object-contain"
            />
            {/* Brand text next to logo */}
            <div className="ml-3 flex items-center gap-3">
              <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="leading-none">NMTSA</h2>
                <p className="text-xs text-muted-foreground">Neurologic Music Therapy Services of Arizona</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                onClick={() => scrollToSection(item.href)}
              >
                {item.label}
              </Button>
            ))}
            <Button onClick={onOpenLogin} className="ml-4">
              Client Portal
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 space-y-2">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection(item.href)}
              >
                {item.label}
              </Button>
            ))}
            <Button onClick={onOpenLogin} className="w-full">
              Client Portal
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
