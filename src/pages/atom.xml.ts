import { SITE_URL, SITE_NAME, AUTHOR_NAME, APP_URL } from "../config/site";
import { getCollection } from "astro:content";

const escapeXml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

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
  const updated = posts[0]
    ? posts[0].data.pubDate.toISOString()
    : new Date().toISOString();
  const blogEntries = posts
    .map((p) => {
      const image = p.data.heroImage
        ? `\n    <link rel="enclosure" type="image/webp" href="${SITE_URL}${p.data.heroImage}" />`
        : "";
      return `  <entry>
    <title>${escapeXml(p.data.title)} — ${escapeXml(SITE_NAME)} Blog</title>
    <link href="${SITE_URL}/blog/${p.id}" />
    <id>${SITE_URL}/blog/${p.id}</id>
    <published>${p.data.pubDate.toISOString()}</published>
    <updated>${p.data.pubDate.toISOString()}</updated>
    <summary>${escapeXml(p.data.description)}</summary>${image}
  </entry>`;
    })
    .join("\n");
  const pageEntries = pages
    .map((p) => {
      const url = `${SITE_URL}${p.path === "/" ? "" : p.path}`;
      return `  <entry>
    <title>${escapeXml(p.title)} — ${escapeXml(SITE_NAME)}</title>
    <link href="${url}" />
    <id>${url}</id>
    <updated>${updated}</updated>
    <summary>${escapeXml(p.description)}</summary>
  </entry>`;
    })
    .join("\n");
  const appEntry = `  <entry>
    <title>Web App — ${escapeXml(SITE_NAME)}</title>
    <link href="${APP_URL}" />
    <id>${APP_URL}</id>
    <updated>${updated}</updated>
    <summary>Use ${escapeXml(SITE_NAME)} directly in your browser — no install needed.</summary>
  </entry>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(SITE_NAME)}</title>
  <subtitle>Official site feed for ${escapeXml(SITE_NAME)} — free, open-source Quran recitation video creator.</subtitle>
  <link href="${SITE_URL}" />
  <link href="${SITE_URL}/atom.xml" rel="self" type="application/atom+xml" />
  <id>${SITE_URL}/</id>
  <updated>${updated}</updated>
  <author>
    <name>${escapeXml(AUTHOR_NAME)}</name>
  </author>
${blogEntries}
${pageEntries}
${appEntry}
</feed>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/atom+xml; charset=utf-8" },
  });
}
