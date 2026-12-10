import type {Metadata} from "next"
import Image from "next/image"
import Link from "next/link"
import {strikeAcademy} from "@/content/originals"

export const metadata: Metadata = {
  title: "The Bloxline Originals",
  description: "The Bloxline Originals is where we experiment with building our own playable Roblox experiences.",
  alternates: {canonical: "/originals"},
}

export default function OriginalsPage() {
  return <>
    <header className="originals-page-hero"><div className="container"><span className="eyebrow">The Bloxline Originals</span><h1>Exploring Roblox from the inside.</h1><p>The Bloxline Originals is where we experiment with building our own Roblox experiences, exploring game development and turning ideas into playable games.</p></div></header>
    <section className="section container"><article className="original-card"><Image src={strikeAcademy.thumbnail} alt="Strike Academy football game artwork" width={2048} height={1152} priority/><div><span className="eyebrow">First original</span><span className="originals-status">{strikeAcademy.status}</span><h2>{strikeAcademy.title}</h2><p>{strikeAcademy.description}</p><div className="originals-actions"><a className="button" href={strikeAcademy.href} target="_blank" rel="noopener noreferrer">Play on Roblox</a><Link className="text-link" href={strikeAcademy.pageHref}>Explore Strike Academy</Link></div></div></article></section>
    <section className="section container pt-0" aria-labelledby="clutchpoint">
      <article className="original-card">
        <Image src="/originals/clutchpoint.jpg" alt="CLUTCHPOINT logo and Roblox game artwork" width={1254} height={1254} sizes="(max-width: 900px) 100vw, 55vw" style={{height: "auto", minHeight: 0, objectFit: "contain"}}/>
        <div>
          <span className="eyebrow">The Bloxline Originals</span>
          <span className="originals-status">Public beta</span>
          <h2 id="clutchpoint">CLUTCHPOINT</h2>
          <h3>Why I built CLUTCHPOINT</h3>
          <p>I enjoyed playing RIVALS, but I was getting tired of traditional first person shooters. I wanted to build an alternative that captured the intensity I enjoyed in RIVALS without feeling like another version of the same game. CLUTCHPOINT grew out of that idea.</p>
          <div className="originals-actions">
            <a className="button" href="https://www.roblox.com/games/136537712801509/CLUTCHPOINT" target="_blank" rel="noopener noreferrer">Play CLUTCHPOINT on Roblox</a>
          </div>
        </div>
      </article>
    </section>
  </>
}
