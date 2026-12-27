# Research: English and Vietnamese Interface

## Translation mechanism

- **Decision**: Own `t(key, params)` with TypeScript dictionaries.
- **Rationale**: The browser's `i18n.getMessage` always follows the browser language and cannot be switched by the user (FR-002, FR-003). Typed keys make a missing translation a compile error.
- **Alternatives considered**: `browser.i18n` (cannot switch); i18next or similar (a new dependency for about 200 strings).

## Text already on screen

- **Decision**: Statuses, errors, and toasts are kept as functions that produce the text (`Text`), and are evaluated on each render. Errors thrown by Mail Pulse compute `message` on access (`TextError`).
- **Rationale**: Otherwise an error shown before a language change would stay in the old language (FR-005).

## Dates

- **Decision**: `vi-VN` with today's options; `en-GB` with a named month for English.
- **Rationale**: `en-GB` uses the 24-hour clock and day-month order by default (FR-014, FR-015).
- **Limit**: The browser draws the date picker in the new-event form in its own language. A page cannot change that.

## Background language

- **Decision**: Read the setting from storage before each notification, reminder, or tooltip.
- **Rationale**: The browser can stop and restart the background at any time, so a value kept in memory is unreliable.

## Built-in templates

- **Decision**: While the `templates` key is absent from storage, return the list for the active language.
- **Rationale**: The key is only written when the list changes, which is exactly the rule in FR-017 and FR-018. Removing an account must stop writing the key when no template refers to that account.
