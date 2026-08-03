export type GenreId =
  | 'trap'
  | 'funk'
  | 'rap'
  | 'pop'
  | 'rock'
  | 'eletronic'
  | 'rnb'
  | 'indie'

export type MoodId =
  | 'focus'
  | 'treino'
  | 'chill'
  | 'festa'
  | 'sad'
  | 'drive'
  | 'estudo'
  | 'romance'
  | 'dormir'

export type TimeSlot = 'manha' | 'tarde' | 'noite' | 'madrugada'
export type Energy = 'baixa' | 'media' | 'alta'

export interface Track {
  id: string
  title: string
  artist: string
  album: string
  genre: GenreId
  moods: MoodId[]
  times: TimeSlot[]
  energy: Energy
  bpm: number
  year: number
  spotifyUrl: string
  cover: string
  previewHint: string
}

export const GENRES: { id: GenreId; label: string; blurb: string }[] = [
  { id: 'trap', label: 'Trap', blurb: '808s pesados e flow afiado' },
  { id: 'funk', label: 'Funk', blurb: 'Batida BR que faz o chão tremer' },
  { id: 'rap', label: 'Rap', blurb: 'Letras densas e storytelling' },
  { id: 'pop', label: 'Pop', blurb: 'Hooks grudentos e produção clean' },
  { id: 'rock', label: 'Rock', blurb: 'Guitarras e adrenalina' },
  { id: 'eletronic', label: 'Eletrônica', blurb: 'Synths, drops e dancefloor' },
  { id: 'rnb', label: 'R&B', blurb: 'Voz aveludada e groove noturno' },
  { id: 'indie', label: 'Indie', blurb: 'Texturas alternativas e melodia' },
]

export const MOODS: { id: MoodId; label: string }[] = [
  { id: 'focus', label: 'Foco' },
  { id: 'estudo', label: 'Estudo' },
  { id: 'treino', label: 'Treino' },
  { id: 'chill', label: 'Chill' },
  { id: 'festa', label: 'Festa' },
  { id: 'sad', label: 'Melancolia' },
  { id: 'drive', label: 'No carro' },
  { id: 'romance', label: 'Romance' },
  { id: 'dormir', label: 'Antes de dormir' },
]

export const TIMES: { id: TimeSlot; label: string; range: string }[] = [
  { id: 'manha', label: 'Manhã', range: '06h – 12h' },
  { id: 'tarde', label: 'Tarde', range: '12h – 18h' },
  { id: 'noite', label: 'Noite', range: '18h – 00h' },
  { id: 'madrugada', label: 'Madrugada', range: '00h – 06h' },
]

export const ENERGIES: { id: Energy; label: string; desc: string }[] = [
  { id: 'baixa', label: 'Baixa', desc: 'Suave, ambient, sem pressa' },
  { id: 'media', label: 'Média', desc: 'Ritmo confortável pro dia' },
  { id: 'alta', label: 'Alta', desc: 'Pico de energia, volume no talo' },
]

