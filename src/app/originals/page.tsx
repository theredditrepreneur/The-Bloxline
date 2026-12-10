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
        <Image src="/originals/clutchpoint-banner.jpg" alt="CLUTCHPOINT logo between two Roblox competitors in a blue and orange arena" width={1280} height={640} sizes="(max-width: 1180px) 100vw, 1132px" style={{gridColumn: "1 / -1", height: "auto", minHeight: 0, objectFit: "contain"}}/>
        <div style={{gridColumn: "1 / -1"}}>
          <span className="eyebrow">The Bloxline Originals</span>
          <span className="originals-status">Public beta</span>
          <h2 id="clutchpoint">CLUTCHPOINT</h2>
          <p><strong>Outshoot. Outsmart. Outlast.</strong></p>
          <p>CLUTCHPOINT is a competitive Roblox shooter built around short team matches, fast decisions, and fights for control of a single objective. Play 1v1, 2v2, or 3v3 in two modes. Both use a best-of-five format, with three round wins enough to take the match.</p>
          <div className="originals-actions">
            <a className="button" href="https://www.roblox.com/games/136537712801509/CLUTCHPOINT" target="_blank" rel="noopener noreferrer">Play CLUTCHPOINT on Roblox</a>
          </div>
          <div className="prose mt-6">
            <h3>Clutch Point</h3>
            <p>Hold the objective for 15 seconds of capture time to win the round. One player leads the capture. When an opponent enters the zone, the bar pauses. Clear the contest while keeping your capturer alive and on the point, and the bar picks up where it left off. If the challenger takes over, they start from zero.</p>
            <p>Players respawn during the round, so every elimination is a chance to take control before the opposition returns.</p>
            <h3>Deathmatch</h3>
            <p>Eliminate the opposing side to win the round. Each player has one life per round, so every push and every trade matters.</p>
            <h3>Before the match</h3>
            <p>Vote for an arena, build your loadout in the Armoury, or head to the Combat Lab to practise with weapons and rehearse the capture drill. Track your progress in Career and browse cosmetics in Blacksite.</p>
            <h3>Why I built CLUTCHPOINT</h3>
            <p>I enjoyed playing RIVALS, but I was getting tired of traditional first person shooters. I wanted to build an alternative that captured the intensity I enjoyed in RIVALS without feeling like another version of the same game. CLUTCHPOINT grew out of that idea.</p>
          </div>
        </div>
      </article>
    </section>
  </>
}
