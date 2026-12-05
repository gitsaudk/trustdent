import "dotenv/config";
import mongoose from "mongoose";
import type { IProduct } from "@dentalbro/shared";
import { connectDB } from "./config/db.js";
import { ProductModel } from "./modules/products/product.model.js";

const instruments: IProduct[] = [
  { name: "Glass Plate", description: "Dental glass mixing plate.", price: 35, category: "instruments", year: "all", subCategory: "Materials & instruments", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Dispenser Bottle", description: "Dental dispenser bottle, each.", price: 15, category: "instruments", year: "all", subCategory: "Materials & instruments", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Tofflemire Retainer", description: "Tofflemire matrix retainer for restorative dentistry.", price: 140, category: "instruments", year: "all", subCategory: "Materials & instruments", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Agate Spatula", description: "Agate spatula for dental material mixing.", price: 20, category: "instruments", year: "all", subCategory: "Materials & instruments", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Wedges", description: "Dental matrix wedges.", price: 30, category: "instruments", year: "all", subCategory: "Materials & instruments", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Matrix Band", description: "Dental matrix band.", price: 20, category: "instruments", year: "all", subCategory: "Materials & instruments", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Amalgam Squeezer", description: "Amalgam squeezer for restorative practicals.", price: 25, category: "instruments", year: "all", subCategory: "Materials & instruments", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Amalgam Carrier", description: "Amalgam carrier for restorative dentistry.", price: 100, category: "instruments", year: "all", subCategory: "Materials & instruments", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Teeth Set (Prostorock)", description: "Prostorock teeth set for student practicals.", price: 170, category: "typodonts", year: "all", subCategory: "PCC", imageUrl: "/images/fallback-typodont.svg", inStock: true },
  { name: "Burs (single)", description: "Dental bur, sold individually.", price: 60, category: "instruments", year: "all", subCategory: "Burs", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Burs (pack of 6)", description: "Special pack of six dental burs.", price: 360, category: "instruments", year: "all", subCategory: "Burs", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Dentmark Contra Handpiece", description: "Dentmark contra handpiece with 1-year warranty.", price: 2400, category: "instruments", year: "all", subCategory: "Contra handpiece · 1 year warranty", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Dentek Contra Handpiece", description: "Dentek contra handpiece without warranty.", price: 1465, category: "instruments", year: "all", subCategory: "Contra handpiece · no warranty", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Appldent Aerotor Handpiece", description: "Appldent aerotor high-speed handpiece.", price: 2050, category: "instruments", year: "all", subCategory: "Aerotor / high-speed handpiece", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Dentmark Aerotor Handpiece", description: "Dentmark aerotor high-speed handpiece.", price: 1870, category: "instruments", year: "all", subCategory: "Aerotor / high-speed handpiece", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Dentek Aerotor Handpiece", description: "Dentek aerotor high-speed handpiece.", price: 1450, category: "instruments", year: "all", subCategory: "Aerotor / high-speed handpiece", imageUrl: "/images/fallback-instrument.svg", inStock: true },
  { name: "Homo Sapien Original Jaw Set", description: "Original jaw set for pre-clinical dental practice.", price: 2500, category: "typodonts", year: "all", subCategory: "PCC jaw set", imageUrl: "/images/fallback-typodont.svg", inStock: true }
];

const toothNames = [
  "Central incisor", "Lateral incisor", "Canine", "First premolar",
  "Second premolar", "First molar", "Second molar", "Third molar"
];
const typhos: IProduct[] = [1, 2, 3, 4].flatMap((quadrant) =>
  toothNames.map((toothName, index) => {
    const number = quadrant * 10 + index + 1;
    return {
      name: `Typhos — FDI ${number}`,
      description: `Individual ${toothName.toLowerCase()} typodont tooth, FDI number ${number}.`,
      price: 55,
      category: "typodonts",
      year: "all",
      subCategory: `PCC · FDI ${number}`,
      imageUrl: "/images/fallback-typodont.svg",
      inStock: true
    };
  })
);

const products = [...instruments, ...typhos];
const legacySeedNames = [
  "Dental Diagnostic Kit",
  "Prosthodontics Instrument Set",
  "Typodont Jaw Model",
  "Essentials of Dental Anatomy",
  "First-Year Student Bundle",
  "Conservative Dentistry Kit",
  "Oral Surgery Reference"
];

async function seed(): Promise<void> {
  try {
    await connectDB();
    await ProductModel.deleteMany({ name: { $in: legacySeedNames } });
    await Promise.all(products.map((product) => ProductModel.updateOne(
      { name: product.name },
      { $set: product },
      { upsert: true }
    )));
    console.log(`Upserted ${products.length} Trustdent Supplies products`);
  } finally {
    if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
  }
}

seed().catch((error: unknown) => {
  console.error("Seed failed:", error);
  process.exitCode = 1;
});
