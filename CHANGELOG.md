# Changelog

## 1.2.0 — 2026-12-15

- System / Light / Dark switch in the account bar, left of the account links.
  System, the default, follows the operating system, also while a page is
  open. The choice is kept per browser, other open tabs follow at once, and on
  phones the switch moves into the slide-out menu with the account links.
- New `javascripts/theme.js`, loaded by Redmine in the page `<head>`. It sets
  `data-ledger-scheme` on `<html>` before the first paint, so no page flashes
  in the wrong mode. The dark rules now key on that attribute instead of the
  `prefers-color-scheme` media query; each selector is scoped with `:where()`,
  so specificity is unchanged.
- Rendering is pixel-identical to 1.1.0 in both modes (light also to 1.0.x).
  Without JavaScript the theme stays light.

## 1.1.0 — 2026-12-14

- Dark mode that follows the operating system setting (`prefers-color-scheme`).
  The ink chrome stays darkest, the paper becomes warm carbon, cards rise by
  lightness, petrol lightens for links and stays deep under white text, rust
  keeps the signature. Printing stays light.
- Dark mode also covers the stock Redmine parts the light theme leaves alone:
  icons, dropdowns, context menu, tabs, editor toolbar, wiki code with a dark
  syntax palette, tables of contents, calendar, gantt, diffs, repository
  browser, jQuery UI dialogs and autocomplete, and `@mention` suggestions.
- Light mode is unchanged: its hard-coded colours became tokens with the same
  values, and the rendered pages are pixel-identical to 1.0.x.
- Page actions (`#content > .contextual`) sit above the heading, so the
  heading no longer swallows their clicks.

## 1.0.0 — 2026-06-01

First public release of the **Engineering Ledger** theme for Redmine 6.

- Dark editorial header/menu, warm paper canvas, white content cards
- IBM Plex Sans + Mono typography; monospace tabular data columns
- Petrol/rust accent system with tuned status, priority and flash palettes
- Themed forms, buttons, tables, journals, sidebar, login and query Options panel
- Responsive-aware (no desktop overrides leaking into Redmine's mobile layout)

### Alignment & contrast pass
- Form rows: label line-box matched to the taller themed controls so labels and
  fields share a midline
- Submit rows: buttons and adjacent "Cancel" links aligned on a shared middle
- Top account bar: increased spacing between links
- Login button: normalised line box so the label sits dead-centre
- Selected (context-menu) rows: locked to the petrol accent with white text on
  hover, fixing a white-on-light contrast bug inherited from the row-hover rule
