# AGENTS.md

## Mission
Build Personal Blog & Data Platform incrementally. Current version V1.0. Read README, ROADMAP, PROGRESS, ARCHITECTURE and COST_TRACKING before work. Repository is source of truth.

## Workflow
1. Identify requested Task ID and acceptance criteria; inspect existing files and git status.
2. Explain plan and blockers. Only implement requested scope. Do not overwrite unrelated user changes.
3. Use MkDocs Material, Markdown, YAML, Jinja2, CSS and JS; add dependencies only when necessary and pin versions. No backend or Terraform in V1 unless explicitly approved.
4. Run relevant checks, including `mkdocs build --strict` from website when available. Report actual commands and results; never invent test success.
5. Update PROGRESS only with evidence; update README/architecture if affected. Do not mark DONE if acceptance criteria are unverified.
6. Report files changed, tests, risks, decisions, blockers and next task. Do not commit/push/merge unless asked.

## Security and cost
Never commit secrets, access keys, tokens, .env or generated site. Use OIDC and least privilege. S3 private + OAC. No AWS resource creation, paid action, destructive command or production deployment without explicit approval. No new stack without agreement. Budget <= USD 50/year; review cost before provisioning.

## Quality
Prefer simple maintainable solutions; preserve responsive layout, accessibility, dark/light, stable URLs. Add tests or reproducible manual checks for changed behavior. Use Vietnamese explanations and clear technical terminology; code identifiers in English.
