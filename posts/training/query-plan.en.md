<!-- date: 2026-12-12 -->

# Session 04 — Reading query plans together

We started with a slow query on the notes table. Everyone guessed how many rows the database would read to return the ten newest notes.

We compared our guesses with the actual row count and tried adding an index to the sample data.

## Try it yourself

~~~sql
EXPLAIN ANALYZE
SELECT * FROM notes
ORDER BY created_at DESC LIMIT 10;
~~~

Run the query again after adding an index on created_at. Does the plan still include a sort?
