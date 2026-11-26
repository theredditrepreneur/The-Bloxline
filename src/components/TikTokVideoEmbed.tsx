"use client"

import {useState} from "react"
import type {CampaignVideo} from "@/content/campaigns"

export default function TikTokVideoEmbed({video, label}: {video: CampaignVideo, label: string}) {
  const [loaded, setLoaded] = useState(false)
  const src = `https://www.tiktok.com/player/v1/${video.videoId}?autoplay=0&music_info=1&description=1&controls=1`

  return <article className="campaign-video-card">
    {loaded ? <iframe className="campaign-video-player" src={src} title={`${label}: TikTok video by ${video.creator}`} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/> : <button className="campaign-video-consent" onClick={() => setLoaded(true)} aria-label={`Load TikTok video by ${video.creator}`}><span className="eyebrow">{label}</span><strong>Load TikTok video</strong><small>TikTok content will load after you choose to play it.</small><span aria-hidden>▶</span></button>}
    <footer><a href={video.canonicalUrl} target="_blank" rel="noreferrer">{video.creator}</a><a href={video.canonicalUrl} target="_blank" rel="noreferrer">Watch on TikTok <span aria-hidden>↗</span></a></footer>
  </article>
}
