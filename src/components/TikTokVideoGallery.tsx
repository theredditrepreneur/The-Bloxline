import type {CampaignVideo} from "@/content/campaigns"
import TikTokVideoEmbed from "@/components/TikTokVideoEmbed"

export default function TikTokVideoGallery({videos, label}: {videos: CampaignVideo[], label: string}) {
  return <div className="campaign-video-gallery">{videos.sort((a, b) => a.order - b.order).map((video) => <TikTokVideoEmbed key={video.id} video={video} label={label}/>)}</div>
}
