const net = require("net");

const message = process.argv.slice(2).join(" ") || "Hello TCP";

const chunks = [];

const client = net.createConnection(5000, "127.0.0.1", () => {
    console.log("Connected to server");
    console.log("Sending:", message);

    client.end(message);
});

client.on("data", (data) => {
    chunks.push(data);
});

client.on("end", () => {
    const response = Buffer.concat(chunks).toString();

    console.log("Received:", response);
    console.log("Verified:", response === message);
});

client.on("error", (error) => {
    console.log("Connection error:", error.code);
    process.exitCode = 1;
});