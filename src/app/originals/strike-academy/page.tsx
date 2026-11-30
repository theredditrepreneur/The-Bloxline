import type {Metadata} from "next"
import Image from "next/image"
import Link from "next/link"
import {strikeAcademy, strikeAcademyGallery} from "@/content/originals"

export const metadata: Metadata = {
  title: {absolute: "Strike Academy | Roblox Football Game | The Bloxline"},
  description: "Play Strike Academy, The Bloxline’s first original Roblox game. Master free kicks, develop your footballer and unlock new arenas. Available now in public beta.",
  alternates: {canonical: "/originals/strike-academy"},
  openGraph: {title: "Strike Academy | Roblox Football Game | The Bloxline", description: "The Bloxline’s first original Roblox game. Train, improve and become a legend.", url: "/originals/strike-academy", type: "website", images: [{url: strikeAcademy.thumbnail, width: 2048, height: 1152, alt: "Strike Academy football game artwork"}]},
}

const features = [
  ["Master the Perfect Strike", "Learn to control your power, accuracy and curve as you attempt spectacular goals."],
  ["Build Your Footballer", "Develop your footballing abilities through training and progression."],
  ["From Rookie to Legend", "Begin as an academy rookie and work towards increasingly challenging football environments."],
  ["Play it and help shape it", "Strike Academy is in public beta, so player feedback will help guide what comes next."],
]

export default function StrikeAcademyPage() {
  const playLink = <a className="button originals-button" href={strikeAcademy.href} target="_blank" rel="noopener noreferrer">Play Free on Roblox</a>
  const feedbackLink = "mailto:thebloxline@gmail.com?subject=Strike%20Academy%20Feedback"
  return <>
    <header className="strike-hero"><Image src={strikeAcademy.thumbnail} alt="Strike Academy footballer and stadium artwork" fill priority sizes="100vw"/><div className="strike-hero-overlay"/><div className="container strike-hero-copy"><span className="eyebrow">The Bloxline Originals</span><span className="originals-status">Public beta</span><h1>Strike Academy</h1><p>The first original Roblox game from The Bloxline.</p><strong>Train. Improve. Become a legend.</strong><div className="originals-actions">{playLink}<a className="button button-secondary" href="#about">Learn More</a></div></div></header>

    <section className="strike-about container" id="about"><div><span className="eyebrow">About the game</span><h2>Build your football story.</h2></div><div><p>Strike Academy is a football shooting and progression game on Roblox.</p><p>Begin your journey as an academy rookie, develop your footballing abilities, master spectacular strikes and unlock increasingly prestigious football arenas.</p><p>Improve your technique, customise your footballer and challenge yourself to become a football legend.</p>{playLink}</div></section>

    <section className="strike-features"><div className="container"><div className="agency-section-head"><span className="eyebrow">In Strike Academy</span><h2>Make every strike count.</h2></div><div className="strike-feature-grid">{features.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>

    <section className="strike-gallery container"><div className="section-heading"><div><span className="eyebrow">Gameplay gallery</span><h2>See the game in action.</h2></div></div><p>Genuine screenshots from Strike Academy. Select an image to view it in full.</p><div className="strike-gallery-grid">{strikeAcademyGallery.map((image, index) => <a href={image.src} target="_blank" rel="noopener noreferrer" key={image.src}><Image src={image.src} alt={image.alt} width={2048} height={1152} priority={index < 2}/><span>{image.title}</span></a>)}</div></section>

    <section className="strike-story container"><Image src={strikeAcademy.icon} alt="Strike Academy game icon" width={1254} height={1254}/><div><span className="eyebrow">The story behind the game</span><h2>From covering Roblox to building on Roblox.</h2><p>Through The Bloxline, I&apos;ve spent time exploring Roblox, playing games and working with developers to help their experiences reach new audiences.</p><p>I wanted to experience the platform from a different perspective and see what I could create myself. Using Roblox Studio and AI development tools, I experimented with building a football game without a traditional background in game development.</p><p>Strike Academy is the result of that experiment and the first official game created through The Bloxline.</p></div></section>

    <section className="strike-feedback"><div className="container"><span className="eyebrow">Public beta</span><h2>Play it. Test it. Help shape it.</h2><p>Right now, the goal is simple. We want people to play the game, explore its features and tell us what they think. Your feedback will help us understand what works, what needs improving and where Strike Academy should go next.</p><div className="originals-actions">{playLink}<a className="button button-secondary" href={feedbackLink}>Send Feedback</a></div><small>Feedback is sent directly to The Bloxline. Please include what you enjoyed, what could be improved and any bugs you encountered.</small></div></section>

    <section className="section container"><div className="section-heading"><div><span className="eyebrow">The Bloxline Originals</span><h2>Follow the development journey.</h2></div></div><p className="agency-section-copy">As genuine updates, lessons and behind the scenes work are published, they will appear here. <Link className="text-link" href="/originals">Explore The Bloxline Originals</Link></p></section>
  </>
}
