# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a static HTML/CSS/JS portfolio website featuring an interactive desk interface with scroll animations. Users click desk items (emojis) to reveal information about interests, hobbies, and careers through a slide-in info panel.

## Development Commands

### Running Locally

**PowerShell (Windows):**
```powershell
Start-Process msedge index.html
```
Or use any browser of choice by changing `msedge` to `chrome`, `firefox`, etc.

**Python HTTP Server (cross-platform):**
```powershell
python -m http.server 5173
```
Then navigate to http://localhost:5173

### Opening in Default Browser
```powershell
Invoke-Item index.html
```

## Architecture

### Core Files Structure

- **index.html** - Main HTML structure with semantic sections, accessibility features (ARIA labels, sr-only text), and desk item buttons positioned via inline styles
- **script.js** - Contains `deskData` object (content for each desk item), info panel interactions, keyboard navigation (Escape key, Enter/Space), and IntersectionObserver for scroll-reveal animations
- **styles.css** - CSS custom properties in `:root`, wood grain desk effect using layered gradients, desk item positioning and hover states, fixed info panel transitions

### Key Architecture Patterns

**Data-Driven Content**: All desk item content is centralized in the `deskData` object in `script.js`. Each item maps to a key (e.g., `photography`, `coding`) that corresponds to the `data-key` attribute on buttons in `index.html`.

**Component Positioning**: Desk items use absolute positioning with percentage-based `left`/`top` values set inline in `index.html`. This approach allows visual tweaking directly in markup without CSS changes.

**Interaction Model**: Clicking a desk item triggers `openPanel()` which reads from `deskData`, populates the info panel, and toggles visibility. The panel slides in from bottom-right with CSS transitions controlled by the `.open` class.

**Scroll Animations**: Elements with `.reveal` class are observed by IntersectionObserver. When they scroll into view (threshold 12%), they receive the `.in-view` class triggering opacity and transform transitions.

**Accessibility**: Uses semantic HTML5 elements, ARIA labels for screen readers, keyboard navigation support (Escape closes panel, Enter/Space activate desk items), and hidden state management.

## Customization Guide

### Adding/Modifying Desk Items

1. Add entry to `deskData` object in `script.js`:
```javascript
newitem: {
  title: "Item Title",
  body: "Description text"
}
```

2. Add button to desk in `index.html` with matching `data-key`:
```html
<button class="desk-item" data-key="newitem" style="left: 50%; top: 50%">
  <span class="emoji">🎨</span>
</button>
```

3. Adjust `left`/`top` percentages to position on desk surface

### Styling Changes

- **Desk appearance**: Modify CSS custom properties in `:root` (lines 16-22 in `styles.css`)
- **Wood grain effect**: Adjust gradient layers on `body` background (lines 10-12)
- **Desk surface**: Edit `.desk` background gradients and box-shadow (lines 40-46)
- **Item hover effects**: Modify `.desk-item:hover` transform and box-shadow (lines 62-66)

### Color Scheme

Main colors defined as CSS custom properties:
- `--desk-width`: Responsive desk width (max 1200px)
- `--desk-height`: Fixed desk height (520px)
- `--panel-bg`: Info panel background (#111827 - dark gray)
- `--panel-fg`: Info panel text color (#e5e7eb - light gray)
- `--accent`: Highlight color (#f59e0b - amber)

## Technical Notes

- No build system or dependencies beyond Google Fonts (Inter font family)
- JavaScript uses modern features: optional chaining (`?.`), `const`/`for...of`, IntersectionObserver API
- Browser support: Modern browsers (Chrome, Firefox, Edge, Safari - last 2-3 years)
- No framework dependencies - vanilla JS with DOM manipulation
- Static site suitable for GitHub Pages, Netlify, Vercel deployment
