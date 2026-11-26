"use client"

import {useEffect} from "react"

let profileScriptPromise: Promise<void> | undefined

function loadTikTokProfileScript() {
  if (profileScriptPromise) return profileScriptPromise
  profileScriptPromise = new Promise((resolve, reject) => {
    const existing = document.getElementById("tiktok-embed-script") as HTMLScriptElement | null
    if (existing) {
      if (existing.dataset.loaded === "true") resolve()
      else existing.addEventListener("load", () => resolve(), {once: true})
      return
    }
    const script = document.createElement("script")
    script.id = "tiktok-embed-script"
    script.src = "https://www.tiktok.com/embed.js"
    script.async = true
    script.onload = () => { script.dataset.loaded = "true"; resolve() }
    script.onerror = () => reject(new Error("TikTok embed failed to load"))
    document.body.appendChild(script)
  })
  return profileScriptPromise
}

export default function TikTokProfileEmbed({username}: {username: string}) {
  const profileUrl = `https://www.tiktok.com/@${username}`

  useEffect(() => { void loadTikTokProfileScript().catch(() => undefined) }, [])

  return <div className="tiktok-profile-card">
    <blockquote className="tiktok-embed" cite={profileUrl} data-unique-id={username} data-embed-type="creator" data-embed-from="oembed"><section><a href={profileUrl} target="_blank" rel="noreferrer">@{username}</a></section></blockquote>
    <a className="text-link" href={profileUrl} target="_blank" rel="noreferrer">Follow The Bloxline on TikTok</a>
  </div>
}
