# Feature Specification: Reply to Calendar Invitations

**Feature Branch**: `002-reply-calendar-invitations`

**Created**: 2026-12-27

**Status**: Draft

**Input**: User description: "Let me reply Yes, No, or Maybe to calendar invitations from the event view"

## User Scenarios & Testing *(mandatory)*

Today the event view shows who accepted or declined, but the user must open Google Calendar to answer an invitation. This feature lets them answer in Mail Pulse.

### User Story 1 - Answer an invitation (Priority: P1)

A user opens an event that someone else invited them to. They see whether they have answered, choose Yes, No, or Maybe, and Mail Pulse confirms that the reply was saved.

**Why this priority**: This is the whole request. It delivers value without the other stories.

**Independent Test**: From another account, invite the user to a one-time event. Open it in Mail Pulse, choose Yes, and check that Google Calendar and the organizer both show the acceptance.

**Acceptance Scenarios**:

1. **Given** an unanswered invitation, **When** the user opens the event, **Then** Yes, No, and Maybe are shown, none is selected, and the view says that no reply has been sent.
2. **Given** an open invitation, **When** the user chooses Yes, No, or Maybe, **Then** the choice is shown as selected, a confirmation appears, and the user's entry in the attendee list changes to match.
3. **Given** a saved reply, **When** the organizer or the user opens the event in Google Calendar, **Then** the same reply is shown there.
4. **Given** a saved reply, **When** the user goes back to the calendar and opens the event again, **Then** the saved reply is still selected.
5. **Given** an event the user created, or one they were not invited to, **When** they open it, **Then** no reply choices are shown.

---

### User Story 2 - Change an answer (Priority: P2)

A user's plans change. They open an event they already answered and choose a different reply. Reminders follow the new answer.

**Why this priority**: Plans often change, but the first answer is useful on its own.

**Independent Test**: Accept an event that starts later the same day, change the reply to No, and check that no reminder appears. Change it back to Yes before the reminder time, and check that the reminder appears.

**Acceptance Scenarios**:

1. **Given** the user accepted an event, **When** they choose No, **Then** the new reply replaces the old one in Mail Pulse and in Google Calendar.
2. **Given** the user chose No before the reminder time, **When** that time comes, **Then** Mail Pulse shows no reminder for the event.
3. **Given** the user changed No to Yes or Maybe before the reminder time, **When** that time comes, **Then** Mail Pulse shows the reminder.

---

### User Story 3 - Answer a repeating event (Priority: P3)

A user is invited to a weekly meeting. They answer for the one date they opened, or for every date in the series.

**Why this priority**: Repeating meetings are common. Until this story is ready, a reply applies only to the date the user opened.

**Independent Test**: Invite the user to a weekly event. Decline one date and check that the others are unchanged. Then accept the whole series and check that the other dates show the acceptance.

**Acceptance Scenarios**:

1. **Given** a date of a repeating event is open, **When** the user chooses a reply, **Then** Mail Pulse asks whether it applies to "This event" or "All events", and nothing is sent before they answer.
2. **Given** that question is shown, **When** the user chooses "This event", **Then** only that date changes.
3. **Given** that question is shown, **When** the user chooses "All events", **Then** the reply applies to the whole series.
4. **Given** that question is shown, **When** the user cancels, **Then** no reply is sent and the previous one stays selected.

### Edge Cases

- **The reply cannot be saved** (no connection, or Google refuses it): the previous reply is shown again with an error message, and the user can try again.
- **Repeated clicks**: while a reply is being saved, the choices cannot be used, so only one reply is sent.
- **The same reply again**: choosing the reply already selected sends nothing.
- **The event was cancelled or deleted** after it was opened: the user is told that it is no longer available.
- **The event changed elsewhere** after it was opened: only the user's own reply changes. New times, details, and other people's replies are kept.
- **Several connected accounts are invited**: the reply is sent for the account shown in the event view. The others are not changed.
- **The calendar is read-only for the user**: no reply choices are shown.
- **A very large meeting** whose full guest list is not available: the user can still reply, and no other guest is removed.
- **The account needs a new sign-in**: the user sees the existing sign-in message, and no reply is recorded.

## Requirements *(mandatory)*

### Functional Requirements

**Showing the choices**

- **FR-001**: The event view MUST offer Yes, No, and Maybe when the displayed account is a guest of an event organized by someone else.
- **FR-002**: The event view MUST NOT offer them when the user organizes the event, is not a guest, or cannot change the calendar.
- **FR-003**: The event view MUST show the user's current reply, or that they have not replied.
- **FR-004**: When more than one account is connected, the event view MUST make clear which account the reply is for.

**Sending a reply**

- **FR-005**: Users MUST be able to reply with one action for a one-time event.
- **FR-006**: The reply MUST be saved to Google Calendar for the displayed account, and the organizer MUST be notified as they are when the user replies in Google Calendar.
- **FR-007**: A reply MUST change only the user's own response. Event details, other guests, and their responses MUST stay unchanged.
- **FR-008**: Users MUST be able to change their reply at any time while the event is shown in Mail Pulse.
- **FR-009**: Mail Pulse MUST NOT send a second reply while one is being saved, or when the chosen reply is already selected.
- **FR-010**: For a repeating event, Mail Pulse MUST ask whether the reply applies to this event or to all events before sending it.

**After a reply**

- **FR-011**: Mail Pulse MUST confirm a saved reply and update the user's entry in the attendee list without a manual refresh.
- **FR-012**: If a reply is not saved, Mail Pulse MUST show the previous reply again and explain the problem.
- **FR-013**: Mail Pulse MUST NOT remind the user about an event they declined before the reminder time.
- **FR-014**: Mail Pulse MUST remind the user about an event whose reply changed from No to Yes or Maybe before the reminder time.

**General**

- **FR-015**: All new text MUST be available in English and Vietnamese.
- **FR-016**: The choices MUST work with a keyboard, and screen readers MUST announce which one is selected.
- **FR-017**: The feature MUST NOT require the user to grant new permissions or sign in again.

### Key Entities

- **Invitation**: an event organized by someone else that lists one of the user's accounts as a guest. It is a one-time event or one date of a repeating event.
- **Reply**: the user's answer to an invitation: Yes, No, Maybe, or not answered. It belongs to one account, and to one date or a whole series.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can answer a one-time invitation within 10 seconds of opening the event, without leaving Mail Pulse.
- **SC-002**: With a normal connection, 95% of replies are confirmed within 2 seconds.
- **SC-003**: In every test, the reply in Google Calendar matches the one Mail Pulse confirmed.
- **SC-004**: In every test, event details and other guests' responses are the same before and after a reply.
- **SC-005**: Every failed reply shows an error, and Mail Pulse never shows an unsaved reply as saved.
- **SC-006**: No reminder appears for an event declined before its reminder time.

## Assumptions

- The organizer is notified in the usual Google Calendar way, which may include an email. Mail Pulse has no option to reply silently.
- Declined events stay visible in the calendar, as they do today, so that the user can change their mind.
- "All events" covers the whole series. "This and following events" is not offered.
- When the combined view shows one copy of an event shared by several accounts, the user can select a single account in the popup to reply for it.
- A reminder that has already appeared is not taken back or shown again after a reply changes.
- Replying needs a connection. Replies are not stored to be sent later.
- Out of scope: adding a note to a reply, proposing a new time, replying from the calendar list, from a notification, or from an invitation email, and editing or deleting events.
- Depends on the existing event view, event reminders, and language support.
