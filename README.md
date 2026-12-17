# nextup.dev ✦

[🌐 **Live Demo — nextup.dev**](https://suprio-dev.github.io/nextup.dev/)

A clean, modern, and interactive Todo application built with **React** and **Vite** to make everyday task management simple, organized, and a little more fun. 🎉

## ✨ Features

### 📝 Task Management
- **Add Tasks** – Quickly add new tasks using the input field or by pressing Enter.
- **Edit Tasks** – Click the ✎ button on any task to load it into the input field and change its text.
- **Smart Action Button** – While editing, the "+ Add Task" button turns into a green "✔ Update" button, and switches back once you update or cancel.
- **Cancel Edit** – A cancel button appears only in edit mode, so you can back out of an edit without changing anything.
- **Mark as Complete** – Tick a task's checkbox to mark it as done, and untick to bring it back.
- **Delete Tasks** – Remove individual tasks you no longer need.
- **Clear All** – Wipe the entire list in one click (the button only appears when there are tasks).

### 📊 Progress Tracking
- **Completed & Pending Stats** – Two colour-coded cards show how many tasks are done and how many are still pending.
- **Animated Progress Bar** – A gradient progress bar fills up smoothly as you complete tasks, with a live percentage.
- **Celebration Mode** – Hit 100% and a celebration banner pops up with falling confetti and a dancing 🎉.

### 💾 Smart Behaviour
- **Persistent Storage** – Tasks are saved in `localStorage`, so they stay even after refreshing or closing the browser.
- **Live Character Counter** – A thin progress bar and counter show how much of the 80-character limit you've used.
- **Dynamic Task Count** – Shows the total number of tasks.
- **Input Validation** – Prevents adding empty or whitespace-only tasks.
- **Auto Focus** – The input field is focused automatically when the app loads and when you start editing a task.
- **Empty State** – A friendly message is shown when there are no tasks yet.

### 🎨 UI & Accessibility
- **Modern Dark Theme** – Clean, minimal interface with smooth hover and transition effects.
- **Developer-style Branding** – A `nextup.dev` header with a purple gradient `.dev` and a blinking terminal cursor.
- **Responsive Design** – Works nicely on desktop and mobile screens.
- **Accessible** – ARIA labels on buttons and checkboxes, live announcement for the celebration, and animations respect the user's "reduce motion" setting.

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React | UI and component-based architecture |
| JavaScript (ES6+) | App logic |
| CSS3 | Styling, gradients and animations |
| Vite | Fast development server and build tool |
| localStorage | Saving tasks in the browser |

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/suprio-dev/nextup.dev.git
   ```

2. Navigate to the project directory:

   ```bash
   cd nextup.dev
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown by Vite in your browser.

## 🧠 What I Learned

Building this project helped me practice core React concepts:

- **`useState`** – Managing the task list, input value, IDs and the edit mode.
- **`useEffect`** – Syncing tasks with `localStorage` and auto-focusing the input on load.
- **`useRef`** – Accessing the input element directly in the DOM.
- **Derived values** – Calculating completed count, pending count and progress percentage from existing state instead of storing them separately.
- **Conditional rendering** – Showing the Clear All button, Cancel Edit button, empty state and celebration banner only when needed.
- **Immutable updates** – Using `map`, `filter` and the spread operator to update state without mutating it.
- **Edit flow** – Tracking which task is being edited with an `isEdit` flag and reusing one form for both adding and updating.
- **CSS animations** – Keyframes for the progress shine, confetti, pop-in effects and the blinking cursor.