# ☕ Cafhop

**Cafhop** is a smart, aesthetic cafe finder web app for India's major cities. Answer **5 quick questions** about your city, vibe, budget, go-to order, and seating preference — and Cafhop matches you with the best-fit cafes, complete with a **match score**, **image gallery**, **brief & detailed reviews**, and **one-click Google Maps** navigation.

Built as a college web development project and designed to run seamlessly with zero build tools (ideal for **GitHub Pages**).

---

## ✨ Features

- **5-Question Recommendation Quiz**: Select your city, vibe/purpose, budget range, favorite food/drink, and preferred seating.
- **Weighted Matching Algorithm**: Ranks cafes in your chosen city using exact and compatible matches, displaying a percentage match score and exact reasons each cafe was picked.
- **8 Major Indian Cities**:
  - Mumbai
  - Delhi NCR
  - Bengaluru
  - Pune
  - Hyderabad
  - Jaipur
  - Chennai
  - Kolkata
- **Rich Cafe Profiles**:
  - Multi-image gallery with thumbnail switcher
  - Brief summary review & full multi-paragraph detailed review
  - Vibe tags, budget tier, rating, timings, Wi-Fi/outlet info
  - Direct **Open in Google Maps** button
  - Direct **View Photos on Google** button
- **Explore All Cafes**: Browse, search, and filter the full directory across all cities anytime.
- **Saved Favorites**: Bookmark cafes locally using `localStorage`.
- **Responsive Design**: Works smoothly on desktop, tablet, and mobile screens.

---

## 🗂️ Project Structure

```text
cafhop/
├── api/
│   ├── cafes.js                # Vercel Serverless Function (Google Places Text Search)
│   └── photo.js                # Vercel Serverless Function (cached Google Photos proxy)
├── index.html                  # Main application markup
├── css/
│   └── styles.css              # Styling, responsive layout, animations
├── js/
│   ├── data.js                 # Curated dataset of Indian cafes & quiz questions
│   ├── google-places.js        # Auto-detects Vercel proxy or optional browser key
│   └── app.js                  # Quiz logic, matching engine, modal & saved favorites
├── config.local.example.js     # Optional local config template (gitignored)
├── vercel.json                 # Vercel routing & photo CDN cache headers
├── .gitignore                  # Standard ignore rules
├── LICENSE                     # MIT License
└── README.md                   # Project documentation
```

---

## ▲ Deploy to Vercel (Recommended — Live Google Cafes for ALL Users!)

Vercel lets you safely store your `GOOGLE_MAPS_API_KEY` on the server so **every visitor gets live Google cafes, real Google Photos, ratings, reviews & Google Maps links** — without ever exposing your key in GitHub or in the browser!

1. Push this project to a GitHub repository named `cafhop`.
2. Go to [vercel.com/new](https://vercel.com/new) and import your `cafhop` repository.
3. Under **Environment Variables**, add:
   - **Name**: `GOOGLE_MAPS_API_KEY`
   - **Value**: *(your Google Cloud API key with **Places API (New)** enabled)*
4. Click **Deploy**!

Once deployed, `/api/cafes` and `/api/photo` automatically turn on **Google Live** mode for every user who visits your Vercel URL.

> **Tip:** In [Google Cloud Console](https://console.cloud.google.com/), set a **daily quota cap** and a **budget alert** on your key so it stays safely within the free tier.

---

## 🌐 Alternative: Deploy to GitHub Pages (Static Only)

1. Push this folder to a GitHub repository named `cafhop`.
2. Go to **Settings → Pages → Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
3. Your live site works out of the box with the **32 curated Indian cafes** (users can also optionally enter their own key via the **Google API** button).

---

## ℹ️ Live Google Places Mode (Optional)

Cafhop works **out of the box with zero API key** using the curated 32-cafe dataset — perfect for GitHub Pages demos and college presentations.

To pull **real-time cafes, Google Photos, ratings, and visitor reviews directly from Google**:

1. Open [Google Cloud Console](https://console.cloud.google.com/), create a project, and enable billing.
2. Enable **Maps JavaScript API** and **Places API (New)**.
3. Under **Credentials → Create API key**, create a key and **restrict it**:
   - **Application restrictions**: *Websites (HTTP referrers)* — add `http://localhost:8000/*` and `https://<your-username>.github.io/*`.
   - **API restrictions**: *Maps JavaScript API* and *Places API (New)*.
4. Connect your key in either of two safe ways (**never commit your key to GitHub!**):
   - **In the browser UI**: Click the **Google API** button in the top bar and paste your key (stored only in your browser's `localStorage`).
   - **Local file**: Copy `config.local.example.js` → `config.local.js` (already in `.gitignore`) and paste your key there.

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, Flexbox/Grid, responsive design, transitions
- **Vanilla JavaScript (ES6+)** — State management, weighted scoring engine, `localStorage` persistence
- **Google Fonts** — `Fraunces` & `Plus Jakarta Sans`

---

## 📄 License

This project is open source under the [MIT License](LICENSE).
