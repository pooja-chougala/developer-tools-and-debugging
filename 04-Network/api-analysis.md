# Network

The Network panel records browser requests and responses, including API calls, images, scripts, stylesheets, and navigation.

## Purpose

- Verify which requests an application sends.
- Inspect request/response headers and payloads.
- Diagnose status codes and slow or failed requests.
- Compare frontend values with server responses.

## Practical steps

1. Open DevTools and select Network.
2. Enable **Preserve log** if you need navigation history.
3. Reload or trigger an action.
4. Select a request.
5. Inspect Headers, Payload/Request, Preview, and Response.
6. Use timing information to understand phases (not every phase must apply to every request).

Useful shortcuts: open DevTools Network quickly with `Ctrl+Shift+I`, then select Network; filter with `Ctrl+F` (within DevTools).

## Example API request analyses

Use a public test API or your own permitted endpoint. Replace placeholders; do not add real credentials or private data.

### 1. GET — retrieve items

```http
GET https://example.test/api/items HTTP/1.1
Accept: application/json
Authorization: [placeholder; do not commit real credentials]
```

What to inspect: URL parameters, response status, `Content-Type`, payload shape, and request timing.

**My finding:** `[status, headers, response summary, screenshot.]`

### 2. POST — create an item

```http
POST https://example.test/api/items HTTP/1.1
Content-Type: application/json
Accept: application/json

{"name":"Example"}
```

What to inspect: request payload, `201` or other success status, `Location` header if present, and server response.

**My finding:** `[status, headers, payload, response summary, screenshot.]`

### 3. PUT — replace an item

```http
PUT https://example.test/api/items/123 HTTP/1.1
Content-Type: application/json

{"name":"Updated example","active":true}
```

What to inspect: resource identifier, full replacement payload, success status, and whether the server response represents updated state.

**My finding:** `[status, headers, payload, response summary, screenshot.]`

### 4. DELETE — remove an item

```http
DELETE https://example.test/api/items/123 HTTP/1.1
```

What to inspect: identifier, authorization requirements, success status (for example `204` for no body or `200` for a body), and whether follow-up GET behavior is expected.

**My finding:** `[status, headers, payload if any, response summary, screenshot.]`

### 5. Status, headers, and payload investigation

Choose a request and classify it:

- `2xx`: request succeeded according to the server.
- `3xx`: redirect or another redirection state.
- `4xx`: client/request or authorization problem.
- `5xx`: server-side failure.

Record:

- Request URL and method.
- Query parameters.
- Request headers.
- Request payload or body.
- Response headers.
- Response body/preview.
- Initiator (what code or resource started the request).
- Timing/waterfall.

**My finding:** `[actual request URL or a safe redacted URL, status, headers, payload, result, screenshot.]`

## Headers and payload checklist

- Is the method correct?
- Is authentication or authorization expected?
- Is `Content-Type` correct?
- Is an expected header missing?
- Is the payload valid JSON or form data?
- Did a proxy, redirect, or browser cache alter the result?
- Is the status consistent with the response body?

**Reminder:** Do not invent actual API responses. Use redaction and clearly mark your own observations.
