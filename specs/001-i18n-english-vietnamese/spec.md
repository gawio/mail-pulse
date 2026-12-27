# Feature Specification: English and Vietnamese Interface

**Feature Branch**: `001-i18n-english-vietnamese`

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "I want a i18n feature default is English, and then second it Vietnamese"

## User Scenarios & Testing *(mandatory)*

Today the whole Mail Pulse interface is in Vietnamese only. This feature makes English the default and offers Vietnamese as the second language.

### User Story 1 - Use Mail Pulse in English by default (Priority: P1)

A person opens Mail Pulse without choosing a language. Everything Mail Pulse says to them is in English: the inbox, message view, calendar, compose window, settings, notifications, and error messages.

**Why this priority**: English is the requested default, and no English interface exists today.

**Independent Test**: Install Mail Pulse with no saved settings, go through every screen and trigger each notification type. All Mail Pulse text is in English.

**Acceptance Scenarios**:

1. **Given** a fresh installation, **When** the user opens the popup, compose window, or settings, **Then** all Mail Pulse text is in English, including button tooltips and screen-reader labels.
2. **Given** a fresh installation in a browser set to Vietnamese or any other language, **When** the user opens Mail Pulse, **Then** the interface is still in English.
3. **Given** no language has been chosen, **When** a new-mail notification or event reminder appears, **Then** its text and buttons are in English.
4. **Given** no language has been chosen, **When** an action fails (for example, sending without a recipient), **Then** the Mail Pulse error message is in English.

---

### User Story 2 - Switch to Vietnamese and keep it (Priority: P1)

A Vietnamese-speaking user opens settings, picks "Tiếng Việt", and sees Mail Pulse in Vietnamese from then on. They can switch back to English the same way.

**Why this priority**: Current users rely on the Vietnamese interface. Without this option, the new default would take it away from them.

**Independent Test**: Choose "Tiếng Việt" in settings, check every screen and notification, restart the browser, and confirm Vietnamese is still used.

**Acceptance Scenarios**:

1. **Given** the interface is in English, **When** the user selects "Tiếng Việt" in settings, **Then** the settings page changes to Vietnamese immediately, without a save button or reload.
2. **Given** Vietnamese is selected, **When** the user restarts the browser or updates Mail Pulse, **Then** the interface is still in Vietnamese.
3. **Given** Vietnamese is selected, **When** a new-mail notification or event reminder appears, **Then** its text and buttons are in Vietnamese.
4. **Given** a compose window with unsent content is open, **When** the user changes the language, **Then** the window's labels change language, and the recipients, subject, body, and attachments are unchanged.
5. **Given** the user cannot read the current language, **When** they look at the language choices, **Then** each language is listed by its own name ("English", "Tiếng Việt").

---

### User Story 3 - Dates, times, and counts read naturally (Priority: P2)

Dates, times, weekday names, and message counts follow the chosen language, so the screen never mixes the two.

**Why this priority**: Mixed-language dates look broken and numeric dates can be misread, but the app is usable without this.

**Independent Test**: View the same messages and events in each language and compare the dates, times, and counts.

**Acceptance Scenarios**:

1. **Given** English is active, **When** the user views the calendar, **Then** weekday names and labels such as "Today", "Tomorrow", and "All day" are in English.
2. **Given** Vietnamese is active, **When** the user views the same screens, **Then** dates and times appear as they do today.
3. **Given** English is active, **When** a count is shown, **Then** it uses the correct singular or plural form ("1 new message", "2 new messages").

---

### User Story 4 - Built-in content for emails matches the language (Priority: P3)

The built-in email templates, and the text Mail Pulse adds to replies and forwards, match the chosen language. Templates the user has created or edited are never changed.

**Why this priority**: This text can reach other people, so it should match, but the user can already edit it before sending.

**Independent Test**: In each language, on an installation with an untouched template list, insert a built-in template, then start a reply and a forward. Repeat with an edited template list.

**Acceptance Scenarios**:

1. **Given** the user has never changed the template list, **When** they open it, **Then** the five built-in templates, including their fill-in field names, are in the active language.
2. **Given** the user has added, edited, deleted, or imported any template, **When** the language changes, **Then** the template list stays exactly as it was.
3. **Given** English is active, **When** the user replies to or forwards a message, **Then** the lines Mail Pulse adds ("On … wrote:", "From", "Date", "Subject", "To") are in English, and the original message is not translated.

### Edge Cases

