<!-- date: 2026-12-18 -->

# Vì sao một request lại chạy hai lần?

Mình bấm lưu một lần. Trong log có hai dòng POST cách nhau đúng ba giây. Điều kỳ lạ là cả hai đều trả về 201.

Ba giây là thời gian chờ của client. Lần ghi đầu tiên đã thành công, nhưng phản hồi về quá muộn. Client thử lại và server tạo thêm một bản ghi.

## Giữ nguyên khóa khi thử lại

~~~js
const key = crypto.randomUUID()

await retry(() => fetch("/notes", {
  method: "POST", body,
  headers: { "Idempotency-Key": key }
}))
~~~

Mình đặt key bên ngoài hàm retry. Phía server dùng ràng buộc duy nhất theo user và key để chỉ ghi một lần, sau đó trả lại kết quả đã lưu cho lần thử tiếp theo.
