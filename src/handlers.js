const { randomUUID } = require('node:crypto');
const { readAll, updateRecords } = require('./storage');
const { HttpError, parseBody, sendJson } = require('./utils');
const { validateRecipe } = require('./validate');

const resourcePath = '/api/recipes';

function recipeIndex(records, id) {
  const index = records.findIndex((record) => record.id === id);
  if (index === -1) throw new HttpError(404, 'Recipe not found');
  return index;
}

async function listRecipes(req, res, id, searchParams) {
  const records = await readAll();
  const difficulty = searchParams.get('difficulty')?.toLowerCase();
  const data = difficulty === undefined
    ? records
    : records.filter((recipe) => recipe.difficulty.toLowerCase() === difficulty);

  sendJson(res, 200, { count: data.length, data });
}

async function getRecipe(req, res, id) {
  const records = await readAll();
  sendJson(res, 200, { data: records[recipeIndex(records, id)] });
}

async function createRecipe(req, res) {
  const fields = validateRecipe(await parseBody(req), false);
  const now = new Date().toISOString();
  const recipe = { id: randomUUID(), ...fields, createdAt: now, updatedAt: now };

  await updateRecords((records) => records.push(recipe));
  res.setHeader('Location', `${resourcePath}/${recipe.id}`);
  sendJson(res, 201, { data: recipe });
}

async function updateRecipe(req, res, id, partial) {
  // Check before parsing the body, then recheck inside the write in case of a concurrent delete.
  recipeIndex(await readAll(), id);
  const fields = validateRecipe(await parseBody(req), partial);

  const recipe = await updateRecords((records) => {
    const index = recipeIndex(records, id);
    const current = records[index];
    const base = partial ? current : { id: current.id, createdAt: current.createdAt };
    const updated = { ...base, ...fields, updatedAt: new Date().toISOString() };
    records[index] = updated;
    return updated;
  });

  sendJson(res, 200, { data: recipe });
}

function replaceRecipe(req, res, id) {
  return updateRecipe(req, res, id, false);
}

function patchRecipe(req, res, id) {
  return updateRecipe(req, res, id, true);
}

async function deleteRecipe(req, res, id) {
  await updateRecords((records) => {
    records.splice(recipeIndex(records, id), 1);
  });

  res.writeHead(204);
  res.end();
}

module.exports = {
  resourcePath, listRecipes, getRecipe, createRecipe, replaceRecipe, patchRecipe, deleteRecipe,
};
