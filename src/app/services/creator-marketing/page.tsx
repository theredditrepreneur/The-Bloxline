import type {Metadata} from "next"
import TikTokVideoGallery from "@/components/TikTokVideoGallery"
import {mmaCreatorVideos} from "@/content/campaigns"
import {siteConfig} from "@/lib/site"

export const metadata: Metadata = {title: {absolute: "Roblox Creator Marketing | The Bloxline"}, description: "Creator discovery, outreach and campaign coordination for Roblox games and studios.", alternates: {canonical: "/services/creator-marketing"}}

export default function CreatorMarketingPage() {
  const enquiry = `mailto:${siteConfig.commercialEmail}?subject=${encodeURIComponent("Roblox Creator Marketing Enquiry")}`
  return <><header className="service-page-hero"><div className="container"><span className="eyebrow">Creator marketing</span><h1>Connect your Roblox game with the right creators.</h1><p>The Bloxline supports creator discovery, outreach and campaign coordination for games looking to introduce their experiences to new players.</p><a className="button" href={enquiry}>Find creators for your Roblox game</a></div></header><section className="service-section container"><div className="agency-section-head"><span className="eyebrow">Creator collaborations in action</span><h2>Content made by creators for MMA Rise To Champion.</h2><p>These videos were created by external creators engaged through campaign activity managed by The Bloxline.</p></div><TikTokVideoGallery videos={mmaCreatorVideos} label="Creator collaboration"/></section><section className="agency-proof"><div className="container agency-proof-grid"><div><span className="eyebrow">How we help</span><h2>Clear coordination from brief to published content.</h2></div><div><ul className="service-bullet-list"><li>Creator discovery</li><li>Creator outreach</li><li>Campaign coordination</li><li>Content briefing</li><li>Deliverable management</li><li>Published content tracking</li></ul></div></div></section></>
}
