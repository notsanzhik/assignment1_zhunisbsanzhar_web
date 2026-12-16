const { readFile, writeFile, mkdir, rename, rm } = require('node:fs/promises');
const { join } = require('node:path');

const dataDirectory = join(__dirname, '..', 'data');
const dataFile = join(dataDirectory, 'recipes.json');
const temporaryFile = `${dataFile}.tmp`;
let pending = Promise.resolve();

function enqueue(operation) {
  const result = pending.then(operation);
  pending = result.catch(() => {});
  return result;
}

async function readFileRecords() {
  try {
    const records = JSON.parse(await readFile(dataFile, 'utf8'));
    if (!Array.isArray(records)) throw new Error('The recipes file must contain an array');
    return records;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;

    await mkdir(dataDirectory, { recursive: true });
    await writeRecords([]);
    return [];
  }
}

async function writeRecords(records) {
  try {
    await writeFile(temporaryFile, `${JSON.stringify(records, null, 2)}\n`, 'utf8');
    await rename(temporaryFile, dataFile);
  } catch (error) {
    await rm(temporaryFile, { force: true }).catch(() => {});
    throw error;
  }
}

function readAll() {
  return enqueue(readFileRecords);
}

function updateRecords(change) {
  // Keep each read-modify-write operation together so concurrent requests cannot lose changes.
  return enqueue(async () => {
    const records = await readFileRecords();
    const result = change(records);
    await writeRecords(records);
    return result;
  });
}

module.exports = { readAll, updateRecords };
