import { MongoClient } from "mongodb";

async function main() {
  const uri = "mongodb+srv://surjayan:darkknight0007@cluster0.78ui3i9.mongodb.net/?appName=Cluster0";
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db("surjayan");
    const doc = await db.collection<any>("site_content").findOne({ _id: "primary" });
    if (!doc) {
      console.log("No document found in collection 'site_content' with _id 'primary'");
      return;
    }
    console.log("planningShowcase keys:", Object.keys(doc.planningShowcase || {}));
    console.log("planningShowcase length:", doc.planningShowcase?.length);
    console.log("planningShowcase sample:", JSON.stringify(doc.planningShowcase?.[0], null, 2));
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
  }
}

main();
