const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");
const dataFile = path.join(dataDir, "entries.json");

function ensureStorage() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, "[]", "utf8");
  }
}

function readEntries() {
  ensureStorage();
  const raw = fs.readFileSync(dataFile, "utf8");
  return JSON.parse(raw);
}

function writeEntries(entries) {
  ensureStorage();
  fs.writeFileSync(dataFile, JSON.stringify(entries, null, 2), "utf8");
}

function normalizeName(name) {
  return name.trim().toLowerCase();
}

function getEntryByName(name) {
  const entries = readEntries();
  return entries.find((entry) => normalizeName(entry.name) === normalizeName(name));
}

function addEntry(name, details, createdBy) {
  const entries = readEntries();
  const existingEntry = entries.find((entry) => normalizeName(entry.name) === normalizeName(name));

  if (existingEntry) {
    throw new Error(`An entry named "${name}" already exists.`);
  }

  const entry = {
    name: name.trim(),
    details: details.trim(),
    createdBy,
    createdAt: new Date().toISOString()
  };

  entries.push(entry);
  writeEntries(entries);
  return entry;
}

function updateEntry(currentName, updates) {
  const entries = readEntries();
  const entryIndex = entries.findIndex(
    (entry) => normalizeName(entry.name) === normalizeName(currentName)
  );

  if (entryIndex === -1) {
    throw new Error(`No entry found for "${currentName}".`);
  }

  const currentEntry = entries[entryIndex];
  const nextName = updates.name ? updates.name.trim() : currentEntry.name;
  const nextDetails = updates.details ? updates.details.trim() : currentEntry.details;

  const duplicateEntry = entries.find(
    (entry, index) =>
      index !== entryIndex && normalizeName(entry.name) === normalizeName(nextName)
  );

  if (duplicateEntry) {
    throw new Error(`An entry named "${nextName}" already exists.`);
  }

  const updatedEntry = {
    ...currentEntry,
    name: nextName,
    details: nextDetails,
    updatedAt: new Date().toISOString()
  };

  entries[entryIndex] = updatedEntry;
  writeEntries(entries);
  return updatedEntry;
}

module.exports = {
  addEntry,
  getEntryByName,
  readEntries,
  updateEntry
};
