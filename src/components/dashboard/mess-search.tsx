
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2, MapPin, AlertCircle, KeyRound } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export function MessSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const firestore = useFirestore();
  const messesCollection = useMemoFirebase(
    () => (firestore ? collection(firestore, 'messes') : null),
    [firestore]
  );
  const { data: messes, isLoading, error } = useCollection(messesCollection);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    // In a real implementation, you would use the searchQuery to filter results.
    // For now, it just simulates a search.
    console.log('Searching for:', searchQuery);
    setTimeout(() => setIsSearching(false), 1000);
  };

  const isApiKeyMissing = !MAPS_API_KEY || MAPS_API_KEY === 'REPLACE_WITH_YOUR_REAL_API_KEY';

  return (
    <Card className="backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle>Find a Mess Nearby</CardTitle>
        <CardDescription>Search for messes in your area and see them on the map.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSearch} className="relative">
          <Input
            placeholder="Search for a location..."
            className="pr-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            disabled={isApiKeyMissing}
          />
          <Button
            type="submit"
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
            disabled={isSearching || isLoading || isApiKeyMissing}
          >
            {isSearching ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
            <span className="sr-only">Search</span>
          </Button>
        </form>

        {isApiKeyMissing ? (
          <div className="aspect-video w-full rounded-lg border bg-muted/30 flex flex-col items-center justify-center p-4 text-center">
             <KeyRound className="size-10 text-muted-foreground mb-4" />
            <h3 className="font-semibold text-lg mb-1">Google Maps API Key Missing</h3>
            <p className="text-sm text-muted-foreground">
              To enable map functionality, please add your Google Maps API key to the 
              <code className="bg-primary/10 text-primary p-1 rounded-sm text-xs">next.config.ts</code> file.
            </p>
          </div>
        ) : (
            <div className="aspect-video w-full rounded-lg overflow-hidden border">
                <iframe
                    src={`https://www.google.com/maps/embed/v1/place?key=${MAPS_API_KEY}&q=Surat,Gujarat,India`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        )}

        <div className="space-y-3">
            <h4 className="font-medium">Nearby Messes</h4>
            {isLoading && (
                 <ul className="space-y-2">
                    {[...Array(3)].map((_, i) => (
                        <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                            <Skeleton className="size-5 mt-1 rounded-full"/>
                            <div className="w-full space-y-2">
                                <Skeleton className="h-4 w-1/3"/>
                                <Skeleton className="h-3 w-2/3"/>
                            </div>
                            <Skeleton className="h-4 w-12"/>
                        </li>
                    ))}
                 </ul>
            )}
            {!isLoading && error && (
              <div className="text-sm text-destructive-foreground bg-destructive/80 p-3 rounded-md flex items-center gap-3">
                <AlertCircle className="size-5" />
                <p>Could not load messes. Check your connection or security rules.</p>
              </div>
            )}
            {!isLoading && !error && messes && messes.length > 0 ? (
                 <ul className="space-y-2">
                    {messes.map((mess) => (
                        <li key={mess.id} className="flex items-start gap-3 p-3 rounded-lg bg-background/50 hover:bg-background/70 transition-colors">
                            <MapPin className="size-5 mt-1 text-primary"/>
                            <div>
                                <p className="font-semibold">{mess.name}</p>
                                <p className="text-sm text-muted-foreground">{mess.address}</p>
                            </div>
                             <span className="ml-auto text-sm font-medium text-primary whitespace-nowrap">
                                {/* Placeholder for distance */}
                                {`${(Math.random() * 5).toFixed(1)} km`}
                            </span>
                        </li>
                    ))}
                 </ul>
            ) : null}
             {!isLoading && !error && (!messes || messes.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">No messes found nearby.</p>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
