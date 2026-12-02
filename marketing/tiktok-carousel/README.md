# TikTok carousel

Eight 1080×1920 slides for a TikTok photo post, in `png/`. They're drawn in `slides.html` with Cutroom's own design tokens.
To change the text, edit that file and run `node render.cjs` (it uses Playwright's Chromium and the Inter font).

TikTok draws its own interface over a photo post, so every slide keeps its content out of three areas: the top 170 px (tabs),
the right 150 px from y 900 to 1480 (like, comment and share buttons), and the bottom 440 px (name, caption, sound).
Run `node render.cjs --guides` to render copies with those areas shaded, into `guides/`.

The footage in the slides is the illustrated `coast.svg` from the design mockups, not a real clip.

## Slides

1. I typed one sentence. It edited the whole video.
2. Drop in a folder of raw footage.
3. It pitches a storyboard before it cuts.
4. Don't like a part? Point at it.
5. Not a filter. Real editing tools.
6. One shoot. Every version you need.
7. It knows where TikTok's buttons go.
8. Cutroom: the video editor you talk to. github.com/Pizajolo/Cutroom

## Caption

> I stopped dragging clips around. I tell Claude what I want, point at the parts I don't like, and it does the cutting
> with FFmpeg and Whisper. Open source, for Mac. Link on slide 8.
>
> #videoediting #contentcreator #claude #ai #macapps #opensource #editingtips
