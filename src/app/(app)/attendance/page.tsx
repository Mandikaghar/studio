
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
    const savedPunches = localStorage.getItem('todayPunches');
    if (savedPunches) {
      const parsedPunches: Punch[] = JSON.parse(savedPunches).map((p: any) => ({
        ...p,
        timestamp: new Date(p.timestamp),
      }));
      setPunches(parsedPunches);
      if (parsedPunches.length > 0) {
        setStatus(parsedPunches[parsedPunches.length - 1].type);
      }
    }
    
    verifyLocation();
  }, []);

  const verifyLocation = () => {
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
          setLocationError(null);
        } else {
          setIsWithinRange(false);
          setLocationError(
            `You are too far from the restaurant to punch in/out. Distance: ${Math.round(distance)}m`
          );
        }
        setIsLoading(false);
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('Location access was denied. Please enable it in your browser settings.');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location information is unavailable.');
            break;
          case error.TIMEOUT:
            setLocationError('The request to get user location timed out.');
            break;
          default:
            setLocationError('An unknown error occurred while getting location.');
            break;
        }
        setIsWithinRange(false);
        setIsLoading(false);
      }
    );
  };

  const handlePunch = () => {
    const newPunch: Punch = {
      type: status === 'OUT' ? 'IN' : 'OUT',
      timestamp: new Date(),
    };

    const updatedPunches = [...punches, newPunch];
    setPunches(updatedPunches);
    setStatus(newPunch.type);
    localStorage.setItem('todayPunches', JSON.stringify(updatedPunches));

    toast({
      title: `Successfully Punched ${newPunch.type}`,
      description: `Time: ${newPunch.timestamp.toLocaleTimeString()}`,
    });
  };

  return (
    <div className="h-screen flex items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Employee Attendance</CardTitle>
          <CardDescription>Punch in or out to record your attendance.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {locationError && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Location Error</AlertTitle>
              <AlertDescription>{locationError}</AlertDescription>
            </Alert>
          )}
          <div className="flex flex-col items-center gap-4">
            <p className="font-semibold">Your current status:</p>
            <span
              className={`px-4 py-2 rounded-full font-bold text-lg ${
                status === 'IN' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
              }`}
            >
              {status === 'IN' ? 'Punched In' : 'Punched Out'}
            </span>

            <Button
              size="lg"
              className="w-full"
              onClick={handlePunch}
              disabled={isLoading || !isWithinRange}
            >
              <Clock className="mr-2" />
              {isLoading
                ? 'Verifying Location...'
                : status === 'OUT'
                ? 'Punch In'
                : 'Punch Out'}
            </Button>
             <Button
              size="sm"
              variant="outline"
              onClick={verifyLocation}
              disabled={isLoading}
            >
              <MapPin className="mr-2" />
              Re-check Location
            </Button>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">Today's Activity</h3>
            <div className="max-h-48 overflow-y-auto border rounded-md p-2 space-y-1">
                {punches.length === 0 ? (
                    <p className="text-center text-sm text-muted-foreground p-4">No punches recorded today.</p>
                ) : (
                    punches.map((punch, index) => (
                        <div key={index} className="flex justify-between items-center text-sm p-1 bg-muted rounded-sm">
                            <span className={`font-semibold ${punch.type === 'IN' ? 'text-green-600' : 'text-red-600'}`}>
                                Punched {punch.type}
                            </span>
                            <span className="text-muted-foreground">
                                {punch.timestamp.toLocaleTimeString()}
                            </span>
                        </div>
                    ))
                )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
