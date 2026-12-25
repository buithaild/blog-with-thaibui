# Projects

## Personal Blog & Data Platform

Dự án xây dựng một website cá nhân để đăng bài viết kỹ thuật, tra cứu ghi chú và giới thiệu các dự án. Phiên bản V1 tập trung vào trải nghiệm đọc, điều hướng và tìm kiếm.

**Công nghệ.** Markdown và YAML quản lý nội dung và cấu hình. MkDocs Material tạo giao diện và tìm kiếm. Giscus kết nối phần bình luận trên các bài blog với GitHub Discussions.

**Kiến trúc hiện tại.** MkDocs build nội dung thành các tệp tĩnh. Trình duyệt tải các trang và thực hiện tìm kiếm từ chỉ mục tạo sẵn. Phần bình luận tải qua Giscus trên các trang bài viết.

**Hướng triển khai.** Kiến trúc V1 dự kiến phân phối website qua CloudFront và dùng Amazon S3 riêng tư làm origin, với Origin Access Control (OAC). Hạ tầng AWS hiện ở giai đoạn thiết kế.

- [Xem dự án trên GitHub](https://github.com/buithaild/blog-with-thaibui)
- [Đọc bài giới thiệu dự án](../blog/posts/khoi-dong-personal-blog-data-platform.md)
