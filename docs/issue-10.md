# Issue #10 — GET /api/slow in development

## Evidence

The issue reports slowness but supplies no raw log entries, durations,
request counts, status codes or latency target. No API logs were found in
the checkout. The frequency and user impact remain unknown.

In `server/api/slow.get.ts`, every request awaits a 2,000 ms timer before
returning `ok`. The timer directly contributes to response time.
`tests/slow.test.mjs` explicitly checks that the response stays pending at
1,999 ms and resolves at 2,000 ms with mocked timers.

Three sequential direct handler calls on Node 24.24.0 with real timers each
returned `ok` in 2,002 ms (rounded using `performance.now()`). These timings
exclude HTTP and Nuxt middleware. They support the timer as a likely cause
of the report. They cannot establish end-to-end latency or reliability.

## Investigation and improvement plan

1. Obtain development access logs for the reported period. Filter by method
   and path, verify duration units, and collect request counts, median and
   p95 latency, errors and timeouts. If durations are missing, time repeated
   HTTP requests to the Nuxt dev server and record status and body.
2. Compare matched request and handler timings under the same load. If
   significant time remains outside the timer, measure routing and middleware
   separately before attributing the difference.
3. Confirm the intended demo delay and latency target with the project owner.
   If the delay can change, shorten or remove the timer in a local trial and
   update the timing test to reflect the agreed behavior.
4. Repeat the same request sample at the same concurrency. Verify successful
   requests still return HTTP 200 with body `ok`, compare latency against the
   baseline and target, and check for increased errors or timeouts.
