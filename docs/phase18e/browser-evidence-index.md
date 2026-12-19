# Phase 18E browser evidence index

## Baseline

Seven genuine owner-supplied pre-Obsidian screenshots remain in [`../phase18a/evidence/before`](../phase18a/evidence/before/). No Phase 18E after screenshot was saved. The Edge reachability error was observed live in a temporary InPrivate window, but no site screenshot exists and it is not visual acceptance evidence.

## Required after screenshots

| # | Screenshot | Route / viewport | Status |
| ---: | --- | --- | --- |
| 1 | Homepage top | `/`, desktop | Pending actual Edge |
| 2 | Homepage hero | `/`, desktop | Pending actual Edge |
| 3 | Brand introduction | `/#house-title`, desktop | Pending actual Edge |
| 4 | Selected expressions | `/#expressions`, desktop | Pending actual Edge |
| 5 | Collection directory | `/collections`, desktop | Pending actual Edge |
| 6 | By Wearer | `/discover/wearer/women`, desktop | Pending actual Edge |
| 7 | By Occasion | `/discover/occasion/everyday`, desktop | Pending actual Edge |
| 8 | By Expression | `/discover/expression/sculptural-architectural`, desktop | Pending actual Edge |
| 9 | Current Edit | `/discover/current-edit/sculptural-forms`, desktop | Pending actual Edge |
| 10 | Maison | `/collections/maison`, desktop | Pending actual Edge |
| 11 | Private Salon | `/#private-salon`, desktop | Pending actual Edge |
| 12 | Footer | `/`, footer position | Pending actual Edge |
| 13 | Selection Tray | `/selection`, desktop | Pending actual Edge |
| 14 | Comparison | `/selection/compare`, desktop | Pending actual Edge |
| 15 | Homepage | `/`, 390×844 | Pending actual Edge |
| 16 | Mobile navigation | `/`, 390×844 | Pending actual Edge |
| 17 | Discovery | `/discover/occasion/travel-signatures`, 360×800 | Pending actual Edge |
| 18 | Video playback | `/` AA-0065 and `/collections/maison` AA-0002 | Pending actual Edge |

Use a fresh browser context on the same Windows host as the running server. Do not remove or alter the owner's normal Edge profile. Record route, viewport, date and operator for each genuine capture. Do not use the existing before images as after evidence.

## PowerShell + manual Edge continuation

1. Open an interactive PowerShell window on the Windows desktop and run:

   ```powershell
   Set-Location C:\jwellery\atelier-aurelia
   Get-Content .next\BUILD_ID
   $port = 3010
   Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue
   ```

   Confirm the build ID is `C0-4rImzOIcIMiAKEZOCR`. If a listener exists, inspect its PID and command line before choosing a different confirmed free loopback port. Do not stop an unknown listener. Keep the production server in this PowerShell window:

   ```powershell
   npm.cmd run start -- --hostname 127.0.0.1 --port 3010
   ```

2. In Edge, open a new InPrivate window and visit `http://127.0.0.1:3010`. Confirm the site title and build-serving window. If it does not load, record the exact browser error and stop; do not change firewall or proxy settings.
3. Capture the 18 genuine screenshots above using the requested viewport sizes; save original PNG files under `docs/phase18e/evidence/` with descriptive filenames. For a size, use Edge responsive device emulation if available or resize the browser content viewport and record the actual dimensions. Do not crop or alter the evidence.
4. Open DevTools with F12. Review Console and Network without filtering errors. Record failed requests and the route. For AA-0065 on `/`, and AA-0002 on `/collections/maison`, test poster, Play, Pause, Resume and visible frame progression. Record the video element state listed in `video-playback-report.md`; inspect the media request and console output.
5. Test desktop and mobile navigation, search, discovery links, empty Selection Tray, browser Back/Forward, Escape and focus. Since the catalogue is empty, do not invent products to test add/remove behavior. Append exact viewport, route, result, evidence filename and operator to this index and the relevant review report.

