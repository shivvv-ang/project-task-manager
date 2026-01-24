# System Design Decisions

## 1. Caching Strategy

The application uses a **cache-aside pattern** with Redis.

- Frequently accessed data such as the user’s project list and project details (including tasks) are cached.
- On a cache hit, data is returned directly from Redis.
- On a cache miss, data is fetched from PostgreSQL and stored in Redis with a TTL.

### Cache Invalidation

- User project list cache is invalidated when:
  - A project is created or deleted
- Project detail cache is invalidated when:
  - A project is updated
  - A task is created, updated, or deleted

If cache and database become out of sync, the **short TTL ensures eventual consistency**, and the database remains the source of truth.

---

## 2. Failure Handling

Export generation is handled asynchronously using **Bull/BullMQ with Redis**.

- Each export request creates a database record with status `pending`
- The worker updates status to `processing` when execution starts
- On successful completion, the status is updated to `completed` along with the generated file path and completion timestamp
- If a job fails at any point, the status is updated to `failed`

### Retry Strategy

- Failed jobs can be retried automatically using Bull’s retry mechanism
- Retries are limited to prevent infinite loops
- Errors are logged for debugging and operational visibility

This ensures reliability while keeping the system resilient to transient failures.

---

## 3. Improvements With More Time

If I had an additional 4 hours, I would replace polling-based export status checks with **real-time updates using Server-Sent Events (SSE)** (or WebSockets if bidirectional communication is required).

This would:

- Eliminate repeated polling requests and reduce unnecessary API load
- Provide instant feedback to users as export status changes
- Improve scalability when multiple long-running exports are processed concurrently
- Deliver a smoother user experience without increasing frontend complexity

SSE is a strong fit here because export progress updates are **server-driven, one-way communication**, and it integrates well with existing HTTP infrastructure.
