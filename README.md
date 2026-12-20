# Kanban Task Manager

A responsive Kanban board web application built with **TypeScript**, **Tailwind CSS**, and **LocalStorage**. Inspired by the [Task Manager TS](https://task-manager-ts-lemon.vercel.app/) template.

## Features

* **3-Column Kanban Workflow:** Organize tasks across **To Do**, **In Progress**, and **Completed** columns.
* **Persistent State:** All tasks and card numbering are saved automatically in `localStorage`.
* **Full Task Management:** Create, edit (via a shared modal), delete, and move tasks between columns with `Start`, `Complete`, and `To Do` actions.
* **Priority & Status Badges:** Visual badges for `LOW`, `MEDIUM`, and `HIGH PRIORITY`, plus automatic `OVERDUE` and `DONE` indicators.
* **Validation & Feedback:** Form validation for task title and due date, live description word counter, relative timestamps, and toast-style notifications.
* **Responsive Design:** Adapts cleanly to mobile, tablet, and desktop screens with Tailwind CSS.

## Tech Stack

* **TypeScript**
* **Tailwind CSS**
* **HTML5**
* **Font Awesome**
* **LocalStorage API**

## Project Structure

```text
├── assets/
│   └── vite-svgrepo.svg
├── lib/
│   └── js/
│       └── index.js
├── src/
│   ├── css/
│   │   ├── all.min.css
│   │   ├── input.css
│   │   └── output.css
│   ├── ts/
│   │   └── index.ts
│   ├── webfonts/
│   └── index.html
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd <your-repo-folder>
   ```
2. **Install dependencies (optional, only needed if rebuilding):**

   ```bash
   npm install
   ```
3. **Run the app:** Open `src/index.html` in your browser (or use the VS Code **Live Server** extension).

## Credits

* Design template inspiration: [Task Manager TS](https://task-manager-ts-lemon.vercel.app/)