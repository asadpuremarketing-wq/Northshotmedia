# Northshot Media website

Static site built with Astro. Needs Node 22.23.4 or newer.

| Command | What it does |
| --- | --- |
| `npm install` | First-time setup |
| `npm run dev` | Local preview at http://localhost:4321 |
| `npm run media` | Compresses everything in `media-raw/` for the web |
| `npm run launch-check` | Lists what is still missing before launch |
| `npm run build` | Checks the code and writes the finished site to `dist/` |

## Add a portfolio project

1. Put the original in `media-raw/`, for example `ramen-pour.mov`. Vertical 9:16 for reels, 4:5 for photos.
2. Run `npm run media`. A video gets a compressed version and a still frame. It plays only when a visitor clicks it.
3. Add or edit a file in `src/content/projects/`:

```json
{
  "title": "Ramen pour",
  "category": "Food preparation",
  "type": "video",
  "order": 1,
  "video": "ramen-pour",
  "image": "../../assets/portfolio/ramen-pour.jpg",
  "alt": "Broth being poured over noodles",
  "published": "2027-01-15",
  "description": "Close-up of tonkotsu broth poured at the pass."
}
```

For a photo, use `"type": "photo"` and leave out `video`. `published` and `description` are optional; together they make a video eligible for Google video results.

Add `"city": "hamilton"` to show a project first on that city's page. With five or more videos from a city, its heading becomes "Filmed in …". Only tag work that was really filmed there.

## Add or edit a city page

Every city is an entry in `src/data/cities.ts`. Add one and its page, footer link, sitemap entry and structured data are created on the next build. Write new text for each city: search engines demote pages that only swap the name.

## Add testimonials and Google reviews

Edit `src/data/reviews.ts`. Use real reviews only, word for word. The section stays off the live site until there is at least one, or a Google rating.

Steps to take outside the website are in `docs/local-seo.md`.

## Hero video

Save a montage of up to 20 seconds as `media-raw/hero.mp4` (or `.mov`) and run `npm run media`. It appears behind the headline automatically.

## Change wording, prices and FAQs

Everything is in `src/data/site.ts`. An FAQ answer of `null` shows a neutral "ask us" line until you write the policy.

## Connect the form, analytics and domain

Copy `.env.example` to `.env`, fill it in and rebuild. On a web host, set the same names as environment variables. Contact form emails: see `docs/contact-form-setup.md`. Host on Vercel (settings in `vercel.json`).

## Analytics events

| Event | Details sent |
| --- | --- |
| `select_package` | `package`, `source` (`packages` or `form`) |
| `video_start`, `video_progress`, `video_complete` | `video_title`, `video_category`, `video_percent` |
| `generate_lead` | `package`. Sent only after the form service accepts the inquiry |
| `cta_click` | `label` |

With Tag Manager, create a Custom Event trigger for each name. With Google Analytics alone, they arrive without extra setup.
