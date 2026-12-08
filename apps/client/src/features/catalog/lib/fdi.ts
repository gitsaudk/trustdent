const QUADRANTS: Record<number, string> = {
  1: "Upper right",
  2: "Upper left",
  3: "Lower left",
  4: "Lower right"
};

const POSITIONS: Record<number, string> = {
  1: "Central incisor",
  2: "Lateral incisor",
  3: "Canine",
  4: "First premolar",
  5: "Second premolar",
  6: "First molar",
  7: "Second molar",
  8: "Third molar"
};

export interface FdiTooth {
  number: number;
  quadrant: string;
  position: string;
}

/** Reads an FDI number such as "FDI 32" out of a product name or subcategory. */
export function readFdiNumber(text: string): number | null {
  const match = /FDI\s*(\d{2})/i.exec(text);
  if (!match) return null;
  const number = Number(match[1]);
  return describeTooth(number) ? number : null;
}

export function describeTooth(number: number): FdiTooth | null {
  const quadrant = QUADRANTS[Math.floor(number / 10)];
  const position = POSITIONS[number % 10];
  if (!quadrant || !position) return null;
  return { number, quadrant, position };
}