/** Real Spotify open links (oembed-verified) + iTunes artwork CDN covers */
export const TRACKS: Track[] = [
  {
    id: 'blinding-lights',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    genre: 'pop',
    moods: ['drive', 'festa', 'treino'],
    times: ['noite', 'madrugada'],
    energy: 'alta',
    bpm: 171,
    year: 2019,
    spotifyUrl: 'https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a6/6e/bf/a66ebf79-5008-8948-b352-a790fc87446b/19UM1IM04638.rgb.jpg/600x600bb.jpg',
    previewHint: 'Synthwave noturno com batida acelerada',
  },
  {
    id: 'sicko-mode',
    title: 'SICKO MODE',
    artist: 'Travis Scott',
    album: 'ASTROWORLD',
    genre: 'trap',
    moods: ['treino', 'festa', 'drive'],
    times: ['noite', 'tarde'],
    energy: 'alta',
    bpm: 155,
    year: 2018,
    spotifyUrl: 'https://open.spotify.com/track/2xLMifQCjDGFmkHkpNLD9h',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e7/49/8f/e7498f65-df8f-bead-d6e3-2a8d4d642a79/886447235317.jpg/600x600bb.jpg',
    previewHint: 'Troca de beat icônica e 808s monstruosos',
  },
  {
    id: 'god-s-plan',
    title: "God's Plan",
    artist: 'Drake',
    album: 'Scorpion',
    genre: 'rap',
    moods: ['chill', 'drive', 'focus'],
    times: ['tarde', 'noite'],
    energy: 'media',
    bpm: 77,
    year: 2018,
    spotifyUrl: 'https://open.spotify.com/track/6DCZcSspjsKoFjzjrWoCdn',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/6d/8f/bb6d8f67-6d04-10b5-dd62-eb5809ac54fc/00602567879152.rgb.jpg/600x600bb.jpg',
    previewHint: 'Melodia contemplativa com flow confiante',
  },
  {
    id: 'levitating',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    genre: 'pop',
    moods: ['festa', 'treino', 'drive'],
    times: ['tarde', 'noite'],
    energy: 'alta',
    bpm: 103,
    year: 2020,
    spotifyUrl: 'https://open.spotify.com/track/39LLxExYz6ewLAcYrzQQyP',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6c/11/d6/6c11d681-aa3a-d59e-4c2e-f77e181026ab/190295092665.jpg/600x600bb.jpg',
    previewHint: 'Disco-pop brilhante pra subir o astral',
  },
  {
    id: 'as-it-was',
    title: 'As It Was',
    artist: 'Harry Styles',
    album: "Harry's House",
    genre: 'pop',
    moods: ['chill', 'sad', 'drive', 'romance'],
    times: ['manha', 'tarde'],
    energy: 'media',
    bpm: 174,
    year: 2022,
    spotifyUrl: 'https://open.spotify.com/track/4Dvkj6JhhA12EX05fT7y2e',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/2a/19/fb/2a19fb85-2f70-9e44-f2a9-82abe679b88e/886449990061.jpg/600x600bb.jpg',
    previewHint: 'Nostalgia dançante com refrão hipnótico',
  },
  {
    id: 'bad-guy',
    title: 'bad guy',
    artist: 'Billie Eilish',
    album: 'WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?',
    genre: 'pop',
    moods: ['focus', 'chill', 'drive', 'estudo'],
    times: ['noite', 'madrugada'],
    energy: 'media',
    bpm: 135,
    year: 2019,
    spotifyUrl: 'https://open.spotify.com/track/2Fxmhks0bxGSBdJ92vM42m',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1a/37/d1/1a37d1b1-8508-54f2-f541-bf4e437dda76/19UMGIM05028.rgb.jpg/600x600bb.jpg',
    previewHint: 'Bass sussurrado e atitude dark-pop',
  },
  {
    id: 'starboy',
    title: 'Starboy',
    artist: 'The Weeknd, Daft Punk',
    album: 'Starboy',
    genre: 'rnb',
    moods: ['drive', 'festa'],
    times: ['noite', 'madrugada'],
    energy: 'alta',
    bpm: 186,
    year: 2016,
    spotifyUrl: 'https://open.spotify.com/track/7MXVkk9YMctZqd1Srtv4MB',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b5/92/bb/b592bb72-52e3-e756-9b26-9f56d08f47ab/16UMGIM67864.rgb.jpg/600x600bb.jpg',
    previewHint: 'R&B futurista com fingerprint Daft Punk',
  },
  {
    id: 'one-dance',
    title: 'One Dance',
    artist: 'Drake',
    album: 'Views',
    genre: 'rap',
    moods: ['chill', 'festa', 'drive'],
    times: ['tarde', 'noite'],
    energy: 'media',
    bpm: 104,
    year: 2016,
    spotifyUrl: 'https://open.spotify.com/track/1zi7xx7UVEFkmKfv06H8x0',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f2/0d/8b/f20d8bff-a927-ae98-6784-20a1f51cb23e/16UMGIM27642.rgb.jpg/600x600bb.jpg',
    previewHint: 'Dancehall suave pra qualquer horário',
  },
  {
    id: 'HUMBLE',
    title: 'HUMBLE.',
    artist: 'Kendrick Lamar',
    album: 'DAMN.',
    genre: 'rap',
    moods: ['treino', 'focus', 'drive'],
    times: ['manha', 'tarde'],
    energy: 'alta',
    bpm: 150,
    year: 2017,
    spotifyUrl: 'https://open.spotify.com/track/7KXjTSCq5nL1LoYtL7XAwS',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ab/16/ef/ab16efe9-e7f1-66ec-021c-5592a23f0f9e/17UMGIM88793.rgb.jpg/600x600bb.jpg',
    previewHint: 'Punchlines afiadas e beat minimalista',
  },
  {
    id: 'stronger',
    title: 'Stronger',
    artist: 'Kanye West',
    album: 'Graduation',
    genre: 'rap',
    moods: ['treino', 'drive', 'focus'],
    times: ['manha', 'tarde'],
    energy: 'alta',
    bpm: 104,
    year: 2007,
    spotifyUrl: 'https://open.spotify.com/track/4fzsfWzRhPawzqhX8Qt9F3',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/39/25/2d/39252d65-2d50-b991-0962-f7a98a761271/00602517483507.rgb.jpg/600x600bb.jpg',
    previewHint: 'Sample Daft Punk virado hino de academia',
  },
  {
    id: 'goosebumps',
    title: 'goosebumps',
    artist: 'Travis Scott',
    album: 'Birds in the Trap Sing McKnight',
    genre: 'trap',
    moods: ['chill', 'drive', 'dormir'],
    times: ['noite', 'madrugada'],
    energy: 'media',
    bpm: 130,
    year: 2016,
    spotifyUrl: 'https://open.spotify.com/track/6gBFPUFcJLzWGx4lenP6h2',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/b8/e5/27/b8e527c8-aaf4-c7b7-5562-c479458ed7d9/886446092645.jpg/600x600bb.jpg',
    previewHint: 'Atmosfera psychedelic-trap hipnótica',
  },
  {
    id: 'money-trees',
    title: 'Money Trees',
    artist: 'Kendrick Lamar',
    album: 'good kid, m.A.A.d city',
    genre: 'rap',
    moods: ['chill', 'focus', 'drive', 'estudo'],
    times: ['tarde', 'noite'],
    energy: 'media',
    bpm: 72,
    year: 2012,
    spotifyUrl: 'https://open.spotify.com/track/2HbKqm4o0w5wEeEFXm2sD4',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/36/86/ec/3686ec99-dec4-0a01-8b74-2d8a9a0263a7/12UMGIM52988.rgb.jpg/600x600bb.jpg',
    previewHint: 'Narrative West Coast com groove laid-back',
  },
  {
    id: 'envolver',
    title: 'Envolver',
    artist: 'Anitta',
    album: 'Versions of Me',
    genre: 'funk',
    moods: ['festa', 'treino', 'drive'],
    times: ['tarde', 'noite'],
    energy: 'alta',
    bpm: 95,
    year: 2021,
    spotifyUrl: 'https://open.spotify.com/track/14uO43Epex7Drb2NWsIULQ',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c5/ba/2b/c5ba2b96-ff06-5f58-35ad-1c070973cee7/190296362989.jpg/600x600bb.jpg',
    previewHint: 'Funk global com batida hipnótica',
  },
  {
    id: 'ta-ok',
    title: 'Tá OK',
    artist: 'DENNIS, MC Kevin O Chris',
    album: 'Tá OK',
    genre: 'funk',
    moods: ['festa', 'treino', 'drive'],
    times: ['tarde', 'noite', 'madrugada'],
    energy: 'alta',
    bpm: 130,
    year: 2023,
    spotifyUrl: 'https://open.spotify.com/track/7fjLxoq6S2VHqWhb8qwILj',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e8/7d/2d/e87d2daa-d9f9-b5fc-5704-72ded2ffcf35/196871281270.jpg/600x600bb.jpg',
    previewHint: 'Funk brasileiro atual pra lotar a pista',
  },
  {
    id: 'dancarina',
    title: 'DANÇARINA',
    artist: 'PEDRO SAMPAIO, MC Pedrinho',
    album: 'DANÇARINA',
    genre: 'funk',
    moods: ['festa', 'treino'],
    times: ['noite', 'tarde'],
    energy: 'alta',
    bpm: 135,
    year: 2022,
    spotifyUrl: 'https://open.spotify.com/track/5zNxUkUW9WiV5oyg6gh2wB',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/25/d8/e5/25d8e5e0-ba84-c2cd-a640-6cece1206345/190296503351.jpg/600x600bb.jpg',
    previewHint: 'Batidão moderno com groove irresistível',
  },
  {
    id: 'enemies',
    title: 'Enemy',
    artist: 'Imagine Dragons, JID',
    album: 'Mercury - Act 1',
    genre: 'rock',
    moods: ['treino', 'focus', 'drive'],
    times: ['manha', 'tarde'],
    energy: 'alta',
    bpm: 77,
    year: 2021,
    spotifyUrl: 'https://open.spotify.com/track/1r9xUipOqoNwggBpENDsvJ',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/76/77/08/767708a7-ec93-3b3d-3bac-40086e5a265c/21UM1IM29634.rgb.jpg/600x600bb.jpg',
    previewHint: 'Rock alternativo cinematográfico',
  },
  {
    id: 'believer',
    title: 'Believer',
    artist: 'Imagine Dragons',
    album: 'Evolve',
    genre: 'rock',
    moods: ['treino', 'focus'],
    times: ['manha', 'tarde'],
    energy: 'alta',
    bpm: 125,
    year: 2017,
    spotifyUrl: 'https://open.spotify.com/track/0pqnGHJpmpxLKifKRmU6WP',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/7a/b8/117ab805-6811-8929-18b9-0fad7baf0c25/17UMGIM98210.rgb.jpg/600x600bb.jpg',
    previewHint: 'Hino de superação com percussão marcante',
  },
  {
    id: 'numb',
    title: 'Numb',
    artist: 'Linkin Park',
    album: 'Meteora',
    genre: 'rock',
    moods: ['sad', 'focus', 'treino'],
    times: ['tarde', 'noite'],
    energy: 'alta',
    bpm: 110,
    year: 2003,
    spotifyUrl: 'https://open.spotify.com/track/2nLtzopw4rPReszdYBJU6h',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/13/44/05/134405bd-9e27-a678-8953-b5f724201f95/093624948988.jpg/600x600bb.jpg',
    previewHint: 'Nu-metal emocional com refrão imortal',
  },
  {
    id: 'sunset-lover',
    title: 'Sunset Lover',
    artist: 'Petit Biscuit',
    album: 'Presence',
    genre: 'eletronic',
    moods: ['chill', 'focus', 'estudo', 'dormir', 'drive'],
    times: ['tarde', 'noite', 'madrugada'],
    energy: 'baixa',
    bpm: 91,
    year: 2015,
    spotifyUrl: 'https://open.spotify.com/track/0hNduWmlWmEmuwEFcYvRu1',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/78/1c/93/781c934a-c233-cfce-39db-31f7284969b4/cover.jpg/600x600bb.jpg',
    previewHint: 'Tropical future-bass suave e hipnótico',
  },
  {
    id: 'levels',
    title: 'Levels',
    artist: 'Avicii',
    album: 'Levels',
    genre: 'eletronic',
    moods: ['festa', 'treino', 'drive'],
    times: ['tarde', 'noite'],
    energy: 'alta',
    bpm: 126,
    year: 2011,
    spotifyUrl: 'https://open.spotify.com/track/5UqCQaDshqbIk3pkhy4Pjg',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/67/38/43/67384338-9ed7-fc68-5927-93f1fcf4705d/11UMGIM36900.rgb.jpg/600x600bb.jpg',
    previewHint: 'Drop eufórico com sample Etta James',
  },
  {
    id: 'titanium',
    title: 'Titanium',
    artist: 'David Guetta, Sia',
    album: 'Nothing but the Beat',
    genre: 'eletronic',
    moods: ['treino', 'festa', 'focus'],
    times: ['manha', 'tarde'],
    energy: 'alta',
    bpm: 126,
    year: 2011,
    spotifyUrl: 'https://open.spotify.com/track/0TDLuuLlV54CkRRUOahJb4',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/99/b4/7b/99b47bd8-2b22-e1ef-2e60-c5147f27a861/dj.thrvmjqj.jpg/600x600bb.jpg',
    previewHint: 'EDM épico com vocal poderoso da Sia',
  },
  {
    id: 'earned-it',
    title: 'Earned It',
    artist: 'The Weeknd',
    album: 'Beauty Behind the Madness',
    genre: 'rnb',
    moods: ['chill', 'sad', 'romance', 'dormir'],
    times: ['noite', 'madrugada'],
    energy: 'baixa',
    bpm: 120,
    year: 2014,
    spotifyUrl: 'https://open.spotify.com/track/4frLb7nWtsz2ymBE6k2GRP',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/fd/7a/13/fd7a1394-5ce1-6da6-93ad-977533762a1f/15UMGIM00463.rgb.jpg/600x600bb.jpg',
    previewHint: 'R&B orquestral sensual e cinematográfico',
  },
  {
    id: 'kill-bill',
    title: 'Kill Bill',
    artist: 'SZA',
    album: 'SOS',
    genre: 'rnb',
    moods: ['sad', 'chill', 'drive', 'romance'],
    times: ['noite', 'madrugada'],
    energy: 'baixa',
    bpm: 89,
    year: 2022,
    spotifyUrl: 'https://open.spotify.com/track/1Qrg8KqiBpW07V7PNxwwwL',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/bd/3b/a9/bd3ba9fb-9609-144f-bcfe-ead67b5f6ab3/196589564931.jpg/600x600bb.jpg',
    previewHint: 'R&B confessional com groove suave',
  },
  {
    id: 'die-for-you',
    title: 'Die For You',
    artist: 'The Weeknd',
    album: 'Starboy',
    genre: 'rnb',
    moods: ['sad', 'chill', 'drive', 'romance'],
    times: ['noite', 'madrugada'],
    energy: 'media',
    bpm: 133,
    year: 2016,
    spotifyUrl: 'https://open.spotify.com/track/2LBqCSwhJGcFQeTHMVGwy3',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e2/61/f8/e261f8c1-73db-9a7a-c89e-1068f19970e0/16UMGIM67863.rgb.jpg/600x600bb.jpg',
    previewHint: 'Balada R&B com refrão etéreo',
  },
  {
    id: 'heat-waves',
    title: 'Heat Waves',
    artist: 'Glass Animals',
    album: 'Dreamland',
    genre: 'indie',
    moods: ['chill', 'sad', 'drive', 'romance'],
    times: ['tarde', 'noite'],
    energy: 'media',
    bpm: 81,
    year: 2020,
    spotifyUrl: 'https://open.spotify.com/track/02MWAaffLxlfxAUY7c5dvx',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/da/8b/77/da8b7731-6f4f-eacf-5e74-8b23389eefa1/20UMGIM03371.rgb.jpg/600x600bb.jpg',
    previewHint: 'Indie psicodélico nostálgico',
  },
  {
    id: 'sweater-weather',
    title: 'Sweater Weather',
    artist: 'The Neighbourhood',
    album: 'I Love You.',
    genre: 'indie',
    moods: ['chill', 'sad', 'focus', 'dormir', 'romance'],
    times: ['noite', 'madrugada'],
    energy: 'baixa',
    bpm: 124,
    year: 2012,
    spotifyUrl: 'https://open.spotify.com/track/2QjOHCTQ1Jl3zawyYOpxh6',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/28/71/00/287100fb-5c31-0195-5343-e6b3625886d0/886443969834.jpg/600x600bb.jpg',
    previewHint: 'Indie dark-wave aconchegante',
  },
  {
    id: 'midnight-city',
    title: 'Midnight City',
    artist: 'M83',
    album: "Hurry Up, We're Dreaming",
    genre: 'indie',
    moods: ['drive', 'chill', 'focus', 'estudo'],
    times: ['noite', 'madrugada'],
    energy: 'media',
    bpm: 105,
    year: 2011,
    spotifyUrl: 'https://open.spotify.com/track/1eyzqe2QqGZUmfcPZtrIyt',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cb/7b/a9/cb7ba903-b5f1-cc21-90db-7a81b7aa0997/724596951057.jpg/600x600bb.jpg',
    previewHint: 'Synthwave cinematográfico de fim de noite',
  },
  {
    id: 'mask-off',
    title: 'Mask Off',
    artist: 'Future',
    album: 'FUTURE',
    genre: 'trap',
    moods: ['chill', 'drive', 'festa'],
    times: ['noite', 'tarde'],
    energy: 'media',
    bpm: 150,
    year: 2017,
    spotifyUrl: 'https://open.spotify.com/track/0VgkVdmE4gld66l8iyGjgx',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ea/43/5e/ea435e5e-78fe-d4a9-aedf-fbc3cf8cfc50/886446597119.jpg/600x600bb.jpg',
    previewHint: 'Flauta hipnótica e trap atmosférico',
  },
  {
    id: 'lucid-dreams',
    title: 'Lucid Dreams',
    artist: 'Juice WRLD',
    album: 'Goodbye & Good Riddance',
    genre: 'trap',
    moods: ['sad', 'chill', 'dormir', 'romance'],
    times: ['noite', 'madrugada'],
    energy: 'baixa',
    bpm: 84,
    year: 2018,
    spotifyUrl: 'https://open.spotify.com/track/285pBltuF7vW8TeWk8hdRR',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/07/2b/a4/072ba4fa-7f4c-f478-6f22-13f9e62ac1be/21UMGIM53733.rgb.jpg/600x600bb.jpg',
    previewHint: 'Emo-rap confessional com sample Sting',
  },
  {
    id: 'industry-baby',
    title: 'INDUSTRY BABY',
    artist: 'Lil Nas X, Jack Harlow',
    album: 'MONTERO',
    genre: 'rap',
    moods: ['treino', 'festa', 'drive'],
    times: ['manha', 'tarde'],
    energy: 'alta',
    bpm: 150,
    year: 2021,
    spotifyUrl: 'https://open.spotify.com/track/27NovPIUIRrOZoCHxABJwK',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f7/16/67/f7166746-6299-5e54-8c7c-9535e941a53e/886449403929.jpg/600x600bb.jpg',
    previewHint: 'Hino confiante com metalófones bombásticos',
  },
  {
    id: 'stay',
    title: 'STAY',
    artist: 'The Kid LAROI, Justin Bieber',
    album: 'F*CK LOVE 3: OVER YOU',
    genre: 'pop',
    moods: ['sad', 'drive', 'festa', 'romance'],
    times: ['tarde', 'noite'],
    energy: 'alta',
    bpm: 170,
    year: 2021,
    spotifyUrl: 'https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/89/59/6a/89596ab9-fa3c-8d08-4d95-a6450fa2013c/886449400515.jpg/600x600bb.jpg',
    previewHint: 'Pop hyperpop com batida frenética',
  },
  {
    id: 'sunflower',
    title: 'Sunflower',
    artist: 'Post Malone, Swae Lee',
    album: 'Spider-Man: Into the Spider-Verse',
    genre: 'pop',
    moods: ['chill', 'drive', 'focus', 'estudo'],
    times: ['manha', 'tarde'],
    energy: 'media',
    bpm: 90,
    year: 2018,
    spotifyUrl: 'https://open.spotify.com/track/3KkXRkHbMCARz0aVfEt68P',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/4b/30/2c/4b302cb6-7a14-5464-4e97-0577e9d0be49/18UMGIM82277.rgb.jpg/600x600bb.jpg',
    previewHint: 'Melodia ensolarada pra qualquer playlist',
  },
  {
    id: 'something-just-like-this',
    title: 'Something Just Like This',
    artist: 'The Chainsmokers, Coldplay',
    album: 'Memories...Do Not Open',
    genre: 'eletronic',
    moods: ['chill', 'drive', 'focus', 'romance', 'estudo'],
    times: ['tarde', 'noite'],
    energy: 'media',
    bpm: 103,
    year: 2017,
    spotifyUrl: 'https://open.spotify.com/track/6RUKPb4LETWmmr3iAEQktW',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/9d/56/6f/9d566f55-5253-bed6-5c31-df952dae649d/886446379289.jpg/600x600bb.jpg',
    previewHint: 'EDM-pop emocional com piano memorável',
  },
  {
    id: 'the-hills',
    title: 'The Hills',
    artist: 'The Weeknd',
    album: 'Beauty Behind the Madness',
    genre: 'rnb',
    moods: ['sad', 'drive', 'dormir'],
    times: ['noite', 'madrugada'],
    energy: 'media',
    bpm: 113,
    year: 2015,
    spotifyUrl: 'https://open.spotify.com/track/7fBv7CLKzipRk6EC6TWHOB',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/fd/7a/13/fd7a1394-5ce1-6da6-93ad-977533762a1f/15UMGIM00463.rgb.jpg/600x600bb.jpg',
    previewHint: 'Dark R&B com refrão explosivo',
  },
]

