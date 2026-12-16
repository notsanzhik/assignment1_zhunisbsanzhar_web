class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

function sendJson(res, status, body) {
  const json = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(json);
}

function sendError(res, { status, message, details }) {
  const error = { status, message };
  if (details !== undefined) error.details = details;
  sendJson(res, status, { error });
}

async function parseBody(req) {
  req.setEncoding('utf8');
  let text = '';
  for await (const chunk of req) {
    text += chunk;
  }

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    throw new HttpError(400, 'Invalid JSON');
  }

  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Request body must be a JSON object');
  }

  return body;
}

module.exports = { HttpError, sendJson, sendError, parseBody };
