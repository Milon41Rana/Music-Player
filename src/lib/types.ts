export type Track = {
  id: string;
  file: File;
  name: string;
  url: string; // Object URL created from file
};

export type LoopMode = 'none' | 'one' | 'all';
