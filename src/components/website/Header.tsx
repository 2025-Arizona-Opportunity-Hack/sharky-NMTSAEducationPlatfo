import { useState } from "react";
import { Button } from "../ui/button";
import { Music, Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenLogin: () => void;
}

export function Header({ onOpenLogin }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Services", href: "#services" },
    { label: "Programs", href: "#programs" },
    { label: "Funding", href: "#funding" },
    { label: "Get Involved", href: "#get-involved" },
    { label: "Resources", href: "#resources" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-3 items-center">
          {/* Left section - empty for balance */}
          <div></div>
          
          {/* Center section - Logo and Title */}
          <div className="flex flex-col items-center justify-center gap-4">
            <img
              src="/images/media/logo.jpg"
              alt="NMTSA Logo"
              className="h-32 w-32 rounded-full"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling?.classList.remove("hidden");
              }}
            />
            <h1 className="text-xl font-semibold">Learning Hub</h1>
          </div>

          {/* Right section - User info */}
          <div className="flex justify-end items-center gap-4">
            <span className="text-sm text-muted-foreground">Krystal Truong</span>
            <Button onClick={onOpenLogin} variant="ghost" size="sm">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
          </div>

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