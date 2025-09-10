const express = require("express");
const { LuaFactory } = require("wasmoon");
const app = express();
app.use(express.json());

const path = require("path");
app.use(express.static(path.join(__dirname, "public")));

app.post("/run-lua", async (req, res) => {
  const code = req.body.code;
  const factory = new LuaFactory();
  const lua = await factory.createEngine();
  let output = "";
  lua.global.set("print", (...args) => {
    output += args.join(" ") + "\n";
  });
  try {
    await lua.doString(code);
    res.json({ output });
  } catch (err) {
    res.json({ error: err.message });
  }
  lua.global.close();
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
