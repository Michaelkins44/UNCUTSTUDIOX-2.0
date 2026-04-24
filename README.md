# UNCUTSTUDIOX Portfolio (3 pages)

Pages:
- `index.html` (Home)
- `works.html` (Works)
- `contact.html` (Contact + map + socials)

## Open it

Fastest: double-click `index.html`.

Better (local server): in PowerShell, run:

```powershell
cd "C:\Users\hp\UNCUTSTUDIOX-portfolio"
npm run dev
```

Then open `http://127.0.0.1:5500`.

## Open on Android / iPhone (same Wi‑Fi)

1. Make sure your phone and PC are on the **same Wi‑Fi** (not Guest Wi‑Fi).
2. Start the server:

```powershell
cd "C:\Users\hp\UNCUTSTUDIOX-portfolio"
npm run dev
```

3. Your PC will print a “Phone” link like `http://192.168.x.x:5500`. Open that link on your phone.

### If phone shows blank / loading forever

That means your phone can’t reach the PC yet. Fix it by allowing port 5500 in Windows Firewall.

Run this **as Administrator**:

```powershell
netsh advfirewall firewall add rule name="UNCUTSTUDIOX Portfolio 5500" dir=in action=allow protocol=TCP localport=5500
```

## Customize

- Social links: edit `index.html` + `contact.html`
- Contact email: edit `CONTACT_TO_EMAIL` in `assets/js/main.js`
- Map location: edit the Google Maps iframe `src` in `contact.html`

