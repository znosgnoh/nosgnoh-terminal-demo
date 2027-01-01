# nosgnoh / notes

[Live site](https://znosgnoh.github.io/nosgnoh-terminal-demo/) · [Deployments](https://github.com/znosgnoh/nosgnoh-terminal-demo/actions/workflows/pages.yml)

## Viết bài

Tạo file Markdown trong `posts/tech/`, `posts/training/` hoặc `posts/blog/`. Đặt tên bằng chữ cái a–z, số, dấu gạch ngang hoặc gạch dưới. Dùng một tên riêng cho mỗi bài trên toàn site.

- `posts/tech/my-note.md` là bản tiếng Anh. Có thể dùng `my-note.en.md` thay thế.
- `posts/tech/my-note.vi.md` là bản tiếng Việt. Đặt hai bản cùng thư mục.
- Có thể đăng một bản trước. Web mặc định EN và nhớ ngôn ngữ người đọc chọn. Khi thiếu bản dịch, web hiển thị bản có sẵn kèm nhãn ngôn ngữ. Tác giả tự viết bản dịch.
- Push lên `main` hoặc commit trực tiếp trên GitHub. GitHub Actions tự tạo trang và deploy lên Pages. Không cần sửa danh sách bài.

```md
# My first note

A short introduction.

## What I learned

- One observation
- Another observation

~~~js
console.log("hello")
~~~
```

Dòng đầu `#` là tiêu đề. Nếu bỏ qua, web dùng tên file. Mặc định lấy ngày commit đầu tiên của file. Để đặt ngày cụ thể, thêm `<!-- date: 2026-12-18 -->` ở đầu file trước tiêu đề. Với hai bản dịch, web lấy ngày sớm hơn.

Dùng `##` cho các mục, `[bài khác](#note/my-note)` cho liên kết nội bộ và `![Mô tả](images/demo.png)` cho ảnh trong thư mục `images/` ở gốc repo. HTML thô được hiển thị như văn bản.

## Local preview

Run `npm ci` and `npm run build` with Node.js 24. Open `dist/index.html`. Rebuild after edits. Only the contents of `dist/` are deployed.
