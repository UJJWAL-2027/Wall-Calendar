# Interactive Wall Calendar

A premium, interactive wall calendar built with React, Vite, and Tailwind CSS. The interface is specifically designed to emulate the physical aesthetic of a premium wall calendar with a modern, digital-first feature set.

## Live Demo
Check out the live deployment on GitHub Pages:
[View Live Demo](https://ujjwal-2027.github.io/Wall-Calendar/)

## Features
- **Cinematic UI/UX**: Includes a breathing hero image animation, elastic "pill-shaped" range selections, and a digital spiral binding to mirror physical calendars.
- **Scroll-Free Promise**: Smartly constrained height and proportion-based CSS (`aspect-square`) ensures the whole calendar fits smoothly within a single screen on any laptop.
- **Range Selection**: Click and drag smoothly across dates to select a range.
- **Persistent Notes**: Save notes directly associated with customized date ranges, persisted via `localStorage`.
- **Dynamic Theming**: Features a built-in Dark Mode that updates the layout, notes aesthetic, and calendar grid contrast flawlessly.
- **Holiday Indicators**: Hovering over dates marked with a red dot reveals dynamically placed tooltips showing the current US holiday.

## Architecture & Technology Choices

- **React & Vite**: Chosen for blazingly fast Hot Module Replacement (HMR) during dev and an optimized production build.
- **Tailwind CSS**: Allowed for rapid iteration on the heavily stylized "wall calendar" aesthetic (custom `clip-path` hero shapes, ruled paper backgrounds, glassmorphic button clusters).
- **Framer Motion**: Enables the "Premium Feel." Specifically, the `layout` and `layoutId` props are used to naturally morph the blue highlight pills between different grid cell constraints smoothly.
- **date-fns**: Selected over moment.js for minimal bundle sizing and pure functional approaches to date mathematics.
- **clsx & tailwind-merge**: Used heavily in the `DayCell` and grid logic to conditionally handle dozens of styling states (selected, partial range, preview range, holiday, dark mode, etc.) without string-concatenation conflicts.

## How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/UJJWAL-2027/Wall-Calendar.git
   cd Wall-Calendar
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the app:**
   Open your browser and navigate to the local URL provided in the terminal (usually `http://localhost:5173`).

## Build for Production
To generate a production-ready build:
```bash
npm run build
```
This will compile the application into the `dist` folder.
