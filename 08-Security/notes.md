# Security

The Security panel summarizes the connection and certificate state for the current page.

## HTTPS

HTTPS uses HTTP over a protected transport connection. It helps prevent passive observers or intermediaries from reading or modifying data in transit. HTTPS also depends on correct browser trust and certificate configuration.

## SSL/TLS certificates

SSL is an older name for TLS, the protocol used to establish encrypted connections. A certificate:

- Binds a public key to an identity.
- Is issued and signed by a certificate authority or otherwise trusted in a configured trust chain.
- Contains validity dates and subject/alternative names.
- Must match the requested hostname.

In DevTools, inspect the connection and certificate details. Do not rely only on a padlock icon; use the browser warning and certificate details for diagnosis.

## Security warnings

Warnings can be caused by expired or not-yet-valid certificates, hostname mismatch, untrusted issuers, mixed content, weak or obsolete configuration, or enterprise/browser policy.

For a warning:

1. Read the exact browser message.
2. Check the current URL and certificate.
3. Verify system date/time.
4. Inspect HTTPS resources loaded from HTTP or insecure contexts.
5. Check DNS/hostname and proxy/VPN behavior.
6. Contact the site administrator if the site is external.

Do not bypass certificate warnings just to continue. In controlled test environments, use documented local certificates and trust configuration.

## Practical steps

1. Open a known HTTPS site you are authorized to inspect.
2. Open Security.
3. Record protocol/certificate summary.
4. Inspect certificate subject, issuer, validity, and SAN/hostname.
5. Use Network to find mixed-content or insecure requests.
6. Document only authorized findings.

**My finding — Security:** `[origin, HTTPS status, certificate facts, warning if any, screenshot.]`
