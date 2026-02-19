"use client";

import { useState, useEffect, useCallback, useMemo, type RefObject } from 'react';
import type { Track, LoopMode } from '@/lib/types';
import { addTracksToDB, getTracksFromDB, deleteTrackFromDB } from '@/lib/db';

const getFromStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return defaultValue;
  }
};

const setToStorage = <T>(key: string, value: T) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
  }
};

export const useMusicPlayer = (audioRef: RefObject<HTMLAudioElement>) => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(() => getFromStorage('music-player-volume', 0.5));
  const [loopMode, setLoopMode] = useState<LoopMode>(() => getFromStorage('music-player-loop', 'none'));
  const [isShuffled, setIsShuffled] = useState(() => getFromStorage('music-player-shuffle', false));
  const [shuffledIndices, setShuffledIndices] = useState<number[]>([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const loadTracks = async () => {
      setIsLoading(true);
      const dbTracks = await getTracksFromDB();
      setTracks(dbTracks);
      setIsLoading(false);
    };
    loadTracks();
  }, []);

  const currentTrack = useMemo(() => {
    if (currentTrackIndex === null) return null;
    const index = isShuffled ? shuffledIndices[currentTrackIndex] : currentTrackIndex;
    return tracks[index] ?? null;
  }, [currentTrackIndex, tracks, isShuffled, shuffledIndices]);

  useEffect(() => {
    setToStorage('music-player-volume', volume);
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume, audioRef]);

  useEffect(() => {
    setToStorage('music-player-loop', loopMode);
  }, [loopMode]);

  useEffect(() => {
    setToStorage('music-player-shuffle', isShuffled);
  }, [isShuffled]);

  useEffect(() => {
    if (isShuffled) {
      const indices = Array.from(tracks.keys());
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      setShuffledIndices(indices);
    } else {
      setShuffledIndices([]);
    }
  }, [isShuffled, tracks]);
  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    if (currentTrack) {
        if (audio.src !== currentTrack.url) {
            audio.src = currentTrack.url;
        }
        if (isPlaying) {
          audio.play().catch(e => console.error("Error playing audio:", e));
        } else {
          audio.pause();
        }
    } else {
        audio.src = "";
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
    }
  }, [currentTrack, isPlaying, audioRef]);
  
  const playPause = useCallback(() => {
    if (currentTrackIndex === null && tracks.length > 0) {
        const firstIndex = isShuffled ? 0 : 0;
        setCurrentTrackIndex(firstIndex);
        setIsPlaying(true);
    } else {
        setIsPlaying(prev => !prev);
    }
  }, [currentTrackIndex, tracks.length, isShuffled]);

  const playTrack = useCallback((trackId: string) => {
    const trackToPlayOriginalIndex = tracks.findIndex(t => t.id === trackId);
    if (trackToPlayOriginalIndex !== -1) {
        const playbackIndex = isShuffled 
            ? shuffledIndices.indexOf(trackToPlayOriginalIndex) 
            : trackToPlayOriginalIndex;
        setCurrentTrackIndex(playbackIndex);
        setIsPlaying(true);
    }
  }, [tracks, isShuffled, shuffledIndices]);
  
  const playNext = useCallback(() => {
    if (tracks.length === 0) return;
    setCurrentTrackIndex(prevIndex => {
        const newIndex = (prevIndex ?? -1) + 1;
        if (newIndex >= tracks.length) {
            if (loopMode === 'all') return 0;
            setIsPlaying(false);
            return prevIndex;
        }
        return newIndex;
    });
  }, [tracks.length, loopMode]);

  const playPrev = useCallback(() => {
    if (tracks.length === 0) return;
     setCurrentTrackIndex(prevIndex => {
        if (prevIndex === null || prevIndex === 0) {
            if (loopMode === 'all') return tracks.length - 1;
            return prevIndex;
        }
        return prevIndex - 1;
    });
  }, [tracks.length, loopMode]);

  const onTimeUpdate = useCallback(() => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
  }, [audioRef]);

  const onLoadedData = useCallback(() => {
    if (audioRef.current) setDuration(audioRef.current.duration);
  }, [audioRef]);

  const onEnded = useCallback(() => {
    if (loopMode === 'one') {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      playNext();
    }
  }, [loopMode, playNext, audioRef]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener('timeupdate', onTimeUpdate);
      audio.addEventListener('loadeddata', onLoadedData);
      audio.addEventListener('ended', onEnded);
      return () => {
        audio.removeEventListener('timeupdate', onTimeUpdate);
        audio.removeEventListener('loadeddata', onLoadedData);
        audio.removeEventListener('ended', onEnded);
      };
    }
  }, [audioRef, onTimeUpdate, onLoadedData, onEnded]);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, [audioRef]);

  const setVolume = useCallback((vol: number) => {
    setVolumeState(vol);
  }, []);

  const toggleLoop = useCallback(() => {
    setLoopMode(prev => (prev === 'none' ? 'all' : prev === 'all' ? 'one' : 'none'));
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffled(prev => !prev);
  }, []);

  const addTracks = useCallback(async (files: FileList) => {
    const newTracks: Track[] = Array.from(files)
      .filter(file => file.type.startsWith('audio/'))
      .map(file => ({
        id: `${file.name}-${file.size}-${Date.now()}`,
        file,
        name: file.name.replace(/\.[^/.]+$/, ""),
        url: URL.createObjectURL(file),
      }));
    
    if (newTracks.length > 0) {
      await addTracksToDB(newTracks);
      setTracks(prev => [...prev, ...newTracks]);
    }
  }, []);

  const removeTrack = useCallback(async (trackId: string) => {
    const trackToRemove = tracks.find(t => t.id === trackId);
    if (!trackToRemove) return;

    if (currentTrack?.id === trackId) {
      setIsPlaying(false);
      setCurrentTrackIndex(null);
    }
    
    await deleteTrackFromDB(trackId);
    URL.revokeObjectURL(trackToRemove.url);
    setTracks(prev => prev.filter(t => t.id !== trackId));

  }, [currentTrack, tracks]);

  return {
    tracks,
    currentTrack,
    isPlaying,
    loopMode,
    isShuffled,
    currentTime,
    duration,
    volume,
    isLoading,
    playPause,
    playTrack,
    playNext,
    playPrev,
    toggleLoop,
    toggleShuffle,
    seek,
    setVolume,
    addTracks,
    removeTrack,
  };
};
