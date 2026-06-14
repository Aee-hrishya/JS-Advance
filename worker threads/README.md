# Worker Threads in Node.js

## What are Worker Threads?

Worker Threads allow Node.js to run JavaScript code in parallel using multiple threads.

By default, Node.js runs on a single thread and is excellent for I/O operations. However, CPU-intensive tasks such as:

- Image processing
- Data compression
- Large calculations
- File parsing
- Cryptography

can block the Event Loop and make the application unresponsive.

Worker Threads solve this problem by executing CPU-heavy work in separate threads.

---

## Basic Example

### Main Thread

```js
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.postMessage("Hello Worker");
```

### Worker Thread

```js
const { parentPort } = require("worker_threads");

parentPort.on("message", (message) => {
    console.log(message);

    parentPort.postMessage("Hello Main Thread");
});
```

---

## Worker Events

### message

Triggered when the worker sends data back.

```js
worker.on("message", (data) => {
    console.log(data);
});
```

### error

Triggered when an uncaught exception occurs inside the worker.

```js
worker.on("error", (err) => {
    console.error(err);
});
```

### exit

Triggered when the worker exits.

```js
worker.on("exit", (code) => {
    console.log("Exit code:", code);
});
```

### online

Triggered when the worker starts.

```js
worker.on("online", () => {
    console.log("Worker started");
});
```

---

## Important APIs

### worker.postMessage()

```js
worker.postMessage(data);
```

### parentPort.postMessage()

```js
parentPort.postMessage(result);
```

### worker.terminate()

```js
await worker.terminate();
```

### worker.threadId

```js
console.log(worker.threadId);
```

### workerData

```js
const worker = new Worker("./worker.js", {
    workerData: {
        name: "John"
    }
});
```

Worker:

```js
const { workerData } = require("worker_threads");

console.log(workerData.name);
```

---

## Interview Questions

### Why use Worker Threads?

To execute CPU-intensive tasks without blocking the Event Loop.

### Worker Threads vs Child Processes

| Worker Threads | Child Processes |
|---------------|-----------------|
| Shared Memory | Separate Memory |
| Lower Overhead | Higher Overhead |
| Faster Communication | Slower Communication |

### What events are available?

- message
- error
- exit
- online

### Can Worker Threads share memory?

Yes, using:

```js
SharedArrayBuffer
Atomics
```

---

## Quick Revision

- Used for CPU-intensive work
- Prevents Event Loop blocking
- Communication via postMessage()
- Important events:
  - online
  - message
  - error
  - exit
- Important APIs:
  - Worker
  - parentPort
  - workerData
  - threadId
  - terminate()
