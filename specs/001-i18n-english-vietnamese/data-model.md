# Data Model: English and Vietnamese Interface

## Settings (existing, `storage.local.settings`)

| Field | Type | Rule |
|---|---|---|
| `language` | `'en' \| 'vi'` | Default `'en'`. A missing or unknown value is read as `'en'`. |

## Message (dictionary entry, built into the extension)

- English: every key is required. A value is a text, or `{ one, other }` for counts.
- Vietnamese: the same keys and the same placeholders. An empty value falls back to English.

## Templates (existing, `storage.local.templates`)

| State | List shown | Moves to |
|---|---|---|
| Key absent | Built-in list in the active language | "Key present" on the first add, edit, delete, or import |
| Key present | Stored list, never translated | stays |
