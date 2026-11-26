import Image from "next/image"
import Link from "next/link"

export default function CampaignCard() {
  return <article className="campaign-card"><Image src="/clients/mma-rise-to-champion-logo.png" alt="MMA Rise To Champion" width={1254} height={1254}/><div><span className="eyebrow">Featured campaign</span><h3>MMA Rise To Champion</h3><p>Community building, social media management, short form content and creator outreach for a Roblox MMA experience.</p><Link className="text-link" href="/work/mma-rise-to-champion">Explore the campaign</Link></div></article>
}
