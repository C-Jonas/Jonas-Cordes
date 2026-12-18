# Jonas Cordes · Portfolio

Live site: https://c-jonas.github.io/Jonas-Cordes/

Built with [Astro](https://astro.build). Every change saved to the `main` branch
publishes the site again automatically, in about two minutes (see the **Actions** tab).

## Change text without installing anything

You can do everything below on github.com: open a file, click the pencil icon
(**Edit this file**), make the change, then click **Commit changes**.

### Your name, intro, email and current job

Edit [`src/data/site.json`](src/data/site.json). Keep the quotes and commas as they are;
only change the text between the quotes.

- `intro`: the sentence under "Hi, I'm Jonas."
- `about`: the text next to the portrait in the About section.
- `email`, `links`: shown in the footer.
- `currentWork`: the "Current work" section.
- `showPlaceholderNotes`: set to `false` once all draft text is replaced, to hide the yellow "Draft text" labels.

### A project

Each project is one folder in [`src/content/projects/`](src/content/projects/), holding
an `index.md` file and its pictures. In `index.md`:

- The part between the two `---` lines is the project's info: `title`, `category`
  (`current`, `personal` or `university`), `order` (1 is shown first), `year`, `summary`,
  the cover picture, and the three short lines `brief`, `tasks`, `result`.
- Below the second `---` is the full story. `## ` at the start of a line makes a heading.
- `coverFit: contain` shows the whole cover picture on white (good for renders and drawings); leave it out to fill the frame.
- `featured: true` puts the cover in the photo collage at the top of the home page (up to three projects).
- Set `placeholder: false` once the text is real. Set `hidden: true` to take a project offline.
- Text in `[square brackets]` is a placeholder or a guess. Replace it.

### Add a new project

1. Open an existing project folder, open its `index.md`, and copy everything in it.
2. Go back to `src/content/projects/`, click **Add file > Create new file**, and type a
   name like `my-new-project/index.md` (the part before `/` becomes the web address).
3. Paste, change the text, and commit.
4. Open the new folder, click **Add file > Upload files**, and upload the pictures.
   Use the same file names in `cover:` and `gallery:`.

### Pictures

- Use JPG or PNG, ideally under 2 MB and about 2000 pixels wide. The site makes
  smaller web versions automatically.
- iPhone HEIC photos must be converted to JPG first (on a Mac: open in Preview,
  **File > Export**, choose JPEG).
- Every picture needs a short description (`coverAlt`, `alt`) for people using screen readers.
  On the project page the `alt` text is also shown under the picture.
- `cover.jpg` is the project's cover (home page tile, top of the project page, "Next project" card).
  This matches the "Project data" folders in Drive, where one picture per project is called "cover".
- Every picture listed under `gallery:` is shown in the slideshow on the project page, in that
  order. The slideshow moves on by itself every 5 seconds, stops while the mouse is over it,
  and has arrows, dots and a pause button.

### Change the portrait

Replace `src/assets/portrait.jpg` with a new picture of the same name.

### Colours and fonts

All colours are at the top of [`src/styles/global.css`](src/styles/global.css).

## Work on your computer (optional)

Install [Node.js](https://nodejs.org) 24, then in this folder run `npm install` and
`npm run dev`, and open the address it prints.

### Videos and downloads

Put a project's videos and downloadable files (PDF, PowerPoint) in `public/media/<project folder name>/`, then list them in that project's `index.md`:

```yaml
videos:
  - file: walkthrough.mp4      # MP4 (H.264), keep it small: GitHub refuses files over 100 MB
    title: "Walk-through of the 3D model"
    poster: walkthrough.jpg    # optional still shown before the video plays
downloads:
  - file: poster.pdf
    label: "Project poster"
```

### German version

The whole site exists in English (`/`) and German (`/de/`). The DE / EN button in the top bar switches to the same page in the other language.

- Menus, buttons and other site words: `src/lib/i18n.ts`.
- Home page texts in German: `src/data/site.de.json` (English: `src/data/site.json`).
- A project's German text: `de.md` next to its `index.md`. The text under the `---` is the German page text. `captions`, `videoTitles` and `downloadLabels` are lists in the same order as `gallery`, `videos` and `downloads` in `index.md`. When you add a picture to `gallery`, add its German caption to `captions` at the same place. Any field left out shows the English text.
