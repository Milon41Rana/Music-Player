import MusicPlayer from '@/components/MusicPlayer';

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
          MelodyCraft
        </h1>
        <p className="text-muted-foreground mt-2">
          Your personal offline music player, crafted for you.
        </p>
      </header>
      <MusicPlayer />
    </main>
  );
}
