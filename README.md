# The Byte Café

A JavaScript learning project that turns a static café page into an interactive menu, order, booking form, and bill-splitting demo.

## Run the project

Serve the repository root with VS Code Live Server (or another local HTTP server), then open `index.html`. The menu uses `fetch()` and browser modules, so opening the files directly with `file://` will not work correctly.

## Features implemented

- Time-aware greeting, opening status, and current footer year.
- Menu rows loaded from `data/menu.json`, with category filters and live search.
- Accessible Add controls and a persistent order saved in `localStorage`.
- Booking form validation with inline messages, accessible invalid states, past-date prevention, and a live character counter.
- A completed Bill Splitter debug exercise in `exercises/debug/buggy.html`.
- Pure menu/order functions covered by the provided browser test page.

## Checks

Open `exercises/tests.html` through the same local server to run the 24 logic tests. The browser test page requires JavaScript modules; use a browser to execute it.

## Lab constraints

The main café page structure and `css/style.css` remain as provided by the lab. Only the debug exercise HTML changes to defer its script so its JavaScript can safely find the page elements.
