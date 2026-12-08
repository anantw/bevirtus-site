# Writing and publishing a piece

Each story or essay is one Markdown file. You can do everything in the browser on github.com, from your Mac or your iPhone.

## Publish a new piece

1. Open `_templates/new-piece.md` on github.com and copy all of it.
2. Go to `_stories/` (for a story) or `_essays/` (for an essay) and choose **Add file › Create new file**.
3. Name the file with the web address you want, in lower case with hyphens, ending in `.md`:
   `what-the-stoics-meant-by-control.md` becomes `bevirtus.org/essays/what-the-stoics-meant-by-control/`.
4. Paste the template and fill it in. The top part, between the `---` lines, is the header. The piece itself goes below it.
5. Add the picture: open `assets/img/pieces/`, choose **Add file › Upload files**, and upload a 4:3 JPG (about 1536 × 1152, under 300 KB). Put its path in `image:`.
6. Choose **Commit changes**. The site updates in about a minute.

## The header, field by field

| Field | What to put |
|---|---|
| `title` | The title, sentence case. |
| `hook` | One sentence under the title. Also used on cards and in link previews. |
| `date` | Publication date, `YYYY-MM-DD`. The newest piece is shown on Home. |
| `updated` | Add only when you change a published piece. |
| `image`, `image_alt` | The picture and a few plain words describing it. |
| `philosophers`, `themes` | One or more each, in square brackets. Themes come from `_data/themes.yml`. |
| `start`, `start_note` | Optional. Puts the piece on the Start here page at that position (1 to 5). |
| `idea` | The short quote the piece rests on, with author, work, section and translator. |
| `today` | A few plain paragraphs: what the idea means now. |
| `try` | One small action for today. |
| `published: false` | Hides a piece from the live site (a draft). |

## Checks before you publish

- The quote is from George Long or a BeVirtus translation, with the right section number, copied from the full text and not from a quote website.
- No health or outcome claims ("cures anxiety", "reduces stress").
- The hook is one sentence.
- The file name is final. Changing it later breaks every link to the piece.
- You wrote it yourself. One strong piece a week does more than many thin ones.

## The sample story

`_stories/the-emperors-bad-morning.md` is a sample that shows the layout. It has `published: false`, so it is hidden. Rewrite it in your own words, or delete it, before you change that line to `published: true`.
