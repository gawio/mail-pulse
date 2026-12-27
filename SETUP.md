# Mail Pulse setup

Pick what you want to do:

| I want to… | Go to |
|---|---|
| Install a new version I just changed | [Update](#update) |
| Use Mail Pulse on another computer | [Add another computer](#add-another-computer) |
| Set everything up from zero | [First-time setup](#first-time-setup) |
| Fix a problem | [Troubleshooting](#troubleshooting) |

Run all commands in the project folder. Button names are shown *in italics*, in English. If you updated from a
Vietnamese-only version, choose *Tiếng Việt* under *Language / Ngôn ngữ* in Settings to switch back.

---

## Update

### Firefox

1. Open `src/manifest.ts` and increase `version`, for example `0.1.2` → `0.1.3`. Mozilla refuses a version it has
   already received.
2. Build and sign:
   ```bash
   make sign
   ```
   The first time, [add your Mozilla keys](#mozilla-keys). If you would rather use the website, see
   [Sign on Mozilla's website](#sign-on-mozillas-website).
3. Drag the new `.xpi` from `web-ext-artifacts/` into Firefox and click **Add**.
4. Copy the same `.xpi` to your other computers and install it there too.

Do not uninstall the old version first. Installing over it keeps your accounts and settings.

### Chrome or Edge

1. Build:
   ```bash
   make chrome
   ```
2. Open `chrome://extensions` or `edge://extensions` and click **reload** on Mail Pulse.
3. On other computers, unzip `mail-pulse-edge.zip` over the folder you loaded before, then click **reload**.

---

## Add another computer

You do not need to build again or change anything in Google Cloud.

1. Copy the built file to the other computer and install it:
   - **Firefox:** drag the signed `.xpi` into Firefox.
   - **Chrome or Edge:** unzip `mail-pulse-edge.zip`, then [load the folder](#load-it-in-chrome-or-edge).
2. Open Mail Pulse → *Settings → Accounts → + Add Google account* and sign in.
3. If a **second Google window** opens, approve that one too. This is normal.

> **Warning:** do not remove Mail Pulse on Google's permissions page to fix a sign-in problem. That signs out **every**
> computer.

---

## First-time setup

You need:

- Node.js with npm, `make`, and `python3`
- A Google account
- Firefox 140 or newer, Chrome, or Edge

### Step 1. Prepare the project

```bash
make install
cp .env.example .env
```

`.env` holds your private settings. Git ignores it, so it is not committed.

Then do the part for your browser:

- **Firefox:** in `.env`, set `FIREFOX_ADDON_ID` to something unique, such as `mail-pulse@your-name.local`. **Never
  change it later.** A different ID creates a separate add-on.
- **Chrome or Edge:** run `npm run gen-key`. It keeps the extension ID the same on every computer.

### Step 2. Get your redirect URI

This is the address Google uses to send you back after signing in. You will paste it into Google Cloud in step 3.

- **Chrome or Edge:** copy the `Redirect URI` printed by `npm run gen-key`.
- **Firefox:**
  1. Run `make firefox`.
  2. Open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…**, and choose
     `mail-pulse-firefox.zip`.
  3. In Mail Pulse, open *Settings → Accounts → OAuth configuration* and copy the address. It looks like
     `http://127.0.0.1/mozoauth2/<code>`.

Signing in does not work yet. That is expected.

### Step 3. Set up Google Cloud

1. Open <https://console.cloud.google.com/> and create a project.
2. In **APIs & Services → Library**, enable **Gmail API** and **Google Calendar API**.
3. In **OAuth consent screen**, choose **External** and fill in the app name and email addresses.
4. In **Data access**, add the [scopes listed in the README](README.md#google-permissions-scopes).
5. In **Audience**, click **Publish app** so the status is **In production**. You do not need to submit it for
   verification. If you leave it in *Testing*, you must sign in again every 7 days.
6. In **Credentials**, choose **Create credentials → OAuth client ID**:
   - Application type: **Web application**, even though this is an extension.
   - **Authorized redirect URIs:** paste the address from step 2 exactly. If you use both Firefox and Chrome/Edge, add
     both addresses.
7. Copy the client ID and secret into `.env`:
   ```
   VITE_GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
   VITE_GOOGLE_CLIENT_SECRET=GOCSPX-xxxx
   ```

### Step 4. Build and install

- **Firefox:** [add your Mozilla keys](#mozilla-keys), run `make sign`, then drag the `.xpi` from `web-ext-artifacts/`
  into Firefox.
- **Chrome or Edge:** run `make chrome`, then [load the `dist/` folder](#load-it-in-chrome-or-edge).

### Step 5. Sign in

1. Click the Mail Pulse icon, or press **Alt+Shift+M**.
2. Open *Settings → Accounts → + Add Google account*.
3. If Google says it "hasn't verified this app", click **Advanced → Go to … (unsafe)**. This is expected, because it is
   your own app.
4. Tick **all** the permissions and continue.

Your unread count should now appear on the icon.

---

## Reference

### Mozilla keys

Firefox only keeps add-ons signed by Mozilla. `make sign` does this for you once your keys are in `.env`:

1. Open <https://addons.mozilla.org/developers/addon/api/key/> and create a key.
2. Add it to `.env`:
   ```
   WEB_EXT_API_KEY=your JWT issuer
   WEB_EXT_API_SECRET=your JWT secret
   ```

Your add-on is signed as *unlisted*, so it does not appear in the public store. Signing usually takes a few minutes, but
can take longer.

### Sign on Mozilla's website

Use this if you do not want to create keys.

1. Run `make firefox`.
2. Open <https://addons.mozilla.org/developers/addons>, then **Mail Pulse → Upload New Version**. The first time, submit
   a new add-on instead.
3. Choose **On your own** and upload `mail-pulse-firefox.zip`.
4. When asked about source code, answer **Yes**. Commit your changes, then create the source file and upload it:
   ```bash
   git archive --format=zip -o mail-pulse-source.zip HEAD
   ```
5. In the notes for reviewers, give the build steps: `npm ci`, `cp .env.example .env`, `npm run build:firefox`.
6. When it is approved, download the `.xpi` and drag it into Firefox.

You can ignore the *Unsafe assignment to innerHTML* warning. It comes from the Preact library.

### Load it in Chrome or Edge

1. Open `chrome://extensions` or `edge://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and choose the folder.

Keep the folder afterwards, because the browser runs Mail Pulse from it.

### Flatpak browsers on Linux

A Flatpak browser cannot read the project folder until you allow it:

```bash
flatpak override --user --filesystem=/path/to/mail-pulse:ro com.google.Chrome
```

For Firefox, use `org.mozilla.firefox` instead of `com.google.Chrome`. Then close the browser completely and reopen it.

### Working on the code

| Command | Use |
|---|---|
| `npm run dev` | Rebuild for Chrome on every change, then click reload in `chrome://extensions` |
| `npm run dev:firefox` | Rebuild for Firefox on every change, then click **Reload** in `about:debugging` |
| `make test` | Run the tests |
| `npm run typecheck` | Check the types |

For `dev:firefox`, load `dist-firefox/manifest.json` as the temporary add-on.

---

## Troubleshooting

### Signing in

| Problem | Fix |
|---|---|
| `redirect_uri_mismatch` | The address in Google Cloud must exactly match the one in *Settings → Accounts → OAuth configuration*. |
| `!` on the icon | Open *Settings → Accounts* and click *Sign in again*. |
| You must sign in again every week | The Google app is still in *Testing*. Publish it ([step 3](#step-3-set-up-google-cloud)). |
| One computer signs out another | Install 0.1.2 or newer on **every** computer. |

### Installing

| Problem | Fix |
|---|---|
| Mail Pulse disappears when Firefox closes | It was loaded as a temporary add-on. Install the signed `.xpi`. |
| Firefox says the file is corrupt or not verified | You used the unsigned `.zip`. Install the `.xpi`. |
| "Version already exists" | Increase `version` in `src/manifest.ts` and sign again. |
| Mozilla says the add-on ID is already used | It belongs to another account. Use the account you signed with before. For a brand-new setup, choose another `FIREFOX_ADDON_ID` and repeat [step 2](#step-2-get-your-redirect-uri). |
| Two copies of Mail Pulse in Firefox | `FIREFOX_ADDON_ID` changed. Put the old ID back, rebuild, and remove the extra copy. |
| Blank window or missing files on Linux | See [Flatpak browsers](#flatpak-browsers-on-linux). In Firefox, load the `.zip`, not `manifest.json`. |
