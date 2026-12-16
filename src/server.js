const http = require('node:http');
const { route } = require('./router');
const { HttpError, sendError } = require('./utils');

const port = Number(process.env.PORT ?? 3000);

const server = http.createServer(async (req, res) => {
  const startedAt = Date.now();
  res.on('finish', () => {
    const timestamp = new Date(startedAt).toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url} ${res.statusCode} - ${Date.now() - startedAt}ms`);
  });

  try {
    await route(req, res);
  } catch (error) {
    if (error instanceof HttpError) {
      sendError(res, error);
      return;
    }

    console.error(error);
    sendError(res, new HttpError(500, 'Internal server error'));
  }
});

server.listen(port, () => {
  console.log(`Recipe API listening on http://localhost:${server.address().port}`);
});
