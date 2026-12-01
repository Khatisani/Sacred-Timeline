# Sacred Timeline

A comic-book-styled Marvel Cinematic Universe chronological tracker built with React, Vite, Framer Motion, and Supabase. Track movies and series across the timeline, explore saga lore and reality branches, and sync watch progress to the cloud.

**Live Demo:** [https://sacred-timeline-taupe.vercel.app](https://sacred-timeline-taupe.vercel.app)

## Preview

<p align="center">
  <img src="./public/screenshots/preview-1.png" alt="Timeline and Dashboard View" width="750" />
</p>

<p align="center">
  <img src="./public/screenshots/preview-2.png" alt="Saga and Reality Exploration" width="750" />
</p>

<p align="center">
  <img src="./public/screenshots/preview-3.png" alt="Account and Cloud Sync" width="750" />
</p>

<p align="center">
  <img src="./public/screenshots/preview-4.png" alt="Account and Cloud Sync" width="750" />
</p>

## Features

- **Chronological MCU Catalogue:** Combines MCU films, Disney+ series (including multi-season entries, *X-Men '97*, and *VisionQuest*), *Agent Carter*, and *Agents of S.H.I.E.L.D.* in timeline order with index-based issue numbering.
- **Format, Saga, & Reality Filtering:** Filter issues by format (`All`, `Movies`, `Series`), saga, and reality/universe designation.
- **Repository-Hosted Artwork:** Posters and saga backgrounds are served directly from `public/posters/` and `public/sagas/` with portrait-friendly framing.
- **Supabase Cloud Persistence:** Sign up or log in with email and password to persist watch status and progress in PostgreSQL.


## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <https://github.com/Khatisani/Sacred-Timeline.git>
cd <Sacred-Timeline>
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root (next to `package.json`, not inside `src/`) with your Supabase project credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

### 3. Run Locally and Verify Build

```bash
npm run dev
npm run build
```