<!-- date: 2026-11-29 -->

# Git bisect và lần săn bug lúc nửa đêm

Bản release cũ vẫn chạy. Nhánh main thì lỗi. Ở giữa là 86 commit.

Mình viết một test nhỏ tái hiện lỗi rồi để Git chia đôi khoảng tìm kiếm.

## Chạy test tự động

~~~bash
git bisect start HEAD v1.2.0
git bisect run npm test
git bisect reset
~~~

Test phải trả mã thoát khác 0 khi gặp lỗi.
