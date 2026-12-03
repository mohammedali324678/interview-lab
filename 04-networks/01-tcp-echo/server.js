const net = require("net");

const server = net.createServer((socket) => {

    console.log("Client connected");

    socket.on("data", (data) => {
        console.log("Received:", data.toString());
        socket.write(data);
    });

    socket.on("end", () => {
        console.log("Client disconnected");
    });

    socket.on("error", (error) => {
        console.log(error.message);
    });
});

server.listen(5000, "127.0.0.1", () => {
    console.log("Server running on port 5000");
});