const client = require("./client");

async function init() {
  //   await client.set("user:6", "test with nodejs");
  await client.expire("user:6", 30);
  const result = await client.get("user:6");
  console.log("Result->", result);
}

init();
