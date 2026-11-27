// run once on an empty/dev DB: ALLOW_SEED=true npm run seed
import mongoose from "mongoose";
import Shoe from "./schema/shoeSchema.js";
import "dotenv/config";

if (process.env.ALLOW_SEED !== "true") {
  console.error("Refusing to run seed.js: set ALLOW_SEED=true to seed data.");
  process.exit(1);
}

const u = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const shoes = [
  {
    name: "Air Glacier 01",
    brand: "Nike",
    category: "Running",
    price: 180,
    quantity: 12,
    image: u("photo-1542291026-7eec264c27ff"),
    description:
      "Featherlight mesh upper with a responsive foam sole for long morning runs.",
  },
  {
    name: "Frost Court Classic",
    brand: "Nike",
    category: "Lifestyle",
    price: 130,
    quantity: 20,
    image: u("photo-1600185365926-3a2ce3cdb9eb"),
    description:
      "Clean white leather court shoe that goes with absolutely everything.",
  },
  {
    name: "Powder Runner",
    brand: "Adidas",
    category: "Running",
    price: 160,
    quantity: 9,
    image: u("photo-1491553895911-0055eca6402d"),
    description: "Cushioned daily trainer with a breathable knit collar.",
  },
  {
    name: "Drift Low",
    brand: "Puma",
    category: "Lifestyle",
    price: 110,
    quantity: 15,
    image: u("photo-1549298916-b41d501d3772"),
    description: "Low profile sneaker with a soft suede toe and a stitched sole.",
  },
  {
    name: "Aurora High",
    brand: "Converse",
    category: "Lifestyle",
    price: 95,
    quantity: 25,
    image: u("photo-1525966222134-fcfa99b8ae77"),
    description: "High-top canvas icon, now in a cool pale finish.",
  },
  {
    name: "Summit Pro",
    brand: "New Balance",
    category: "Trail",
    price: 200,
    quantity: 6,
    image: u("photo-1595950653106-6c9ebd614d3a"),
    description: "Grippy outsole and a rock plate for rough, wet trails.",
  },
  {
    name: "Glide Elite",
    brand: "Nike",
    category: "Running",
    price: 220,
    quantity: 4,
    image: u("photo-1460353581641-37baddab0fa2"),
    description: "Race-day shoe with a carbon plate and a lively ride.",
  },
  {
    name: "Alpine Street",
    brand: "Adidas",
    category: "Lifestyle",
    price: 140,
    quantity: 18,
    image: u("photo-1606107557195-0e29a4b5b4aa"),
    description:
      "Retro silhouette with premium leather and a cloud-white midsole.",
  },
];

const run = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/snowstep"
    );

    const existingCount = await Shoe.countDocuments();
    const forceReset = process.argv.includes("--force");

    if (existingCount > 0 && !forceReset) {
      console.error(
        `Aborted: ${existingCount} shoe documents already exist. Pass --force to replace them.`
      );
      process.exit(1);
    }

    if (forceReset) {
      await Shoe.deleteMany();
    }

    await Shoe.insertMany(shoes);
    console.log(`Seeded ${shoes.length} shoes.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

run();