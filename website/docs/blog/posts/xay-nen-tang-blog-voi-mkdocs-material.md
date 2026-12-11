---
date: 2026-12-07
slug: xay-nen-tang-blog-voi-mkdocs-material
template: blog-post-related.html
description: Cách dùng MkDocs Material để xây nền tảng blog tĩnh gọn nhẹ, dễ bảo trì và có thể kiểm chứng.
categories:
  - Data & Analytics
tags:
  - mkdocs
  - data-platform
readtime: 4
---

# Xây nền tảng blog với MkDocs Material

Một website tĩnh phù hợp cho giai đoạn đầu vì nó giảm số thành phần phải vận hành. Markdown lưu nội dung, YAML lưu cấu hình và MkDocs Material chuyển chúng thành website có navigation, search và giao diện nhất quán.

<!-- more -->

## Dùng plugin native

Blog Plugin của Material đọc metadata trong front matter và tự tạo trang danh sách, category cùng URL cho từng bài. Việc dùng khả năng có sẵn giữ cấu hình ngắn và hạn chế JavaScript tùy biến.

## Metadata là hợp đồng nội dung

Mỗi bài viết khai báo ngày xuất bản, mô tả, category và tags. Danh sách category được giới hạn trong cấu hình, nhờ đó một lỗi gõ sai sẽ làm build thất bại thay vì âm thầm tạo thêm category.

Nền tảng này đủ cho blog V1 và vẫn để ngỏ khả năng kết nối với data platform trong các phiên bản sau.
