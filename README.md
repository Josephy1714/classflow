# CLASSFLOW

**Your University of Nairobi semester, organised in one place.**

CLASSFLOW is a mobile-first academic timetable and semester workspace. The first release is deliberately limited to University of Nairobi (UoN) timetable imports.

## Current features
- Overview dashboard with semester counts and upcoming classes.
- Seven-day timetable (Monday–Sunday), including session creation, editing and deletion.
- Automatic overlap detection for classes scheduled at the same time.
- Unit management and assignment tracking.
- Attendance page for recording present/absent status.
- UoN timetable import from PDF, PNG, JPG/JPEG, WEBP and BMP.
- PDF text extraction with scanned-PDF OCR fallback; image OCR runs in the browser using Tesseract.js.
- UoN import validation before sessions are shown.
- Import review screen: edit detected unit, day, times and venue or remove rows before importing.
- JSON backup export and restore.
- Installable PWA foundation and service-worker receiver for Web Push notifications.

## UoN-only import scope
The initial importer recognises official University of Nairobi identifiers and the supported MATH-BSc-SDS timetable header. Other universities' timetables and generic spreadsheet/word-processing timetable imports are intentionally not supported in this first release.

## Run locally
```bash
npm install
npm run dev
```

## Build and test
```bash
npm test
npm run build
npm run preview
```

GitHub Actions runs the OCR regression tests and production build on pushes and pull requests to `main`.

## Important limitations
- OCR extraction is reviewed before saving; users should verify course codes, days, times and venues.
- The first OCR profile targets the UoN timetable format currently represented by the committed test fixtures. Additional UoN faculties/campuses will be added after their formats are tested.
- Academic records are stored in browser local storage. Clearing browser data can remove them; export a JSON backup regularly.
- The service worker can display incoming Web Push messages, but the project does not yet include a push sender, subscription database, VAPID secrets or scheduler. It therefore does not promise reminders while the browser is closed.
- Authentication and cloud synchronisation are not yet included.

## Privacy
OCR runs client-side in the browser. No academic timetable or academic record is sent to a CLASSFLOW backend in this MVP.
