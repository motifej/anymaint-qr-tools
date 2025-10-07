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

## Data Transfer from Main Application

### Passing Parameters (Simple Values)
To pass simple parameters from the main application to the plugin, add them to the URL query string:

```
https://plugin-url.com?param1=value1&param2=value2
```

The plugin can access these parameters using standard URL search parameters or the `URLSearchParams` API.

### Passing Objects (Files and Complex Data)
To pass objects, files, or complex data structures from the main application to the plugin:

1. **Save to IndexedDB**: The main application should save the object/file to IndexedDB with a specific key structure

**IndexedDB Configuration:**
- Database name: `anymaint`
- Object Store name: `uploaded-json`
- Database version: `1`

**Example - Saving data in main application:**
```javascript
const DB_NAME = 'anymaint';
const STORE = 'uploaded-json';
const DB_VERSION = 1;

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveData(key, value) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.objectStore(STORE).put(value, key);
  });
}

// Usage example: save file or object
await saveData('myDataKey', { /* your data */ });
```

2. **Plugin Retrieval**: The plugin retrieves the data from IndexedDB using the same key structure (see `src/utils/idb.ts` for helper functions)

For file transfers, the main application should save the file as a Blob or ArrayBuffer in IndexedDB, and the plugin can retrieve it for processing.

## Notes
- The project uses Vite. For preview you can use:
```bash
npm run dev:local
```
- Ensure you have up‑to‑date Node.js and npm installed.
