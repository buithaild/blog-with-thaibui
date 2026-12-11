# Personal Blog & Data Platform

Personal blog, knowledge base and portfolio, evolving into a serverless analytics platform. Annual budget: maximum USD 50 including domain and taxes.

## Current status
Planning only. No application code or AWS resources created.

## V1 scope
MkDocs Material, Markdown, categories/tags/related posts, search, dark/light, Giscus, knowledge base, portfolio, RSS, SEO, sitemap, responsive UI, S3 private + CloudFront OAC, Route 53, ACM, GitHub Actions OIDC. At least three posts before release.

## Local development
From repository root, create a Python virtual environment and activate it, then:
```sh
python -m pip install -r website/requirements.txt
cd website
mkdocs serve
mkdocs build --strict
```
Verified in Lab 01 with Python 3.13.15, MkDocs 1.6.1 and Material for MkDocs 9.8.2. Windows PowerShell activation: `.venv\Scripts\Activate.ps1`; Git Bash activation: `source .venv/Scripts/activate`; Linux activation: `source .venv/bin/activate`.

## Documentation
- [Roadmap](ROADMAP.md)
- [Progress](PROGRESS.md)
- [Architecture](ARCHITECTURE.md)
- [Cost tracking](COST_TRACKING.md)
- [Agent instructions](AGENTS.md)

## Workflow
Feature branch → local checks → PR → review → merge main → deployment (after Lab 10). No production deployment without approval during setup. License and domain TBD.
