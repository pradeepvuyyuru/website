---
version: alpha
name: Pradeep Vuyyuru
description: A warm, editorial portfolio for software engineering and cybersecurity.
colors:
  background: "#F6F1E6"
  surface: "#FBF8EF"
  primary: "#2B391C"
  primary-hover: "#202B14"
  ink: "#272E1E"
  muted: "#565E4C"
  accent: "#4F602D"
  line: "#D6D3BE"
  tint: "#EEEBDC"
  diagram: "#E4E5D3"
  hero-ivory: "#F3EBD8"
  hero-highlight: "#D9DCC1"
typography:
  display:
    fontFamily: Instrument Sans, Arial, sans-serif
  body:
    fontFamily: Instrument Sans, Arial, sans-serif
  utility:
    fontFamily: IBM Plex Mono, monospace
rounded:
  DEFAULT: 12px
  card: 16px
spacing:
  page-max: 1312px
components:
  hero:
    backgroundColor: "{colors.hero-ivory}"
    textColor: "{colors.ink}"
  hero-highlight:
    backgroundColor: "{colors.hero-highlight}"
    textColor: "{colors.ink}"
  primary-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
  primary-button-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.background}"
  project-study:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  technical-figure:
    backgroundColor: "{colors.diagram}"
    textColor: "{colors.ink}"
  about:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.muted}"
---

# Pradeep Vuyyuru Design System

## Overview

The portfolio helps hiring teams and collaborators evaluate the work, get the résumé, and get in touch. The [VibeCurb example](https://github.com/user-attachments/assets/8a5ec789-70e8-4b82-98bf-62b5a5a0f728) guided the composition. A generous cream field, left-aligned text, floating navigation, and a warm editorial photograph set the tone. Olive project studies and a dark contact section carry the same palette through the page. The résumé supplies the projects, roles, education, and outcomes.

## Colors

Ivory is the page surface, dark olive anchors primary actions, and olive green accents links and focus. Hero copy stays in the image’s light area. The CSS supplies an ivory backdrop while the image loads, and forced-colors mode uses system surfaces and indicators.

The runtime palette lives in `src/app/portfolio-landscape.css`, with below-the-fold treatments in `src/app/portfolio-landscape-sections.css`. `primary` and `primary-hover` map to the existing `--navy` and `--navy-deep` variables, and `diagram` maps to `--tint-blue`. Other color names map to their corresponding CSS variables.

## Typography

Instrument Sans carries the display and reading hierarchy, with open proportions and medium-weight hero type. IBM Plex Mono identifies diagram annotations, tools, and project results. The fonts are self-hosted. The hero text uses two lines at standard desktop and mobile widths, with a short, readable introduction beneath.

## Layout

The desktop hero is full bleed with a photographic subject low and right and the copy anchored left. The hero’s art is decorative and lives in `public/portfolio-landscape.webp`. Its built-in ImageGen brief called for brushed metal equipment on moss, soft daylight, and generous ivory space above and left. On mobile the image is cropped into the lower part of the composition so the introductory copy stays on a calm background. Navigation occupies a single capsule on desktop and two rows on mobile. Work retains alternating project studies and compact supporting projects.

## Elevation & Depth

The photograph carries the hero’s depth. Floating navigation has subtle edge contrast and shadow. Warm paper and pale olive distinguish the project figures from their descriptive text, with a rounded deep-olive panel for contact.

## Shapes

Navigation uses capsule corners. Featured projects use 16px corners on desktop. The primary hero button uses a smaller rounded rectangle and a comfortable tap target.

## Components

Use native links for navigation, résumé actions, and email. Project controls keep their visible expanded state, accessible label, and keyboard behavior. Copy feedback is announced in a status region. The entry transition moves a short distance and runs once. Pointer feedback and entry motion respect reduced-motion preferences.

## Do's and Don'ts

- Keep the hero title and action clear against the light area on every breakpoint.
- Keep project titles and evidence visible and easy to scan.
- Update résumé facts in `portfolio-content.ts` and `public/resume.pdf` together.
