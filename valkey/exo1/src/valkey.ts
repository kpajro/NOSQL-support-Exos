import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

await valkey.incr("counter:product:1:views");

await valkey.hset("session:abc", { userId: "user:1", country: "FR" });

await valkey.lpush("recent:products", ["product:1"]);
await valkey.ltrim("recent:products", 0, 19);

await valkey.sadd("online:users", ["user:1"]);
console.log(await valkey.sismember("online:users", "user:1"));

await valkey.zincrby("leaderboard:products", 1, "product:1");

await valkey.set(
  "cache:product:1",
  JSON.stringify({ name: "Laptop Pro 14", price: 1499 }),
  { expiry: { type: "EX", count: 60 } },
);

valkey.close();
