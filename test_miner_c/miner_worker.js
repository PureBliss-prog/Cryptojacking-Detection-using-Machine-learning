// miner_worker.js (runs inside WebWorker)
let running = false;
let intervalId = null;
let wasmExports = null;

async function initWasm() {
  try {
    const r = await fetch('hash.wasm');
    const buf = await r.arrayBuffer();
    const { instance } = await WebAssembly.instantiate(buf, {});
    wasmExports = instance.exports;
    // notify main thread that wasm is ready
    postMessage({ type: 'wasm_ready' });
  } catch (e) {
    postMessage({ type: 'error', error: e.toString() });
  }
}

function heavyLoop() {
  if (!wasmExports) return;
  // call exported function (simulated work)
  const res = wasmExports.work();
  postMessage({ type: 'wasm', value: res, ts: Date.now() });
}

self.onmessage = (ev) => {
  if (ev.data === 'start') {
    if (!wasmExports) {
      initWasm().then(() => {
        running = true;
        intervalId = setInterval(heavyLoop, 10); // loop every 10ms
      });
    } else {
      running = true;
      intervalId = setInterval(heavyLoop, 10);
    }
  } else if (ev.data === 'stop') {
    running = false;
    if (intervalId) clearInterval(intervalId);
  }
};
