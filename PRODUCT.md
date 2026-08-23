# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are portfolio visitors exploring a small collection of generated
art, and the creator using the page to curate and mark pieces worth keeping.

## Product Purpose

AI Art Gallery is a portfolio demo for browsing generated art pieces by visual
style and marking favorites. Success means a visitor can understand the work
from the artwork itself, move through the collection quickly, and see that the
gallery is an honest working demo rather than a fake generation service.

## Positioning

The product demonstrates the gallery and curation loop—style filtering and
favorite marking—without pretending to provide a multi-tenant AI generation
backend.

## Operating Context

This is a browser-based, local-only demo. A visitor scans a small set of
pieces, narrows the view by style, and favorites a piece. Favorites persist in
that browser only.

## Capabilities and Constraints

- Shows a curated list of art records with title, style, and prompt metadata.
- Filters the list by style, including an all-styles view.
- Toggles a favorite state for each record.
- Uses local browser storage; there is no backend, authentication, or ML
  generation flow.
- Sample records are authored demonstration data and must not be presented as
  production claims.

## Brand Commitments

- Product name: AI Art Gallery.
- Voice: clear and honest about the portfolio-demo scope.
- Existing commitment from the README: prefer local-only state over fake
  production claims.

## Evidence on Hand

- The current sample records and metadata live in `app/page.tsx`.
- The repository has no supplied artwork assets; any visual artwork used in the
  gallery must be clearly authored for the demo or remain an intentional
  placeholder.

## Product Principles

- Let the artwork lead the experience.
- Make style and prompt context easy to scan without overpowering the work.
- Make curation useful with a small number of direct interactions.
- Keep the demo truthful about local state and missing backend capabilities.

## Accessibility & Inclusion

The web experience should remain keyboard usable, use semantic controls for
filters and favorites, preserve visible focus, and keep the artwork metadata
readable at responsive widths.
