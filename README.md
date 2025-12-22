# Medical Journal Library Frontend (React)

This project is a **Single Page Application (SPA)** built with **React
18** to visualize and search medical journal reviews provided by the
iSeek backend team.

The application consumes a mock API generated from
`journal_reviews_fixed.json` and allows users to browse, search, and
explore medical journal reviews by topic.

---

## 📌 Features

- 📄 Display a list of medical journal reviews
- 🔗 Review titles are clickable and open the original article URL
- 🔍 Topic-based search with auto-suggestions
- 🎨 Color-coded date display and search box (`#962d91`)
- 📱 Responsive layout (desktop, tablet, mobile)
- ⬇️ Infinite scrolling (initially loads 10 reviews, loads more on
  scroll)

---

## 🛠 Tech Stack

- React 18
- HTML5
- CSS3
- json-server (mock REST API)

---

## 🚀 Getting Started

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Start the mock API

```bash
npm run server
```

API available at:

    http://localhost:3001/reviews

### 3️⃣ Start the React application

```bash
npm run dev
```

App runs at:

    http://localhost:5173

---

## 🔍 Search Functionality

- Type a **Topic name** in the search box
- Auto-suggestions appear in blue
- Clicking a topic filters the review list

Example API:

```http
GET /reviews?topic=Cardiovascular Health
```

---

## ⬇️ Infinite Scroll

- Loads 10 reviews initially
- Automatically fetches more on scroll

```http
GET /reviews?_page=2&_limit=10
```
