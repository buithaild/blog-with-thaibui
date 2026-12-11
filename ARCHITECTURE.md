# ARCHITECTURE

Status: proposed V1 design; no resources provisioned.

```mermaid
flowchart TD
  U[Browser] -->|DNS lookup| DNS[Route 53]
  U -->|HTTPS| CF[CloudFront + ACM]
  CF -->|OAC signed requests| S3[Private S3 REST origin]
  U --> G[Giscus]
  G --> D[GitHub Discussions]
  DEV[Developer] --> GH[GitHub repository]
  GH --> CI[GitHub Actions: build and test]
  CI -->|OIDC| IAM[IAM deploy role]
  IAM -. grants permissions .-> CI
  CI -->|upload| S3
  CI -->|invalidate| CF
```

S3 region ap-southeast-1; ACM certificate us-east-1. CloudFront Function rewrites directory URLs to index.html; test deep links and distinguish missing objects from permission errors. Use private REST origin, not S3 website endpoint. Route 53 DNS alias; ACM DNS validation. Giscus requires a public discussion repository; source repository may be separate. Stable page-to-discussion mapping; test theme changes and URL changes. No backend/database in V1.

Security: block public S3 access; restrict OAC policy to distribution; OIDC trust scoped to repo and branch/environment; least privilege; no secrets in Git. Build strict, smoke test, versioned release artifact and rollback. Keep logs bounded. Budget alerts are not hard caps.

V2–V4: add serverless API, then data lake and ETL, then Terraform and operational hardening. Decisions subject to version-specific review.
