# ROADMAP

V1: Static blog (3–4 tuần); V2: FastAPI/Lambda/API Gateway/DynamoDB (2–3 tuần); V3: S3 Bronze/Silver/Gold, Python ETL, Glue/Athena/dashboard (3–4 tuần); V4: Terraform, CI/CD, monitoring, security, rollback (2–3 tuần). Thời gian đề xuất, không phải cam kết. Chỉ chuyển version sau acceptance review.

## Lab 01 — Project Initialization & MkDocs Setup (Foundation)

### V1-001 — Initialize repository
- Objective/scope: Initialize repository; chỉ trong lab hiện tại.
- Acceptance criteria: Git repository, .gitignore và tài liệu kickoff tồn tại; không có secret.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-002 — Setup Python environment
- Objective/scope: Setup Python environment; chỉ trong lab hiện tại.
- Acceptance criteria: Virtual environment hoạt động; dependency được pin và cài lại được.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-003 — Initialize MkDocs
- Objective/scope: Initialize MkDocs; chỉ trong lab hiện tại.
- Acceptance criteria: mkdocs serve chạy local; mkdocs build --strict thành công.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 02 — Homepage, Navigation & UI Design (Foundation)

### V1-004 — Create navigation
- Objective/scope: Create navigation; chỉ trong lab hiện tại.
- Acceptance criteria: Home, About, Blog, Knowledge Base, Projects, Tags, Archives, Contact truy cập được.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-005 — Design homepage
- Objective/scope: Design homepage; chỉ trong lab hiện tại.
- Acceptance criteria: Homepage có intro, chủ đề và bài mới; không có link hỏng.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-006 — Responsive layout
- Objective/scope: Responsive layout; chỉ trong lab hiện tại.
- Acceptance criteria: Kiểm tra desktop và mobile 375px; không tràn ngang.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 03 — Blog, Categories, Tags & Related Posts (Content)

### V1-007 — Configure blog
- Objective/scope: Configure blog; chỉ trong lab hiện tại.
- Acceptance criteria: Có ít nhất 3 bài với ngày, category và metadata hợp lệ.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-008 — Configure tags and archives
- Objective/scope: Configure tags and archives; chỉ trong lab hiện tại.
- Acceptance criteria: Click tag hiển thị đúng bài; archive theo thời gian hoạt động.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-009 — Implement related posts
- Objective/scope: Implement related posts; chỉ trong lab hiện tại.
- Acceptance criteria: Bài liên quan dựa trên tag chung; loại bài hiện tại; có fallback khi không có kết quả.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 04 — Dark Mode & Theme Customization (Content)

### V1-010 — Configure theme
- Objective/scope: Configure theme; chỉ trong lab hiện tại.
- Acceptance criteria: Dark/light chuyển được và giữ lựa chọn sau reload.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-011 — Customize visual identity
- Objective/scope: Customize visual identity; chỉ trong lab hiện tại.
- Acceptance criteria: CSS và assets có tổ chức; kiểm tra tương phản và mobile.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 05 — Giscus Comment Integration (Content)

### V1-012 — Configure discussions
- Objective/scope: Configure discussions; chỉ trong lab hiện tại.
- Acceptance criteria: Public discussion repository và Giscus được cấu hình; comment/reply/reaction thử nghiệm thành công.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-013 — Synchronize theme
- Objective/scope: Synchronize theme; chỉ trong lab hiện tại.
- Acceptance criteria: Giscus đổi theme theo website; không tạo discussion trùng khi đổi theme.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 06 — Knowledge Base & Portfolio (Content)

### V1-014 — Create knowledge base
- Objective/scope: Create knowledge base; chỉ trong lab hiện tại.
- Acceptance criteria: Có trang chủ và ít nhất một tài liệu kỹ thuật; navigation hợp lệ.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-015 — Create portfolio and contact
- Objective/scope: Create portfolio and contact; chỉ trong lab hiện tại.
- Acceptance criteria: Có ít nhất một project, About và Contact; không công khai dữ liệu nhạy cảm.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-016 — Enable technical content
- Objective/scope: Enable technical content; chỉ trong lab hiện tại.
- Acceptance criteria: TOC, code copy, highlighting và Mermaid hoạt động.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 07 — Search, SEO, RSS & Sitemap (Quality)

