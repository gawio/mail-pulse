# Quickstart: Checking the Feature

```sh
npm run typecheck
npm test
npm run build            # Chrome/Edge: dist/
npm run build:firefox    # Firefox: dist-firefox/
```

Load `dist/` as an unpacked extension with a new browser profile, then check:

1. **Default**: with the browser in Vietnamese, the popup, compose window, and settings are in English.
2. **Switch**: in settings, choose "Tiếng Việt" under "Language / Ngôn ngữ". The page changes immediately and stays Vietnamese after a browser restart.
3. **Open windows**: write an unsent message, switch language, and confirm that the labels change and the message does not.
4. **Templates**: with an untouched list, the five templates follow the language. Edit one, switch, and confirm the list no longer changes.
5. **Background**: check the icon tooltip, a new-mail notification, and an event reminder in each language.
6. **Email text**: reply and forward in each language and check the added lines.
