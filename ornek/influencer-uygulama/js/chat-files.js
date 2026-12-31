export const MAX_FILES = 5;
export const MAX_FILE_BYTES = 100_000_000;
export const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'image/bmp']);
export const VIDEO_TYPES = new Set(['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']);

const DB_NAME = 'briefina-demo-v3-files';
const STORE = 'files';

function openFiles() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('File storage is blocked'));
  });
}

async function filesTransaction(mode, run) {
  const db = await openFiles();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      tx.onabort = () => reject(tx.error ?? new Error('File transaction aborted'));
      tx.onerror = (event) => reject(event.target.error);
      let request;
      try {
        request = run(tx.objectStore(STORE));
      } catch (error) {
        tx.abort(); // otherwise the files before the refused one stay
        reject(error);
        return;
      }
      tx.oncomplete = () => resolve(request?.result);
    });
  } finally {
    db.close();
  }
}

function putFiles(entries) {
  return filesTransaction('readwrite', (files) => {
    for (const [id, value] of entries) files.put(value, id);
  });
}

export async function saveFiles(entries) {
  try {
    await putFiles(entries);
  } catch (error) {
    // Safari's private tabs refuse a Blob here but keep its bytes. They are read first:
    // a transaction closes by itself while it waits for anything else.
    if (error?.name !== 'UnknownError' && error?.name !== 'DataCloneError') throw error;
    await putFiles(await Promise.all(entries.map(async ([id, blob]) =>
      [id, { type: blob.type, buffer: await blob.arrayBuffer() }])));
  }
}

export function removeFiles(ids) {
  return filesTransaction('readwrite', (files) => {
    for (const id of ids) files.delete(id);
  });
}

export function clearFiles() {
  return filesTransaction('readwrite', files => files.clear());
}

export async function withChatWrite(run) {
  let started = false;
  const start = () => {
    started = true;
    return run();
  };
  if (globalThis.navigator?.locks?.request) {
    try {
      return await navigator.locks.request(DB_NAME, start);
    } catch (error) {
      // Only a browser that blocks site data refuses the lock itself.
      if (started) throw error;
    }
  }
  return start();
}

async function readSaved(id) {
  const saved = await filesTransaction('readonly', files => files.get(id));
  return saved?.buffer ? new Blob([saved.buffer], { type: saved.type }) : saved;
}

// AbortSignal.timeout is missing in older Safari versions.
async function download(url, limit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), limit);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error('Sample photo unavailable');
    return await response.blob();
  } finally {
    clearTimeout(timer);
  }
}

export async function readFile(id, samplePhoto) {
  const saved = await readSaved(id);
  if (saved || !samplePhoto) return saved;
  // Demo images come with the site and are kept when their conversation is opened first. A slow connection
  // holds up nothing else: the download is over before the lock is taken.
  const blob = await download(new URL(`../img/photos/${samplePhoto}.webp`, import.meta.url), 8000);
  return withChatWrite(async () => {
    const newer = await readSaved(id);
    if (newer) return newer;
    await saveFiles([[id, blob]]);
    return blob;
  });
}
