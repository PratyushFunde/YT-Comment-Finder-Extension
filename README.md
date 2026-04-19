# YouTube Comment Scraper & Search Extension

A Chrome extension that allows you to **extract, stream, search, and analyze YouTube comments in real time** while browsing videos on YouTube.

Built for developers, researchers, and users who want better insight into comment discussions on videos.

---

## 🚀 Features

### 📥 Live Comment Extraction
- Automatically scrapes comments from YouTube videos
- Streams comments as they load (not just initial page load)
- Supports infinite scroll loading

### 🔎 Smart Search
- Search comments using keywords
- Filter comments containing query text
- Prioritize relevant discussions

### 📊 Like-Based Sorting
- Extracts like counts for comments
- Converts shorthand (K, M) into numeric values
- Enables ranking of most relevant comments

### ⚡ Real-Time Scanning Controls
- Start scanning comments
- Pause scanning anytime
- Resume scanning without losing progress
- Stop scanning completely

### 🎯 Click-to-Navigate
- Click a comment in the extension UI
- Automatically scrolls to that exact comment on YouTube

---

## 🧠 How It Works

The extension runs a **content script** on YouTube pages and:

1. Scrolls to the comment section
2. Continuously loads new comments via infinite scroll
3. Expands reply threads automatically
4. Extracts structured comment data from DOM
5. Sends batches of comments to the extension UI via messaging

Works directly on:
- :contentReference[oaicite:0]{index=0} watch pages

---

## 🏗️ Tech Stack

- TypeScript
- React (UI popup)
- Zustand (state management)
- Chrome Extension Manifest V3
- DOM-based scraping logic

---

---

## ⚙️ Permissions Used

- `activeTab` – to interact with the current YouTube tab
- `scripting` – to inject content scripts
- `youtube.com/*` – to access video pages

---

## ▶️ How to Use

1. Open a YouTube video
2. Click the extension icon
3. Press **Start Scan**
4. Comments will start streaming in real time
5. Use search bar to filter comments
6. Click any comment to scroll to it on the page

---

## ⏯️ Controls

- **Search** → Starts scraping + filtering comments
- **Pause** → Temporarily stops scanning
- **Resume** → Continues scanning from where it stopped
- **Stop** → Ends scanning session

---

## 🔍 Example Use Cases

- Find solutions to errors in comments
- Extract most helpful replies
- Analyze sentiment in video discussions
- Search FAQs in comment sections
- Track discussion trends on videos

---

## ⚠️ Notes

- Works only on YouTube watch pages
- Some comments may load dynamically based on scroll
- Reply extraction depends on YouTube UI structure (may change over time)

---

## 🛠️ Future Improvements

- Deep threaded reply tree visualization
- Sentiment analysis of comments
- AI-based summarization of discussions
- Export comments to CSV/JSON
- Real-time mutation observer streaming (no polling)

---

