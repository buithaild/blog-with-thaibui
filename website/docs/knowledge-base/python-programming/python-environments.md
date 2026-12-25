# Quản lý môi trường Python

Mỗi project nên có môi trường Python riêng để tránh xung đột package giữa các codebase.

## Nguyên tắc

- Không commit thư mục môi trường ảo vào Git.
- Pin phiên bản dependency để lần cài đặt sau có thể tái tạo.
- Chạy kiểm tra dependency và test trong cùng môi trường dùng để build.
- Ghi rõ phiên bản Python được hỗ trợ trong tài liệu project.

Cấu hình tối thiểu, có thể lặp lại thường đáng tin cậy hơn một môi trường dùng chung với nhiều package không liên quan.

## Đọc tiếp

- [Các lớp của data pipeline](../data-engineering/data-pipeline-layers.md)
- [Tất cả chủ đề Knowledge Base](../index.md)
