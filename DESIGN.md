# Design direction

## Product world

AI Art Gallery is a teletext transmission magazine. Numbered pages, block-like signals, and a reveal state let the artwork lead while making the local-only archive boundary visible.

## Visual system

- Palette: broadcast black `#050505`, paper white `#fcfcf7`, cyan `#24d7dc`, headline yellow `#f5d34f`, alert red `#ef5d58`, and signal green `#8ae17b`.
- Type: the existing Geist sans/mono pairing keeps the fixed-grid broadcast voice legible.
- Composition: transmission masthead, large selected artwork screen, page metadata, filter deck, page index, and prompt reveal panel.
- Motion: page changes and reveal states stay discrete and stoppable; focus remains cyan and semantic controls carry state.

## Interaction and boundary

Visitors can filter by style, jump to a page, reveal the authored prompt, and favorite pieces. Favorites persist in `localStorage`. Artwork and prompts are authored demo records; there is no generation backend, authentication, or production ML claim.

## Responsive behavior

The teletext frame scales its grid and stacks metadata around the artwork on narrow screens. The page index and controls remain keyboard usable without horizontal overflow.
