# 📜 The Apologetic Design System - Technical Specifications

This document outlines the technical standards for the **"Digital Scriptorium"** UX framework.

## 🎨 Visual Language

### The Palette
- **Background (Parchment):** `#F9F7F2`
- **Text (Inked Charcoal):** `#2D2D2D`
- **Accents (Oxblood/Rubric Red):** `#8B0000`

### Typography
- Dual-serif system optimized for English and Amharic (Ethiopic) scripts.
- Ensure seamless transition during exegesis.

## 🏛️ Core UX Principles (The Palette Protocol)

1. **Marginalia over Footnotes:** Place scholarly references in the side margins (gutters) where possible to mimic traditional manuscript commentary.
2. **Textual Focus:** The reading area should never exceed `65ch` in width to prevent eye fatigue.
3. **Bilingual Integrity:** Always ensure Amharic text maintains proper line-height (`1.6`) and font-weight to match surrounding English text.
4. **Delightful Polish:**
   - Drop-caps for the start of major sections.
   - A "Cite this" tooltip for academic sharing.
   - A minimalist reading progress bar.

## ♿ Accessibility Guidelines

- **ARIA Labels:** Every icon-only button (e.g., "Translate" or "Focus Mode") must have a descriptive ARIA label.
- **Color Contrast:** All text must pass WCAG AA standards against the parchment background.
- **Language Tags:** Use `lang="am"` for Amharic blocks to ensure correct screen reader pronunciation.

## 📂 Structure
- `.Jules/design-guidelines.md`: This spec.
- `src/styles/`: Theme tokens and CSS variables.
- `src/components/`: Reusable "Scriptorium" components (Sidenotes, DropCaps, ArtifactViewers).
