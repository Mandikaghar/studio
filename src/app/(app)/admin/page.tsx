
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const router = useRouter();

  if (user?.role !== 'Manager') {
    router.push('/dashboard');
    return null;
  }

  const handleDownloadData = () => {
    setIsLoading(true);
    try {
      const allData: { [key: string]: any } = {};
      
      // Iterate over all keys in localStorage
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) {
          try {
            allData[key] = JSON.parse(localStorage.getItem(key)!);
          } catch (e) {
            // In case some value is not JSON, store it as is
            allData[key] = localStorage.getItem(key);
          }
        }
      }

      const dataStr = JSON.stringify(allData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);

      const link = document.createElement('a');
      link.href = url;
      const date = new Date().toISOString().split('T')[0];
      link.download = `waah-mandi-backup-${date}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast({
        title: 'Data Exported',
        description: 'All application data has been downloaded successfully.',
      });

    } catch (error) {
      console.error("Failed to export data", error);
      toast({
        variant: 'destructive',
        title: 'Export Failed',
        description: 'There was an error while trying to export the data.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Admin Panel</h1>
        <p className="text-muted-foreground">
          Manage application data and settings.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>
            Export all application data for backup or migration purposes.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Important Note</AlertTitle>
            <AlertDescription>
              This action will download a JSON file containing all data currently stored in your browser for this application. This includes attendance records, due payments, and user information. Keep this file in a secure location.
            </AlertDescription>
          </Alert>
          <Button
            onClick={handleDownloadData}
            disabled={isLoading}
            size="lg"
          >
            <Download className="mr-2" />
            {isLoading ? 'Exporting...' : 'Download All Data'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
