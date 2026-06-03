# European Basketball Intelligence Dashboard

Bilingual (Hebrew UI / English content), responsive daily front-office briefing.

## Files
- `index.html` — UI + render logic (no build step).
- `data.js` — **the only file to update daily.** Holds the full day's report in `window.DASHBOARD_DATA`.

## View locally
```bash
cd ~/euro-basket-dashboard
python3 -m http.server 8765
```
- Desktop: http://localhost:8765/
- Phone (same Wi-Fi): http://<your-LAN-IP>:8765/

## Daily refresh
Regenerate `data.js` each morning (re-run the source research, rewrite the object).
Everything on the page is driven by that single file — no other edits needed.

## PDF
"⬇️ הורדת PDF" button in the header exports an A4 PDF (`EuroBasket-Intel-<date>.pdf`)
via html2pdf, with a browser-print fallback.

## Deploy (permanent public link)
GitHub Pages (free):
```bash
git init && git add -A && git commit -m "dashboard"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
# then enable Pages: repo Settings → Pages → branch=main, folder=/(root)
```
Site is then live at `https://<user>.github.io/<repo>/` and works on any device.
