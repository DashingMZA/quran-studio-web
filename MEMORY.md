# MEMORY.md — quran-studio-web

## Repo
- GitHub: DashingMZA/quran-studio-web (public, default branch `main`)
- Purpose: official landing page for Quran Studio (companion to DashingMZA/quran-studio)
- Created 2026-10-17/18 by owner; initial Astro 7 build by agent 2026-10-17

## Design reference
- User pointed at https://nicheminer.net/ — wants a long, section-rich single landing
  page like it (hero, stats, features, how-it-works, comparison table, steps,
  download, support), adapted for Quran Studio.
- Earlier reference: https://quran8vs.pages.dev/ (upstream project's simpler page).

## Log
- **2026-10-17:** Initial build — Astro 7.4.0 static, latest deps (astro, @astrojs/check,
  typescript, wrangler). Sections: Nav, Hero, Features (9 cards), HowItWorks (4 steps),
  Comparison table, FirstVideo (4-step timeline), Download (Windows, SmartScreen note),
  Support (Ko-fi / Buy Me a Coffee / Gumroad), Footer. Brand: Quran green + Studio white
  on dark. Deploy: vercel.json + wrangler.toml/jsonc (static assets, SPA fallback).
- **2026-10-17:** Converted to multi-page site (owner: wanted nicheminer.net-style
  multiple pages, not one page). New: /download, /features, /how-it-works, /faq,
  /about, /contact, /privacy-policy, /terms-of-use. New src/lib/seo.ts helper
  builds the full SEO prop set for Layout. Nav/Footer now link pages. Owner's
  rework (aa318d0, 2c75dba) synced first; only new/edited-by-agent files pushed.
- **2026-10-17:** Download widget (owner request, based on his Manzil widget):
  new DownloadWidget.astro fetches latest GitHub release via public API and
  renders ALL platform buttons grouped by OS (Windows .exe/.msi, macOS
  Apple Silicon/Intel .dmg, Linux .AppImage/.deb/.rpm); visitor's OS first +
  highlighted. Download.astro rewritten to use it; Hero version bumped to v1.0.1.
