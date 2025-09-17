# Portfolio

A responsive, accessible, single-page portfolio you can customize quickly.

## Features

- Light/dark theme with system preference and toggle
- Mobile-friendly navigation and layout
- Semantic sections: About, Projects, Skills, Experience, Contact
- Smooth in-page scrolling
- Simple, dependency-free stack (HTML/CSS/JS)

## Structure

```
/assets
  /css/styles.css
  /js/script.js
  /img/           # put your images here
index.html
```

## Customize

- Open `index.html` and replace:
  - Title, meta description
  - "Your Name", initials in the logo, and contact info
  - Project cards (title, description, tags, links)
  - Experience items
  - Form action (use your Formspree endpoint or backend)
- Update colors/spacing in `assets/css/styles.css` by editing CSS variables under `:root` and `.light`.
- Add your `assets/YourName_Resume.pdf` or change the resume link.

## Run locally

Any static server will work. Examples:

```bash
# Python 3
python3 -m http.server -d . 5173
# or
npx serve -l 5173 .
```

Then open `http://localhost:5173`.

## Deploy

- GitHub Pages: push this folder, enable Pages on the repository settings
- Netlify/Vercel: create a new project, set root to this directory
- Any static host: upload the files in this folder

## Accessibility notes

- Skip link provided
- Color contrast meets WCAG AA by default; verify after customizing colors
- Buttons and links have focus styles; forms use proper labels

