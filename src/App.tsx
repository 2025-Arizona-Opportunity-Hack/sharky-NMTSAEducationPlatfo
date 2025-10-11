import { useState, useEffect } from 'react';
import { PublicWebsite } from './components/PublicWebsite';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (mock auth using localStorage)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (email: string, password: string) => {
    // Mock login - in real app, this would authenticate with backend
    const mockUser = {
      email,
      name: email.split('@')[0],
    };
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const handleSignUp = (email: string, password: string, name: string) => {
    // Mock signup - in real app, this would create user in backend
    const mockUser = {
      email,
      name,
    };
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  // If user is logged in, show the client dashboard
  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  // Otherwise show the public website
  return <PublicWebsite onLogin={handleLogin} onSignUp={handleSignUp} />;
}
