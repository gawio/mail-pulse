# Mail Pulse

A small **Gmail + Google Calendar** extension for **Firefox, Chrome, and Edge**. Read, answer, and write email from a
toolbar popup, without keeping Gmail open.

It is made for personal use: you build it yourself with your own Google login settings. It has no server and no
tracking, and it only talks to Google.

**To install or update it, follow [SETUP.md](SETUP.md).**

## What it does

- Shows your unread count on the toolbar icon, checking every 10 seconds by default.
- Reads, archives, and trashes mail in a popup (click the icon or press **Alt+Shift+M**).
- Writes mail with formatting, attachments, templates, and drafts saved to Gmail.
- Shows your next 7 days of events, sends reminders, and creates events with Google Meet.
- Supports several Google accounts, with one combined inbox.
- Works on several computers with the same Google account.
- Has light and dark themes.

The interface is in English by default. To use Vietnamese, open Settings and choose **Tiếng Việt** under
**Language / Ngôn ngữ**. The choice is saved on each computer.

## Everyday commands

Run these in the project folder. `make` on its own lists them all.

| Command | Result |
|---|---|
| `make sign` | Signed Firefox add-on (`.xpi`) in `web-ext-artifacts/` |
| `make firefox` | Unsigned Firefox build: `mail-pulse-firefox.zip` |
| `make chrome` | Chrome/Edge build: `dist/` and `mail-pulse-edge.zip` |
| `make test` | Runs the tests |

**Do not share the built files.** They contain your Google client secret.

## Good to know

- **Deleting mail** only moves it to Trash. Mail Pulse never asks for permission to delete permanently.
- **Removing an account** only affects the computer you are using. To cut off every computer, for example after losing a
  laptop, use <https://myaccount.google.com/permissions>.
- **A `!` on the icon** means an account needs you to sign in again.
- **New-mail notifications** are off by default. Turn them on in Settings → Notifications.
- **Images from the internet** are blocked in emails until you click **Show images**.

---

## Technical details

You do not need this part to use Mail Pulse.

### Privacy and storage

| Data | Where it is kept |
|---|---|
| Email and calendar content | In memory only, never written to disk |
| Accounts, settings, templates, IDs of mail already notified | On this computer (`storage.local`) |
| Refresh tokens (long-lived Google logins) | On this computer (`storage.local`), unencrypted |
| Access tokens (about 1 hour), unread counts, recently seen addresses | In memory (`storage.session`), cleared when the browser closes |
| Drafts | In Gmail |

Uninstalling the extension clears everything it stored on that computer.

### Signing in

- Uses the OAuth authorization code flow with PKCE and a *Web application* client.
- Each computer gets its own refresh token. Google only sends one the first time an account gives access, so other
  computers ask for theirs in a second sign-in window (`prompt=consent`).
- Network and Google server errors are retried automatically. Only `invalid_grant` asks you to sign in again.

### Google permissions (scopes)

| Scope | Used for |
|---|---|
| `openid`, `email`, `profile` | Identify the account |
| `https://www.googleapis.com/auth/gmail.modify` | Read, label, trash, and send mail, and manage drafts |
| `https://www.googleapis.com/auth/calendar.events` | Read and create events |
| `https://www.googleapis.com/auth/calendar.calendarlist.readonly` | List your calendars |

### Browser permissions

| Permission | Used for |
|---|---|
| `identity` | Google sign-in window |
| `alarms` | Keeping mail checks, calendar sync, and reminders running |
| `notifications` | Event reminders and optional new-mail notifications |
| `storage` | The data listed above |

### Checking for mail

Each check makes one `history.list` request per account. Unread counts are only reloaded when the mailbox has changed.
Browsers do not allow alarms under 30 seconds, so a background loop does the checking and an alarm restarts it if the
browser stops it.

### Showing email safely

Email HTML is cleaned and shown in a sandboxed frame where scripts and forms cannot run. The code never puts email
content into extension pages with `innerHTML`.

Mozilla's validator still reports one `innerHTML` warning. It comes from the Preact library, in a feature Mail Pulse
does not use.

### Browser differences

| | Chrome / Edge | Firefox |
|---|---|---|
| Buttons on new-mail notifications | Yes | No |
| Clicking a mail notification | Opens the popup if supported, otherwise a tab | Opens a tab |
| Clicking an event reminder | Opens Google Calendar, with a separate Meet button | Opens Google Meet, or Calendar if there is no Meet link |

### Known limits

- Forwarded mail keeps its attachments but loses images placed inside the text.
- A draft may miss its last few seconds of changes if you close the window. It is auto-saved every 10 seconds.

### Code layout

| Folder | Contents |
|---|---|
| `src/background/` | Mail checks, notifications, reminders |
| `src/popup/` | Inbox, message view, calendar |
| `src/compose/` | Compose window |
| `src/settings/` | Settings page |
| `src/lib/` | Sign-in, Google APIs, storage, email parsing and cleaning |
| `src/lib/locales/` | Interface text in English and Vietnamese |
| `src/shared/` | Theme, common components, editor |
| `src/manifest.ts` | Extension manifest and version number |
| `scripts/` | Extension key and icon generators |

Built with TypeScript, Vite, and Preact (the only runtime dependency).

## License

MIT
