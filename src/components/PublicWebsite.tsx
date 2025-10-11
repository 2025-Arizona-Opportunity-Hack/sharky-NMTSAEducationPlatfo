import { useState } from 'react';
import { Header } from './website/Header';
import { Hero } from './website/Hero';
import { Services } from './website/Services';
import { Programs } from './website/Programs';
import { Funding } from './website/Funding';
import { GetInvolved } from './website/GetInvolved';
import { Resources } from './website/Resources';
import { Contact } from './website/Contact';
import { Footer } from './website/Footer';
import { LoginDialog } from './website/LoginDialog';

interface PublicWebsiteProps {
  onLogin: (email: string, password: string) => void;
  onSignUp: (email: string, password: string, name: string) => void;
}

export function PublicWebsite({ onLogin, onSignUp }: PublicWebsiteProps) {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header onOpenLogin={() => setLoginOpen(true)} />
      
      <main>
        <Hero />
        <Services />
        <Programs />
        <Funding />
        <GetInvolved />
        <Resources />
        <Contact />
      </main>

      <Footer />

      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onLogin={onLogin}
        onSignUp={onSignUp}
      />
    </div>
  );
}
