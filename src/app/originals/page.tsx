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
  </>
}
