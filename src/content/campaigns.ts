export type CampaignVideo = {
  id: string
  originalUrl: string
  canonicalUrl: string
  videoId: string
  creator: string
  campaign: string
  category: "bloxline-original" | "creator-collaboration" | "gameplay" | "game-discovery"
  order: number
  featured?: boolean
}

export const mmaRiseToChampionVideos: CampaignVideo[] = [
  {id: "mma-original-1", originalUrl: "https://vm.tiktok.com/ZN8u3PYsA/", canonicalUrl: "https://www.tiktok.com/@thebloxline/video/7712215795207621910", videoId: "7712215795207621910", creator: "@thebloxline", campaign: "MMA Rise To Champion", category: "bloxline-original", order: 1, featured: true},
  {id: "mma-original-2", originalUrl: "https://vm.tiktok.com/ZN8u3kxPn/", canonicalUrl: "https://www.tiktok.com/@thatstonte/video/7688690553659133216", videoId: "7688690553659133216", creator: "@thatstonte", campaign: "MMA Rise To Champion", category: "bloxline-original", order: 2, featured: true},
  {id: "mma-original-3", originalUrl: "https://vm.tiktok.com/ZN8u3CMSB/", canonicalUrl: "https://www.tiktok.com/@thatstonte/video/7689848754681285920", videoId: "7689848754681285920", creator: "@thatstonte", campaign: "MMA Rise To Champion", category: "bloxline-original", order: 3, featured: true},
  {id: "mma-original-4", originalUrl: "https://vm.tiktok.com/ZN8u3My54/", canonicalUrl: "https://www.tiktok.com/@thatstonte/video/7695897176580328737", videoId: "7695897176580328737", creator: "@thatstonte", campaign: "MMA Rise To Champion", category: "bloxline-original", order: 4, featured: true},
  {id: "mma-creator-1", originalUrl: "https://vm.tiktok.com/ZN8u3ARVK/", canonicalUrl: "https://www.tiktok.com/@jaymmayt/video/7703746335186406687", videoId: "7703746335186406687", creator: "@jaymmayt", campaign: "MMA Rise To Champion", category: "creator-collaboration", order: 1},
  {id: "mma-creator-2", originalUrl: "https://vm.tiktok.com/ZN8u3hQAj/", canonicalUrl: "https://www.tiktok.com/@ipryoxis/video/7706986311172836622", videoId: "7706986311172836622", creator: "@ipryoxis", campaign: "MMA Rise To Champion", category: "creator-collaboration", order: 2},
  {id: "mma-creator-3", originalUrl: "https://vm.tiktok.com/ZN8u34yCN/", canonicalUrl: "https://www.tiktok.com/@smeshonline/video/7706268419544354070", videoId: "7706268419544354070", creator: "@smeshonline", campaign: "MMA Rise To Champion", category: "creator-collaboration", order: 3},
  {id: "mma-creator-4", originalUrl: "https://vm.tiktok.com/ZN8u34d8b/", canonicalUrl: "https://www.tiktok.com/@itzmegaa_yt/video/7705509862779686166", videoId: "7705509862779686166", creator: "@itzmegaa_yt", campaign: "MMA Rise To Champion", category: "creator-collaboration", order: 4},
]

export const mmaOriginalVideos = mmaRiseToChampionVideos.filter((video) => video.category === "bloxline-original")
export const mmaCreatorVideos = mmaRiseToChampionVideos.filter((video) => video.category === "creator-collaboration")
