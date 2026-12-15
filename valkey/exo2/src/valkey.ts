import { GlideClient } from "@valkey/valkey-glide";

const addresses = [{
  host: process.env.VALKEY_HOST!,
  port: 6379,
}];

const subscriber = await GlideClient.createClient({
  addresses,
  pubsubSubscriptions: {
    channelsAndPatterns: {},
    callback: (message) => {
      console.log(message.channel);
      console.log(message.message);
    },
    context: null,
  },
});

await subscriber.subscribe(new Set(["notifications"]), 5000);

const publisher = await GlideClient.createClient({ addresses });

await publisher.publish("hello", "notifications");
