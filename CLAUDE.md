# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

StudentSearch is a static, client-side Arabic RTL web application for Makkah Al-Mukarramah Middle School. It lets students search for their exam committee assignment and seating information. No build system, no dependencies, no framework — pure HTML/CSS/JS.

## Running the App

Open `index.html` directly in a browser, or serve it with any static HTTP server:

```bash
python -m http.server 8080
```

There are no build, lint, or test commands.

## Architecture

The app has three layers:

1. **Data** (`utils/students.js`): A static `students[]` array of 300+ records. Each record has `seat` (10-digit ID), `name` (Arabic), `grade`, `section`, and `committee` (1–23). The exported `searchStudents(query)` does a linear substring scan and returns up to 10 matches.

2. **Controller** (`components/search.js`): The `StudentSearch` class wires DOM events to logic. On each keystroke it calls `searchStudents`, renders a dropdown via `_renderDropdown()`, and handles keyboard navigation (↑↓ to navigate, Enter to select, Esc to close). Selecting a student calls `_showResult()`, which populates and animates the result card.

3. **Presentation** (`styles/main.css`, `index.html`): Dark theme with gold accents (`--gold: #fbbf24`), CSS variables throughout. Animations (`dropIn`, `slideUp`) are CSS keyframes triggered by class toggling. Layout is fully responsive with breakpoints at 680px and 480px.

`index.html` imports all three layers directly (no bundling). The `StudentSearch` instance is created at the bottom of `index.html`.

## Key Conventions

- **RTL everywhere**: `dir="rtl"` on `<html>`, logical CSS properties where used.
- **Arabic content**: All user-visible strings are Arabic; font stack uses Google Fonts Amiri (serif) and Tajawal (sans-serif).
- **No external runtime deps**: Do not introduce npm packages or CDN libraries.
- **Student data format**: When adding/modifying student records in `students.js`, keep the flat object structure (`seat`, `name`, `grade`, `section`, `committee`).
