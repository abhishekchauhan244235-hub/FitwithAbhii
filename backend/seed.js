import dotenv from "dotenv";
import mongoose from "mongoose";
import { fileURLToPath } from "node:url";
import Product from "./models/Product.js";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

const signatureBrand = "Fit With Abhi Signature";
const products = [
  {
    slug: "signature-micronized-creatine",
    name: "Fit With Abhi Signature Micronized Creatine Monohydrate",
    brand: signatureBrand,
    category: "CREATINE",
    description: "Fine-micronized, unflavoured creatine monohydrate designed to support strength, power, and repeat training performance.",
    benefits: ["Supports strength and power output", "Micronized for easy mixing", "No added sugar"],
    nutritionFacts: { servingSize: "3 g", servingsPerContainer: 83, creatineMonohydrate: "3 g" },
    rating: 4.9,
    reviewCount: 241,
    saleTag: "-30% SALE",
    imageUrl: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=85",
    variants: [
      { sku: "FWA-CR-UN-250", flavor: "Unflavored", size: "250g", mrpPrice: 1299, salePrice: 899, stockCount: 65 },
      { sku: "FWA-CR-UN-400", flavor: "Unflavored", size: "400g", mrpPrice: 1799, salePrice: 1259, stockCount: 40 },
      { sku: "FWA-CR-BR-250", flavor: "Blue Raspberry", size: "250g", mrpPrice: 1399, salePrice: 979, stockCount: 31 },
      { sku: "FWA-CR-BR-400", flavor: "Blue Raspberry", size: "400g", mrpPrice: 1899, salePrice: 1329, stockCount: 24 },
    ],
  },
  {
    slug: "signature-whey-isolate",
    name: "Fit With Abhi 100% Whey Protein Isolate",
    brand: signatureBrand,
    category: "WHEY_PROTEIN",
    description: "A high-protein whey isolate blend with a smooth shake and a simple ingredient profile for post-workout recovery.",
    benefits: ["High protein per serving", "Chocolate and vanilla flavours", "Buy one get one free"],
    nutritionFacts: { servingSize: "30 g", protein: "25 g", carbohydrates: "2 g", sugar: "1 g" },
    rating: 4.8,
    reviewCount: 182,
    isBogo: true,
    saleTag: "BUY 1 GET 1 FREE",
    imageUrl: "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=900&q=85",
    variants: [
      { sku: "FWA-WI-CH-2", flavor: "Chocolate", size: "2 lbs", mrpPrice: 3999, salePrice: 3299, stockCount: 28 },
      { sku: "FWA-WI-CH-5", flavor: "Chocolate", size: "5 lbs", mrpPrice: 7999, salePrice: 6499, stockCount: 16 },
      { sku: "FWA-WI-VA-2", flavor: "Vanilla", size: "2 lbs", mrpPrice: 3999, salePrice: 3299, stockCount: 25 },
      { sku: "FWA-WI-VA-5", flavor: "Vanilla", size: "5 lbs", mrpPrice: 7999, salePrice: 6499, stockCount: 14 },
    ],
  },
  {
    slug: "raw-creatine-3000",
    name: "Raw Creatine Monohydrate 3000mg",
    brand: "Optimum Nutrition",
    category: "CREATINE",
    description: "Straightforward creatine monohydrate powder for daily strength training support.",
    benefits: ["3 g creatine per serving", "Unflavoured", "Easy daily routine"],
    nutritionFacts: { servingSize: "3 g", creatineMonohydrate: "3 g" },
    rating: 4.7,
    reviewCount: 314,
    saleTag: "SALE",
    imageUrl: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "ON-CR-250", flavor: "Unflavored", size: "250g", mrpPrice: 1499, salePrice: 1199, stockCount: 53 }],
  },
  {
    slug: "plant-pea-rice-protein",
    name: "Plant-Based Pea & Brown Rice Protein",
    brand: "Fit With Abhi Signature",
    category: "PLANT_PROTEIN",
    description: "A plant-based protein blend combining pea and brown rice proteins in a creamy chocolate shake.",
    benefits: ["Plant-based protein blend", "Dairy-free", "Made for everyday recovery"],
    nutritionFacts: { servingSize: "33 g", protein: "24 g", fiber: "3 g" },
    rating: 4.6,
    reviewCount: 96,
    saleTag: "",
    imageUrl: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "FWA-PL-CH-2", flavor: "Chocolate", size: "2 lbs", mrpPrice: 2999, salePrice: 2699, stockCount: 34 }],
  },
  {
    slug: "explosive-pre-workout-igniter",
    name: "Explosive Pre-Workout Igniter",
    brand: "Fit With Abhi Signature",
    category: "PRE_WORKOUT",
    description: "A bold, bright pre-training drink mix for focused sessions and high-energy gym days.",
    benefits: ["Refreshing Blue Raspberry flavour", "Mixes quickly", "Made for pre-training routines"],
    nutritionFacts: { servingSize: "12 g", caffeine: "150 mg", sugar: "0 g" },
    rating: 4.5,
    reviewCount: 77,
    saleTag: "NEW",
    imageUrl: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "FWA-PW-BR-30", flavor: "Blue Raspberry", size: "30 servings", mrpPrice: 2199, salePrice: 1899, stockCount: 27 }],
  },
  {
    slug: "lifting-straps-shaker-bundle",
    name: "Heavy-Duty Lifting Straps & Gym Shaker Bottle",
    brand: "Fit With Abhi Gear",
    category: "ACCESSORIES",
    description: "A durable training duo with padded lifting straps and a leak-resistant shaker for your daily gym bag.",
    benefits: ["Reinforced cotton lifting straps", "Shaker includes mixing insert", "Built for training day after day"],
    nutritionFacts: {},
    rating: 4.8,
    reviewCount: 118,
    saleTag: "BUNDLE",
    imageUrl: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "FWA-GR-BLK", flavor: "Black", size: "One size", mrpPrice: 1299, salePrice: 999, stockCount: 48 }],
  },
  {
    slug: "daily-whey-concentrate",
    name: "Gold Standard 100% Whey Protein",
    brand: "Optimum Nutrition",
    category: "WHEY_PROTEIN",
    description: "A classic whey protein powder for adding a convenient protein serving to your day.",
    benefits: ["Chocolate flavour", "Easy-mixing powder", "Convenient post-training option"],
    nutritionFacts: { servingSize: "31 g", protein: "24 g" },
    rating: 4.8,
    reviewCount: 562,
    saleTag: "BESTSELLER",
    imageUrl: "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "ON-GS-CH-2", flavor: "Double Rich Chocolate", size: "2 lbs", mrpPrice: 4299, salePrice: 3799, stockCount: 32 }],
  },
  {
    slug: "creatine-capsules",
    name: "Micronized Creatine Capsules",
    brand: "MuscleBlaze",
    category: "CREATINE",
    description: "A convenient capsule format for athletes who prefer a no-mix creatine option.",
    benefits: ["Portable capsule format", "No mixing required", "Simple daily serving"],
    nutritionFacts: { servingSize: "3 capsules", creatineMonohydrate: "3 g" },
    rating: 4.4,
    reviewCount: 142,
    saleTag: "",
    imageUrl: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "MB-CR-CAP-120", flavor: "Unflavored", size: "120 capsules", mrpPrice: 1599, salePrice: 1499, stockCount: 39 }],
  },
  {
    slug: "vanilla-plant-protein",
    name: "Plant Protein Blend — Vanilla",
    brand: "MyProtein",
    category: "PLANT_PROTEIN",
    description: "A smooth vanilla plant protein blend for plant-forward meals and post-workout shakes.",
    benefits: ["Plant-powered protein", "Vanilla flavour", "Mixes with water or oat milk"],
    nutritionFacts: { servingSize: "30 g", protein: "21 g" },
    rating: 4.3,
    reviewCount: 61,
    saleTag: "−15%",
    imageUrl: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "MP-PL-VA-1", flavor: "Vanilla", size: "1 kg", mrpPrice: 2799, salePrice: 2379, stockCount: 22 }],
  },
  {
    slug: "fruit-punch-pre-workout",
    name: "Fruit Punch Pre-Workout",
    brand: "C4",
    category: "PRE_WORKOUT",
    description: "A fruit-punch pre-workout powder for a convenient, flavourful pre-training ritual.",
    benefits: ["Fruit punch flavour", "Convenient scoop format", "Mix before training"],
    nutritionFacts: { servingSize: "9 g", caffeine: "150 mg" },
    rating: 4.4,
    reviewCount: 204,
    saleTag: "SALE",
    imageUrl: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "C4-FP-30", flavor: "Fruit Punch", size: "30 servings", mrpPrice: 1999, salePrice: 1699, stockCount: 36 }],
  },
  {
    slug: "stainless-steel-shaker",
    name: "Insulated Stainless Steel Shaker",
    brand: "Fit With Abhi Gear",
    category: "ACCESSORIES",
    description: "A double-wall insulated shaker bottle to keep your drinks cool between sets and on the move.",
    benefits: ["Insulated stainless steel", "Secure screw-top lid", "Gym bag ready"],
    nutritionFacts: {},
    rating: 4.6,
    reviewCount: 89,
    saleTag: "",
    imageUrl: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
    variants: [{ sku: "FWA-GR-SHK-750", flavor: "Matte Black", size: "750ml", mrpPrice: 1499, salePrice: 1299, stockCount: 45 }],
  },
  {
    slug: "lifting-belt-pro",
    name: "Pro Series Adjustable Lifting Belt",
    brand: "Fit With Abhi Gear",
    category: "ACCESSORIES",
    description: "A firm, adjustable training belt designed for a stable fit during heavy compound lifts.",
    benefits: ["Adjustable secure fit", "Reinforced stitching", "Available in multiple sizes"],
    nutritionFacts: {},
    rating: 4.7,
    reviewCount: 53,
    saleTag: "−20%",
    imageUrl: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
    variants: [
      { sku: "FWA-GR-BELT-M", flavor: "Black", size: "Medium", mrpPrice: 2499, salePrice: 1999, stockCount: 18 },
      { sku: "FWA-GR-BELT-L", flavor: "Black", size: "Large", mrpPrice: 2499, salePrice: 1999, stockCount: 21 },
    ],
  },
];

try {
  if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI in backend/.env before seeding.");
  await mongoose.connect(process.env.MONGODB_URI);
  const operations = [];
  for (const product of products) {
    const existing = await Product.findOne({ slug: product.slug }).select("variants").lean();
    const variants = product.variants.map((variant) => {
      const previous = existing?.variants.find((item) => item.sku === variant.sku);
      return { ...variant, ...(previous ? { _id: previous._id } : {}) };
    });
    operations.push({
      updateOne: {
        filter: { slug: product.slug },
        update: { $set: { ...product, variants } },
        upsert: true,
      },
    });
  }
  const result = await Product.bulkWrite(operations);
  console.log(`[Seed] ${products.length} products synced. Inserted: ${result.upsertedCount}; updated: ${result.modifiedCount}.`);
} catch (error) {
  console.error(`[Seed] Failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
