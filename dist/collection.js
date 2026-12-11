"use strict";
const PUBLIC_INDEX_VERSION = "13";
let publicRecords = [];
const archiveRecords = () => publicRecords.length ? publicRecords : RECORDS;
function photoPath(value) {
  return typeof value === "string" && /^collection\/photos\/[a-f0-9-]+\.jpg$/.test(value);
}
async function loadPublicCollection() {
  if (location.protocol === "file:") return;
  // Revalidate the stable URL so edits stay current and unchanged data can use a 304 response.
  const query = new URLSearchParams({v:PUBLIC_INDEX_VERSION});
  const response = await fetch("./collection/index.json?"+query,{cache:"no-cache",signal:AbortSignal.timeout?.(8000)});
  if (!response.ok) throw Error("Collection index could not be loaded");
  const items = await response.json();
  if (!Array.isArray(items)) throw Error("Invalid collection index");
  const recordsById = new Map();
  for (const item of items) {
    if (item && /^[a-f0-9-]{36}$/.test(item.id) && typeof item.car === "string" && photoPath(item.photo)) {
      recordsById.set(item.id, {...item, status:"collected"});
    }
  }
  publicRecords = [...recordsById.values()];
}
