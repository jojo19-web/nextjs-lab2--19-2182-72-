# My Portfolio

A personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

## Project Structure

- `src/app/` - application entry points and layout
- `src/components/layout/` - shared layout components like header and footer
- `src/components/ui/` - reusable UI elements such as buttons and cards
- `src/components/sections/` - page sections for hero, about, projects, and contact
- `src/lib/types.ts` - shared TypeScript type definitions

## Architecture Decisions

- Used App Router to separate layout and page logic.
- Implemented reusable `Button` and `Card` components with type-safe props.
- Composed the page with focused section components for a scalable folder structure.
- Added a client-side contact form with validation and a simulated success message.
- Applied Tailwind CSS for responsive styling and modern UI patterns.
