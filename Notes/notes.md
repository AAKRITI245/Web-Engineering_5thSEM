## Predicted vs Actual Output

### 1. Predicted Output

Before running the program, I predicted this order:


1 sync start
2 sync inside async fn (before first await)
2b sync end
3 nextTick
4 microtask: promise.then
5 microtask: queueMicrotask
5b microtask: after await
6 macrotask: setTimeout 0
7 macrotask: setImmediate


### 2. Actual Output

After running `node src/event-loop.js`, I got this output:


1 sync start
2 sync inside async fn (before first await)
2b sync end
4 microtask: promise.then
5 microtask: queueMicrotask
5b microtask: after await
3 nextTick
6 macrotask: setTimeout 0
7 macrotask: setImmediate



My predicted output was slightly different from the actual output.

- Synchronous code executed first.
- Promise and queueMicrotask callbacks executed next.
- The code after `await` also executed as a microtask.
- `process.nextTick()` executed after these microtasks because the program was running as an ES module.
- Finally, `setTimeout()` and `setImmediate()` executed.

This helped me understand how JavaScript handles synchronous code, microtasks, and macrotasks.








# Short Answers – JavaScript Fundamentals

## 1. What are two differences between CommonJS (CJS) and ES Modules (ESM)?

1. CJS uses `require()` to import files and `module.exports` to export files, whereas ESM uses `import` and `export`.
2. CJS loads modules using `require()`, whereas ESM supports modern features like top-level `await`.

## 2. Why doesn't `await` block the JavaScript thread?

`await` pauses only the current async function while waiting for a result. It does not stop the whole program. Other tasks can continue running.

## 3. Why do microtasks run before `setTimeout(…, 0)`?

Microtasks run before timer callbacks. JavaScript first finishes synchronous code, then runs microtasks, and finally runs timer callbacks like `setTimeout()`.