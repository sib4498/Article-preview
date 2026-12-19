# Frontend Mentor - Article preview component solution

This is my solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges). After working through the QR code component and the Grid landing page, this challenge brings back a small amount of JavaScript to handle an interactive share state alongside a responsive card layout[cite: 2].

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Build an article preview component that stacks on mobile and splits into a media-plus-content card on desktop, with an interactive share toggle that reveals social share links[cite: 2].

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon[cite: 2]

### Links

- Solution URL: https://www.frontendmentor.io/profile/sib4498
- Live Site URL: https://sib4498.github.io/article-preview-component/

## My process

### Built with

- Semantic HTML5 markup (`<main>`, `<article>`, `<footer>`, `<time>`)
- CSS custom properties (`:root` tokens) and logical properties (`margin-block-start`, `padding-inline`, `inset-inline`, `block-size`)
- CSS Grid and Flexbox for responsive card and footer alignment
- Vanilla JavaScript (`script.js`) for `aria-expanded`, `hidden`, outside-click dismissal, and `Escape` key handling

### What I learned

- **Matching starter asset folders early:** This starter brief keeps assets under `./images/` rather than `./assets/`, so verifying the reference table before wiring `<img src>` avoids broken GitHub Pages paths[cite: 2].
- **Sharing state between mobile and desktop:** Using a single `.is-sharing` class and `aria-expanded` state lets the share control render as a bottom bar on narrow viewports and a floating popover with a pointer on wider screens.
- **Logical properties from the start:** Writing relative units (`rem`, `clamp()`) and logical edge properties upfront cuts down on automated CSS report warnings.

### Continued development

- Swap the placeholder `:root` colors and `Manrope` font link with the exact specs from `style-guide.md` and verify every filename in `./images/`[cite: 2].
- Wire real share URLs (or copy-link feedback) into the social links inside `#share-popover`.
- Remove `README-template.md` after committing this `README.md` so the repository root stays tidy[cite: 2].

### AI Collaboration

- **Tools used:** Gemini.
- **How I used it:** Checked the `./images/` path map, scaffolded `index.html`, `style.css`, and `script.js`, and drafted this `README.md` from my perspective[cite: 2].
- **Takeaway:** Keeping a short file-path table before generating code and verifying filenames against the repo remains the fastest way to prevent deployment mismatches.

## Author

- Frontend Mentor - [@sib4498](https://www.frontendmentor.io/profile/sib4498)
- GitHub - [@sib4498](https://github.com/sib4498)
