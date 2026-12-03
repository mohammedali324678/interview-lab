# TCP Echo Server

## What is it?
A TCP echo server receives data from a client and sends the same data back.

## Objective
To understand TCP communication, sockets, ports, and client-server architecture through practical implementation.

## Technologies Used
- JavaScript
- Node.js
- Node.js net module

## How It Works
1. The server listens on port 5000.
2. The client establishes a TCP connection.
3. The client sends a message.
4. The server returns the same message.
5. The client verifies the received response.

## How to Run

Terminal 1:

```bash
node server.js
```

Terminal 2:

```bash
node client.js
```

## Sample Output

```text
Connected to server
Sending: Hello TCP
Received: Hello TCP
Verified: true
```

## Interview Concept
TCP is a reliable, connection-oriented protocol that provides ordered byte-stream delivery.

## Interview Trap
TCP does not preserve message boundaries. A message may arrive in multiple chunks, which must be collected before processing the complete response.

## What I Learned
- TCP client-server communication
- Socket programming
- IP addresses and port numbers
- Sending and receiving data
- Verifying server responses
