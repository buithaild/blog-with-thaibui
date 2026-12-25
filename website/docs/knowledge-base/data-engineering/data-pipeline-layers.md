# Các lớp của data pipeline

Phân lớp giúp pipeline dễ quan sát và cho phép xử lý lại dữ liệu khi logic thay đổi.

## Ba lớp cơ bản

- **Raw** giữ dữ liệu gần với nguồn để có thể audit và replay.
- **Cleaned** chuẩn hóa schema, kiểu dữ liệu và quy tắc chất lượng.
- **Serving** tối ưu dữ liệu cho báo cáo, dashboard hoặc ứng dụng.

Tên lớp có thể khác giữa các hệ thống, nhưng ranh giới trách nhiệm nên rõ ràng. Mỗi bước cần xác định input, output và cách xử lý lỗi.

## Luồng dữ liệu

```mermaid
flowchart TD
    raw[Raw] -->|Chuẩn hóa| cleaned[Cleaned]
    cleaned -->|Tổng hợp| serving[Serving]
```

## Ví dụ chuẩn hóa bằng Python

Ở bước chuyển từ Raw sang Cleaned, có thể chuẩn hóa khoảng trắng và kiểu chữ của mã đến từ nguồn.

``` { .python .annotate }
def normalize_code(raw_code: str) -> str:
    return raw_code.strip().upper()  # (1)!


assert normalize_code(" vn ") == "VN"
```

1. Dùng `strip()` để bỏ khoảng trắng ở hai đầu và `upper()` để đưa mã về dạng chữ hoa.

## Đọc tiếp

- [Quản lý môi trường Python](../python-programming/python-environments.md)
- [Tất cả chủ đề Knowledge Base](../index.md)
