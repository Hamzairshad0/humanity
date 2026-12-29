# Humanity Accord website (design preview)

Built from the client's "Website Structure, Design & Development Brief".

- `npm run build` writes the site to `public/`; `npm run preview` serves it at http://localhost:4183
- All text, photos, programs, initiatives, board members, documents and policies: `content.mjs`
- `tbc('...')` marks facts the client still has to supply
- `preview = true` in `content.mjs` shows the preview strip and keeps search engines out. It does not connect forms or Stripe
- Earlier versions are on the `design-1`, `design-2` and `design-3` branches

## The design
Patchwork: square patches, running stitch and traditional quilt blocks (Friendship Star, Flying Geese) in the brief's green, gold, white and cream. Type is Alegreya Sans.
- `need` in each program is a sourced world figure. Check for a newer one each year, and never mix these with Humanity Accord's own results
- The 1,000-patch quilt colors one patch per funded place: set `status: 'open'` and `filled: 0` on the initiative, then raise `filled`

## Needed from Humanity Accord
- Approved globe-and-hands logo file (the name is plain text until then) and exact brand colors
- Official email, public address, social links
- Legal name, state of incorporation, EIN, federal tax status, fundraising registrations
- Board names, photos, biographies; founding story
- Approval of the mission, vision, values, program text, ways to give, the volunteer steps and three draft policies, which we wrote
- Real photos with permission; current ones are Unsplash stock
- Location and budget for "1,000 Children. 1,000 Futures."

## Not covered by this preview (brief sections 6 and 7)
- WordPress with a licensed premium theme, on DreamHost
- Stripe checkout, receipts and self-service monthly giving
- Form delivery, CV upload, newsletter service, Analytics and Search Console
