import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ExternalLink } from 'lucide-react'
import { artists, books, playlist } from '../favorites'

function embedFor(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.hostname.endsWith('spotify.com')) {
      const m = u.pathname.match(/\/(playlist|album|track|artist)\/([A-Za-z0-9]+)/)
      return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null
    }
    if (u.hostname.includes('youtube.com')) {
      const list = u.searchParams.get('list')
      return list ? `https://www.youtube.com/embed/videoseries?list=${list}` : null
    }
  } catch { /* not a valid URL: fall back to a plain link */ }
  return null
}

function MusicTab() {
  const [id, setId] = useState(artists[0].id)
  const artist = artists.find(a => a.id === id) ?? artists[0]
  const own = playlist.url ? embedFor(playlist.url) : null
  const searchUrl = `https://open.spotify.com/search/${encodeURIComponent(artist.searchQuery ?? artist.name)}`
  return <>
    <div className="equalizer" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 7) * 0.11}s`, animationDuration: `${0.7 + (i % 5) * 0.15}s` }}/>)}</div>
    {playlist.url
      ? <>
        {own && <iframe className="music-frame" src={own} title="My playlist" allow="encrypted-media; clipboard-write" loading="lazy"/>}
        <a className="primary-button open-playlist" href={playlist.url} target="_blank" rel="noreferrer"><ExternalLink size={12}/> Open the playlist</a>
      </>
      : <>
        <div className="chip-row">{artists.map(a => <button key={a.id} className={`chip ${a.id === id ? 'on' : ''}`} onClick={() => setId(a.id)}>{a.name}</button>)}</div>
        <div className="artist-card" key={artist.id}>
          <b>{artist.name}</b><small>{artist.origin}</small>
          <p><span>Start with</span> {artist.picks.join(' · ')}</p>
        </div>
        {artist.spotifyId && <iframe className="music-frame" key={artist.id} src={`https://open.spotify.com/embed/artist/${artist.spotifyId}?utm_source=generator&theme=0`} title={`${artist.name} on Spotify`} allow="encrypted-media; clipboard-write" loading="lazy"/>}
        <a className="text-button open-playlist" href={searchUrl} target="_blank" rel="noreferrer"><ExternalLink size={12}/> {artist.spotifyId ? 'Open on Spotify' : `Find ${artist.name} on Spotify`}</a>
        <p className="small-note">Players give 30-second previews; log in to Spotify to hear full songs.</p>
      </>}
  </>
}

function BooksTab() {
  const [selected, setSelected] = useState<string | null>(null)
  const current = books.find(b => b.id === selected)
  return <>
    <p className="small-note">Click a cover.</p>
    <div className="book-shelf small">{books.map((b, i) => <button key={b.id} className={`book ${selected === b.id ? 'on' : ''}`} style={{ '--hue': (i * 61 + 320) % 360 } as CSSProperties} onClick={() => setSelected(selected === b.id ? null : b.id)}>
      <b>{b.title}</b><small>{b.author}</small>
    </button>)}</div>
    {current && <div className="skill-detail" key={current.id}>
      <b>{current.title}</b><span>{current.author} · {current.year}</span>
      <p>{current.note}</p>
      {current.quote && <blockquote className="book-quote">“{current.quote.text}”<cite>{current.quote.source}</cite></blockquote>}
    </div>}
  </>
}

export function FavoritesApp() {
  const [tab, setTab] = useState<'music' | 'books'>('music')
  return <div className="page-content favorites-app">
    <div className="eyebrow">OFF-DUTY</div>
    <h2>Off the <em>clock.</em></h2>
    <p className="page-intro">Not part of the portfolio, just what keeps me going.</p>
    <div className="chip-row">
      <button className={`chip ${tab === 'music' ? 'on' : ''}`} onClick={() => setTab('music')}>♫ Music</button>
      <button className={`chip ${tab === 'books' ? 'on' : ''}`} onClick={() => setTab('books')}>📖 Books</button>
    </div>
    {tab === 'music' ? <MusicTab/> : <BooksTab/>}
  </div>
}
