# 💞 MatchVerse

**Two profiles. One thread.** MatchVerse is a web-based dating and matchmaking platform built with plain **HTML, CSS, and JavaScript**. Users create a profile with their personal details and partner preferences, and the platform compares preferences across registered users to surface compatible matches.

> 🚧 **Project status:** The landing page is complete. Registration, profile management, and the matching engine are planned next (see [Roadmap](#-roadmap)).

---

## ✨ Landing Page Features

- **Heartbeat loader** – an animated pulse line shown while the page loads
- **Glassmorphism navbar** – frosted-glass, fixed to the top of the page
- **Dark / light mode** – toggle between themes with one click
- **Hero section** – split layout with floating phone mockups showing a sample match
- **Animated background** – softly drifting gradient blobs and floating hearts
- **Animated counters** – stats count up when scrolled into view
- **FAQ accordion** – smooth expand/collapse answers
- **Responsive design** – works on desktop, tablet, and mobile
- **Reduced-motion support** – animations are minimized for users who prefer it

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Structure | HTML5 |
| Styling | CSS3 (variables, Grid, Flexbox, keyframe animations) |
| Behavior | Vanilla JavaScript (no frameworks or libraries) |
| Fonts | Google Fonts – Fraunces, Plus Jakarta Sans, Space Mono |

## 📁 Project Structure

```
matchverse/
├── index.html   # Page structure and content
├── style.css    # All styling, theme variables, and animations
├── script.js    # Loader, theme toggle, counters, FAQ, floating hearts
└── README.md
```

## 🚀 Getting Started

No build step or installation needed.

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/matchverse.git
   cd matchverse
   ```
2. **Open the site**
   - Double-click `index.html`, or
   - Serve it locally (optional):
     ```bash
     python -m http.server 8000
     ```
     then visit `http://localhost:8000`

> Keep `index.html`, `style.css`, and `script.js` in the same folder, since the HTML links to the other two by filename. An internet connection is needed to load the Google Fonts.

## 🎨 Design

- **Palette:** deep aubergine backgrounds (`#1b1025`, `#2e1435`) with coral (`#ff6b81`) and gold (`#ffb86b`) accents
- **Typography:** Fraunces for headlines, Plus Jakarta Sans for body text, Space Mono for small labels
- **Theming:** all colors are CSS variables in `:root`, with a `[data-theme="light"]` override, so changing the look takes only a few edits at the top of `style.css`

## 🗺️ Roadmap

- [ ] Sign up / log in pages (currently placeholder buttons)
- [ ] Profile form: name, age, gender, location, interests, partner preferences
- [ ] Store profiles (e.g., `localStorage` first, backend later)
- [ ] Matching logic comparing preferences across profiles
- [ ] Match results page showing the matched user's profile
- [ ] "No match available" state when no compatible profile exists
- [ ] Profile editing and management

## ⚠️ Note

The numbers on the landing page (profiles matched, cities connected, etc.) and the sample profiles in the phone mockups are **demo placeholders** for design purposes only. MatchVerse is a student project built to demonstrate front-end development, not a live matchmaking service.

## 📄 License

This project is for educational purposes. Add a license of your choice (e.g., [MIT](https://choosealicense.com/licenses/mit/)) before sharing publicly.

---

Built with ❤️ using HTML, CSS, and JavaScript.
