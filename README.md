# 04 Static HTML build sample

Use this as a control case: static Node build should not require PM2 process startup.

Expected:
- Build creates `dist/index.html`
- xCloud serves static output
- PM2 ecosystem behavior is not the focus for this one

Suggested xCloud settings:
- Type: Node.js / Static
- Build command: `npm run build`
- Web root: `dist`
