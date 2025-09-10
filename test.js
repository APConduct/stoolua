const { LuaFactory } = require("wasmoon");

const lua_f = new LuaFactory();
(async () => {
  // Create a new Lua VM
  const lua = await lua_f.createEngine();

  // Redirect Lua's print to Node's console.log
  lua.global.set("print", (...args) => {
    console.log(...args);
  });

  // Run some Lua code
  await lua.doString(`
    print("Hello from Lua!")
    for i=1,3 do print("Line", i) end
  `);

  lua.global.close();
})();
