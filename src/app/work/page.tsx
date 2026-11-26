import type {Metadata} from "next"
import CampaignCard from "@/components/CampaignCard"

export const metadata: Metadata = {title: {absolute: "Our Work | The Bloxline"}, description: "Explore how The Bloxline helps Roblox games reach and engage players through community, content and creator campaigns.", alternates: {canonical: "/work"}}

export default function WorkPage() { return <><header className="service-page-hero"><div className="container"><span className="eyebrow">The Bloxline portfolio</span><h1>Helping Roblox games get discovered.</h1><p>From building communities to creating gameplay content and connecting games with creators, explore how The Bloxline helps Roblox studios reach and engage players.</p></div></header><section className="section container"><CampaignCard/></section></> }
