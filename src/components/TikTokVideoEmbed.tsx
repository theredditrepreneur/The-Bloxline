"use client"

import type {CampaignVideo} from "@/content/campaigns"

export default function TikTokVideoEmbed({video, label}: {video: CampaignVideo, label: string}) {
  const src = `https://www.tiktok.com/player/v1/${video.videoId}?autoplay=0&music_info=1&description=1&controls=1`

  return <article className="campaign-video-card">
    <iframe className="campaign-video-player" src={src} title={`${label}: TikTok video by ${video.creator}`} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
    <footer><a href={video.canonicalUrl} target="_blank" rel="noreferrer">{video.creator}</a><a href={video.canonicalUrl} target="_blank" rel="noreferrer">Watch on TikTok <span aria-hidden>↗</span></a></footer>
  </article>
}
