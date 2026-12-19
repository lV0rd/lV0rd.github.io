# Tin | Roblox Developer Portfolio

Live at **https://lv0rd.github.io**

Plain HTML/CSS/JS: no build step and nothing to install. GitHub Pages serves it as is.

## Editing

**Everything is in [`config.js`](config.js).** Open it, change things, save, push. The site updates in about a minute.

| I want to… | Do this in `config.js` |
|---|---|
| Change my name, tagline or intro | Edit `name`, `tagline`, `intro` at the top |
| Change colours | Edit `theme` (`accent` is the main colour) |
| Turn off the moving dots | `theme: { particles: false }` |
| Add a game | Copy a block in the `projects` section's `items`, change it, add a picture to `assets/images/projects/` |
| Make a game big and full-width | Add `featured: true` to it |
| Add a video | Put the `.mp4` in `assets/videos/` and add `{ title, description, src }` to the `showcase` items, or use `{ title, description, youtube: "https://youtu.be/..." }` |
| Add a review | Put the screenshot in `assets/images/reviews/` and add `{ src, alt }` to the `reviews` items |
| Add a social link | Add `{ name, url, icon }` to `socials` |
| Reorder sections | Move a section block up or down in `sections` |
| Hide a section | Add `hidden: true` to it |
| Add a new section | Add a block with an `id`, `nav`, `title` and a `type` (`text`, `projects`, `videos`, `list`, `images`, `contact`) |

If you break something (usually a missing comma or quote), the page shows a red box saying so. Press F12 and look at the Console to see which line.

## Previewing on your PC

Double-click `index.html`. It works straight from the folder.

## Tips

- GitHub warns about files over 50 MB and refuses files over 100 MB. For long clips, upload to YouTube and use `youtube:` instead of `src:`. That also makes the page load faster.
- Keep pictures under ~500 KB (export as `.jpg` or `.webp` for photos/screenshots).
