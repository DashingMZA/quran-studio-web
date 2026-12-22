import { SITE_URL, SITE_NAME, AUTHOR_NAME, APP_URL } from "../config/site";
import { getCollection } from "astro:content";

const pages = [
  { path: "/", title: "Home", description: "Create beautiful Quran recitation videos — free, open source." },
  { path: "/features", title: "Features", description: "Everything " + SITE_NAME + " can do: surah picker, famous reciters, auto-synced verses, beautiful typography, backgrounds, Urdu translation and HD MP4 export." },
  { path: "/how-it-works", title: "How It Works", description: "From verses to video in four steps: pick your verses, choose a reciter, style it your way, export and share. Your first video in 10 minutes." },
  { path: "/download", title: "Download", description: "Download " + SITE_NAME + " for Windows, macOS, or Linux. Free, open-source Quran recitation video editor. No account needed." },
  { path: "/faq", title: "FAQ", description: "Frequently asked questions about " + SITE_NAME + ": pricing, Windows support, reciters, exports, offline use and more." },
  { path: "/about", title: "About", description: SITE_NAME + " is a free, open-source app for creating beautiful Quran recitation videos — built by " + AUTHOR_NAME + " for creators everywhere." },
  { path: "/contact", title: "Contact", description: "Get in touch about " + SITE_NAME + ": bug reports, feature requests and questions via GitHub." },
  { path: "/privacy-policy", title: "Privacy Policy", description: "Our privacy policy." },
  { path: "/terms-of-use", title: "Terms of Use", description: "Terms of use for " + SITE_NAME + " software and this website." },
  { path: "/disclaimer", title: "Disclaimer", description: "Disclaimer for " + SITE_NAME + ": accuracy of Quranic content, third-party services, and limitation of liability." },
  { path: "/sitemap", title: "Sitemap", description: "Browse every page on the " + SITE_NAME + " website." },
];

export async function GET() {
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const blogItems = posts.map((p) => ({
    id: `${SITE_URL}/blog/${p.id}`,
    url: `${SITE_URL}/blog/${p.id}`,
    title: `${p.data.title} — ${SITE_NAME} Blog`,
    summary: p.data.description,
    date_published: p.data.pubDate.toISOString(),
    ...(p.data.heroImage ? { image: `${SITE_URL}${p.data.heroImage}` } : {}),
  }));
  const pageItems = pages.map((p) => {
    const url = `${SITE_URL}${p.path === "/" ? "" : p.path}`;
    return {
      id: url,
      url,
      title: `${p.title} — ${SITE_NAME}`,
      summary: p.description,
    };
  });
  const appItem = {
    id: APP_URL,
    url: APP_URL,
    title: `Web App — ${SITE_NAME}`,
    summary: `Use ${SITE_NAME} directly in your browser — no install needed.`,
  };
  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: SITE_NAME,
    description: `Official site feed for ${SITE_NAME} — free, open-source Quran recitation video creator.`,
    home_page_url: SITE_URL,
    feed_url: `${SITE_URL}/feed.json`,
    language: "en-us",
    authors: [{ name: AUTHOR_NAME }],
    items: [...blogItems, ...pageItems, appItem],
  };
  return new Response(JSON.stringify(feed, null, 2), {
    headers: { "Content-Type": "application/feed+json; charset=utf-8" },
  });
}
