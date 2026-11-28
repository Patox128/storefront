---
name: Trail Store
description: Outdoor gear presented as a printed expedition catalog.
colors:
  forest-field: '#25372c'
  forest-hover: '#344d3c'
  fired-clay: '#b95332'
  warm-metal: '#de9c81'
  warm-highlight: '#f0a98d'
  oat-paper: '#f5f1e6'
  stock: '#f1ebdc'
  photo-white: '#fff'
  print-ink: '#1c231e'
  caption-ink: '#4d5849'
  sage-wash: '#e9eddf'
  sage-highlight: '#d8e3cd'
  cart-field: '#304538'
  masthead-rule: '#637864'
  catalog-rule: '#a49f8e'
  stock-rule: '#cfc8b5'
  sage-rule: '#c4cdbd'
typography:
  display:
    fontFamily: '"Barlow Condensed", "Arial Narrow", system-ui, sans-serif'
    fontSize: 'clamp(1.75rem, 5.6vw, 5rem)'
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: '-0.02em'
  wordmark:
    fontFamily: '"Barlow Condensed", "Arial Narrow", system-ui, sans-serif'
    fontSize: 'clamp(1.125rem, 3.4vw, 2.5rem)'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.015em'
  headline:
    fontSize: 'clamp(1.5rem, 3vw, 2.375rem)'
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: '-0.025em'
  title:
    fontSize: 'clamp(1.625rem, 4vw, 3.25rem)'
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: '-0.035em'
  body:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    lineHeight: 1.625
  label:
    fontSize: '0.75rem'
    fontWeight: 700
    lineHeight: 'calc(1 / 0.75)'
    letterSpacing: '0.025em'
  nav:
    fontSize: '0.875rem'
    fontWeight: 700
  buy:
    fontSize: '0.875rem'
    fontWeight: 600
rounded:
  text-link: '0.125rem'
  cover-action: '0.25rem'
  photo-mat: '0.375rem'
  field: '0.5rem'
  card: '0.75rem'
spacing:
  tight: '0.25rem'
  inline: '0.5rem'
  inset: '0.75rem'
  stack: '1rem'
  wide: '1.5rem'
  frame-gutter: 'clamp(0.5rem, 2.5vw, 2rem)'
  cover-gutter: 'clamp(0.75rem, 3.2vw, 2.75rem)'
  ticket-inset: 'clamp(0.875rem, 3vw, 2.25rem)'
components:
  cover-action:
    backgroundColor: '{colors.forest-field}'
    textColor: '{colors.oat-paper}'
    rounded: '{rounded.cover-action}'
    padding: '0.5rem 0.875rem'
  cover-action-hover:
    backgroundColor: '{colors.forest-hover}'
  cover-action-active:
    backgroundColor: '{colors.print-ink}'
  button-buy:
    backgroundColor: '{colors.forest-field}'
    textColor: '{colors.oat-paper}'
    typography: '{typography.buy}'
    rounded: '{rounded.field}'
    padding: '0.5rem 1rem'
  button-buy-hover:
    backgroundColor: '{colors.forest-hover}'
  button-buy-active:
    backgroundColor: '{colors.print-ink}'
  product-link:
    textColor: '{colors.forest-field}'
    rounded: '{rounded.text-link}'
  navigation:
    backgroundColor: '{colors.forest-field}'
    textColor: '{colors.oat-paper}'
    typography: '{typography.nav}'
  catalog-card:
    backgroundColor: '{colors.stock}'
    textColor: '{colors.print-ink}'
    rounded: '{rounded.card}'
    padding: '{spacing.inset}'
  product-ticket:
    backgroundColor: '{colors.oat-paper}'
    textColor: '{colors.print-ink}'
    padding: '{spacing.ticket-inset}'
  related-panel:
    backgroundColor: '{colors.sage-wash}'
    textColor: '{colors.print-ink}'
    rounded: '{rounded.card}'
---

# Design System: Trail Store

## Overview

**Creative North Star: "Expedition Catalog"**

Trail Store reads like a printed outdoor catalog: an uncut gear photograph, a bold product name and a plain price do the selling. Oat paper and forest fields frame the merchandise; thin rules and compact labels organize the page without competing with it.

The retail surface sits inside a visible microfrontend demo. Dashed outlines and labels identify application ownership; they are technical annotations, not merchandising accents.

**Key Characteristics:**

- Uncropped gear photography on white mats.
- Condensed cover and wordmark typography, with tabular prices.
- Solid retail rules inside clearly labeled dashed application boundaries.

The English north star comes from the approved **Catálogo de expedición** direction (direction 3, `seed:8be3fd679a724098`), recorded in [the catalog surface contract](.impeccable/surfaces/src-pages-catalogpage-tsx.md). That is direction provenance, not a seeded-world ID. The tokens describe the implemented CSS and markup in Shell, Product, Inspire and Checkout, not unimplemented ideas from the brief.

## Colors

### Primary

- **Forest field** anchors the masthead, cover and filled actions. Forest hover lightens the action; print ink darkens it on press.

### Secondary

- **Fired clay** is the hairline above the featured action. Warm metal frames the mountain mark; warm highlight colors the mark and the hover/current navigation underline. None denotes application ownership.

### Neutral

