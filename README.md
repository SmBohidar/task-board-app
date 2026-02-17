# Task Board Application

A modern, responsive Task Board application built with React and TypeScript. Features a Kanban-style board with drag-and-drop functionality, task management, and persistent storage.

![Task Board](https://img.shields.io/badge/React-19.x-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-blue)

## Features

- **Kanban Board** - Organize tasks across To Do, In Progress, and Done columns
- **Drag & Drop** - Move tasks between columns with smooth animations
- **Task Management** - Create, edit, and delete tasks with priority levels
- **Priority System** - High, Medium, and Low priority with visual indicators
- **Tags Support** - Add custom tags to categorize tasks
- **Due Dates** - Set and track task deadlines
- **Dark/Light Theme** - Toggle between themes with persistent preference
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Data Persistence** - Tasks and preferences saved to localStorage
- **Static Login** - Simple authentication flow for demo purposes

## Tech Stack

- **React 19** - UI Framework
- **TypeScript 5** - Type Safety
- **Vite 7** - Build Tool & Dev Server
- **Tailwind CSS 4** - Styling
- **Shadcn/UI** - UI Components
- **Zustand** - State Management
- **React Router 7** - Client-side Routing
- **Lucide React** - Icons
- **Vitest** - Testing Framework

## Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher (or pnpm/yarn)

## Live Demo

Deployed Application: https://task-board-app-phi.vercel.app/

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SmBohidar/task-board-app.git
   cd task-board-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Login Credentials

Use the following demo credentials to log in:


 **Email** `intern@demo.com`
**Password**  `intern123`

> **Note:** These are hardcoded credentials for demonstration purposes. The login form shows placeholders to guide you.


## Available Scripts

 Command | Description

 `npm run dev`  -Start development server 
 `npm run build`  -Build for production 
 `npm run preview`  -Preview production build 
 `npm test`  -Run tests with Vitest 
 `npm run lint`  -Run ESLint 

## Testing

The project includes 20+ test cases across 4 test files:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run with coverage
npm test -- --coverage
```

### Test Coverage

- **authStore.test.ts** - Authentication flow tests
- **taskStore.test.ts** - Task CRUD operations
- **TaskCard.test.tsx** - Component rendering tests
- **validation.test.ts** - Form validation logic

## State Management

The app uses **Zustand** for state management with manual persistence:

### Stores

1. **authStore** - Manages authentication state
   - `isAuthenticated` - Login status
   - `rememberMe` - Persistence preference
   - Uses sessionStorage by default, localStorage when "Remember Me" is checked

2. **taskStore** - Manages task data
   - `tasks` - Array of all tasks
   - `addTask`, `updateTask`, `deleteTask`, `moveTask` - CRUD operations
   - Persists to localStorage

3. **themeStore** - Manages theme preference
   - `theme` - 'light' or 'dark'
   - Persists to localStorage

## Data Persistence

Data | Storage | Behavior 

Tasks | localStorage | Survives browser close 
Theme | localStorage | Survives browser close 
Auth (Remember Me) | localStorage | Survives browser close 
Auth (No Remember) | sessionStorage | Clears on tab close 

## Reset Board

The Reset Board option restores the application to its default demo state. 
This clears user-created tasks and reinitializes the board.

## Deployment

The application is deployed using Vercel.

Build configuration:
- Build Command: `npm run build`
- Output Directory: `dist`
- Routing handled via `vercel.json`