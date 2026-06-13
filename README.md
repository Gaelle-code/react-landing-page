# BookExplorer Landing Page

A simple React landing page for a student project. BookExplorer shows a clean homepage with sections for navigation, a hero message, features, about information, and footer links.

## What this app does

- Shows a clear landing page with information about BookExplorer
- Uses React functional components and basic CSS
- Uses a simple responsive layout with Flexbox and media queries
- Is easy to explain as a beginner React project

## Tech stack

- React
- Vite
- JavaScript
- CSS

## Installation

1. Open a terminal in the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```

## Run locally

Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal, usually `http://localhost:5173`.

## Build for production

Create a production build:

```bash
npm run build
```

This generates the `dist/` folder for deployment.

## Deployment on Vercel

To deploy on Vercel:

1. Log in to [Vercel](https://vercel.com).
2. Create a new project and connect it to this GitHub repository.
3. Set the build command to:
   ```bash
   npm run build
   ```
4. Set the output directory to:
   ```bash
   dist
   ```

If you use the default Vite settings, Vercel usually detects this automatically.

## Features

- Simple navbar with Home, Features, About, and Contact links
- Hero section with a student-friendly book discovery message
- Feature cards for Search Books, Save Favorites, and Responsive Design
- About section explaining the app purpose
- Footer with copyright notice and social link placeholders

## Project structure

```
src/
  App.jsx
  App.css
  index.css
  main.jsx
  components/
    Navbar.jsx
    Hero.jsx
    Features.jsx
    About.jsx
    Footer.jsx
```

## Notes

- The app is designed for learning and presentation.
- No external UI libraries or advanced React patterns are used.
