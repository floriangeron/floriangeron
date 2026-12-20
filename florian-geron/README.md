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
