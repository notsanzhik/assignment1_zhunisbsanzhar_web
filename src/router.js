const { URL } = require('node:url');
const handlers = require('./handlers');
const { HttpError, sendJson } = require('./utils');

const routes = [
  {
    path: '/',
    pattern: /^\/$/,
    methods: { GET: getInfo },
  },
  {
    path: handlers.resourcePath,
    pattern: /^\/api\/recipes$/,
    methods: { GET: handlers.listRecipes, POST: handlers.createRecipe },
  },
  {
    path: `${handlers.resourcePath}/:id`,
    pattern: /^\/api\/recipes\/([^/]+)$/,
    methods: {
      GET: handlers.getRecipe,
      PUT: handlers.replaceRecipe,
      PATCH: handlers.patchRecipe,
      DELETE: handlers.deleteRecipe,
    },
  },
];

function getInfo(req, res) {
  const endpoints = routes.flatMap(({ path, methods }) =>
    Object.keys(methods).map((method) => ({ method, path })),
  );

  sendJson(res, 200, {
    data: {
      fullName: 'Zhunisbay Sanzhar',
      group: 'SE-2537',
      variant: 3,
      resource: 'recipes',
      endpoints,
    },
  });
}

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');

  for (const { pattern, methods } of routes) {
    const match = pattern.exec(url.pathname);
    if (!match) continue;

    if (!Object.hasOwn(methods, req.method)) {
      res.setHeader('Allow', Object.keys(methods).join(', '));
      throw new HttpError(405, 'Method not allowed');
    }

    await methods[req.method](req, res, match[1], url.searchParams);
    return;
  }

  throw new HttpError(404, 'Route not found');
}

module.exports = { route };
