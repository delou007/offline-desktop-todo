# Offline Desktop To-Do

A lightweight, local-only task manager built with Python and HTML — no cloud sync, no account, no internet required. Everything lives in a single JSON file on your own machine.

![App screenshot](screenshot.png)

## Why I built this

I wanted a dead-simple task tracker for my daily work flow — jotting down tasks from my boss, emails, and my own notes, picking a few as "today's priorities," and keeping a lightweight record of completed work I could point back to later. Tools like Asana or Trello felt like overkill for that: too much setup, too many features I'd never touch, and my data living on someone else's server for a personal to-do list. This does exactly what I need and nothing else, fully offline.

*Backend logic (Python) and the core app behavior were written by hand. UI styling and layout (HTML/CSS/JS wiring) were built with AI assistance.*

## Features

- Add tasks with a priority level (High / Medium / Low)
- Mark tasks as "daily" so they show up in a focused Daily view, separate from your full backlog
- Check tasks off — completed tasks move into an archive view with a timestamp
- A visual effects toggle, for lower-powered machines where the glass-style UI runs better turned off
- Everything is saved to a local `todos.json` file — nothing leaves your computer

## How to run it

**Requirements:** Python 3, and the [`pywebview`](https://pywebview.flowrl.com/) package.

1. **Clone or download this repository.**

2. **Create and activate a virtual environment:** On Linux/Mac:
    ```
    python -m venv .venv
    source .venv/bin/activate
    ```

On Windows:
    ```
    python -m venv .venv
    .venv\Scripts\activate
    ```
    
3. **Install the dependency:**
   ```
   pip install pywebview
   ```

4. **Make sure `todos.json` exists** in the project folder. If it isn't there already, create it yourself with this content:
   ```json
   []
   ```

5. **Run the app:**
   ```
   python app.py
   ```

A native window should open with the app running. All your tasks are saved to `todos.json` in the same folder — back that file up if you want to keep your history safe.

## Project structure

```
.
├── app.py        # Backend — task logic, persistence, opens the window
├── index.html      # App layout
├── styles.css      # Styling (glassmorphism UI + lightweight fallback mode)
├── script.js       # Bridges the frontend to the Python backend
└── todos.json       # Your task data (created on first run if missing)
```

## Notes

- **Linux users:** if the interface feels sluggish, click the lightning-bolt icon in the top bar to switch to a lightweight, blur-free version of the UI.
- This is a v1 — basic add/complete/priority/daily functionality is in place, with more features planned.
