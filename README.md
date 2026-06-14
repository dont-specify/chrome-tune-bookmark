# DayNday Bookmark

A Chrome extension — click the toolbar icon once to automatically bookmark the current page into a date-based folder.

Bookmark path: `Other Bookmarks > DayNday > YYYY > MM > YYYYMMDD`

---

## Installation

1. Download this repository as a ZIP or clone it.
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (top right)
4. Click **"Load unpacked"**
5. Select the downloaded folder

The extension icon will appear in the Chrome toolbar after installation.

---

## Usage

On any page you want to save, **click the toolbar icon** and it will be bookmarked automatically into today's date folder.

- Success: `OK` badge displayed
- Failure: `ERR` badge displayed

(Badge disappears automatically after 2 seconds)

---

## Keyboard Shortcut (Optional)

You can assign a custom shortcut at `chrome://extensions/shortcuts`.

> ⚠️ Do not set shortcuts in manifest.json as they may conflict with Chrome's built-in shortcuts. Always assign them manually on the page above.

---

## First Use

The `DayNday` folder under `Other Bookmarks` does not need to exist beforehand.  
It will be created automatically on your first bookmark.

---

## File Structure

```
├── manifest.json   # Manifest V3 config
├── background.js   # Service worker, bookmark creation logic
├── icon16.png
├── icon48.png
└── icon128.png
```
