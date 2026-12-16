# Assignment 1 — Recipes API

- **Student** — Zhunisbay Sanzhar
- **Group** — SE-2537
- **Last digit of student ID** — 3
- **Variant** — 3 (Recipes)

## Run the server

Use Node.js 22 or later and npm. Run these commands from the project directory.

```sh
npm install
npm start
```

Use `npm run dev` in place of `npm start` to restart the server when source files change. The server listens on `http://localhost:3000` by default and reads the `PORT` environment variable when it is set. For example, on PowerShell use `$env:PORT = '4000'; npm start`.

## Recipe fields

| Field | Rules |
| --- | --- |
| `name` | Required string |
| `difficulty` | Required, one of `easy`, `medium`, `hard` |
| `cuisine` | Optional string |
| `cookingTime` | Optional positive integer in minutes |
| `id`, `createdAt`, `updatedAt` | Set by the server. Dates use ISO 8601 and IDs are UUIDs. |

The server ignores other input fields and any client-supplied values for the three server fields. `PUT` replaces the user-editable fields and clears optional fields omitted from the body. `PATCH` changes only supplied recipe fields. Data is saved in `data/recipes.json`, which includes five example recipes. If that file is missing, the server starts with an empty array on its next access to the data.

## Endpoints

The examples use a Bash-style shell such as Git Bash. After running `POST`, set the `RECIPE_ID` shell variable to the `data.id` from the response before running the examples that use it.

| Method and path | Result | Example |
| --- | --- | --- |
| `GET /` | `200` with API information | `curl http://localhost:3000/` |
| `GET /api/recipes` | `200` with a list and its count | `curl 'http://localhost:3000/api/recipes?difficulty=EASY'` |
| `GET /api/recipes/:id` | `200` with one recipe | `curl "http://localhost:3000/api/recipes/$RECIPE_ID"` |
| `POST /api/recipes` | `201` with the new recipe and a `Location` header | `curl -i -X POST http://localhost:3000/api/recipes -H 'Content-Type: application/json' -d '{"name":"Pumpkin Soup","difficulty":"easy","cookingTime":35}'` |
| `PUT /api/recipes/:id` | `200` with the replaced recipe | `curl -X PUT "http://localhost:3000/api/recipes/$RECIPE_ID" -H 'Content-Type: application/json' -d '{"name":"Roasted Pumpkin Soup","difficulty":"medium"}'` |
| `PATCH /api/recipes/:id` | `200` with the updated recipe | `curl -X PATCH "http://localhost:3000/api/recipes/$RECIPE_ID" -H 'Content-Type: application/json' -d '{"cookingTime":45}'` |
| `DELETE /api/recipes/:id` | `204` with an empty body | `curl -i -X DELETE "http://localhost:3000/api/recipes/$RECIPE_ID"` |

Omit `difficulty` to list all recipes. With the filter, results must match the full value regardless of letter case. JSON responses use `Content-Type: application/json; charset=utf-8`. Successful responses wrap the result in `data`, and recipe lists also include `count`. Errors use `error.status` and `error.message`. Validation errors also include `error.details` with all field errors.

## Test with Postman

Import `postman/assignment1.postman_collection.json` and run it in order using Postman's Collection Runner. The collection uses `http://localhost:3000` by default. Change `baseUrl` if the server is on another port. The `POST` request saves the new recipe's ID for the later requests. The `DELETE` request removes that test recipe. The four error cases cover malformed JSON, invalid fields, a missing recipe, and an unsupported method.

## AI usage statement

OpenAI Codex was used to interpret the assignment, generate the server code, sample records, README and Postman collection, and run implementation checks.
