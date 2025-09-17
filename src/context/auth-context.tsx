
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  mobile: string;
  aadhaar: string;
  password?: string; // Password should not be stored in plain text in a real app
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
  isLoading: boolean;
  users: User[];
  addUser: (user: Omit<User, 'id'>) => Promise<User>;
  updateUser: (user: User) => void;
  resetUserPassword: (userId: string, newPassword: string) => void;
  deleteUser: (userId: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'auth-user';
const USERS_DB_KEY = 'users-db';
const publicRoutes = ['/login', '/register'];

const initialUsers: User[] = [
    { id: 'user-1', name: 'Manager', email: 'manager@example.com', role: 'Manager', mobile: '1234567890', aadhaar: '1234-5678-9012', password: 'password' },
    { id: 'user-2', name: 'Service Boy', email: 'service@example.com', role: 'Service Boy', mobile: '1234567890', aadhaar: '1234-5678-9012', password: 'password' },
    { id: 'user-3', name: 'Waiter', email: 'waiter@example.com', role: 'Waiter', mobile: '1234567890', aadhaar: '1234-5678-9012', password: 'password' },
    { id: 'user-4', name: 'Chef', email: 'chef@example.com', role: 'Chef', mobile: '1234567890', aadhaar: '1234-5678-9012', password: 'password' },
    { id: 'user-5', name: 'Assistant Chef', email: 'assistantchef@example.com', role: 'Assistant Chef', mobile: '1234567890', aadhaar: '1234-5678-9012', password: 'password' },
    { id: 'user-6', name: 'Dishwasher', email: 'dishwasher@example.com', role: 'Dishwasher', mobile: '1234567890', aadhaar: '1234-5678-9012', password: 'password' },
];


export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      // Load logged-in user
      const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      
      // Load user database, or initialize if it doesn't exist
      const storedUsers = localStorage.getItem(USERS_DB_KEY);
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      } else {
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(initialUsers));
        setUsers(initialUsers);
      }

    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem(USERS_DB_KEY);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const isPublicRoute = publicRoutes.includes(pathname);
    const isAuthenticated = !!user;

    if (!isAuthenticated && !isPublicRoute) {
      router.push('/login');
    } else if (isAuthenticated && user.role === 'Dishwasher' && pathname !== '/attendance') {
        router.push('/attendance');
    } else if (isAuthenticated && isPublicRoute) {
      const defaultRoute = user.role === 'Dishwasher' ? '/attendance' 
        : user.role === 'Manager' ? '/dashboard'
        : user.role === 'Chef' || user.role === 'Assistant Chef' ? '/kitchen'
        : '/menu';
      router.push(defaultRoute);
    }
  }, [user, isLoading, pathname, router]);


  const login = async (email: string, password: string): Promise<User> => {
     const storedUsers: User[] = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '[]');
     const foundUser = storedUsers.find(u => (u.email === email || u.mobile === email) && u.password === password);
     
     if (foundUser) {
        const userToAuth = { ...foundUser };
        delete userToAuth.password; // Don't keep password in active session state
        setUser(userToAuth);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userToAuth));
        return userToAuth;
     } else {
         throw new Error("Invalid credentials");
     }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    // Note: We don't clear the entire localStorage on logout anymore
    // to preserve the user database and other app data.
    router.push('/login');
  };

  const addUser = async (userData: Omit<User, 'id'>): Promise<User> => {
      const storedUsers: User[] = JSON.parse(localStorage.getItem(USERS_DB_KEY) || '[]');
      if(storedUsers.some(u => u.email === userData.email || u.mobile === userData.mobile)) {
          throw new Error("User with this email or mobile number already exists.");
      }
      const newUser = { ...userData, id: `user-${Date.now()}` };
      const updatedUsers = [...storedUsers, newUser];
      setUsers(updatedUsers);
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(updatedUsers));
      return newUser;
  };
  
  const updateUser = (updatedUserData: User) => {
    const updatedUsers = users.map(u => u.id === updatedUserData.id ? updatedUserData : u);
    setUsers(updatedUsers);
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(updatedUsers));
  }

  const resetUserPassword = (userId: string, newPassword: string) => {
    const updatedUsers = users.map(u => u.id === userId ? { ...u, password: newPassword } : u);
    setUsers(updatedUsers);
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(updatedUsers));
  };

  const deleteUser = (userId: string) => {
    if (user?.id === userId) {
        throw new Error("You cannot delete your own account.");
    }
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(updatedUsers));
  }


  const value = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    isLoading,
    users,
    addUser,
    updateUser,
    resetUserPassword,
    deleteUser
  };
    
  if (isLoading || (!user && !publicRoutes.includes(pathname))) {
      return (
        <div className="flex h-screen w-full items-center justify-center">
            {/* You can replace this with a proper loading spinner component */}
            <p>Loading...</p>
        </div>
      )
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
