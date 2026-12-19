# Phase 18F.4 — Owner desktop Edge handoff checklist

Run the launcher in Windows PowerShell 5.1 on the same desktop where Edge will be reviewed:

```powershell
& "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "C:\jwellery\atelier-aurelia\scripts\phase18f\Start-AtelierAurelia-EdgeReview.ps1"
```

Before browser review, confirm the launcher prints all of these:

- `VERIFIED_URL` using `http://127.0.0.1:<port>`.
- `PORT` and `NODE_PID`.
- `BUILD_ID=rrdfI2ZGBB8ALMUVSmv24`.
- `LOG_DIRECTORY` under the desktop user's `%LOCALAPPDATA%\AtelierAurelia\Phase18F`.
- `EDGE_LAUNCHED=1`.

If any check fails, do not open a guessed URL. Keep the timestamped logs and provide the complete PowerShell output plus the log directory. Do not stop an unfamiliar process or change firewall/proxy settings.

After Edge opens, manually review the homepage at desktop and mobile sizes and capture genuine screenshots. This launcher does not certify visual quality, keyboard accessibility, console/network cleanliness, media rights, or commercial readiness. Keep those gates open until evidence is reviewed.
