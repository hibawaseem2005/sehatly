
import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "./models/category.js";

dotenv.config();

const categories = [
  { _id: "650000000000000000000004", name: "Pain & Fever" },
  { _id: "650000000000000000000006", name: "Antibiotics" },
  { _id: "650000000000000000000008", name: "Allergy" },
  { _id: "650000000000000000000009", name: "Diabetes" },
  { _id: "650000000000000000000010", name: "Antidepressant" },
  { _id: "650000000000000000000011", name: "Hypertension" },
  { _id: "650000000000000000000012", name: "Asthma" },
  { _id: "650000000000000000000013", name: "Antifungal" },
  { _id: "650000000000000000000014", name: "Vaccine" }
];

async function seedCategories() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const category of categories) {
      await Category.updateOne(
        { _id: category._id },
        { $set: { name: category.name } },
        { upsert: true }
      );
    }

    console.log("Categories created successfully!");
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

seedCategories();
