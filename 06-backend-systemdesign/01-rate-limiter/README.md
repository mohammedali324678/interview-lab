# API Rate Limiter

## Objective
Implement a fixed-window API rate limiter using Node.js and Express.

## Features
- Allows 3 requests per IP within 60 seconds.
- Returns HTTP 429 when the limit is exceeded.
- Resets the counter after the time window expires.
- Uses Express middleware and an in-memory Map.

## How to Run

```bash
npm install
node server.js
```

## Testing

```bash
curl -i http://127.0.0.1:3000/api/test
```

## Limitations
The request counters are stored in memory and are not shared between multiple server instances.

## What I Learned
- API rate limiting
- Express middleware
- HTTP status codes
- Fixed-window algorithm
- Distributed system limitations