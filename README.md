Assignment 1 — Recipes API

Student: Zhunisbay Sanzhar
Group: SE-2537
Last digit of student ID: 3
Variant: 3 (Recipes)

Running the server

Use Node.js 22 or later with npm. From the project folder, run npm install and then npm start. Use npm run dev to restart the server automatically when source files change. The default address is http://localhost:3000. Set the PORT environment variable to use a different port.

Recipe data

A recipe requires a name and a difficulty of easy, medium, or hard. Cuisine and cooking time are optional. Cooking time is a positive integer in minutes. The server generates the recipe ID and the creation and update timestamps. The file data/recipes.json contains five sample recipes. Changes are saved to this file and survive a server restart.

API endpoints

Run the examples in Git Bash. After creating a recipe, replace RECIPE_ID with the data.id returned by the server.

GET / returns student and API information with status 200. Example: curl http://localhost:3000/

GET /api/recipes returns a list and its count with status 200. The optional difficulty filter matches the full value regardless of letter case. Example: curl 'http://localhost:3000/api/recipes?difficulty=EASY'

POST /api/recipes creates a recipe and returns status 201 with a Location header. Example: curl -i -X POST http://localhost:3000/api/recipes -H 'Content-Type: application/json' -d '{"name":"Pumpkin Soup","difficulty":"easy","cookingTime":35}'

GET /api/recipes/:id returns one recipe with status 200. Example: curl http://localhost:3000/api/recipes/RECIPE_ID

PUT /api/recipes/:id replaces the recipe fields and returns status 200. Optional fields omitted from the request are cleared. Example: curl -X PUT http://localhost:3000/api/recipes/RECIPE_ID -H 'Content-Type: application/json' -d '{"name":"Roasted Pumpkin Soup","difficulty":"medium"}'

PATCH /api/recipes/:id updates the fields supplied in the request and returns status 200. Example: curl -X PATCH http://localhost:3000/api/recipes/RECIPE_ID -H 'Content-Type: application/json' -d '{"cookingTime":45}'

DELETE /api/recipes/:id deletes the recipe and returns status 204 with an empty body. Example: curl -i -X DELETE http://localhost:3000/api/recipes/RECIPE_ID

Testing with Postman

Import postman/assignment1.postman_collection.json and run the requests in order using Collection Runner. The collection uses http://localhost:3000 by default. It creates a recipe, saves its ID for subsequent requests, and deletes it at the end of the successful cases. The four error cases cover malformed JSON, invalid fields, a missing recipe, and an unsupported method.