### V1-017 — Validate search
- Objective/scope: Validate search; chỉ trong lab hiện tại.
- Acceptance criteria: Tìm từ khóa mẫu trả về bài phù hợp.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-018 — Configure SEO and sitemap
- Objective/scope: Configure SEO and sitemap; chỉ trong lab hiện tại.
- Acceptance criteria: Metadata, canonical URL và sitemap đúng domain dự kiến; xác minh lại khi release.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-019 — Configure RSS
- Objective/scope: Configure RSS; chỉ trong lab hiện tại.
- Acceptance criteria: Feed XML hợp lệ, chứa bài viết mẫu.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 08 — S3 & CloudFront Deployment (Cloud)

### V1-020 — Review cost and create private S3
- Objective/scope: Review cost and create private S3; chỉ trong lab hiện tại.
- Acceptance criteria: Có xác nhận chi phí trước khi tạo; Block Public Access bật; direct anonymous access bị từ chối.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-021 — Configure CloudFront and OAC
- Objective/scope: Configure CloudFront and OAC; chỉ trong lab hiện tại.
- Acceptance criteria: CloudFront đọc được S3; bucket policy giới hạn distribution; HTTPS hoạt động.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-022 — Configure URL rewrite and cache
- Objective/scope: Configure URL rewrite and cache; chỉ trong lab hiện tại.
- Acceptance criteria: Trang con truy cập trực tiếp và refresh được; cache policy và lỗi 404 được kiểm thử.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 09 — Custom Domain, DNS & HTTPS (Cloud)

### V1-023 — Register domain and configure DNS
- Objective/scope: Register domain and configure DNS; chỉ trong lab hiện tại.
- Acceptance criteria: Có xác nhận giá renewal; DNS trỏ đúng CloudFront.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-024 — Configure ACM and HTTPS
- Objective/scope: Configure ACM and HTTPS; chỉ trong lab hiện tại.
- Acceptance criteria: ACM us-east-1 issued; domain HTTPS hợp lệ; HTTP redirect HTTPS.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 10 — GitHub Actions CI/CD & OIDC (Delivery)

### V1-025 — Create CI workflow
- Objective/scope: Create CI workflow; chỉ trong lab hiện tại.
- Acceptance criteria: PR chạy build strict; lỗi build chặn merge theo cơ chế repo hỗ trợ.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-026 — Configure OIDC role
- Objective/scope: Configure OIDC role; chỉ trong lab hiện tại.
- Acceptance criteria: Trust giới hạn repo và branch/environment; không dùng AWS access key dài hạn.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-027 — Automate deployment
- Objective/scope: Automate deployment; chỉ trong lab hiện tại.
- Acceptance criteria: Merge main deploy thành công; smoke test chạy; cache invalidation phù hợp.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 11 — Security, Monitoring & Cost Control (Delivery)

### V1-028 — Security review
- Objective/scope: Security review; chỉ trong lab hiện tại.
- Acceptance criteria: S3 private, IAM least privilege, không có secret trong Git; findings được ghi nhận.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-029 — Configure budgets and monitoring
- Objective/scope: Configure budgets and monitoring; chỉ trong lab hiện tại.
- Acceptance criteria: Budget và email alert được cấu hình; retention và chi phí log được xem xét.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-030 — Document operations
- Objective/scope: Document operations; chỉ trong lab hiện tại.
- Acceptance criteria: Có runbook deploy, rollback, cleanup và cost review.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

## Lab 12 — Testing & Production Release (Delivery)

### V1-031 — Run acceptance tests
- Objective/scope: Run acceptance tests; chỉ trong lab hiện tại.
- Acceptance criteria: MUST requirements pass; mobile, search, comments, HTTPS và deep links được kiểm thử.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-032 — Verify rollback
- Objective/scope: Verify rollback; chỉ trong lab hiện tại.
- Acceptance criteria: Khôi phục release trước bằng artifact/source đã lưu và kiểm tra smoke test.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.

### V1-033 — Release V1.0
- Objective/scope: Release V1.0; chỉ trong lab hiện tại.
- Acceptance criteria: Có tag v1.0.0, ít nhất 3 bài, tài liệu cập nhật và chi phí dự kiến <= $50/năm.
- Deliverable: thay đổi tương ứng trong repository và bằng chứng kiểm thử hoặc tài liệu xác nhận.
