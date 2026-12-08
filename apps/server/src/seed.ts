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

const books: IProduct[] = [
  // 1st Year BDS
  { name: "Wheeler's Dental Anatomy and Occlusion", description: "By Stanley J. Nelson. Standard reference for dental anatomy and occlusion.", price: 1186, category: "books", year: "1st-year", subCategory: "Dental Anatomy", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Orban's Oral Histology and Embryology", description: "By G. S. Kumar. Oral histology and embryology reference for first-year BDS.", price: 1524, category: "books", year: "1st-year", subCategory: "Oral Histology", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "BD Chaurasia's Human Anatomy for Dental Students", description: "By B. D. Chaurasia. Human anatomy written for dental students.", price: 910, category: "books", year: "1st-year", subCategory: "General Anatomy", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Human Physiology for BDS", description: "By A. K. Jain. Physiology textbook for the BDS course.", price: 1040, category: "books", year: "1st-year", subCategory: "Physiology", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Essentials of Physiology for Dental Students", description: "By K. Sembulingam. Concise physiology for dental students.", price: 850, category: "books", year: "1st-year", subCategory: "Physiology", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Essentials of Biochemistry", description: "By Pankaja Naik. Biochemistry essentials for first-year BDS.", price: 870, category: "books", year: "1st-year", subCategory: "Biochemistry", imageUrl: "/images/fallback-book.svg", inStock: true },

  // 2nd Year BDS
  { name: "Robbins and Kumar Basic Pathology", description: "By Vinay Kumar. General pathology reference for second-year BDS.", price: 2250, category: "books", year: "2nd-year", subCategory: "Pathology", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Essentials of Medical Pharmacology", description: "By K. D. Tripathi. Pharmacology textbook for dental students.", price: 1190, category: "books", year: "2nd-year", subCategory: "Pharmacology", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Phillips' Science of Dental Materials", description: "By Kenneth J. Anusavice. Core dental materials reference.", price: 1950, category: "books", year: "2nd-year", subCategory: "Dental Materials", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Textbook of Microbiology for Dental Students", description: "By R. Ananthanarayan. Microbiology for the BDS curriculum.", price: 995, category: "books", year: "2nd-year", subCategory: "Microbiology", imageUrl: "/images/fallback-book.svg", inStock: true },

  // 3rd Year BDS
  { name: "Shafer's Textbook of Oral Pathology", description: "By B. Sivapathasundharam. Oral pathology reference for third-year BDS.", price: 1967, category: "books", year: "3rd-year", subCategory: "Oral Pathology", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Oral and Maxillofacial Pathology", description: "By B. W. Neville. Oral and maxillofacial pathology textbook.", price: 2170, category: "books", year: "3rd-year", subCategory: "Oral Pathology", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Essentials of Medicine for Dental Students", description: "By Anil K. Tripathi and Kamal K. Sawlani. General medicine for dental students.", price: 735, category: "books", year: "3rd-year", subCategory: "General Medicine", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Manipal Manual of Surgery for Dental Students", description: "By K. R. Shenoy. General surgery manual for dental students.", price: 907, category: "books", year: "3rd-year", subCategory: "General Surgery", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Textbook of Oral Medicine, Oral Diagnosis and Oral Radiology", description: "By Ravikiran Ongole. Oral medicine, diagnosis and radiology guide.", price: 1120, category: "books", year: "3rd-year", subCategory: "Oral Medicine", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Carranza's Clinical Periodontology", description: "By Michael G. Newman. Clinical periodontology reference.", price: 2450, category: "books", year: "3rd-year", subCategory: "Periodontology", imageUrl: "/images/fallback-book.svg", inStock: true },

  // Final (4th) Year BDS
  { name: "Sturdevant's Art and Science of Operative Dentistry", description: "By Harald O. Heymann. Operative dentistry for final-year BDS.", price: 2350, category: "books", year: "4th-year", subCategory: "Operative Dentistry", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Boucher's Prosthodontic Treatment for Edentulous Patients", description: "By George A. Zarb. Complete and removable prosthodontics reference.", price: 2100, category: "books", year: "4th-year", subCategory: "Prosthodontics", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Peterson's Principles of Oral and Maxillofacial Surgery", description: "By Michael Miloro. Oral and maxillofacial surgery reference.", price: 3450, category: "books", year: "4th-year", subCategory: "Oral Surgery", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Cohen's Pathways of the Pulp", description: "By Louis H. Berman. Endodontics reference for final-year BDS.", price: 2650, category: "books", year: "4th-year", subCategory: "Endodontics", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Contemporary Orthodontics", description: "By William R. Proffit. Orthodontics textbook for dental students.", price: 2890, category: "books", year: "4th-year", subCategory: "Orthodontics", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Textbook of Pedodontics", description: "By Shobha Tandon. Pediatric dentistry for final-year BDS.", price: 1450, category: "books", year: "4th-year", subCategory: "Pedodontics", imageUrl: "/images/fallback-book.svg", inStock: true },
  { name: "Essentials of Public Health Dentistry", description: "By Soben Peter. Community dentistry and public health reference.", price: 780, category: "books", year: "4th-year", subCategory: "Community Dentistry", imageUrl: "/images/fallback-book.svg", inStock: true }
];

const products = [...instruments, ...typhos, ...books];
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
