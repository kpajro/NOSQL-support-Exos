import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

await products.createIndex({ "categories.id": 1 });

const filter = { "categories.id": "accessories" };

const result = await products.find(filter).toArray();

console.log(result);

const plan = await products.find(filter).explain("executionStats");

console.log(plan.queryPlanner.winningPlan);

await client.close()