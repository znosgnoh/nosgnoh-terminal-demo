<!-- date: 2026-11-29 -->

# Git bisect and a midnight bug hunt

The last release worked. The main branch failed. Between them sat 86 commits.

I wrote a small test that reproduced the bug and let Git cut the search space in half at each step.

## Automate the test

~~~bash
git bisect start HEAD v1.2.0
git bisect run npm test
git bisect reset
~~~

The test needs to exit with a nonzero status when it reproduces the bug.
