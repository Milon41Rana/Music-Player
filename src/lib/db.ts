import { openDB, DBSchema, IDBPDatabase } from 'idb';
import type { Track } from '@/lib/types';

const DB_NAME = 'MelodyCraftDB';
const DB_VERSION = 1;
const STORE_NAME = 'tracks';

interface MelodyCraftDB extends DBSchema {
  [STORE_NAME]: {
    key: string;
    value: Track;
  };
}

let dbPromise: Promise<IDBPDatabase<MelodyCraftDB>> | null = null;

const initDB = () => {
  if (typeof window === 'undefined') {
    return null;
  }
  if (dbPromise) return dbPromise;
  
  dbPromise = openDB<MelodyCraftDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    },
  });
  return dbPromise;
};

export const addTracksToDB = async (tracks: Track[]) => {
  const db = initDB();
  if (!db) return;
  const tx = (await db).transaction(STORE_NAME, 'readwrite');
  await Promise.all(
    tracks.map(({ url, ...track }) => tx.store.put(track as Track))
  );
  await tx.done;
};

export const getTracksFromDB = async (): Promise<Track[]> => {
  const db = initDB();
  if (!db) return [];
  const tracks = await (await db).getAll(STORE_NAME);
  return tracks.map(track => ({
    ...track,
    url: URL.createObjectURL(track.file)
  }));
};

export const deleteTrackFromDB = async (trackId: string) => {
  const db = initDB();
  if (!db) return;
  await (await db).delete(STORE_NAME, trackId);
};
