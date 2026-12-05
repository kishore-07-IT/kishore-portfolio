# Kishore — Personal Portfolio Website

A personal developer portfolio built with HTML, CSS, and JavaScript on the frontend, backed by a Flask and SQLite server that persists contact form messages.

## Features
- **Interactive Landing Page:** Hero section with portrait frame, typewriter role animation, background particle canvas, scroll progress bar, and light/dark theme toggle.
- **Projects Showcase:** Highlights featured work including Stepworth Consultancy, Nutrilink AI, and Hackathon Portal.
- **Contact Backend:** Submits messages from the contact form to `/api/contact` and stores them in a local SQLite database (`portfolio.db`).

## Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript, Font Awesome
- **Backend:** Python, Flask
- **Database:** SQLite (`sqlite3`)

## Project Structure
```text
├── app.py
├── templates/
│   └── index.html
└── static/
    ├── style.css
    ├── script.js
    └── profile.jpg
