
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Clock, MapPin, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

// --- Configuration ---
// Replace with your restaurant's actual coordinates
const RESTAURANT_LOCATION = {
  latitude: 18.2100, // Example: Husnabad Latitude
  longitude: 79.2300, // Example: Husnabad Longitude
};
const MAX_DISTANCE_METERS = 200; // Max distance from restaurant to allow punch-in
const ATTENDANCE_STORAGE_KEY = 'attendance-punches';
// --- End Configuration ---

type Punch = {
  type: 'IN' | 'OUT';
  timestamp: Date;
};

// Haversine formula to calculate distance between two lat/lon points
const getDistanceInMeters = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371e3; // metres
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // in metres
};

export default function AttendancePage() {
  const [punches, setPunches] = useState<Punch[]>([]);
  const [status, setStatus] = useState<'IN' | 'OUT'>('OUT');
  const [isLoading, setIsLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isWithinRange, setIsWithinRange] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load today's punches from local storage on component mount
    const savedPunches = localStorage.getItem(ATTENDANCE_STORAGE_KEY);
    if (savedPunches) {
      try {
        const parsedPunches: Punch[] = JSON.parse(savedPunches).map((p: any) => ({
          ...p,
          timestamp: new Date(p.timestamp),
        }));
        
        const today = new Date();
        const todaysPunches = parsedPunches.filter(p => new Date(p.timestamp).toDateString() === today.toDateString());

        setPunches(todaysPunches);
        if (todaysPunches.length > 0) {
          setStatus(todaysPunches[todaysPunches.length - 1].type === 'IN' ? 'IN' : 'OUT');
        }
      } catch (error) {
        console.error("Failed to parse punches from localStorage", error);
        localStorage.removeItem(ATTENDANCE_STORAGE_KEY); // Clear corrupted data
      }
    }
  }, []);

  // Update localStorage whenever punches change
  useEffect(() => {
    // We only store today's punches. We filter again to be sure.
    const today = new Date();
    const todaysPunches = punches.filter(p => new Date(p.timestamp).toDateString() === today.toDateString());
    localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(todaysPunches));
  }, [punches]);
  

  const handlePunch = () => {
    setIsLoading(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const distance = getDistanceInMeters(
          latitude,
          longitude,
          RESTAURANT_LOCATION.latitude,
          RESTAURANT_LOCATION.longitude
        );

        if (distance <= MAX_DISTANCE_METERS) {
          setIsWithinRange(true);
          const newPunchType = status === 'OUT' ? 'IN' : 'OUT';
          const newPunch: Punch = { type: newPunchType, timestamp: new Date() };

          setPunches((prev) => [...prev, newPunch]);
          setStatus(newPunchType);

          toast({
            title: `Punched ${newPunchType}`,
            description: `Successfully recorded attendance at ${newPunch.timestamp.toLocaleTimeString()}`,
          });

        } else {
          setIsWithinRange(false);
          setLocationError(
            `You are ${Math.round(distance)} meters away. You must be within ${MAX_DISTANCE_METERS} meters of the restaurant to punch in/out.`
          );
        }
        setIsLoading(false);
      },
      (error) => {
        let message = 'An unknown error occurred.';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'You denied the request for Geolocation. Please enable location services in your browser settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            message = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            message = 'The request to get user location timed out.';
            break;
        }
        setLocationError(message);
        setIsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const lastPunch = punches.length > 0 ? punches[punches.length - 1] : null;

  return (
    <div className="p-4 md:p-8">
       <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Staff Attendance</h1>
        <p className="text-muted-foreground">
          Punch in and out for your shift. Location access is required.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Time Clock</CardTitle>
                <CardDescription>
                    Your current status is: <span className={`font-bold ${status === 'IN' ? 'text-green-500' : 'text-red-500'}`}>{status}</span>
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button
                    size="lg"
                    className="w-full text-lg py-8"
                    onClick={handlePunch}
                    disabled={isLoading}
                >
                    <Clock className="mr-4" />
                    {isLoading ? 'Getting location...' : `Punch ${status === 'OUT' ? 'IN' : 'OUT'}`}
                </Button>
                {locationError && (
                    <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>Location Error</AlertTitle>
                        <AlertDescription>
                            {locationError}
                        </AlertDescription>
                    </Alert>
                )}
                {lastPunch && (
                    <div className="text-sm text-center text-muted-foreground pt-4">
                        Last punch: {lastPunch.type} at {lastPunch.timestamp.toLocaleTimeString()}
                    </div>
                )}
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Today's Punches</CardTitle>
                 <CardDescription>
                    A log of your punches for today, {new Date().toLocaleDateString()}.
                 </CardDescription>
            </CardHeader>
            <CardContent>
                {punches.length === 0 ? (
                    <p className="text-muted-foreground text-center">No punches recorded today.</p>
                ) : (
                    <ul className="space-y-2">
                       {punches.map((punch, index) => (
                           <li key={index} className="flex justify-between items-center p-2 bg-muted/50 rounded-md">
                               <span className={`font-semibold ${punch.type === 'IN' ? 'text-green-600' : 'text-red-600'}`}>
                                   PUNCH {punch.type}
                               </span>
                               <span className="text-muted-foreground">{punch.timestamp.toLocaleTimeString()}</span>
                           </li>
                       ))}
                    </ul>
                )}
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
