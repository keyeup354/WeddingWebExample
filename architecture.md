# Architecture & Design — Rose & Vow

## Product
A single, long-scrolling, browser-native wedding invitation. It is served as static HTML, CSS and ES modules on the managed WebDev preview port; no application server, database or third-party runtime API is needed. RSVP entries use localStorage and are intentionally per-browser only.

## Design
- **Movement:** Victorian botanical scrapbook, expressed as layered archival stationery rather than a modern web template.
- **Principles:** tactile warmth; intimate editorial pacing; restrained ornament; clear readable guest details.
- **Color:** parchment beige, aged cream, sepia ink and oxblood roses evoke a kept paper invitation.
- **Layout:** narrow 500px invitation leaf on desktop and full-width natural paper scroll on mobile; sections flow as chapters rather than dashboard cards.
- **Signature:** fine double-rule paper edges; rose/butterfly/leaf motifs; tilted torn-edge portrait frames and letterpress-style dividers.
- **Interaction:** soft, unhurried motion; invitation opens to its first content; guest response and music are visitor-initiated.
- **Animation:** restrained IntersectionObserver fade-up, two slow cover flourishes, rotating record only during playback; obey reduced-motion preference.
- **Type:** Cormorant Garamond for editorial serif, Great Vibes for couple lettering, Lato for compact labels.
- **Brand:** a lovingly kept invitation for family and friends; nostalgic, tender, personal.
- **Voice:** warmly formal, prayerful and intimate. Example: “scroll slowly, with love”; “Kehadiran dan doa restu Anda adalah hadiah paling berarti bagi kami.”
- **Wordmark:** names as a paired handwritten script with a small floral ampersand.
- **Signature color:** muted oxblood `#773B3A`.

## Source layout
- `index.html`: semantic invitation page and content anchors.
- `styles.css`: parchment textures, decorative motif and mobile-first presentation.
- `app.js`: personalization, countdown, calendar, photo binding, guestbook, RSVP, clipboard, music and reveals.
- `wedding.config.js`: all editable event, guest, names, parent names, venue, URL, gift details, timeline text, photo filenames, audio filename and sample messages.
- `public/images/`: user-replaceable photographs named by `wedding.config.js` (`cover-groom.jpg`, `cover-bride.jpg`, `groom-portrait.jpg`, `bride-portrait.jpg`, `story-1.jpg` to `story-3.jpg`).
- `public/audio/wedding-waltz.mp3`: replaceable background audio.
- `public/manus-routes.json`: the root page route manifest.

## Persistence
`rose-vow-demo-rsvps-v1` and `rose-vow-demo-wishes-v1` are stored in browser localStorage. Demo wishes are initialized from the configuration in memory. For a real cross-device guestbook, replace the storage adapter with a database-backed endpoint; the current preview intentionally has no shared persistence.
