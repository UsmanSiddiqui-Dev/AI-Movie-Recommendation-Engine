# CINEIQ — AI Movie Recommendation Engine

**CINEIQ** is a full-stack AI-powered movie recommendation system that delivers personalized film suggestions using **content-based filtering** and **cosine similarity**. It combines a React frontend, Node.js/Express API, MongoDB database, and a Django-hosted ML model into a cohesive multi-service architecture.

---

## Key Features

- **Content-Based Filtering** — Recommends movies based on metadata similarity (genres, cast, keywords, overview)
- **Cosine Similarity Engine** — Vectorized comparison of movie feature profiles using Scikit-learn
- **Full-Stack Architecture** — Decoupled React frontend, Express REST API, Django ML service, and MongoDB
- **Real-Time Search** — Users type a movie name and get instant AI-ranked recommendations
- **Clean Card UI** — Movie results displayed with title, tagline, release date, and runtime

---

## Architecture

```
┌──────────────────────────┐
│     React Frontend        │
│  • Movie search input     │
│  • Recommendation cards   │
│  • Project details page   │
└────────────┬─────────────┘
             │ GET /api/movies/:name
             ▼
┌──────────────────────────┐
│   Express / Node.js API   │
│  • REST endpoints         │
│  • MongoDB queries        │
└────────────┬─────────────┘
             │ Forwards movie ID
             ▼
┌──────────────────────────┐
│     Django ML Service     │
│  • CountVectorizer        │
│  • Cosine Similarity      │
│  • Returns similar IDs    │
└────────────┬─────────────┘
             ▼
┌──────────────────────────┐
│        MongoDB            │
│  • Movie titles/metadata  │
│  • Genres, cast, overview │
└──────────────────────────┘
```

---

## How It Works

1. **User Input** — User enters a movie name in the search bar
2. **API Call** — React sends a request to the Express server
3. **DB Lookup** — Express fetches the movie record from MongoDB
4. **ML Scoring** — Django runs cosine similarity across all movies using CountVectorizer-encoded metadata
5. **Ranked Results** — Top similar movies are returned and displayed as cards

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React-Bootstrap, React Router, Axios |
| API Server | Node.js, Express |
| ML Service | Python, Django, Scikit-learn, NLTK, Pandas |
| Database | MongoDB, Mongoose |
| Deployment | Vercel / Render |

---

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- MongoDB (local or Atlas)

### Install Dependencies

```bash
# Backend
cd Backend && npm install

# Frontend
cd frontend && npm install

# ML Service
cd Movie_Python && pip install -r requirements.txt
```

### Run All Services

```bash
# MongoDB
mongod

# Express backend (port 3050)
cd Backend && npm start

# React frontend (port 3000)
cd frontend && npm start

# Django ML service (port 8000)
cd Movie_Python && python manage.py runserver
```

Then open [http://localhost:3000](http://localhost:3000) and search for any movie.

---

## Example

Search: **"Inception"**

| Recommended Movie | Release Date | Runtime |
|---|---|---|
| The Dark Knight | 2008-07-18 | 152 min |
| Interstellar | 2014-11-07 | 169 min |
| The Prestige | 2006-10-20 | 130 min |
