# Quick Notes

A small notes app built using Node.js and Express. It allows users to add, view and delete notes using JavaScript fetch() without reloading the page.

**Live app:** https://workora-quick-notes.onrender.com

**GitHub Repository:** https://github.com/vaibhavjadhav2006/workora-quick-notes

**Built for:** Workora Full Stack Development, Task 1 (Quick Note Application)

## What it does

- Add a note of up to 500 characters.
- View all notes, newest first.
- Delete notes.
- Display clear error messages.
- Responsive design for phones and laptops.

## Start it on your computer

1. Install Node.js 22 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## API

| Method | Address | What it does |
|---|---|---|
| GET | /api/notes | Fetches all notes |
| POST | /api/notes | Adds a new note |
| DELETE | /api/notes/:id | Deletes a note |

## How I checked it

- Ran `npm run check` and all 11 API checks passed.
- Tested adding and deleting notes on the deployed live website.
- Checked the responsive layout on mobile.

## What this project taught me

I learned how to build a full-stack application using Node.js, Express and JavaScript. I learned how to create REST APIs, store notes in a JSON file and use fetch() to communicate with the backend. Deploying the project on Render helped me understand how to make a web application live.
