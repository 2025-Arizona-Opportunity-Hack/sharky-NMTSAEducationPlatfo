import { useState, useEffect } from 'react';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { ProfileSetup } from './components/ProfileSetup';
import { auth, saveUserToFirestore, getUserProfile } from './firebaseConfig';
import { onAuthStateChanged, signOut } from 'firebase/auth';

export default function App() {
  const [user, setUser] = useState<{ email: string; name: string; uid: string; photoURL?: string | null } | null>(null);
  const [profileComplete, setProfileComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [checkingProfile, setCheckingProfile] = useState(true);

  useEffect(() => {
    console.log('Setting up auth listener...');

    // Fallback timeout to prevent infinite loading - SHORT timeout
    const fallbackTimeout = setTimeout(() => {
      console.warn('Auth initialization timeout - forcing load complete');
      setLoading(false);
      setCheckingProfile(false);
    }, 3000); // 3 second maximum wait

    // Listen for authentication state changes
    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        console.log('Auth state changed:', firebaseUser ? 'User logged in' : 'No user');

        if (firebaseUser) {
          setUser({
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
            uid: firebaseUser.uid,
            photoURL: firebaseUser.photoURL,
          });

          // Try to save and get profile, but DON'T wait for it
          saveUserToFirestore(firebaseUser).catch(err => console.warn('Firestore save failed:', err));

          // Quick profile check with immediate timeout
          getUserProfile(firebaseUser.uid)
            .then(userProfile => {
              setProfileComplete(userProfile?.profileComplete || false);
            })
            .catch(err => {
              console.warn('Profile check failed:', err);
              setProfileComplete(false);
            });
        } else {
          setUser(null);
          setProfileComplete(false);
        }

        setLoading(false);
        setCheckingProfile(false);
        clearTimeout(fallbackTimeout);
      },
      (error) => {
        console.error('Auth state change error:', error);
        setLoading(false);
        setCheckingProfile(false);
        clearTimeout(fallbackTimeout);
      }
    );

    // Cleanup subscription on unmount
    return () => {
      unsubscribe();
      clearTimeout(fallbackTimeout);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setProfileComplete(false);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleProfileComplete = () => {
    setProfileComplete(true);
  };

  if (loading || checkingProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  // Show profile setup if profile is not complete
  if (!profileComplete) {
    return <ProfileSetup user={user} onComplete={handleProfileComplete} />;
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}
