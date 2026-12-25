# PROGRESS

Kickoff: 2026-12-11. Labs 01–04 completed (V1-001 through V1-011).

| Task | Lab | Title | Status | Evidence / blocker |
|---|---|---|---|---|
| V1-001 | Project Initialization & MkDocs Setup | Initialize repository | DONE | Git repository on `main`; kickoff documents and `.gitignore` verified; common credential-pattern scan passed; `origin` configured. |
| V1-002 | Project Initialization & MkDocs Setup | Setup Python environment | DONE | Python 3.13.15 virtual environment active; MkDocs 1.6.1 and Material 9.8.2 pinned and installed; `pip check` passed; `.venv/` ignored. |
| V1-003 | Project Initialization & MkDocs Setup | Initialize MkDocs | DONE | Material configuration and homepage created; `mkdocs build --strict` passed; local `mkdocs serve` verified. |
| V1-004 | Homepage, Navigation & UI Design | Create navigation | DONE | Eight primary destinations configured; `mkdocs build --strict` passed; all eight local URLs returned HTTP 200. |
| V1-005 | Homepage, Navigation & UI Design | Design homepage | DONE | Intro, topic cards and recent-post empty state added with Material components; `mkdocs build --strict` and generated homepage checks passed. |
| V1-006 | Homepage, Navigation & UI Design | Responsive layout | DONE | Desktop 1440px and mobile 375px measured with no horizontal overflow; mobile actions and cards stay within x=16–359; `mkdocs build --strict` passed. |
| V1-007 | Blog, Categories, Tags & Related Posts | Configure blog | DONE | Blog Plugin configured; three posts with validated dates, categories and metadata generated in reverse chronological order; homepage links resolve; `mkdocs build --strict` passed. |
| V1-008 | Blog, Categories, Tags & Related Posts | Configure tags and archives | DONE | Tags Plugin listing generated five clickable tags with the expected post mappings; monthly archive generated three posts newest-first; `mkdocs build --strict` passed. |
| V1-009 | Blog, Categories, Tags & Related Posts | Implement related posts | DONE | Related articles use shared tags, exclude the current post and render a fallback for no matches; generated HTML validation and `mkdocs build --strict` passed. |
| V1-010 | Dark Mode & Theme Customization | Configure theme | DONE | Native three-state Material palette follows the OS preference by default; light/dark selection persists after reload and page navigation; desktop browser verification and `mkdocs build --strict` passed. |
| V1-011 | Dark Mode & Theme Customization | Customize visual identity | DONE | Organized CSS variables customize colors, system typography, header, footer, cards, buttons and code blocks; WCAG contrast calculations, desktop light/dark review, mobile 375px review, `git diff --check` and `mkdocs build --strict` passed. |
| V1-012 | Giscus Comment Integration | Configure discussions | DONE | Public repository and GitHub Discussions verified; Giscus uses strict pathname mapping and renders once on blog detail pages only; comment, reply and reaction confirmed by the user; `mkdocs build --strict` passed. |
| V1-013 | Giscus Comment Integration | Synchronize theme | DONE | Giscus follows Material light/dark changes through `postMessage` without page reload or duplicate iframe/discussion; browser runtime verification, generated HTML checks, `git diff --check` and `mkdocs build --strict` passed. |
| V1-014 | Knowledge Base & Portfolio | Create knowledge base | DONE | Knowledge Base landing page, four topic sections and four cross-linked technical notes added; strict build passed, all nine Knowledge Base URLs returned HTTP 200, and search index entries were verified. User accepted. |
| V1-015 | Knowledge Base & Portfolio | Create portfolio and contact | DONE | Projects describes one project, its stack and architecture. About and Contact use existing public information. Strict build passed, all three pages returned HTTP 200, and six internal links were verified. User accepted. |
| V1-016 | Knowledge Base & Portfolio | Enable technical content | DONE | Native TOC, syntax highlighting, code copy, annotations and Mermaid verified in Chrome. Diagram and code checked in light and dark at desktop and 375 px. Strict build and `git diff --check` passed. User accepted. |
| V1-017 | Search, SEO, RSS & Sitemap | Validate search | TODO | — |
| V1-018 | Search, SEO, RSS & Sitemap | Configure SEO and sitemap | TODO | — |
| V1-019 | Search, SEO, RSS & Sitemap | Configure RSS | TODO | — |
| V1-020 | S3 & CloudFront Deployment | Review cost and create private S3 | TODO | — |
| V1-021 | S3 & CloudFront Deployment | Configure CloudFront and OAC | TODO | — |
| V1-022 | S3 & CloudFront Deployment | Configure URL rewrite and cache | TODO | — |
| V1-023 | Custom Domain, DNS & HTTPS | Register domain and configure DNS | TODO | — |
| V1-024 | Custom Domain, DNS & HTTPS | Configure ACM and HTTPS | TODO | — |
| V1-025 | GitHub Actions CI/CD & OIDC | Create CI workflow | TODO | — |
| V1-026 | GitHub Actions CI/CD & OIDC | Configure OIDC role | TODO | — |
| V1-027 | GitHub Actions CI/CD & OIDC | Automate deployment | TODO | — |
| V1-028 | Security, Monitoring & Cost Control | Security review | TODO | — |
| V1-029 | Security, Monitoring & Cost Control | Configure budgets and monitoring | TODO | — |
| V1-030 | Security, Monitoring & Cost Control | Document operations | TODO | — |
| V1-031 | Testing & Production Release | Run acceptance tests | TODO | — |
| V1-032 | Testing & Production Release | Verify rollback | TODO | — |
| V1-033 | Testing & Production Release | Release V1.0 | TODO | — |

Next: V1-017. Update status only with evidence. Status: TODO, IN_PROGRESS, BLOCKED, DONE.
