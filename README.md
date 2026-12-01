# Hanyu Learning Lab

A welcoming Chinese learning website for **HSK Levels 1–3** and **A/L Chinese** students, with Sinhala and English support.

Built with React 19, TypeScript, Vite 8, Tailwind CSS v4 and lucide-react.

## Getting started

```bash
pnpm install
pnpm dev        # local development server
pnpm build      # production build into dist/
```

## Pages and links

Every page has its own URL, so it can be bookmarked, shared and used with the browser back button.

| Page | URL | Purpose |
| --- | --- | --- |
| Home | `#/` | Hero section, today's word and the two learning paths |
| Classes | `#/classes` | Browse and join classes (HSK and A/L) |
| HSK Levels 1–3 | `#/hsk` | Level switcher, classes, notes, exercises and required resources |
| A/L Chinese Corner | `#/al` | A/L classes, notes and exercises |
| Learning Notes | `#/notes` | Preview and download study notes |
| Exercises | `#/exercises` | Practice activities by level |
| Dictionary | `#/dictionary` | Search and browse basic Chinese words |
| Admin login | `#/admin` | Sign-in page for the content administrator |

The admin portal is intentionally not shown in the public navigation or footer.

## Features

### Public website
- **Home:** hero section, "Today's Word" card (学习) and quick links to the HSK and A/L paths.
- **Classes:** cards for each class with level, date, time, type (Group / Individual), status and thumbnail. Students continue the enquiry or join through a WhatsApp button for upcoming classes.
- **HSK Levels 1–3:** switch between levels. Each level shows its classes, notes, exercises and the **learning resources** list: Vocabulary, Grammar, Papers, Textbook, Workbook, Mock Test and Audio. A resource with no published notes shows "Coming soon".
- **A/L Chinese Corner:** the same course hub layout for A/L Chinese.
- **Learning Notes:** filter by level, preview a note in a modal, open the PDF or download it when a file is attached.
- **Exercises:** six exercise types, each with its own icon and instructions:
  - Multiple Choice
  - Fill in the Blanks
  - Matching
  - Sentence Arrange
  - Translation
  - Listening (uses the browser's Chinese text-to-speech)
- **Dictionary:** search by Chinese character, Pinyin, Sinhala or English. Each entry shows pronunciation (text-to-speech), Sinhala and English meanings and an example sentence.
- **Language toggle:** switches the navigation labels between English and 中文.

### Admin portal (`#/admin`)
- **Sign-in:** username and password. The session is kept in `sessionStorage`, so it ends when the browser tab is closed. **Log out** is in the sidebar.
- **Dashboard:** counts of classes, notes and exercises, and a summary of what students can see.
- **Classes, Notes and Exercises:** search, add, edit and delete. Each has its own form, including thumbnails for classes, PDF upload for notes and answer options for exercises.
- **Note categories:** Grammar, Vocabulary, Writing, Reading, Translation, Notices, Papers, Textbook, Workbook, Mock Test and Audio.

## Project structure

```
src/
  main.tsx    React entry point
  App.tsx     All pages, components, seed data, routing and admin portal
  index.css   Global styles (Tailwind CSS v4 import and custom styles)
public/       Static assets (logo)
```

## Admin password

The admin password is **not** stored in plain text. `src/App.tsx` keeps only the SHA-256 hash in `ADMIN_PASSWORD_SHA256`. To change the password:

1. Compute the SHA-256 hash of the new password, for example in a terminal:
   `node -e "console.log(require('crypto').createHash('sha256').update('NEW_PASSWORD').digest('hex'))"`
2. Replace the value of `ADMIN_PASSWORD_SHA256` in `src/App.tsx` and rebuild.

Login uses `crypto.subtle`, so it needs a secure context (https or `localhost`).

## Known limitations

- **Content is not saved.** Classes, notes and exercises live in memory. Changes made in the admin portal reset when the page is reloaded. A database or CMS is needed for persistent content.
- **Login is a front-end gate only.** Anyone who reads the built JavaScript can see the password hash. For real security, use a backend authentication service (for example Supabase Auth or Firebase Auth).
- **Note previews** show a generic sample text, not the content of the uploaded PDF.
- **Exercise answers** are compared as text (case-insensitive), so equivalent answers in other forms are marked wrong.
- **Language toggle** changes only the navigation labels.
- **Footer contact** is a placeholder; WhatsApp contact is available through class details.
