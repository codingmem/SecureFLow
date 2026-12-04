
# SecureFlow - OWASP ZAP DAST Lab

## Objective

Demonstrate Dynamic Application Security Testing (DAST) using OWASP ZAP by scanning an intentionally vulnerable Express application and comparing it with a remediated version.

## Lab Applications

- `vulnerable-app.js`: Express application without the selected security headers.
- `remediated-app.js`: Express application with additional security headers and framework information disclosure disabled.

## Security Improvements

The remediated application adds:

- X-Content-Type-Options: nosniff
- Content-Security-Policy
- Permissions-Policy
- Cross-Origin-Resource-Policy
- Cache-Control: no-store
- Referrer-Policy
- Express X-Powered-By header disabled

## OWASP ZAP Results

| Metric | Vulnerable | Remediated |
|---|---:|---:|
| PASS | 62 | 66 |
| WARN-NEW | 6 | 2 |
| FAIL-NEW | 0 | 0 |

The remediated scan reduced the number of new warning categories from six to two.

## Remaining Warnings

1. Non-Storable Content [10049]: caused by the intentional `Cache-Control: no-store` response header.
2. CSP: Failure to Define Directive with No Fallback [10055]: reported on the unimplemented `/robots.txt` and `/sitemap.xml` routes, which return 404 responses.

These findings are documented rather than suppressed.

## Scan Reports

- `zap-baseline-report.html`: results from the vulnerable application.
- `zap-remediated-report.html`: results from the remediated application.

## Conclusion

The DAST lab demonstrates how OWASP ZAP can identify missing security headers and other web application security concerns. The remediated application passed 66 checks, reported zero failures, and reduced new warning categories from six to two.
