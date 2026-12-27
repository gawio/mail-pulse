# Implementation Plan: English and Vietnamese Interface

**Branch**: `001-i18n-english-vietnamese` | **Date**: 2026-12-27 | **Spec**: [spec.md](./spec.md)

## Summary

Move every user-visible string out of the source into two typed dictionaries (English, Vietnamese) read through a small
`t()` function. The choice is a new `language` field in the existing settings. Pages load it before the first render and
re-render when it changes; the background reads it before it writes a notification or tooltip.

## Technical Context

**Language/Version**: TypeScript 7, ES2022

**Primary Dependencies**: Preact 10 (no new dependency)

**Storage**: `storage.local`, existing `settings` key, new field `language`

**Testing**: Vitest (Node environment), `tsc --noEmit`

**Target Platform**: Firefox 140+, Chrome/Edge 120+ (Manifest V3)

**Project Type**: Browser extension

**Performance Goals**: Open windows change language within 1 second

**Constraints**: No text in the wrong language on open; no remount of pages on change (unsent text must survive)

**Scale/Scope**: 3 pages, 1 background, about 200 strings, 2 languages

## Constitution Check

The constitution is still the blank template, so there are no gates. Checked again after design: no change.

## Project Structure

### Documentation (this feature)

```text
specs/001-i18n-english-vietnamese/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── tasks.md
```

No `contracts/`: the feature exposes no external interface.

### Source Code (repository root)

```text
src/
├── lib/
│   ├── i18n.ts               # NEW: active language, t(), Text, TextError. No browser APIs
│   ├── i18n.test.ts          # NEW
│   ├── format.ts             # NEW: dates and times per language
│   ├── format.test.ts        # NEW
│   ├── locales/en.ts, vi.ts  # NEW: dictionaries
│   ├── language.ts           # NEW: load the choice from storage
│   ├── default-templates.ts  # one list per language
│   ├── storage.ts            # Settings.language, language-aware template default
│   └── auth.ts, oauth.ts, http.ts, templates.ts   # translated errors
├── shared/i18n.ts            # NEW: startI18n(), useLang(), useText()
├── shared/, popup/, compose/, settings/, background/   # use t()
└── manifest.ts               # English description
```

**Structure Decision**: Keep the existing layout. `lib/i18n.ts` stays free of browser APIs so it can be tested in Node.
