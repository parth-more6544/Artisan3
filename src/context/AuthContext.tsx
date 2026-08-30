import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole, ArtisanProfile } from '../types';
import { SAMPLE_ARTISANS } from '../data/sampleArtisans';

interface BuyerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  savedProducts: string[];
}

interface AuthContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  artisan: ArtisanProfile | null;
  buyer: BuyerUser | null;
  loginAsArtisan: (phone: string, name?: string, craft?: string) => void;
  loginAsBuyer: (emailOrPhone: string, name?: string) => void;
  loginAsAdmin: (passcode?: string) => boolean;
  logout: () => void;
  updateArtisanProfile: (updates: Partial<ArtisanProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>('guest');
  const [artisan, setArtisan] = useState<ArtisanProfile | null>(SAMPLE_ARTISANS[0]);
  const [buyer, setBuyer] = useState<BuyerUser | null>({
    id: 'buyer-01',
    name: 'Priya Patel',
    email: 'priya.patel@designstudio.in',
    phone: '+91 98980 11223',
    location: 'Mumbai, Maharashtra',
    savedProducts: ['prod-001', 'prod-003']
  });

  useEffect(() => {
    const savedRole = localStorage.getItem('kalalink_role') as UserRole;
    if (savedRole && ['guest', 'artisan', 'buyer', 'admin'].includes(savedRole)) {
      setRoleState(savedRole);
    }
  }, []);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    localStorage.setItem('kalalink_role', newRole);
  };

  const loginAsArtisan = (phone: string, name: string = 'Ramprasad Sharma', craft: string = 'Blue Pottery') => {
    const matched = SAMPLE_ARTISANS.find((a) => a.phone.includes(phone.slice(-4))) || {
      ...SAMPLE_ARTISANS[0],
      name: name || SAMPLE_ARTISANS[0].name,
      phone: phone || SAMPLE_ARTISANS[0].phone,
      craft: craft || SAMPLE_ARTISANS[0].craft
    };
    setArtisan(matched);
    setRole('artisan');
  };

  const loginAsBuyer = (emailOrPhone: string, name: string = 'Priya Patel') => {
    setBuyer({
      id: 'buyer-demo',
      name: name || 'Priya Patel',
      email: emailOrPhone.includes('@') ? emailOrPhone : 'buyer@example.com',
      phone: emailOrPhone.includes('@') ? '+91 98200 44556' : emailOrPhone,
      location: 'Mumbai, Maharashtra',
      savedProducts: ['prod-001', 'prod-003']
    });
    setRole('buyer');
  };

  const loginAsAdmin = (_passcode: string = 'admin123'): boolean => {
    setRole('admin');
    return true;
  };

  const logout = () => {
    setRole('guest');
  };

  const updateArtisanProfile = (updates: Partial<ArtisanProfile>) => {
    if (artisan) {
      setArtisan({ ...artisan, ...updates });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        role,
        setRole,
        artisan,
        buyer,
        loginAsArtisan,
        loginAsBuyer,
        loginAsAdmin,
        logout,
        updateArtisanProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
