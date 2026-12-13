# ViewPrep

AI-powered interview preparation platform for practicing interviews and improving through feedback.

## Getting Started

No installation or build step is required to use the current prototype.

### Run the app with VS Code

1. Clone or download the ViewPrep repository.
2. Open the ViewPrep folder in VS Code.
3. Open `index.html`.
4. Run `open index.html` from the repository's terminal.

```bash
cd ViewPrep
open index.html
```

The sign-in page will open in your default browser. Use the navigation links to move between:

- Sign in
- Dashboard
- Practice
- Feedback

### Alternative: run with a local server

This is useful if a browser restricts certain features for locally opened files:

```bash
cd ViewPrep
npm start
```

Then visit `http://127.0.0.1:4173` in a browser.

## Project Structure

```text
ViewPrep/
├── index.html          # Sign-in page
├── pages/              # Dashboard, practice, and feedback pages
├── scripts/            # Page-specific JavaScript
├── styles/             # Shared CSS
├── supabase/           # Supabase configuration
└── test-connection.js  # Database connection demo
```

## Verify JavaScript

```bash
npm run check
```

## Current Prototype Behavior

- The sign-in form moves to the dashboard.
- The practice answer is temporarily stored in the browser with `sessionStorage`.
- The answer is available to the feedback and dashboard pages for the same browser session.
- The prototype does not currently save sign-in credentials or practice answers to a database.