- **2026-10-18:** Central SEO config (owner: "1 file se data change pe sb pe ho jye").
  New src/config/seo.ts = single source of truth (SITE_URL, SITE_NAME, DEFAULT_SEO
  with all 25 Layout props from owner's SEO data block). src/lib/seo.ts rewritten to
  import defaults and merge per-page title/description/path overrides (+ homeSeo()).
  index.astro's 25 hardcoded props replaced with <Layout {...homeSeo()} />; Footer
  site link now uses SITE_URL. Build verified: homepage renders owner's exact SEO
  values, /download keeps its own title with path-based canonical.
- **2026-10-18:** Mobile hamburger menu (Nav.astro + CSS, 3-line toggle →
  dropdown); System Requirements → 3 OS tabs (Windows/macOS/Linux, each with
  OS-specific notes, visitor's OS pre-selected); footer → 3 divs
  (brand 1/2 + links 1/4 + links 1/4, stacks on mobile); new "Open Web App"
  button on /download → APP_URL (https://app.quranstudio.cyou) from
  src/config/seo.ts (owner will host web app on app subdomain).
- **2026-10-18:** Mobile nav fix (owner screenshot): GitHub button no longer
  shows outside the menu on small screens (whole .nav-links hidden ≤640px,
  GitHub stays in hamburger dropdown); logo white-space:nowrap + smaller on
  mobile so it doesn't wrap to two lines.
- **2026-10-18:** Central site config + footer socials + error/AdSense pages.
  src/config/site.ts = ONE file for everything (URLs, socials, GA_ID,
  verification, SEO). Footer: social icons right of copyright (from config).
  OG image sharing fixed via absolute-URL resolution (owner's data untouched).
  robots.txt/sitemap.xml fixed. New: 404, 500, /disclaimer, /sitemap,
  /rss.xml, /llms.txt. package.json: test/test:types/test:build/test:links.
- **2026-10-18:** Audit fixes batch: astro.config.mjs now sets `site:` from
  SITE_URL (canonical/RSS/sitemap URLs correct); wrangler not_found_handling
  "single-page-application" -> "404-page" in BOTH wrangler.toml+jsonc (files
  kept per owner); vercel.json: vercel.app -> quranstudio.cyou 301 redirect,
  security headers (CSP/X-Frame-Options/Referrer-Policy/Permissions-Policy),
  immutable cache for /_astro + /icons; DownloadWidget: sessionStorage cache
  (1h TTL) for GitHub release API; Hero version badge auto-updates from
  release API (fallback v1.0.1); CookieConsent.astro (GDPR banner, GA loads
  only after accept); privacy policy covers cookies/GA/ads; CI workflow
  (.github/workflows/ci.yml) runs pnpm test on push+PR; LICENSE (GPL-3.0);
  README rewritten (multi-page, site.ts config, tests, deploy).
- **2026-10-18:** Logos + socials (owner request): Nav/Footer now use
  /icons/quran-studio-logo-dark.svg image (replacing inline SVG/text);
  SOCIALS in src/config/site.ts filled with owner's LinkedIn/Instagram/
  Facebook/TikTok/X URLs; social icons render in footer from config.

## 2026-10-18 — dynamic txt/xml routes
- sitemap.xml, robots.txt, llms.txt, ads.txt ab dynamic Astro routes hain
  (src/pages/*.ts), rss.xml.ts ki tarah. Static public/ files hata diye.
- ads.txt ka content src/config/site.ts ke ADS_TXT variable se aata hai —
  khaali ho to 404. site.ts single source of truth hai.

## 2026-10-18 — social preview images off
- og:image / twitter:image tags ab sirf tab render hote hain jab site.ts mein
  SOCIAL_IMAGE set ho. Default khaali = FB/X pe link share karne pe koi image
  nahi aayegi, sirf title + description. twitter:card ab "summary" hai.

## 2026-10-18 — social image RESTORED (my mistake)
- Maine sawal pe bina confirm kiye og:image hata diya tha — ghalti thi, user ko
  image chahiye thi. Seekha: sawal != directive, pehle confirm karo.
- SOCIAL_IMAGE ab `${SITE_URL}/screenshots/quran-studio.png` (absolute URL).
  Image quran-studio repo se li. Har page share pe yehi image jayegi.

## 2026-10-18 — schema.org JSON-LD
- src/lib/StructuredData.astro banaya: WebSite + SoftwareApplication +
  Organization JSON-LD, sab site.ts se. Layout mein include hai to har page
  pe render hota hai.

## 2026-10-24 — AdSense + verification in head
- site.ts mein ADSENSE_CLIENT = "ca-pub-8198067510150459" add. Layout head mein
  AdSense script render hota hai jab ID set ho. Verification (google/bing/
  pinterest/yandex) pehle se site.ts + head mein tha.

## 2026-10-24 — alt attributes fix (Site Scan warning)
- Nav/Footer logos aur Screenshots thumbnails mein alt="" tha jo scanner flag
  kar raha tha. Sab ko descriptive alt diya: logo = "Quran Studio logo",
  thumbnails = shot ka alt text.

## 2026-10-24 — on-page SEO fix batch (audit follow-up)
- Domain: code already .bond (SITE_URL); README .cyou → .bond. NOTE: .cyou
  deployment itself still live — needs Vercel redirect to .bond (owner action).
- /ur hreflang + canonicalUrlur removed from Layout + seo.ts (page 404s).
- Installation Note H4 → H3 (Download component, home + download pages).
- FAQ: questions now H2 (click accordion) + FAQPage JSON-LD.
- Titles lengthened: Features/HowItWorks/About/Contact/Disclaimer/Sitemap/
  Terms/Privacy/FAQ + Download now "Windows, macOS & Linux".
- Home: Features compact (6 cards + "See all features" link) to cut verbatim
  duplication with /features.
- DownloadWidget: noscript fallback link to GitHub Releases for crawlers.
- Privacy H1 + Terms brand suffix already in repo (audit saw stale live site).
- "Additional Details" boilerplate not in repo — stale live deployment only.

## 2026-10-24 — H1 missing fix (Site Scan notice)
- /features, /how-it-works, /download pe H1 nahi tha (components sirf H2
  dete the). Har page ke main mein sr-only H1 add kiya — design change
  nahi, crawlers + screen readers ko H1 mil gaya.
- Note: app.quranstudio.bond/ bhi list mein tha — wo web app hai, is repo
  ka hissa nahi, isliye usko nahi chheda.

## 2026-10-24 — blog section launch (AdSense content push)
- Content collection: src/content.config.ts (glob loader, schema: title,
  description, pubDate, updatedDate?, heroImage?) — reference format from
  ZohanZaheer/ytcpm-website src/content/blog.
- Pages: /blog index (card grid) + /blog/[slug] via BlogPost layout
  (hero image, date, "Keep reading" related posts, Download CTA).
- Nav + Footer mein Blog link; sitemap.xml + rss.xml mein blog posts
  auto-include (getCollection).
- 10 articles (800-1200 words, high-value keywords, internal links to
  main pages + cross-links between posts): how-to-make-quran-recitation-
  videos, best-quran-video-maker-software, how-to-sync-quran-audio-with-
  text, quran-reels-instagram-tiktok-guide, best-arabic-fonts-quran-
  videos, how-to-add-urdu-translation-quran-videos, quran-youtube-
  channel-ideas, ayat-ul-kursi-video-guide, quran-video-backgrounds-
  ideas, free-vs-paid-quran-video-editors.
- 10 cover images in public/blog/<slug>.jpg (dark + green site style,
  2048×1152). NOTE: media-generation-*.json sidecars in public/blog/
  are pipeline metadata — do NOT push them.
- Build verified locally: 24 pages, sitemap has all 10 blog URLs.

## 2026-10-24 — cookie banner position fix
- Banner ki koi CSS nahi thi, is liye wo page ke upar dikh raha tha.
  Pehle full-width bottom bar banaya, phir owner ne popup style manga —
  ab .consent ek floating card popup hai (bottom-left corner, rounded,
  shadow, dark green bg). [hidden] par display: none rakha taake JS
  toggle kaam kare.

## 2026-10-24 — sitemap / rss / llms.txt blog fix
- sitemap.xml.ts: /blog index add kia (pehle missing tha); blog
  lastmod ab asli pubDate/updatedDate hai (pehle sab par "today" tha);
  har post ke cover ke liye image sitemap entry (image:loc).
- rss.xml.ts: blog items pehle, newest-first, pubDate ke saath;
  channel mein atom self-link, lastBuildDate, ttl; har post ka cover
  media:content se; titles/descriptions XML-escaped (ampersand bug se
  bachne ke liye).
- llms.txt.ts: Blog section pehle bilkul missing tha — ab 10 posts ki
  list (title + description + URL, newest-first) + Blog aur legal
  pages ke links.
- Local build verified: sitemap mein 10 post URLs + 10 image entries,
  rss mein 22 items (10 blog + 11 pages + app), llms.txt mein 10
  blog links.

## 2026-10-24 — PageSpeed fix batch (target: 99+ mobile + desktop)
- Images: blog covers 2048px -> 1200px JPEG q82 progressive (har cover
  ~73% chhota, 360-528 KB -> ~100-148 KB); screenshots PNG -> WebP
  (app-editor 377 KB -> 39 KB, total ~90% kam) aur Screenshots.astro
  ab .webp use karta hai. Sab images par width/height + decoding async;
  blog index par pehli card eager/fetchpriority high, baqi lazy;
  carousel main image ab lazy (below fold hai).
- Fonts: Marcellus ab self-hosted hai (public/fonts/marcellus.woff2,
  8.9 KB, @font-face font-display swap) — Google Fonts ka render-
  blocking request khatam; live CSP font-src 'self' pehle Google font
  ko block bhi kar raha tha.
- CSP (vercel.json): AdSense pehle CSP se block ho raha tha (script-src
  mein googlesyndication nahi tha) — ab script/connect/frame-src mein
  pagead2.googlesyndication.com, *.googlesyndication.com aur
  googleads.g.doubleclick.net allow hain. Cache: _astro 1 saal
  immutable, icons/screenshots/social_media/fonts/blog jpgs 30 din.
- A11y: FAQ questions ab asli <button> hain (aria-expanded/controls,
  keyboard se khulte hain — pehle sirf mouse click kaam karta tha);
  screenshot thumbs ka adhoora tab-role hataya (aria-pressed use hota
  hai); download tabs ko aria-controls/labelledby mile; nav toggle ko
  aria-controls mila.
- Bug fix: index.astro mein Layout self-closing tha, is liye Nav/main/
  Footer </html> ke BAAD render ho rahe the (invalid HTML) — ab sab
  Layout ke andar hai.
- AdSense script par fetchpriority="low" taake ads page content se
  bandwidth na chheenen. NOTE: AdSense third-party script ke saath
  mobile Performance 99 ki guarantee nahi di ja sakti — lab score
  network/throttling par bhi depend karta hai; ye batch har woh
  cheez fix karta hai jo code se fix ho sakti hai.
- Local build verified: 24 pages, koi missing local asset nahi (icons
  ke favicon files sirf local copy mein missing hain, remote par
  maujood hain), har page ka exactly ek <html> root hai.

## 2026-10-24 — PageSpeed round 2 (CLS diagnosis + contrast/link fixes)
- PSI diagnosis (live, round-1 version): Performance drop ki asli wajah
  CLS thi, na ke images ya AdSense. Mobile: FCP 3.2s, LCP 4.0s, TBT
  0ms, CLS 0.654; Desktop: FCP 0.8s, LCP 0.9s, TBT 0ms, CLS 0.731.
  AdSense third-party sirf 71ms main-thread tha; render-blocking CSS
  sirf 5.7 KB tha. CLS ka sab se bara source DownloadWidget hai: GitHub
  API fetch ke baad widget ~80px se ~500px tak phailta hai aur neeche
  ka page dhakel deta hai.
- Fix: .dl-widget ko reserved height mili (desktop 480px, mobile
  560px — mobile par buttons stack hote hain) taake widget aane par
  neeche ka content na hile.
- Contrast: --green-dark #16a34a -> #15803d (white text ratio 3.3 se
  5.0 hua); .btn-primary:hover #166534; .req-tab.active ab bright
  green (#22c55e, ratio 2.3) ki jagah dark green use karta hai.
- Identical links: DownloadWidget ke har "Download" button ko ab
  aria-label mila hai ("Download for Windows (.msi Installer)" waghera)
  — pehle sab links ka naam ek jaisa tha magar manzil alag thi.
- Prose links: ab #4ade80 + bold + underline (sirf rang par inhisar
  khatam).
- Responsive images: blog covers ke 600px variants (28-43 KB) aur
  srcset (cards + hero); screenshot thumbs ke 160px WebP variants
  (0.5-1.4 KB, pehle 10-39 KB).
- vercel.json: Cross-Origin-Opener-Policy: same-origin header add hua
  (PSI ka COOP audit). Baqi Best Practices audits (CSP unsafe-inline,
  HSTS includeSubDomains, Trusted Types, Baseline) ke liye bari refactor
  chahiye (inline scripts/styles ko external karna) — wo agla step hai,
  is batch mein nahi.

## CLS round 3 (2026-10-24, pushed <pending>)
- PSI (round 2 live) phir bhi: mobile CLS 0.656, desktop 0.731 —
  culprit poora <body> tha (0.654/0.731), hero CTA sirf 0.003. Matlab
  page-level shift tha, kisi ek button ka nahi. Desktop par PSI ne
  carousel ki main image (#qs-shot-img) ko "unsized" bhi flag kiya,
  jabke us par width/height attributes the.
- Asal fix: DownloadWidget ab BUILD time par server-render hota hai
  (frontmatter mein GitHub releases API fetch, buttons initial HTML
  mein). Client-side fetch sirf fallback hai (agar build-time fetch
  fail ho — rate limit waghera). Visitor ka OS group sirf highlight
  hota hai (class + "Your OS" badge + primary buttons) — order change
  nahi hota, kyunki reorder phir se shift paida karta.
  NOTE: is wajah se visitor ka OS group ab pehle number par nahi
  aata, highlight hota hai (windows/macos/linux fixed order).
- Screenshots carousel: main image lazy se eager + fetchpriority high
  wapas (ye pehle eager thi, round 1 mein lazy ki thi), CSS mein
  aspect-ratio: 16/9 add (attributes ke saath belt-and-braces), aur
  4 naye 640x360 WebP variants (app-*-640.webp, 3.8-13 KB) + srcset —
  mobile par 1280w file ki jagah 640w load hogi (PSI image-delivery
  flag 35 KB ka tha).
- Local build verify: / aur /download dono par 3 OS groups + version
  "1.0.1 • Released October 17, 2026" initial HTML mein maujood;
  "Loading latest version…" nahi raha.
- Follow-up fix: pehla round-3 push script ki FILES list purani thi
  (round 2 ki) — is liye 4 naye app-*-640.webp files remote par nahi
  gaye. Doosri targeted push mein sirf ye 4 files + MEMORY.md bheji
  gayi; remote tree diff se tasdeeq hui ke pehli push mein sirf 4
  text files change hui thi (round-2 files ke blobs identical the).

## CLS round 4 (2026-10-24, pushed <pending>)
- Round 3 live hone ke baad bhi CLS BILKUL wahi raha: mobile 0.656,
  desktop 0.731 — widget server-render aur carousel changes se koi
  farq nahi para, is liye widget wajah nahi tha. PSI ne is baar body
  shift ko /fonts/marcellus.woff2 se attribute kiya.
- Marcellus sirf logo text (.logo-text, nav + footer) par use hota
  hai; baqi sab system fonts hain. Fix: font-display swap -> block.
  Logo text ab font aane tak invisible rehta hai (preload + 9 KB, to
  milliseconds ki baat hai) phir ek baar final font mein render hota
  hai — swap hi nahi hoga to shift bhi nahi. FCP/LCP par asar nahi
  (hero text system font hai).
- Side note: PSI ka image-delivery flag (1280w file, 35 KB) 640w
  srcset ke baad bhi raha — wajah DPR hai: Moto G Power ka DPR
  ~2.5 hai to 362px display ke liye ~905px chahiye, is liye browser
  sahi taur par 1280w hi chun raha hai. Ye flag CSS size par based
  hai, DPR ignore karta hai — is ke peeche bhagna bekaar hai.

## Best Practices: CSP console error fix (2026-10-24, pushed <pending>)
- PSI detail (round-3 run) mein "Browser errors were logged to the
  console" + "Issues were logged in DevTools" — dono ki ek hi wajah:
  AdSense ka show_ads_impl script https://ep1.adtrafficquality.google
  (Google ka ad-traffic-quality/fraud-check endpoint) se connect karna
  chahta hai, aur CSP connect-src mein wo domain nahi tha, to browser
  ne request block kar di.
- Fix: vercel.json CSP connect-src mein
  https://*.adtrafficquality.google add kiya (wildcard taake ep1 ke
  saath koi aur ep* endpoint bhi cover ho). Sirf connect-src — ye
  koi naya script ya ad nahi laata, sirf AdSense ke apne fraud-check
  ko allow karta hai. Is se BP ke ye 2 audits theek hone chahiye;
  baqi BP audits (CSP unsafe-inline, HSTS, Trusted Types, Baseline)
  abhi bhi baqi hain.
- Image-delivery flag (35 KB) ka note: carousel img par srcset sahi
  hai (640w variant maujood), lekin PSI phone ka DPR (~2.6) ignore
  kar ke sirf CSS size (362px) dekhta hai — browser 362x2.6=~940px
  ke liye sahi taur par 1280w chun raha hai. 362w file dene se image
  blurry ho jayegi; is flag ke peeche bhagna quality kharab karega,
  is liye ise chheda nahi.
- Render-blocking: sirf apni 5.8 KB CSS, 150 ms — inline karne se
  caching khatam hogi, faida na hone ke barabar hai; chheda nahi.

## Best Practices: CSP script-src fix (2026-10-24, pushed <pending>)
- Pehla CSP fix (connect-src mein adtrafficquality) ke baad PSI ne
  naya error dikhaya: AdSense ka show_ads_impl ab ep2 subdomain se
  ek SCRIPT load karna chahta hai —
  https://ep2.adtrafficquality.google/sodar/sodar2.js — jo script-src
  mein block ho raha tha. Is se "Browser errors" + "Issues" wale 2
  scored audits fail ho rahe the (BP 92 ki asal wajah; baqi 4
  audits — CSP unsafe-inline, HSTS, Trusted Types, Baseline —
  unscored/informational hain, points nahi kaat-te).
- Fix: script-src mein bhi https://*.adtrafficquality.google add
  kiya (ep1 connect + ep2 script dono wildcard se cover).
  NOTE: ye sirf Google ke apne fraud-check script ko allow karta
  hai, koi naya ad ya tracker nahi.
- Mobile CLS note (17:00-17:01 runs): user ke run mein mobile 100
  (CLS 0) aur mere ek minute baad wale run mein mobile 60
  (CLS 0.656) — mobile CLS run-to-run flip ho raha hai, jabke
  desktop stable 0 hai. Matlab shift kisi race ka nateeja hai
  (koi cheez kabhi first paint se pehle, kabhi baad mein aati
  hai), kisi fixed layout bug ka nahi. Sab se bara shak ab bhi
  font timing par hai (slow 4G par font kabhi paint se pehle,
  kabhi baad mein pahunchta hai).

## AdSense consent gating with site.ts setting (2026-10-24, pushed <pending>)
- User ka faisla: pehle CSP fix se BP 100, approval ke baad
  consent-gating. Is ke liye `ADSENSE_REQUIRE_CONSENT` setting
  `src/config/site.ts` mein add hui — DEFAULT FALSE (abhi disable).
- false (abhi): Layout head mein static adsbygoogle script pehle
  jaisa hi load hota hai — AdSense verification crawler ko code
  nazar aata hai, koi behavior change nahi.
- true (approval ke baad enable karna): static script render nahi
  hota; Layout ka loader script AdSense ko sirf tab inject karta
  hai jab localStorage "qs-consent" === "accepted" ho (pehle se
  accepted) ya CookieConsent ke Accept par "qs:consent-accepted"
  event fire ho. Decline / no-choice par AdSense kabhi load nahi
  hota — PSI (jo consent nahi karta) phir pre-consent page measure
  karega: na console errors, na 227 KB third-party, na 150 KB
  unused JS. Banner text bhi setting ke saath badalta hai (gated
  mode mein "analytics and ads" likha aata hai).
- Enable karne ka tareeqa: site.ts mein setting true karo +
  redeploy (ya agent ko keh do, wo kar dega).
- Dono states local build mein verify ki gayi hain: false par
  static script maujood + GA-only banner; true par static script
  ghaib + loader maujood + ads wala banner text.

## CI test:types fix — astro sync (2026-12-22, pushed)
- CI fail ho rahi thi: test:types (tsc --noEmit) par 9 TS7006
  implicit-any errors (llms.txt.ts, rss.xml.ts, sitemap.xml.ts ke
  sort/map callbacks). Wajah: .astro/ gitignored hai, CI fresh
  checkout mein generated content types nahi hotay, is liye
  getCollection("blog") untyped ho jata hai. Local par .astro/
  maujood honay se pass ho jata tha.
- Fix: package.json test:types ab "astro sync && tsc --noEmit
  -p tsconfig.json" hai — CI pehle types generate karta hai.
  Feed files mein koi change nahi. Local par .astro/ hata kar
  CI wali haalat mein verify kiya gaya.

## Blog expansion — 15 keyword articles (2026-12-22)
- KWScanner lookup (US, Google Search only, 40 credits, balance
  240 → 200) on 40 Quran keywords. Top: quran in quran 201,000;
  yaseen surah quran 49,500; how many surahs 2,400; is jesus in
  the quran 1,600; quran verse of the day 1,600 (rising).
  Background-video / video-maker keywords: 0 US volume.
- 15 new articles (top 15 keywords), 900–1,200 words each, FAQ
  section, pubDates staggered Dec 8–22 2026: quran-in-quran,
  surah-yaseen-quran, how-many-surahs-in-quran,
  is-jesus-in-the-quran, quran-verse-of-the-day,
  how-many-juz-in-quran, shortest-surah-in-quran,
  surah-al-kahf-quran, quran-with-urdu-translation,
  quran-verses-about-marriage, daily-quran-verse,
  quran-verses-about-love, best-quran-reciters,
  how-many-verses-in-quran, surah-yasin-benefits.
- Cover images: same cinematic dark-green/gold style as Oct
  covers, 1200x675 JPG + 600x338 srcset variant each
  (public/blog/<slug>.jpg, <slug>-600.jpg). Uploaded via GitHub
  web UI (binaries cannot go through the GitHub App push).
- Internal linking: every new article links to other new
  articles, old articles, and main pages (home/download/
  features/how-it-works/faq). Old 10 articles got a closing
  paragraph linking to 2–3 new articles + updatedDate
  Dec 22 2026. Layout "Keep reading" block is random 3 posts.
- Verified locally: astro build OK (39 pages), link check clean
  for all blog/page links (only local-tree-missing /icons/*
  flagged; those exist on remote).
- Ranking note given to owner: SEO best practices applied, low
  competition, but top-5 ranking cannot be guaranteed.

## 2026-12-22 — Thumbnail-style hero images for all 25 articles
- Owner supplied a SKILL.md (saved as custom skill `quran-blog-hero`)
  and approved remaking every article cover in that glossy
  YouTube-thumbnail style (navy/gold, mosque, lantern, bold
  headline, chips, ticks, red callout). Layout A how-tos,
  B guides, C best-quran-reciters (empty lantern cards, no faces).
- On-image text taken from each article only; spelling checked
  letter-for-letter on all 25. Arabic/Urdu panel text overlaid
  afterwards with a real font (Noto Naskh Arabic Bold), copied
  from trusted sources (api.alquran.cloud surah names + 1:1,
  ar/ur Wikipedia titles) — owner to proofread against a mushaf.
- Masters 1672x941 kept in ~/workspace/quran-blog-heroes/;
  site versions 1200x675 + 600x338 replaced public/blog covers
  (same filenames) in commit 83450b3 (50 files, GitHub web UI).
- Owner redeploys manually on Cloudflare; live check after that.

## 2026-12-22 — Repo skills folder (.agents/skills)
- Owner asked for the quran-blog-hero skill to live in the repo at
  `.agents/skills/quran-blog-hero/SKILL.md`, with AGENTS.md pointing
  agents to `.agents/skills/` so skills get used; more skills can be
  added later (new folder + SKILL.md + one line in AGENTS.md list).

## 2026-12-22 — Blog grid: 2 columns, full thumbnail images
- Owner screenshot: /blog cards cropped the new thumbnail covers.
  Fix in src/styles/global.css: .blog-list is now repeat(2, 1fr)
  (1 column under 640px); .blog-card-img and .blog-hero get
  height:auto + aspect-ratio 16/9 + object-fit cover so the full
  thumbnail shows. Owner redeploys on Cloudflare.

## 2026-12-22 — Keep reading: previous/next cards with thumbnails
- Replaced the random 3 text-only related links with previous/next
  article cards (by pubDate) showing small 16:9 thumbnail, label
  (Previous/Next article) and title. Changed [...slug].astro
  (prev/next props), BlogPost.astro (card markup), global.css
  (.blog-prevnext/.blog-pn-*). Local build OK (39 pages),
  prev/next verified in dist output. Owner redeploys on Cloudflare.

## 2026-12-22 — Original hero masters in public/orignal-blogs
- Owner asked for the 1672x941 master images inside the repo:
  all 25 saved in `public/orignal-blogs/` (owner's spelling)
  in commit 0c96b8b. Site covers remain the 1200x675 + 600
  versions in public/blog.

## 2026-12-22 — Blog covers switched to WebP quality 90
- Owner chose WebP q90 after seeing q85/q90 samples. All 50
  site covers converted (8.5 MB JPG -> 7.1 MB WebP) and
  uploaded to public/blog (8cc2106). heroImage in all 25
  articles and the srcset replace logic in blog.astro +
  BlogPost.astro now use .webp / -600.webp. RSS + sitemap
  pick it up from heroImage automatically. Old .jpg files
  still in public/blog (GitHub App cannot bulk-delete;
  owner can remove them in one local commit). Masters in
  public/orignal-blogs stay JPG. Local build OK (39 pages).

## 2026-12-22 — Articles use their own image for social sharing
- og:image/twitter:image were hardcoded to the default
  SOCIAL_IMAGE in Layout.astro. Now seo() accepts a per-page
  image; BlogPost passes heroImage, so each article shares
  with its own cover (1200x675 WebP). Non-article pages keep
  the exact previous default. Local build verified both.

## 2026-12-22 — llms-full.txt, atom.xml, feed.json
- Added src/pages/llms-full.txt.ts (llms.txt header/pages +
  full text of all 25 articles), atom.xml.ts (Atom 1.0) and
  feed.json.ts (JSON Feed 1.1), mirroring rss.xml.ts content
  (25 blog posts + 11 pages + web app = 37 items). Layout
  head now advertises atom + JSON feed next to RSS/llms.
  Local build verified: valid JSON/XML, llms-full ~180 KB.
- Owner approved adding the llms-full.txt discovery link to
  the head next to llms.txt (Layout.astro).

## 2026-12-22 — PageSpeed desktop check + small fixes
- Live verified after owner redeploy: WebP covers, prev/next,
  per-article og:image, orignal-blogs, llms-full/atom/feed.json.
- PSI: mobile 100/95/100/100; desktop Perf intermittent
  76 (CLS 0.731, body culprit) vs 100 (CLS 0) across 3 runs —
  FCP/LCP 0.7s, TBT 0. Prime suspect AdSense auto/anchor ad
  fill (unproven); owner to check Auto ads in AdSense.
  Consent gating stays OFF until AdSense approval.
- Fixes pushed: consent Privacy Policy link underlined
  (a11y 95), screenshot carousel 960w variants (2981a37) +
  sizes 830px so desktop stops loading 1280w (38->28 KB).
- CLS culprit PROVEN: PSI run showed injected
  google_ads_iframe (site-ads) — AdSense Auto Ads fill
  intermittently shifts body (0.731). After redeploy:
  mobile 100/100/100/100, accessibility 100 everywhere.
  Owner's own PSI screenshots 2026-12-22: desktop AND
  mobile 100 across all categories + Agentic 3/3.
  Auto ads off in AdSense console = stable fix (owner-side).

## 2026-12-22 — Separate SEO title per article
- Frontmatter gained optional `seoTitle` (schema + BlogPost +
  [...slug]): used for <title>/og/twitter; `title` remains
  the H1, blog card and feed title. All 25 articles got a
  keyword-first seoTitle with "| Quran Studio" suffix
  (<=70 chars). Local build verified title vs H1 differ.
