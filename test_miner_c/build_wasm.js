// build_wasm.js
const fs = require("fs");
const wabt = require("wabt");

(async () => {
  try {
    // wait for wabt to load
    const wabtApi = await wabt();

    const wat = fs.readFileSync("hash.wat", "utf8");
    const parsed = wabtApi.parseWat("hash.wat", wat);
    const binary = parsed.toBinary({});

    fs.writeFileSync("hash.wasm", Buffer.from(binary.buffer));
    console.log("✅ hash.wasm written successfully");
  } catch (err) {
    console.error("❌ Failed:", err);
  }
})();
//cd C:\Users\Jaee\Outguard-lite1\test_miner_c