export interface TasteProfile {
  genres: GenreId[]
  moods: MoodId[]
  time: TimeSlot
  energy: Energy
  discovery: 'classicos' | 'misto' | 'novidades'
}

export interface RankedTrack {
  track: Track
  score: number
  reasons: string[]
}

export function recommend(profile: TasteProfile, count = 3): RankedTrack[] {
  const genreLabels = profile.genres
    .map((id) => GENRES.find((g) => g.id === id)?.label ?? id)
    .join(', ')
  const moodLabels = profile.moods
    .map((id) => MOODS.find((m) => m.id === id)?.label ?? id)
    .join(', ')
  const timeLabel = TIMES.find((t) => t.id === profile.time)?.label ?? profile.time

  const ranked = TRACKS.map((track) => {
    let score = 0
    const reasons: string[] = []

    if (profile.genres.includes(track.genre)) {
      score += 40
      reasons.push(
        profile.genres.length > 1
          ? `encaixa nos gêneros ${genreLabels}`
          : `encaixa no gênero ${genreLabels}`,
      )
    }

    const moodHit = track.moods.some((m) => profile.moods.includes(m))
    if (moodHit) {
      score += 28
      reasons.push(
        profile.moods.length > 1
          ? `combina com climas como ${moodLabels}`
          : `combina com o clima de ${moodLabels}`,
      )
    }

    if (track.times.includes(profile.time)) {
      score += 18
      reasons.push(`soa bem na ${timeLabel.toLowerCase()}`)
    }

    if (track.energy === profile.energy) {
      score += 20
      reasons.push(`energia ${profile.energy} na medida`)
    } else if (
      (profile.energy === 'alta' && track.energy === 'media') ||
      (profile.energy === 'baixa' && track.energy === 'media') ||
      (profile.energy === 'media' && track.energy !== 'media')
    ) {
      score += 8
    }

    if (profile.discovery === 'classicos' && track.year <= 2016) {
      score += 10
      reasons.push('clássico testado e aprovado')
    } else if (profile.discovery === 'novidades' && track.year >= 2020) {
      score += 10
      reasons.push('lançamento mais recente do catálogo')
    } else if (profile.discovery === 'misto') {
      score += 5
    }

    let h = 0
    for (let i = 0; i < track.id.length; i++) h = (h * 31 + track.id.charCodeAt(i)) >>> 0
    score += (h % 7) * 0.1

    if (reasons.length === 0) {
      reasons.push('perfil adjacente ao que você descreveu')
    }

    return { track, score, reasons: reasons.slice(0, 3) }
  })

  return ranked.sort((a, b) => b.score - a.score).slice(0, count)
}