- **Upgrading from the Vietnamese-only version**: no language choice exists yet, so the interface changes to English. All other settings, accounts, and saved templates are kept.
- **Invalid saved language**: if the saved choice is missing, damaged, or unsupported, English is used.
- **Missing translation**: if a Vietnamese text is missing, the English text is shown, never a blank or an internal code.
- **Text from elsewhere**: emails, event details, calendar names, contact names, and error details from Google appear exactly as received.
- **Language changed during a reply or forward**: text already placed in the message body stays in the language it was created in.
- **Notifications already on screen**: they keep their original language; later ones use the new language.
- **Longer text**: labels in either language must not be cut off or push controls out of reach in the popup.

## Requirements *(mandatory)*

### Functional Requirements

**Choosing a language**

- **FR-001**: Mail Pulse MUST support exactly two interface languages in this release: English and Vietnamese.
- **FR-002**: Mail Pulse MUST use English whenever the user has not chosen a language, regardless of the browser or system language.
- **FR-003**: Users MUST be able to choose the language in settings, with each language shown by its own name.
- **FR-004**: Mail Pulse MUST save the choice and keep it across browser restarts and updates.
- **FR-005**: A language change MUST apply without a reload to every open Mail Pulse window, the toolbar icon tooltip, and later notifications.
- **FR-006**: A language change MUST NOT alter or discard unsent messages, unfinished forms, accounts, or other settings.

**What is translated**

- **FR-007**: All text written by Mail Pulse MUST be available in both languages: labels, buttons, placeholders, tooltips, window titles, status and confirmation messages, empty states, notifications, reminders, errors, and screen-reader labels.
- **FR-008**: Content from the user, from other people, or from Google MUST be shown unchanged.
- **FR-009**: Each window MUST declare its active language so that screen readers pronounce it correctly.
- **FR-010**: Mail Pulse MUST show the English text when a Vietnamese translation is missing.
- **FR-011**: Mail Pulse MUST NOT briefly show text in the other language when a window opens.
- **FR-012**: Text that the browser itself shows about Mail Pulse, such as the add-on description and the keyboard shortcut description, MUST be in English.

**Dates, times, and counts**

- **FR-013**: Dates, times, and weekday names MUST follow the active language, including the date inserted by templates.
- **FR-014**: English dates MUST NOT use an ambiguous all-number day and month order; the month MUST be written as a name.
- **FR-015**: Both languages MUST use the 24-hour clock, as Mail Pulse does today.
- **FR-016**: Counts in English MUST use correct singular and plural forms.

**Email content**

- **FR-017**: Built-in templates MUST be available in both languages and follow the active language until the user first changes the template list.
- **FR-018**: Mail Pulse MUST NOT translate, replace, or reset a template list the user has changed.
- **FR-019**: Text that Mail Pulse adds to replies and forwards MUST use the language active when the message was started.

**Documentation**

- **FR-020**: The user documentation MUST state the supported languages and default, explain how to switch, and refer to interface labels by their English names.

### Key Entities

- **Language preference**: the user's chosen interface language, English or Vietnamese. It is one choice for the whole installation, shared by all connected Google accounts. When absent, English applies.
- **Interface text**: a piece of text written by Mail Pulse, with an English version (required) and a Vietnamese version.
- **Built-in template**: one of the five ready-made emails, with an English and a Vietnamese version. It becomes ordinary user content once the user changes the template list.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a review of every screen, notification, and Mail Pulse error message, 100% of Mail Pulse text appears in the active language, for both languages.
- **SC-002**: A new installation shows English on first open in 100% of tests, including in browsers set to Vietnamese.
- **SC-003**: A user can find the language setting and switch in under 30 seconds, even when they cannot read the current language.
- **SC-004**: All open Mail Pulse windows show the new language within 1 second of the choice.
- **SC-005**: No unsent message content, account, setting, or user-changed template is lost or altered when upgrading or switching language.
- **SC-006**: Every control stays readable and usable in both languages at the popup's normal size.

## Assumptions

- "Default is English" applies to everyone, including existing users. They must select Vietnamese once after updating.
- The browser's language is not detected automatically.
- The choice is stored on each computer, like the other Mail Pulse settings, and does not sync between computers.
- The current Vietnamese wording is kept as the Vietnamese version; rewriting it is not part of this feature.
- The interface language also sets the language of text added to replies and forwards. There is no separate setting for outgoing mail.
- Out of scope: other languages, translating email or event content, a Vietnamese version of the documentation, and developer-only log messages.
