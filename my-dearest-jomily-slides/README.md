# Made for You — romantic birthday website (v2)

This is an original, editable slide-based romantic birthday website template. It includes replaceable photo slots, a birthday letter, and small interactive features.

## Files
- `index.html` — page content and sections
- `style.css` — layout, colors, typography, responsive design
- `script.js` — settings, interactions, quiz, wish animation, music
- `assets/` — placeholder images that you can replace with your own

## Run it
Unzip the folder and open `index.html` in your browser. For a smoother editing workflow, open the folder in VS Code and use the Live Server extension.

## Customize in the website
Click the gear icon (⚙) and edit:
- Her name, headline and intro
- Birthday greeting and long birthday letter
- Closing message
- Three reasons list and a quiz question/choices
- Slide navigation with arrows, dots, and top navigation
- Accent color
- Photo previews and optional music

Text settings are saved in localStorage in the browser where you edit them.

## Replace photos permanently (important)
The photo picker in Settings previews images on your current browser session. It does not upload the photos to Vercel or make them visible to other visitors.

To publish your real photos for everyone:
1. Put your chosen image files in the `assets` folder. Example: `assets/us-at-the-beach.jpg`.
2. Open `index.html`.
3. Find the image you want to replace and change its `src`:
   - Hero: `assets/hero-placeholder.svg`
   - Memory 1: `assets/photo-1-placeholder.svg`
   - Memory 2: `assets/photo-2-placeholder.svg`
   - Memory 3: `assets/photo-3-placeholder.svg`
4. Replace each path with your image path, e.g. `assets/us-at-the-beach.jpg`.
5. Save, test, and redeploy to Vercel.

Use JPG, PNG, or WebP images. Keep filenames simple (letters, numbers, hyphens). For faster loading, resize very large photos before uploading.

## Birthday message
The birthday section's button opens a long letter in a modal. Edit the letter through Settings or edit the `letter` value near the top of `script.js`. Use blank lines to separate paragraphs.

## Background music
The Settings file picker previews music only in the current browser session. To publish it, add an audio file you have permission to use to `assets/`, then edit the `<audio id="music" loop></audio>` element in `index.html` to:
`<audio id="music" src="assets/your-song.mp3" loop></audio>`

Browsers generally block autoplay. The visitor must tap the music button to start it.

## Deploy
1. Upload the project folder contents to a GitHub repository.
2. Import the repository at Vercel → Add New → Project.
3. Choose the **Other** framework preset. No build command is needed.
4. Deploy.

## Privacy and sharing
This is a static website. There is no database and no photo upload server. Do not put private or sensitive photos on a public site unless the person in the photos is comfortable with that. Anyone with the website link can view the published photos and message.

## Slide navigation
The main experience is now split into five screens: Home, Memories, Birthday, Little Things, and Closing. Use the bottom arrows/dots or the top navigation to move between slides.
