# How to add a blog post — no code needed

Your blog lives in the `content/blog/` folder. **One post = one file**
in that folder. You never open the shop's code files to write a post.

## To add a post

1. **Copy this block** into a new file in `content/blog/`:

   ---
   title: "My post title"
   date: 2026-12-06
   image: "/images/my-photo.jpg"
   alt: "what the photo shows"
   ---

   Write your post here. A blank line starts a new paragraph.

2. **Name the file** with simple words and dashes, ending in `.md`:
   `my-new-fish-tips.md`. That name becomes the web address:
   `yoursite.com/blog/my-new-fish-tips` (no spaces, no capital letters).

3. **Add the photo** (optional): put the picture in `public/images/`
   and write its path in the `image:` line, e.g.
   `image: "/images/my-photo.jpg"`. The `alt:` line describes the
   picture in words — write what a person who cannot see it would
   want to know. No photo? Leave the line out.

4. **Rebuild the site** so the post appears:

   - On your own computer: `npm run dev` shows it straight away
     while you write; save the file and the page refreshes itself.
   - On the live site: `npm run build`, then put the new build online
     the same way you normally publish (see `project.md`).

That's it. The post automatically shows on the blog page (`/blog`),
newest first, and the **newest 3 posts** also appear on the home page.

## The top lines, explained

| Line | What to write |
| --- | --- |
| `title:` | The post's heading. Keep it short. |
| `date:` | The date, as `YYYY-MM-DD` (e.g. `2026-12-06`). Posts are sorted newest first by this date. |
| `image:` | Photo path, e.g. `"/images/my-photo.jpg"`. Optional. |
| `alt:` | Words describing the photo (for blind visitors and search engines). |
| `summary:` | Optional. The short text shown under the title on cards. If you leave it out, the first paragraph is used. |

## Writing tips (simple formatting)

- Blank line between paragraphs.
- `## Bigger heading` and `### Smaller heading` for headings inside the post.
- `**bold words**` for bold.
- `- one item` then `- next item` for a list. Numbered list: `1. first`.
- `[click here](https://example.com)` for a link.
- Don't use the `#` heading — the title at the top is already the
  biggest heading.

## Good to know

- **To edit a post:** change its file and rebuild. **To remove one:**
  delete its file and rebuild.
- A file missing a title, a date or any text is skipped (the build
  prints a warning naming the file) — the rest of the site still works.
- Two files with the same name in the folder can't happen (same
  folder), so pick a unique file name for each post.
