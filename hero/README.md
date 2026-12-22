# Home-page background video

`public/media/hero.mp4` (28 s, 1920×1080, no sound, under 8 MB) and its still `public/media/hero-poster.jpg` are
edited from ten Pexels clips: Paris from day through sunset and blue hour to night, with 0.9 s crossfades. The last
shot fades into the first, so it loops without a jump. Set in `src/edition.config.ts` → `hero`.

Pexels licence: free to use, no attribution required (https://www.pexels.com/license/).

Left out on purpose: close views of the Eiffel Tower lit at night (its lighting is protected by copyright, and its
operator asks for permission for professional use) and the Louvre pyramid.

| File | Shot | Source |
|------|------|--------|
| 1 | Seine and Île de la Cité, aerial | https://www.pexels.com/video/aerial-view-of-paris-with-eiffel-tower-and-seine-36492322/ |
| 4 | Haussmann rooftops and Eiffel Tower | https://www.pexels.com/video/cityscape-scenery-of-paris-4979711/ |
| 6 | Timelapse, clouds over Paris | https://www.pexels.com/video/timelapse-of-clouds-over-paris-10549374/ |
| 2 | Saint-Eustache at sunset | https://www.pexels.com/video/the-saint-eustache-church-and-paris-city-skyline-under-a-cloudy-sky-13316516/ |
| 5 | Eiffel Tower, sunset on the Seine | https://www.pexels.com/video/eiffel-tower-sunset-over-seine-river-36161720/ |
| B | Blue hour over a square, timelapse | https://www.pexels.com/video/evening-traffic-in-paris-12329726/ |
| A | Arc de Triomphe at dusk, light trails | https://www.pexels.com/video/triumphal-arch-time-lapse-7197880/ |
| G | Lit avenue at night from above, French flag | https://www.pexels.com/video/a-view-of-the-city-at-night-with-the-french-flag-flying-19006219/ |
| E | Lit bridge on the Seine at night | https://www.pexels.com/video/night-view-of-illuminated-parisian-bridge-35868518/ |
| H | City lights from above, searchlight beam | https://www.pexels.com/video/paris-night-cityscape-from-eiffel-tower-34948069/ |

To rebuild: download the 1080p file of each clip under the file name above (`1.mp4`, `A.mp4`, …) next to
`mix.sh`, run it (needs ffmpeg) to get `master.mp4`, then compress:

    ffmpeg -i master.mp4 -an -c:v libx264 -preset slow -crf 31 -profile:v high -pix_fmt yuv420p -movflags +faststart ../public/media/hero.mp4
    ffmpeg -ss 0 -i master.mp4 -frames:v 1 -q:v 6 ../public/media/hero-poster.jpg

The raw clips are not kept in git.

## Why `public/media/hero.jpg` is the share card

For one day (21–22 Dec 2026) the link preview of the site pointed at `/media/hero.jpg`, then the video still.
Chat apps that remembered that address kept showing the video frame. The still now lives at
`hero-poster.jpg`, and `hero.jpg` is a JPEG copy of the share card (`media/social/EUVIP2027-share.png`), so the
old address shows the card too. It can be deleted once old previews no longer matter.
