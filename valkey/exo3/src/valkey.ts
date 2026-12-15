import { GlideClient } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

async function publishProductUpdated(productId: string) {
  const eventId = await valkey.xadd("stream:events", [
    ["type", "product.updated"],
    ["productId", productId],
  ]);

  return eventId;
}

let lastId = "0-0";

async function readEvents() {
  const result = await valkey.xread({
    "stream:events": lastId,
  });

  console.dir(result, { depth: null });
}

await publishProductUpdated("product:1");
await publishProductUpdated("product:2");

await readEvents();
