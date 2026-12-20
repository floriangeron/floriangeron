# Welcome to Remix!

- 📖 [Remix docs](https://remix.run/docs)

## Development

Run the dev server:

```shellscript
npm run dev
```

## Deployment

First, build your app for production:

```sh
npm run build
```

Then run the app in production mode:

```sh
npm start
```

Now you'll need to pick a host to deploy it to.

### DIY

If you're familiar with deploying Node applications, the built-in Remix app server is production-ready.

Make sure to deploy the output of `npm run build`

- `build/server`
- `build/client`

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever css framework you prefer. See the [Vite docs on css](https://vitejs.dev/guide/features.html#css) for more information.

## Photos

Photos are served as resized WebP files from `public/img/`, never as camera originals.

1. Put the originals in `originals/` with the same folder layout you want on the site,
   e.g. `originals/travel/thailand/pai/hike1.JPG`. This folder is git-ignored: keep
   the originals on your own disk or in cloud storage.
   `originals/` only needs the photos you are adding or changing: photos converted
   earlier stay listed. To remove a photo from the site, delete its `.webp` files
   from `public/img/` and rerun the script.
2. Run the converter (needs Python 3; use pip, not npm):

   ```sh
   python3 -m pip install -r scripts/requirements.txt
   python3 scripts/optimize_images.py
   ```

   It writes `public/img/<path>-800.webp` and `-1800.webp` (longest edge in pixels),
   fixes rotation, strips metadata including GPS location, and records each photo's
   size in `app/data/images.json`. Photos already converted are skipped.
3. Use the photo in a page by its path without extension:

   ```tsx
   import Photo, { photoUrl } from "~/components/Photo";

   <Photo src="travel/thailand/pai/hike1" alt="Crossing the river" sizes="(min-width: 768px) 40vw, 100vw" />
   ```

   `<Photo>` adds `srcset`, lazy loading and width/height. Pass `priority` for the first
   big image on a page. `photoUrl(key)` gives the large version, e.g. for a lightbox.

   Add `lightbox` to let readers click the photo to enlarge it:
   `<Photo src="..." alt="..." lightbox />`. In the enlarged view, ← and → step
   through all enlargeable photos on the page, and Esc or a click outside closes it.

4. For a row of photos, use `<PhotoCarousel>` with one list per carousel:

   ```tsx
   import PhotoCarousel, { type CarouselPhoto } from "~/components/PhotoCarousel";

   const templePhotos: CarouselPhoto[] = [
     { src: "travel/thailand/chiangmai/temples1", caption: "Wat Si Soda" },
     { src: "travel/thailand/chiangmai/temples4", caption: "Wat Pha Lat" },
   ];

   <PhotoCarousel images={templePhotos} />
   ```

   `variant="cards"` shows a title and text inside each card instead (see the crew on
   the Thailand page); `full` opens a different photo in the lightbox.

## Timelapses and short clips

A timelapse (or any short, silent clip) can be shown like a photo that moves: it
plays on a loop by itself once it scrolls into view, with a small pause button.

1. Put the camera file (e.g. from a DJI Osmo) in `originals/`, next to the trip's photos,
   e.g. `originals/travel/indonesia/rinjani/sunrise.MP4`. Trim it to the part you want
   first: 10–30 seconds is plenty.
2. Run the converter (needs [ffmpeg](https://ffmpeg.org/), on a Mac `brew install ffmpeg`, and
   Pillow from `scripts/requirements.txt`, as for photos):

   ```sh
   python3 scripts/optimize_videos.py
   ```

   It writes `public/video/<path>-1280.mp4` and `-1920.mp4` (longest edge in pixels) plus
   a poster image of the first frame for each. The MP4s are H.264, which plays in every
   browser, unlike the H.265 many cameras record. Sound and metadata, including GPS
   location, are removed, and each clip is recorded in `app/data/videos.json`. A
   20-second 1080p timelapse usually ends up at 3–8 MB. The script warns above 15 MB;
   trim the clip or pass `--crf 30` for smaller files.
3. Use it in a page by its path without extension:

   ```tsx
   import AnimatedPhoto from "~/components/AnimatedPhoto";

   <AnimatedPhoto src="travel/indonesia/rinjani/sunrise" alt="Sunrise over the crater rim" className="w-full h-auto rounded-lg" />
   ```

   Nothing is downloaded until the clip is near the screen, and the page picks the
   smaller file where it is shown small. It pauses while off screen, stays paused if the
   reader pressed pause, and does not start by itself for readers who turned on
   "reduce motion" in their system settings. Pass `priority` for a clip at the very top
   of a page.

## Link previews

Each page sets its title, description and preview image with `pageMeta` from
`app/lib/meta.ts`, e.g. `image: ogImage("travel/thailand/Thailand")`. After adding
or changing an `ogImage(...)`, create the 1200×630 preview JPEGs in `public/og/`:

```sh
python3 scripts/make_og_images.py
```