- **Oat paper** is the base and ticket stock and the text on forest controls. **Stock** backs the catalog cards and product detail; **photo white** isolates gear from its surround.
- **Print ink** carries primary copy. **Caption ink** supports image credits. **Sage wash** groups related products, while **sage highlight** serves text selection and the Shell byline. **Cart field** distinguishes the counter from the masthead.
- **Masthead rule**, **catalog rule**, **stock rule** and **sage rule** divide navigation, the catalog heading, product cards and related items respectively.

**The Boundary Rule.** Keep the existing 2px dashed outlines and readable labels as application markers, distinct from the solid retail rules and clay details.

## Typography

Shell loads Barlow Condensed (700, upright, Latin) from a local Fontsource asset under the [SIL Open Font License](src/fonts/OFL-Barlow-Condensed.txt). The cover inherits that display stack inside Shell and falls back to Arial Narrow and system sans when rendered on its own. General Shell, Product and Checkout text uses Tailwind's system sans stack in the composed store; Inspire explicitly uses `system-ui, sans-serif`.

- **Display:** The featured name is tightly tracked and balanced, with a fluid size and a compact line height (0.98). The wordmark uses the same condensed face and weight (700) at its own smaller scale.
- **Headline and title:** The catalog heading (750) and detail name (700) step down from the cover. The related-products heading uses a fixed size (1.5rem) and a weight of 700.
- **Body and labels:** Detail descriptions use relaxed leading (1.625) and `max-w-prose`. Navigation and checkout controls use compact text (0.875rem); MFE labels are smaller, bold and widely tracked (0.75rem, 700, 0.025em). Prices and the cart count use tabular numerals.

## Layout

Shell centers a fluid frame (82rem maximum). The masthead puts navigation below the wordmark and counter until 36rem, when all three share one row. The Buy button fills its available width below 40rem and uses its intrinsic width above that.

On the catalog route, the featured backpack precedes the existing product grid. Below 48rem, the ticket follows the photo; at 48rem and wider, the cover uses 12 tracks and the ticket overlaps the print's reserved mat on the lower right, not the gear. Cards fit available space with a 14rem preferred minimum column width, capped by available width. On the detail route, Product and Inspire stack until 48rem, then split into 1.65:1 columns. The catalog arrangement is a route-specific pattern, not a requirement for every page.

## Elevation & Depth

The cover ticket is the exception to otherwise flat, bordered or tonally separated retail surfaces. Its soft shadow (`0 0.6rem 1.6rem rgb(12 20 13 / 32%)`) lifts the paper from the mat. Catalog and related-product cards use a stock change and a solid hairline instead of a shadow.

## Shapes

The photo print and paper ticket have square corners. Catalog cards and related rows use soft corners (0.75rem); their inset images are tighter (0.375rem for catalog photos, 0.25rem for related thumbnails). The cover frame and Buy button use 0.5rem corners, while the cover action uses 0.25rem corners. Keep the product silhouette intact with `object-fit: contain`.

## Components

### Actions and navigation

- **Cover action:** A filled link to the featured detail, not an add-to-cart control. It uses a 2.75rem minimum height, a 16px inline arrow and an outward forest focus outline (3px with a 3px offset). On a fine pointer with no reduced-motion preference, a non-keyboard press scales to 0.98 for a 125ms transform transition. The color states remain when motion is disabled.
- **Product link:** The same Shell-provided link is underlined in the list, with a thicker underline on hover and an outward forest focus outline (2px with a 2px offset). The contained card photo is separate from the link; the card border changes on focus within.
- **Add to cart:** Checkout renders the actual button, at least 2.75rem high, with a forest border and a 2px focus outline offset by 2px. Its 125ms press transform is motion-safe but not limited to fine pointers. It updates the shared demo cart count, not a purchase flow.
- **Catalog navigation:** Shell marks the current route and hover with a warm underline and gives keyboard focus an inset oat outline (2px).

### Product and related-product surfaces

Cards pair a white 4:3 photo mat with a ruled name-and-price block. Detail uses a contained square image and linked photo credits. Inspire shows related items in compact, paper-colored rows on a sage panel; names, prices and source/license links are separate. Keep the original image attribution and modification notes where the source renders them.

### Application landmarks

| Landmark                       | Existing outline classes                   | Visible annotation                |
| ------------------------------ | ------------------------------------------ | --------------------------------- |
| Shell outer frame              | `border-2 border-dashed border-slate-500`  | `Shell · Microfrontend demo`      |
| Product catalog and detail     | `border-2 border-dashed border-orange-600` | `MFE Product` (`text-orange-800`) |
| Inspire on detail              | `border-2 border-dashed border-green-700`  | `MFE Inspire` (`text-green-800`)  |
| Checkout counter on masthead   | `border-2 border-dashed border-blue-300`   | `MFE Checkout` (`text-blue-200`)  |
| Checkout action inside Product | `border-2 border-dashed border-blue-700`   | `MFE Checkout` (`text-blue-800`)  |

The outline classes are intentionally unchanged. They are implementation landmarks, not design tokens to reuse on new retail components.

## Do's and Don'ts

- Do keep gear fully visible on white and make the name, price and action legible beside or below it.
- Do keep image credits and license links with the existing product and related-product content.
- Do preserve visible keyboard focus and each action's reduced-motion behavior.
- Don't use the dashed MFE outlines as card decoration or treat their utility colors as brand accents.
- Don't imply payment, inventory, shipping, ratings or promotions in the demo cart and catalog.
