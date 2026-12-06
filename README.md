# JALASETU – Landing Page (React + JSX)

## Run it
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Build
```bash
npm run build
```

## Structure
- `src/App.jsx` – puts the sections together
- `src/components/` – Navbar, Hero, Problem, HowItWorks, Features, Roles, TrackIssue, SdgImpact, Footer
- `src/index.css` – all styles (plain CSS, responsive)

The "Track your issue" form uses demo data. Replace the check in `TrackIssue.jsx`
with a call to the Spring Boot public status endpoint when the backend is ready.
