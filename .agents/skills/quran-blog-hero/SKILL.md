---
name: quran-blog-hero
description: Turns a Quran/Islamic blog article (.md with title, description, heroImage frontmatter) into a 16:9 hero image / thumbnail in the Quran Studio house style. Use whenever the user gives article files and asks for an image, hero image, featured image or thumbnail, even if they only attach the files.
---

# Quran blog hero images

Output one image per article. Several articles means several images, same style.
Reply in Roman Urdu. Do the work without asking questions.

## Steps
1. Read frontmatter (title, description, heroImage) and the headings.
2. Take all on-image text from the article only. Never invent claims, numbers or names.
3. Pick a layout (A, B or C).
4. If an image generation tool is available, generate the image. If not, output the finished prompt in one code block for the user to paste into ChatGPT or Gemini. Do not fake it with SVG/HTML: it will not match this photo style.
5. Name the file after `heroImage`, final size 1672x941.
6. Run the checks below.

## House style (put in every prompt)
16:9 glossy YouTube-style thumbnail, 1672x941. Deep navy starry dusk sky. Warm golden-lit mosque with domes and tall minarets, reflected in calm water. Open Quran on a carved wooden rehal over a patterned carpet (bottom left). Ornate glowing brass lantern(s). Green leaves framing a corner. Palette: navy, gold, warm yellow, white, small red accents. Heavy bold serif headline, white and yellow words, dark outline and soft shadow. Yellow or red brush strokes behind highlights. Thin gold borders. Sharp, high contrast, readable on a phone, safe margins on all edges.

## Layouts
**A. How-to / tutorial** (title has "How", "Create", a time or step count)
Left: large Arabic title area, black-and-gold name banner, small verse reference. Right: big headline, yellow brush subtitle, stopwatch or number badge, 3-4 yellow-tick steps, "Step-by-Step Guide" brush strip, red play icon.

**B. Guide / best-of items** (fonts, apps, backgrounds, tips)
Left: dark green arched card (verse or sample), closed or open Quran below. Right: headline and yellow subtitle strip. Below: up to 6 cream pill chips with item names, a gold divider, 4-5 green-tick tips, red callout at bottom.

**C. Ranked list of people** (reciters, scholars)
Top centre: headline, yellow pill subtitle, italic tagline. Left: mosque, small cream comparison card, Quran. Right: 2 rows x 5 gold-framed cards with name labels. Bottom: pill bar with 3 short benefits.
Do not generate faces of real, named people. Image models invent the likeness. Ask for empty framed placeholders (lantern or geometric pattern inside), then place the user's own licensed photos with the script.

## Arabic and Quran text
Image models often break letters and harakat, which is unacceptable for Quran. In the prompt, ask for an EMPTY panel where Arabic goes and "no Arabic lettering anywhere; open Quran pages softly blurred". Then add the text with a real font:

    python scripts/overlay.py base.png out.png --text-file verse.txt --font Amiri-Regular.ttf --box X,Y,W,H --color "#F5C85A"

The text in verse.txt must be copied from a trusted mushaf source (e.g. tanzil.net), never typed from memory. Photos: `--photo file.jpg --box X,Y,W,H` (run once per photo).

## Prompt template
    [House style]. Layout: [A/B/C description].
    Exact English text, spelled exactly: Headline "..."; Subtitle "..."; Bullets "...", "...".
    Leave empty panel(s) at [position] for Arabic/photos. No Arabic lettering, no real people's faces, no watermark, no extra text.

## Checks before delivering
- English spelling matches the prompt letter for letter.
- Arabic was overlaid with a font, and the user is told to proofread it against a mushaf.
- Every claim on the image is in the article.
- Readable when shrunk to 400px wide.
