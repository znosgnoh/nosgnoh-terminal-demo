<!-- date: 2026-12-18 -->

# Why did one request run twice?

I hit Save once. The logs showed two POST requests exactly three seconds apart. Both returned 201.

The client timed out after three seconds. The first write had succeeded, but the response arrived too late. The client retried and the server created a second record.

## Reuse the same key on every retry

~~~js
const key = crypto.randomUUID()

await retry(() => fetch("/notes", {
  method: "POST", body,
  headers: { "Idempotency-Key": key }
}))
~~~

I generate the key outside the retry function. On the server, a unique constraint on the user and key prevents duplicate writes. Subsequent attempts get the stored result.
