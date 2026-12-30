# Humanity Accord website (design preview)

Built from the client's "Website Structure, Design & Development Brief".

- `npm run build` writes the site to `public/`; `npm run preview` serves it at http://localhost:4183
- All text, photos, programs, initiatives, board members, documents and policies: `content.mjs`
- `tbc('...')` marks facts the client still has to supply. They show as quiet grey text ("To be announced"), so search `content.mjs` and `build.mjs` for `tbc(` before launch
- `preview = true` in `content.mjs` keeps search engines out. It does not connect forms or Stripe
- Earlier versions are on the `design-1` to `design-6` branches

## The design
Modelled on the layout of three charity themes the client's side sent (Donat, Charitious, Volunteer), with our own code, photos and text: small menu with dropdowns, full-width photo hero with centred text, photo cards, a dark band of figures and a volunteer form over a photo. Green, gold, white and cream; Poppins for headings, Open Sans for text.
- Home slider: `slides` in `content.mjs`. The first slide is the brief's headline, then one per program. We wrote the other five headlines
- One home section goes beyond the brief's suggested order: `projectSteps` (how a project runs). We wrote it, so the client must approve it
- Story cards link to `/stories/<id>`, one page per type in `updates`. They describe what will be published; put real stories there when they exist
- The header is see-through over the top photo and turns white after it. When the logo arrives, a white version is needed for the see-through state
- `stat` in each program is the short form of `need`; change both together
- `need` in each program is a sourced world figure. Check for a newer one each year, and never mix these with Humanity Accord's own results

## Needed from Humanity Accord
- Approved globe-and-hands logo file (the name is plain text until then) and exact brand colors
- Official email, public address, social links (the email and address on the site are placeholders; the build stops if they are still there when `preview` is `false`)
- Legal name, state of incorporation, EIN, federal tax status, fundraising registrations
- Board names, photos, biographies; founding story
- Approval of the mission, vision, values, slider headlines, program text, home "how a project runs" section, story type pages, ways to give, the volunteer steps and three draft policies, which we wrote
- Real photos with permission; current ones are Unsplash stock
- Location and budget for "1,000 Children. 1,000 Futures."

## Not covered by this preview (brief sections 6 and 7)
- WordPress with a licensed premium theme, on DreamHost
- Stripe checkout, receipts and self-service monthly giving
- Form delivery, CV upload, newsletter service, Analytics and Search Console
