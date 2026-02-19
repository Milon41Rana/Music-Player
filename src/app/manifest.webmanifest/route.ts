import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    name: 'MelodyCraft',
    short_name: 'MelodyCraft',
    description: 'Your personal offline music player, crafted for you.',
    start_url: '/',
    display: 'standalone',
    background_color: '#202020',
    theme_color: '#202020',
    icons: [
      {
        src: 'https://picsum.photos/seed/melodycraft-icon-192/192/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: 'https://picsum.photos/seed/melodycraft-icon-512/512/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable'
      },
    ],
  });
}
