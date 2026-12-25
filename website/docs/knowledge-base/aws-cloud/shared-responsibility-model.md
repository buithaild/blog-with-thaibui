# Shared Responsibility Model

AWS bảo vệ **hạ tầng của cloud**, gồm phần cứng, mạng và các dịch vụ nền tảng. Khách hàng bảo vệ **những gì chạy trong cloud**, với phạm vi thay đổi theo loại dịch vụ được sử dụng.

## Ví dụ thực hành

Với Amazon S3, AWS vận hành hạ tầng lưu trữ; khách hàng vẫn phải quản lý quyền truy cập, phân loại dữ liệu, mã hóa phù hợp và cấu hình Block Public Access.

Một checklist ngắn trước khi dùng dịch vụ:

- Xác định dữ liệu và cấu hình thuộc trách nhiệm của ai.
- Áp dụng least privilege cho danh tính và tài nguyên.
- Bật logging, theo dõi thay đổi và kiểm tra cấu hình định kỳ.

## Đọc tiếp

- [Quality gates trong CI](../devops-infrastructure/ci-quality-gates.md)
- [Tất cả chủ đề Knowledge Base](../index.md)
