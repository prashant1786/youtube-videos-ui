# YouTube Videos Listing UI

A React + Vite application that fetches and displays YouTube-style videos using the FreeAPI Videos endpoint. The UI is designed to mimic a clean video browsing experience similar to YouTube.

---

## Overview

This project is part of the **Web Dev Cohort 2026** assignment:  
**FreeAPI YouTube Videos Listing UI**

It fetches video data from the API and displays it in a responsive grid layout with pagination support.

Users can:

- Browse videos in a grid layout
- Navigate between pages (Next / Prev)
- View video details like thumbnail, title, channel name, and views
- Experience loading and error states

---

## Features

- Fetches videos from FreeAPI YouTube endpoint
- Responsive grid layout (mobile + desktop)
- Pagination (Next / Prev pages)
- Disabled Next button when no more data
- Loading state UI
- Error handling with retry option
- Clean YouTube-style card design

---

## Tech Stack

- React
- Vite
- JavaScript (JSX)
- Tailwind CSS
- FreeAPI YouTube Videos API

---

## API Used

```

GET [https://api.freeapi.app/api/v1/public/youtube/videos](https://api.freeapi.app/api/v1/public/youtube/videos)

```

### Query Params

- `page` → page number
- `limit` → number of videos per page (12 used)

---

## Project Structure

```

youtube-videos-ui/
│
├── src/
│   ├── components/
│   │   └── VideoCard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md

```

---

## App Flow

1. App loads and fetches videos from API
2. Videos are stored in state
3. Videos are displayed in a grid
4. User can:
   - Click **Next** → loads next page
   - Click **Prev** → goes to previous page
5. If API returns less than 12 videos → Next button disables

---

## Pagination Logic

- Page starts from `1`
- Next button increments page
- Prev button decreases page (min 1)
- If no more videos → Next button disabled

---

## Key Features Implementation

### Video Fetching

- Uses `fetch()` with `page` and `limit`
- Prevents caching using `cache: "no-store"`

### State Management

- `videos` → stores video list
- `page` → current page number
- `hasMore` → checks if next page exists
- `loading` → loading UI state
- `error` → error handling

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Run project

```bash
npm run dev
```

### Build project

```bash
npm run build
```
