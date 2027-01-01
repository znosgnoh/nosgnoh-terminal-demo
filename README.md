# nosgnoh / notes

[Live site](https://znosgnoh.github.io/nosgnoh-terminal-demo/) · [Deployments](https://github.com/znosgnoh/nosgnoh-terminal-demo/actions/workflows/pages.yml)

## Viết bài

Tạo file Markdown trong `posts/tech/`, `posts/training/` hoặc `posts/blog/`. Đặt tên bằng chữ cái a–z, số, dấu gạch ngang hoặc gạch dưới. Dùng một tên riêng cho mỗi bài trên toàn site.

1. Viết tiếng Việt vào `posts/tech/my-note.md` rồi push lên `main`. Tên `my-note.vi.md` cũng được hỗ trợ. Chỉ dùng một trong hai tên.
2. GitHub Actions chạy [EnViT5](https://huggingface.co/VietAI/envit5-translation) trên runner để dịch tiêu đề và nội dung sang tiếng Anh, rồi deploy hai bản lên Pages. Web mặc định EN và nhớ ngôn ngữ người đọc chọn.
3. Bản dịch tự động có nhãn `EN · AI translation`. Bản này nằm trong trang đã build, không tạo commit. Khi chỉnh sửa bài, các đoạn mới hoặc đã thay đổi được dịch lại. Nếu cache hết hạn, hệ thống dịch lại toàn bộ.
4. Muốn tự sửa bản dịch, thêm `my-note.en.md` cùng thư mục. Nếu có file này, web luôn dùng bản viết tay. Xóa file này để bật lại dịch tự động cho bài đó. Sáu bài mẫu đã có bản viết tay.
5. Đặt tên hàm và thuật ngữ cần giữ nguyên trong dấu backtick. Khối code và URL liên kết Markdown được giữ nguyên. Nên kiểm tra thuật ngữ sau khi deploy. Nếu build hoặc dịch lỗi, bản đã deploy trước đó vẫn hoạt động. Xem log và chạy lại trong Actions.

```md
# Ghi chú đầu tiên của mình

Hôm nay mình thử một cách ghi chép mới.

## Những gì mình học được

- Bắt đầu bằng một câu hỏi
- Ghi lại kết quả sau khi thử

~~~js
console.log("hello")
~~~
```

Dòng đầu `#` là tiêu đề. Nếu bỏ qua, web dùng tên file. Mặc định lấy ngày commit đầu tiên của file. Để đặt ngày cụ thể, thêm `<!-- date: 2026-12-18 -->` ở đầu file trước tiêu đề. Với hai bản dịch, web lấy ngày sớm hơn.

Dùng `##` cho các mục, `[bài khác](#note/my-note)` cho liên kết nội bộ và `![Mô tả](images/demo.png)` cho ảnh trong thư mục `images/` ở gốc repo. HTML thô được hiển thị như văn bản.

## Local preview

For automatic translation, use Python 3.11 in a virtual environment and run `python3 -m pip install -r requirements.txt`. Run `npm ci` and `npm run build` with Node.js 24. Open `dist/index.html`. Rebuild after edits. Only the contents of `dist/` are deployed.
