"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import PlayerControls from '@/components/PlayerControls';
import Playlist from '@/components/Playlist';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import MusicPlayerSkeleton from './MusicPlayerSkeleton';

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const playerState = useMusicPlayer(audioRef);
  const albumArt = PlaceHolderImages.find(p => p.id === 'album-art-placeholder');

  if (playerState.isLoading) {
    return <MusicPlayerSkeleton />;
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden shadow-2xl shadow-primary/10 bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 md:p-8 flex flex-col items-center justify-center space-y-6">
              <div className="relative w-full max-w-sm aspect-square">
                <Image
                  src={albumArt?.imageUrl || "https://picsum.photos/seed/melodycraft/500/500"}
                  alt={playerState.currentTrack ? playerState.currentTrack.name : 'Album Art'}
                  fill
                  className="rounded-lg object-cover shadow-lg"
                  data-ai-hint={albumArt?.imageHint || "music abstract"}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
              </div>
              <div className="text-center w-full pt-4">
                <h2 className="text-2xl font-bold truncate text-foreground min-h-[32px]">
                  {playerState.currentTrack?.name || 'No song selected'}
                </h2>
                <p className="text-muted-foreground text-sm min-h-[20px]">
                  {playerState.tracks.length > 0 && !playerState.currentTrack 
                    ? 'Select a song from the playlist' 
                    : (playerState.currentTrack 
                      ? 'Now Playing' 
                      : 'Upload songs to start')}
                </p>
              </div>
              <div className="w-full max-w-2xl">
                <PlayerControls {...playerState} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Playlist 
            tracks={playerState.tracks} 
            currentTrack={playerState.currentTrack}
            addTracks={playerState.addTracks}
            removeTrack={playerState.removeTrack}
            playTrack={playerState.playTrack}
          />
        </div>
      </div>
      <audio ref={audioRef} />
    </>
  );
}
