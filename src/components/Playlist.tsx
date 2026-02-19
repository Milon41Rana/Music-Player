"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Music, PlusCircle, Trash2 } from 'lucide-react';
import type { Track } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface PlaylistProps {
  tracks: Track[];
  currentTrack: Track | null;
  addTracks: (files: FileList) => void;
  removeTrack: (trackId: string) => void;
  playTrack: (trackId: string) => void;
}

export default function Playlist({ tracks, currentTrack, addTracks, removeTrack, playTrack }: PlaylistProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleAddClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      addTracks(event.target.files);
      // Reset input value to allow selecting the same file again
      event.target.value = '';
    }
  };

  return (
    <Card className="h-full flex flex-col bg-card/50 backdrop-blur-sm border-border/50">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Playlist</CardTitle>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={handleAddClick}>
                <PlusCircle className="h-6 w-6 text-accent" />
                <span className="sr-only">Add songs</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent><p>Add Songs</p></TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <input
          type="file"
          ref={fileInputRef}
          multiple
          accept="audio/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-[450px] lg:h-full">
          <div className="p-2 space-y-1">
            {tracks.length === 0 ? (
              <div className="text-center text-muted-foreground py-10 px-4">
                <Music className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <p className="mt-4">Your playlist is empty.</p>
                <p className="text-sm">Click the '+' button to add songs from your device.</p>
              </div>
            ) : (
              tracks.map((track) => (
                <div
                  key={track.id}
                  className={cn(
                    "flex items-center justify-between p-2 rounded-md cursor-pointer transition-all duration-200 group",
                    currentTrack?.id === track.id
                      ? 'bg-primary/20'
                      : 'hover:bg-accent/10'
                  )}
                  onClick={() => playTrack(track.id)}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Music className={cn("h-5 w-5 flex-shrink-0", currentTrack?.id === track.id ? 'text-primary' : 'text-muted-foreground')} />
                    <span className="truncate text-sm">{track.name}</span>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:bg-destructive/20 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeTrack(track.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Remove track</span>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent><p>Remove</p></TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
