PAL FOUNDATION — Minimal static prototype

How to view locally:

1. Open `index.html` in a browser (double-click or use a simple static server).

Optional: serve with Python:

```powershell
# from the site folder
python -m http.server 8000
# then open http://localhost:8000
```

Behavior:
- Click any service button to open the application modal.
- Fill required basic details; `Next` enables after valid inputs (mobile expects 10 digits).
- Upload required documents, then `Submit` shows a Thank You screen with a generated reference number.

Notes:
- This is a front-end prototype; implement a backend to persist submissions and files when ready.
