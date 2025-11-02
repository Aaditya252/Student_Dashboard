
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2, MapPin } from 'lucide-react';

export function MessSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Placeholder for messes data
  const messes = [
    { id: '1', name: 'Annpurna Mess', address: '123, Piplod, Surat', distance: '1.2km' },
    { id: '2', name: 'Gujarat Tiffins', address: '45, Adajan, Surat', distance: '2.5km' },
    { id: '3', name: 'Student Mess', address: '7, Vesu, Surat', distance: '3.1km' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to handle search will be implemented here
    console.log('Searching for:', searchQuery);
  };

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
          />
          <Button
            type="submit"
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
            <span className="sr-only">Search</span>
          </Button>
        </form>

        <div className="aspect-video w-full rounded-lg overflow-hidden border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119207.2798033742!2d72.9463728135836!3d21.15549772392437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sus!4v1722369792478!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div className="space-y-3">
            <h4 className="font-medium">Nearby Messes</h4>
            {messes.length > 0 ? (
                 <ul className="space-y-2">
                    {messes.map((mess) => (
                        <li key={mess.id} className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                            <MapPin className="size-5 mt-1 text-primary"/>
                            <div>
                                <p className="font-semibold">{mess.name}</p>
                                <p className="text-sm text-muted-foreground">{mess.address}</p>
                            </div>
                            <span className="ml-auto text-sm font-medium text-primary">{mess.distance}</span>
                        </li>
                    ))}
                 </ul>
            ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No messes found nearby.</p>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
