
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/auth-context';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import { FallingFood } from '@/components/animations/falling-food';

export default function LoginPage() {
  const [credential, setCredential] = useState('manager@example.com');
  const [password, setPassword] = useState('password');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      const loggedInUser = await login(credential, password);
      toast({
        title: 'Login Successful',
        description: `Welcome back, ${loggedInUser.name}!`,
      });
      
      // Redirect based on role after successful login
      if (loggedInUser.role === 'Dishwasher') {
          router.push('/attendance');
      } else if (loggedInUser.role === 'Manager') {
          router.push('/dashboard');
      } else {
          router.push('/menu');
      }

    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: (error as Error).message || 'Please check your credentials.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background p-4 overflow-hidden">
      <FallingFood />
      <Card className="w-full max-w-sm z-10">
        <CardHeader className="text-center">
            <div className="mx-auto mb-2">
                <Logo />
            </div>
          <CardTitle className="text-2xl font-headline">Login</CardTitle>
          <CardDescription>
            Enter your email or mobile to access the POS system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="credential">Email or Mobile Number</Label>
              <Input
                id="credential"
                placeholder="manager@example.com"
                required
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>
            <div className="text-center text-sm">
              Don't have an account?{' '}
              <Link href="/register" className="underline">
                Register
              </Link>
            </div>
            <p className="text-xs text-center text-muted-foreground pt-2">
                Use email like <code className="font-code bg-muted px-1 py-0.5 rounded">manager@example.com</code> and password <code className="font-code bg-muted px-1 py-0.5 rounded">password</code> to log in.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
