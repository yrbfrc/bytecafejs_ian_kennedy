# Implementation log

## Scope
Implemented the JavaScript Lab Practical requirements for The Byte Café using the supplied worksheet as the specification. Kept the main `index.html` and `css/style.css` unchanged.

## Completed
- `js/logic.js`: all nine pure functions for prices, greetings, opening hours, filtering, search, order totals/counts, and immutable add/remove operations.
- `js/main.js`: page date/greeting/open status, safe DOM menu rendering, category/search events, delegated order controls, localStorage persistence with recovery for bad saved data, accessible booking validation, message character count, and asynchronous JSON menu loading with loading/error states.
- `exercises/debug/js/buggy.js`: Bill Splitter selectors, tip creation and selection, calculation, numeric conversion, validation, rounding, result display, and submit handling.
- `exercises/debug/buggy.html`: added `defer` to the exercise script so page elements exist when selected.
- `README.md`: local run instructions, features, and test location.

## Verification notes
The repository does not include a package manifest or command-line test runner. The provided 24 logic checks are browser-based; run them from `exercises/tests.html` using Live Server. Code follows the supplied worksheet and uses `textContent` for user/data-derived text.
