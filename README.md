# 📋 Kanban Task Manager

A clean, Trello-style **Kanban board** for organizing tasks across three stages, with everything saved right in your browser.

Built as part of my practice in the **Route Academy Full-Stack Diploma**.

🔗 **Live Demo:** https://task-manager-ts-lemon.vercel.app/

---

## 🎯 Features

* 🗂️ **Three-stage workflow:** To Do, In Progress and Completed
* ➕ Add, ✏️ edit and 🗑️ delete tasks from a modal form
* 🔄 Move tasks forward, or send them back, with one click
* 🚩 **Priority badges:** Low, Medium and High
* 📅 **Due dates** with an ⚠️ overdue indicator
* ⏱️ Relative timestamps like "Just now" and "5m ago"
* ✅ **Form validation:** title length and no past due dates
* 🔢 Live character counter for descriptions (500 max)
* 🏷️ Auto-numbered tasks (#001, #002, ...)
* 💾 **Persistent data** with `localStorage`, so tasks survive a refresh
* 📱 **Responsive layout** from mobile to desktop
* 🔔 Success notification when a task is added

---

## 🛠️ Built With

* 🟦 **TypeScript** for typed, safer logic
* 🎨 **Tailwind CSS** for styling and responsive design
* 🌐 **HTML5** for the page structure
* ⭐ **Font Awesome** for icons

---

## ⚙️ How It Works

1. Each column keeps its cards in its own container.
2. Clicking **Start**, **Complete** or **To Do** removes the card from its current column and rebuilds it in the new one.
3. Every change is saved to `localStorage`, and the board is restored when the page loads.
4. Task numbers are re-sorted and renumbered after every change, so there are never gaps.

---

## 📁 Project Structure

```
📦 project
 ┣ 📂 src
 ┃ ┣ 📜 index.html      → Page structure and task modal
 ┃ ┣ 📜 index.ts        → App logic (TypeScript)
 ┃ ┗ 📂 css             → Tailwind output and Font Awesome
 ┣ 📂 lib/js            → Compiled JavaScript
 ┣ 📂 assets            → Icons and images
 ┗ 📜 README.md
```

---

## 🚀 Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Compile the TypeScript
   ```bash
   npx tsc
   ```
4. Open `src/index.html` with a local server (such as VS Code **Live Server**)

---

## 📚 What I Practiced

* 🧩 Writing typed code with TypeScript
* 🖱️ Handling events and manipulating the DOM
* 🧪 Validating forms and showing clear error messages
* 💾 Saving and restoring data with `localStorage`
* 📐 Building responsive layouts with Tailwind CSS
* ♻️ Creating reusable card templates
