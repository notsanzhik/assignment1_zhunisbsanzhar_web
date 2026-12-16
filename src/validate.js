const { HttpError } = require('./utils');

const difficulties = ['easy', 'medium', 'hard'];
const rules = {
  name: (value) => typeof value === 'string',
  cuisine: (value) => typeof value === 'string',
  difficulty: (value) => difficulties.includes(value),
  cookingTime: (value) => Number.isInteger(value) && value > 0,
};
const required = new Set(['name', 'difficulty']);
const messages = {
  name: 'name must be a string',
  cuisine: 'cuisine must be a string',
  difficulty: `difficulty must be one of: ${difficulties.join(', ')}`,
  cookingTime: 'cookingTime must be a positive integer',
};

function validateRecipe(body, partial) {
  const values = {};
  const details = [];

  for (const [field, isValid] of Object.entries(rules)) {
    if (!Object.hasOwn(body, field)) {
      if (!partial && required.has(field)) details.push(`${field} is required`);
    } else if (!isValid(body[field])) {
      details.push(messages[field]);
    } else {
      values[field] = body[field];
    }
  }

  if (details.length > 0) throw new HttpError(400, 'Validation failed', details);
  return values;
}

module.exports = { validateRecipe };
