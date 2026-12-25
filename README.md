# Humanity First USA redesign

- `npm run build` writes the site to `public/`; `npm run preview` serves it at http://localhost:4180
- Text, numbers, slides, stories, photos and the donation link: `content.mjs`
- Real photos: put them in `src/img/` and set the path in the `photo` list, e.g. `pumpKids: '/img/pump.jpg'`. When all are replaced, empty `photoNote` to remove the footer notice.
- The first design (navy and yellow) is kept on the `design-1` branch
- Vercel: import the repo; `vercel.json` already has the build settings

## Confirm before launch
- Real logo and photos. Current photos are Unsplash stand-ins, not the charity's own work.
- Donation link (it blocks automated checks, so it has not been opened)
- Office suite: their pages say both #202 and #500
- Gift amounts: family food for a month is $40 on one page, $35 on another
- Forms open the visitor's email app; there is no form server yet
- `site` in `content.mjs` is the live domain, used for Google and the sitemap

