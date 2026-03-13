# NuxGame Todo App

A simple Todo application built with Nuxt 4, Vue 3, and Pinia. Users can authenticate using their username and phone number, manage todo tasks with filtering and search, and mark tasks as favorites.

## Features

- 🔐 Authentication via username & phone number
- ✅ Todo list with complete/uncomplete toggle
- ⭐ Favorites system (persisted in localStorage)
- 🔍 Search and filter by status, user ID
- 💀 Skeleton loading states
- 🛡️ Route protection via middleware

## Tech Stack

- Nuxt 4
- Vue 3 (Composition API)
- Pinia
- SCSS (BEM methodology)
- JSONPlaceholder API

## Setup

Make sure to install dependencies:
```bash
npm install
```

## Development Server

Start the development server on `http://localhost:3000`:
```bash
npm run dev
```

## Production

Build the application for production:
```bash
npm run build
```

Locally preview production build:
```bash
npm run preview
```