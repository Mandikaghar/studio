
'use client';

import { useState } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function LoginPage() {
  const [email, setEmail] = useState('manager@example.com');
  const [password, setPassword] = useState('password');
  const [role, setRole] = useState('Manager');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      // This is a simplified login logic. In a real app, you'd verify credentials against a database.
      if ( (email === 'manager@example.com' || email === 'service@example.com' || email === 'waiter@example.com' || email === 'chef@example.com' || email === 'assistantchef@example.com' || email === 'dishwasher@example.com') && password === 'password') {
        login({ email, name: role, role });
        toast({
          title: 'Login Successful',
          description: `Welcome back, ${role}!`,
        });
        
        if (role === 'Dishwasher') {
            router.push('/attendance');
        } else if (role === 'Manager') {
            router.push('/dashboard');
        }
        else {
            router.push('/menu');
        }

      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: (error as Error).message || 'Please check your credentials and role.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
            <div className="mx-auto mb-2">
                <Logo />
            </div>
          <CardTitle className="text-2xl font-headline">Login</CardTitle>
          <CardDescription>
            Enter your credentials to access the POS system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="manager@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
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
             <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="Service Boy">Service Boy</SelectItem>
                  <SelectItem value="Waiter">Waiter</SelectItem>
                  <SelectItem value="Chef">Chef</SelectItem>
                  <SelectItem value="Assistant Chef">Assistant Chef</SelectItem>
                  <SelectItem value="Dishwasher">Dishwasher</SelectItem>
                </SelectContent>
              </Select>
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
