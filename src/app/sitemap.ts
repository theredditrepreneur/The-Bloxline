import type {MetadataRoute} from "next"
import {getAllArticles} from "@/lib/articles"
import {absoluteUrl} from "@/lib/site"
import {getPublicJobs} from "@/lib/jobs"
import {getAllGames} from "@/lib/games"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ["", "/services", "/services/playtest", "/services/community-building", "/services/short-form-content-clipping", "/services/creator-marketing", "/services/adult-audience", "/originals", "/originals/strike-academy", "/work", "/work/mma-rise-to-champion", "/developer-network", "/affiliates", "/latest", "/parents", "/industry", "/games", "/studios", "/education", "/start-here", "/about", "/contact", "/search", "/jobs", "/privacy", "/terms"].map((route) => ({
    url: absoluteUrl(route || "/"), lastModified: new Date(), changeFrequency: route === "" ? "daily" as const : "weekly" as const, priority: route === "" ? 1 : 0.7,
  }))
  const articles = (await getAllArticles(false)).map((article) => ({url: absoluteUrl(`/articles/${article.slug}`), lastModified: new Date(article.updatedAt || article.publishedAt), changeFrequency: "monthly" as const, priority: 0.8}))
  const jobs = (await getPublicJobs()).map((job) => ({url: absoluteUrl(`/jobs/${job.slug}`), lastModified: new Date(job.verifiedAt || job.dateDiscovered), changeFrequency: "weekly" as const, priority: 0.7}))
  const games = (await getAllGames()).map((game) => ({url: absoluteUrl(`/games/${game.slug}`), lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7}))
  return [...routes, ...articles, ...jobs, ...games]
}
