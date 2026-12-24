# Postman

Postman is an API client for composing, sending, organizing, and inspecting HTTP requests.

## Purpose

- Reproduce API calls without writing application code.
- Inspect methods, headers, query parameters, authentication, and bodies.
- Compare expected and actual responses.
- Organize collections and environments.

## Practical steps

1. Create a collection.
2. Add an environment for non-secret base URLs.
3. Create a GET request.
4. Add expected query parameters.
5. Send and inspect status, headers, and body.
6. Create POST/PUT/DELETE requests using approved test data.
7. Add assertions if useful.
8. Keep real credentials in a secret manager or Postman's secure configuration; never commit them.

## Example requests

Use only permitted endpoints:

- GET `/api/items`
- POST `/api/items` with JSON
- PUT `/api/items/{id}` with JSON
- DELETE `/api/items/{id}`

For each request, record method, URL, status, headers, payload, and a safe response summary.

**My finding:** `[endpoint, requests sent, status, headers/payload observation, screenshot.]`
