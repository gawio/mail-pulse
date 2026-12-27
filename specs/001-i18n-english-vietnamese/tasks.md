# Tasks: English and Vietnamese Interface

**Input**: Design documents from `/specs/001-i18n-english-vietnamese/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

## Phase 1: Setup

- [X] T001 Confirm the baseline: run `npm run typecheck` and `npm test` in the repository root

## Phase 2: Foundational (blocks all stories)

- [X] T002 Write failing tests for language fallback, placeholders, plurals, dictionary parity, and leftover Vietnamese text in `src/lib/i18n.test.ts`
- [X] T003 Create the active language, `t()`, `Text`, and `TextError` in `src/lib/i18n.ts`
- [X] T004 Create the dictionaries in `src/lib/locales/en.ts` and `src/lib/locales/vi.ts`
- [X] T005 Add `Settings.language` with its default and validation (data-model.md, `Settings.language`) in `src/lib/storage.ts`, and the loader in `src/lib/language.ts`
- [X] T006 Create `startI18n()`, `useLang()`, and `useText()` in `src/shared/i18n.ts`

## Phase 3: User Story 1 - English by default (P1) 🎯 MVP

**Independent test**: A new installation shows only English on every screen and notification.

- [X] T007 [P] [US1] Translate shared parts in `src/shared/components.tsx`, `src/shared/editor.tsx`, `src/shared/theme.ts`
- [X] T008 [P] [US1] Translate the popup in `src/popup/main.tsx`, `inbox.tsx`, `message-view.tsx`, `calendar.tsx`, `mail-store.ts`
- [X] T009 [P] [US1] Translate the compose window in `src/compose/main.tsx`, `template-picker.tsx`, `compose-init.ts`
- [X] T010 [P] [US1] Translate settings in `src/settings/main.tsx`, `accounts.tsx`, `notifications.tsx`, `templates.tsx`, `theme.tsx`
- [X] T011 [P] [US1] Translate errors in `src/lib/auth.ts`, `oauth.ts`, `http.ts`, `templates.ts` and update their tests
- [X] T012 [P] [US1] Translate notifications, reminders, and the tooltip in `src/background/notifier.ts`, `calendar-reminder.ts`
- [X] T013 [P] [US1] Make the text shown by the browser English in `src/manifest.ts`, and set `lang` and neutral titles in the three `index.html` files

## Phase 4: User Story 2 - Switch to Vietnamese (P1)

**Independent test**: Choose "Tiếng Việt"; every window changes at once and stays changed after a restart.

- [X] T014 [US2] Add the language selector to `src/settings/main.tsx` and `src/settings/settings.css`
- [X] T015 [US2] Refresh the tooltip when the language changes in `src/background/index.ts`

## Phase 5: User Story 3 - Dates, times, and counts (P2)

**Independent test**: The same messages and events show natural dates, times, and counts in both languages.

- [X] T016 [US3] Write failing tests in `src/lib/format.test.ts`, then create `src/lib/format.ts`
- [X] T017 [US3] Replace every fixed `vi-VN` format in `src/popup/`, `src/compose/`, `src/background/`, `src/lib/templates.ts`

## Phase 6: User Story 4 - Built-in email content (P3)

**Independent test**: Untouched templates follow the language; a changed list never does.

- [X] T018 [US4] Write failing tests for template defaults in `src/lib/storage.test.ts` and for account removal in `src/lib/auth.test.ts`
- [X] T019 [US4] Add English templates in `src/lib/default-templates.ts` and the language-aware default (data-model.md, `Templates`) in `src/lib/storage.ts`
- [X] T020 [US4] Stop account removal from saving an untouched template list in `src/lib/auth.ts`, and reload templates on a language change in `src/shared/components.tsx`

## Phase 7: Polish

- [X] T021 [P] Update `README.md` and `SETUP.md` (FR-020)
- [X] T022 Run the type check, tests, and both builds
- [ ] T023 Check both languages in a real browser, following quickstart.md (done in Firefox with mocked Google data; still to do: install the build and check a restart, a notification, and the icon tooltip)

## Dependencies

- Phase 2 blocks everything else. US1 comes before US2. US3 and US4 depend only on Phase 2, but T017 edits files from T008, T009, T011, and T012.
- T007 to T013 touch different files and can run in parallel.

## Implementation Strategy

US1 and US2 must ship together: English alone would take the Vietnamese interface away from current users.
