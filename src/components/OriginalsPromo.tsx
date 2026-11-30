import Image from "next/image"
import Link from "next/link"
import {strikeAcademy} from "@/content/originals"

export function OriginalsPromo({compact = false}: {compact?: boolean}) {
  return <section className={`originals-promo${compact ? " originals-promo-compact" : ""}`}>
    <div className="container originals-promo-grid">
      <div className="originals-promo-copy">
        <span className="eyebrow">The Bloxline Originals</span>
        <span className="originals-status">{strikeAcademy.status}</span>
        <h2>{compact ? "Play The Bloxline’s first original Roblox game." : "Introducing Strike Academy"}</h2>
        <p>{compact ? "Train your footballer, master your shooting and help shape the future of the game." : "The first original Roblox game from The Bloxline. We experimented with Roblox Studio and AI development tools to create a playable football experience, and now we want you to try it."}</p>
        <div className="originals-actions"><a className="button originals-button" href={strikeAcademy.href} target="_blank" rel="noopener noreferrer">Play Strike Academy</a><Link className="button button-secondary" href={strikeAcademy.pageHref}>Explore the Game</Link></div>
      </div>
      <Link className="originals-promo-art" href={strikeAcademy.pageHref} aria-label="Explore Strike Academy"><Image src={strikeAcademy.thumbnail} alt="Strike Academy football game artwork" width={2048} height={1152} priority={!compact}/></Link>
    </div>
  </section>
}
