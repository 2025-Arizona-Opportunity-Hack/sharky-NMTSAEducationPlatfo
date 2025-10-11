import { Music } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    Services: [
      { label: 'Individual Therapy', href: '#services' },
      { label: 'Adapted Music Lessons', href: '#services' },
      { label: 'Community Education', href: '#services' },
      { label: 'Professional Development', href: '#services' }
    ],
    Resources: [
      { label: 'About NMT', href: '#resources' },
      { label: 'Educational Materials', href: '#resources' },
      { label: 'Client Portal', href: '#' },
      { label: 'FAQs', href: '#resources' }
    ],
    GetInvolved: [
      { label: 'Volunteer', href: '#get-involved' },
      { label: 'Internships', href: '#get-involved' },
      { label: 'Events', href: '#get-involved' },
      { label: 'Workshops', href: '#get-involved' }
    ]
  };

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-base">NMTSA</h3>
                <p className="text-xs text-muted-foreground">
                  Neurologic Music Therapy Services
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              A leader in clinical applications and service, providing evidence-based neurologic music therapy to support individuals with neurologic conditions.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>Phoenix, Arizona</p>
              <p>info@nmtsa.org</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm mb-3">Services</h4>
            <ul className="space-y-2">
              {links.Services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm mb-3">Resources</h4>
            <ul className="space-y-2">
              {links.Resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm mb-3">Get Involved</h4>
            <ul className="space-y-2">
              {links.GetInvolved.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Neurologic Music Therapy Services of Arizona. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
