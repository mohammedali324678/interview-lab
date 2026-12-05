const express = require("express");

const app = express();

const requests = new Map();

const LIMIT = 3;
const WINDOW = 60000; // 60 seconds in milliseconds

function rateLimiter(req, res, next) {
    const ip = req.ip;
    const now = Date.now();

    // 1. Check if the client's IP exists in the Map
    let record = requests.get(ip);

    // 2. If it doesn't exist, create a record with count 0 and the current time
    if (!record) {
        record = { count: 0, startTime: now };
        requests.set(ip, record);
    }

    // 3. If 60 seconds have passed, reset the record
    if (now - record.startTime >= WINDOW) {
        record.count = 0;
        record.startTime = now;
    }

    // 4. If the request count is already 3, return HTTP status 429
    if (record.count >= LIMIT) {
        return res.status(429).json({
            error: "Too many requests. Please try again after 60 seconds."
        });
    }

    // 5. Otherwise, increment the count and call next()
    record.count += 1;
    next();
}

app.get("/api/test", rateLimiter, (req, res) => {
    res.json({
        message: "Request successful"
    });
});

app.listen(3000, "127.0.0.1", () => {
    console.log("Server running on port 3000");
});