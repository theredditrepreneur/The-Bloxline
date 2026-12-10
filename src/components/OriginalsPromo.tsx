import Image from "next/image"
import Link from "next/link"
import {clutchpoint, strikeAcademy} from "@/content/originals"

export function OriginalsPromo({compact = false}: {compact?: boolean}) {
  if (!compact) return <section className="originals-promo" aria-labelledby="homepage-originals">
    <div className="container">
      <span className="eyebrow">Made by The Bloxline</span>
      <h2 id="homepage-originals">The Bloxline Originals</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {[strikeAcademy, clutchpoint].map(game => <article key={game.title} className="min-w-0 border border-white/25 bg-white/5">
          <Link href={game.pageHref} className="relative block aspect-video bg-black/30" aria-label={`Explore ${game.title}`}>
            <Image src={game.thumbnail} alt={`${game.title} game artwork`} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain"/>
          </Link>
          <div className="p-6">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-3xl font-bold text-white">{game.title}</h3>
              <span className="originals-status">{game.status}</span>
            </div>
            <p className="mt-3">{game.description}</p>
            <div className="originals-actions">
              <a className="button originals-button" href={game.href} target="_blank" rel="noopener noreferrer">Play {game.title}</a>
              <Link className="text-link" href={game.pageHref}>Explore {game.title}</Link>
            </div>
          </div>
        </article>)}
      </div>
    </div>
  </section>

  return <section className="originals-promo originals-promo-compact">
    <div className="container originals-promo-grid">
      <div className="originals-promo-copy">
        <span className="eyebrow">The Bloxline Originals</span>
        <span className="originals-status">{strikeAcademy.status}</span>
        <h2>Play The Bloxline’s first original Roblox game.</h2>
        <p>Train your footballer, master your shooting and help shape the future of the game.</p>
        <div className="originals-actions"><a className="button originals-button" href={strikeAcademy.href} target="_blank" rel="noopener noreferrer">Play Strike Academy</a><Link className="button button-secondary" href={strikeAcademy.pageHref}>Explore the Game</Link></div>
      </div>
      <Link className="originals-promo-art" href={strikeAcademy.pageHref} aria-label="Explore Strike Academy"><Image src={strikeAcademy.thumbnail} alt="Strike Academy football game artwork" width={2048} height={1152}/></Link>
    </div>
  </section>
}
