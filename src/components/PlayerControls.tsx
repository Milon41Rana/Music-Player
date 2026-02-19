"use client";

import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { LoopMode } from '@/lib/types';
import { Pause, Play, Repeat, Repeat1, Shuffle, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

interface PlayerControlsProps {
  isPlaying: boolean;
  loopMode: LoopMode;
  isShuffled: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playPause: () => void;
  playNext: () => void;
  playPrev: () => void;
  toggleLoop: () => void;
  toggleShuffle: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  tracks: unknown[]; // Used to disable buttons
}

const formatTime = (timeInSeconds: number) => {
  const time = Math.round(timeInSeconds);
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export default function PlayerControls({
  isPlaying, loopMode, isShuffled, currentTime, duration, volume,
  playPause, playNext, playPrev, toggleLoop, toggleShuffle, seek, setVolume, tracks
}: PlayerControlsProps) {

  const handleSeek = (value: number[]) => {
    seek(value[0]);
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
  };

  const hasTracks = tracks.length > 0;

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-4">
        <span className="text-xs text-muted-foreground w-10 text-right">{formatTime(currentTime)}</span>
        <Slider
          value={[currentTime]}
          max={duration || 1}
          step={1}
          onValueChange={handleSeek}
          className="w-full"
          disabled={!hasTracks}
        />
        <span className="text-xs text-muted-foreground w-10 text-left">{formatTime(duration)}</span>
      </div>

      <div className="flex items-center justify-between">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={toggleShuffle} className={isShuffled ? 'text-accent' : ''} disabled={!hasTracks}>
                <Shuffle className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent><p>Shuffle</p></TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={playPrev} disabled={!hasTracks}>
            <SkipBack className="h-6 w-6" />
          </Button>
          <Button variant="default" size="icon" className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 transition-all duration-300 ease-in-out transform hover:scale-105" onClick={playPause} disabled={!hasTracks}>
            {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={playNext} disabled={!hasTracks}>
            <SkipForward className="h-6 w-6" />
          </Button>
        </div>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={toggleLoop} className={loopMode !== 'none' ? 'text-accent' : ''} disabled={!hasTracks}>
                {loopMode === 'one' ? <Repeat1 className="h-5 w-5" /> : <Repeat className="h-5 w-5" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent><p>Loop ({loopMode})</p></TooltipContent>
          </Tooltip>
        </TooltipProvider>

      </div>
      
      <div className="flex items-center gap-2 justify-center pt-2">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setVolume(volume > 0 ? 0 : 0.5)}>
            {volume === 0 ? <VolumeX className="h-5 w-5 text-muted-foreground" /> : <Volume2 className="h-5 w-5 text-muted-foreground" />}
        </Button>
        <Slider
          value={[volume]}
          max={1}
          step={0.01}
          onValueChange={handleVolumeChange}
          className="w-32"
        />
      </div>
    </div>
  );
}
