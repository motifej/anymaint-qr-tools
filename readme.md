# Developer README

## Local development
- Run locally:
```bash
npm run dev:local
```
- Production build:
```bash
npm run build:prod
```

## Workflow with Google AI Studio and Git
Important: do not perform local git commit/push for this project manually. Synchronization should always be initiated from Google AI Studio.

1. Develop changes locally (add/edit files as usual).
2. Open the project in the Google AI Studio editor.
3. For each changed file:
   - Open the file locally and copy ALL of its contents.
   - Paste into the corresponding file in the Google AI Studio editor (full copy‑paste).
   - Repeat for all changed files.
4. In Google AI Studio click “Save” and then “Sync with Git”.
5. On your local machine run `git pull` to fetch the changes from the repository.
6. Continue local development.

### Template changes
If you are modifying the template, after finishing in Google AI Studio make sure to click “Save” and “Sync with Git”. Local manual commits/pushes are not allowed — all changes must reach the repository via synchronization from Google AI Studio.

## Notes
- The project uses Vite. For preview you can use:
```bash
npm run dev:local
```
- Ensure you have up‑to‑date Node.js and npm installed.
