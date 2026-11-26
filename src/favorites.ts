// ✏️ Favorites window (music + books). Optional extra: it is the last icon on the desktop.

export type Artist = {
  id: string; name: string; origin: string
  /** songs to start with, shown under the player */
  picks: string[]
  /** Spotify artist id (the part after /artist/ in the link) → shows a playable embed */
  spotifyId?: string
  /** used for the "Open on Spotify" search link when there is no embed */
  searchQuery?: string
}

export const artists: Artist[] = [
  { id: 'adonis', name: 'Adonis', origin: 'Lebanese band · Beirut', picks: ['Al Khafif', 'La Bel Haki', 'Shayef', 'Eza Shi Nhar'], searchQuery: 'Adonis Al Khafif' },
  { id: 'jannabi', name: 'Jannabi', origin: 'Korean band', picks: ['for lovers who hesitate', 'A thought on an autumn night', 'Summer', 'November Rain'], spotifyId: '2SY6OktZyMLdOnscX3DCyS' },
  { id: 'cardi-b', name: 'Cardi B', origin: 'Rapper · New York', picks: ['I Like It', 'WAP', 'Please Me', 'Bodak Yellow'], spotifyId: '4kYSro6naA4h99UJvo89HB' },
  { id: 'lizzo', name: 'Lizzo', origin: 'Singer & rapper · USA', picks: ['About Damn Time', 'Truth Hurts', 'Good as Hell'], spotifyId: '56oDRnqbIiwx4mymNEv7dS' },
  { id: 'bigbang', name: 'BIGBANG', origin: 'K-pop group · South Korea', picks: ['BANG BANG BANG', 'FANTASTIC BABY', 'LOSER', 'BAE BAE'], spotifyId: '4Kxlr1PRlDKEB0ekOCyHgX' },
  { id: 'shawn-mendes', name: 'Shawn Mendes', origin: 'Singer-songwriter · Canada', picks: ['Treat You Better', 'Stitches', 'Señorita', 'There’s Nothing Holdin’ Me Back'], spotifyId: '7n2wHs1TKAczGzO7Dd2rGr' },
]

// Your own Spotify (or YouTube) playlist: create it in Spotify with the songs above,
// click Share → Copy link, and paste it here. It then replaces the artist players.
export const playlist = { url: '' }

export type Book = { id: string; title: string; author: string; year: string; note: string; quote?: { text: string; source: string } }

export const books: Book[] = [
  { id: 'part-de-lautre', title: 'La Part de l’autre', author: 'Éric-Emmanuel Schmitt', year: '2001',
    note: 'A novel that follows two possible lives of one man, depending on a single decision. A story about how choices shape who we become.' },
  { id: 'vendredi', title: 'Vendredi ou les Limbes du Pacifique', author: 'Michel Tournier', year: '1967',
    note: 'A philosophical retelling of Robinson Crusoe about solitude, civilisation and what a person becomes when the old world is gone.' },
  { id: 'jeu-des-possibles', title: 'Le Jeu des possibles', author: 'François Jacob', year: '1981',
    note: 'An essay by a Nobel-winning biologist on how both nature and science move forward by exploring what is possible.' },
  { id: 'risque-daimer', title: 'Au risque d’aimer', author: 'Claude Béata', year: '2013',
    note: 'A behavioural veterinarian explores attachment, and why humans and animals alike take the risk of loving.' },
  { id: 'etranger', title: 'L’Étranger', author: 'Albert Camus', year: '1942',
    note: 'Meursault, a quiet narrator, and a story about the absurd and about honesty with yourself.',
    quote: { text: 'Aujourd’hui, maman est morte. Ou peut-être hier, je ne sais pas.', source: 'L’Étranger, Albert Camus' } },
]
