# Quality gates trong CI

Quality gate là điều kiện một thay đổi phải vượt qua trước khi merge hoặc phát hành.

## Gate nên có tín hiệu rõ ràng

Một pipeline nhỏ có thể bắt đầu với build strict, kiểm tra link nội bộ và test hành vi quan trọng. Khi một gate thất bại, log cần chỉ ra lỗi và lệnh tái hiện ở local.

Chỉ thêm gate khi kết quả của nó có thể hành động được. Quá nhiều kiểm tra chậm hoặc thiếu ổn định sẽ làm giảm độ tin cậy của toàn bộ pipeline.

## Đọc tiếp

- [Shared Responsibility Model](../aws-cloud/shared-responsibility-model.md)
- [Tất cả chủ đề Knowledge Base](../index.md)
