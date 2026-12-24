# Application

The Application panel inspects browser-managed storage and resources.

## Cookies

Cookies are small key-value records associated with domains and paths. Relevant attributes include:

- `Expires`/`Max-Age`: lifetime.
- `Domain` and `Path`: scope.
- `Secure`: HTTPS requirement for transmission.
- `HttpOnly`: not available to `document.cookie`.
- `SameSite`: cross-site request behavior.

Inspect names and attributes only on data you are authorized to access. Do not publish session cookies.

## Local Storage

Local Storage is origin-specific persistent key/value storage. It remains until explicitly cleared or removed by application/site policy.

## Session Storage

Session Storage is origin-specific and scoped to a browser tab/session depending on browser behavior. It is generally not shared across tabs in the same way as Local Storage.

## IndexedDB

IndexedDB is a browser database for structured and binary data. Inspect databases, object stores, keys, and records. It is more complex and asynchronous than simple key/value storage.

## Cache

DevTools may show HTTP cache state, Cache Storage used by service workers, and back/forward cache. Understand the correct cache type before interpreting entries.

## Practical steps

1. Open Application.
2. Inspect Cookies for the current origin.
3. Add a Local Storage value and refresh.
4. Add a Session Storage value and test its tab/session behavior.
5. Create or inspect an IndexedDB database.
6. Inspect Cache Storage or HTTP cache entries if present.
7. Remove test data and verify application behavior.

Useful: `Application` > `Clear storage` can clear test origin data, but verify scope before using it.

**My finding — Application:** `[origin, storage values, cache, IndexedDB observations, screenshot.]`
