import QRCode from "qrcode";
import fs from "fs";
import path from "path";

export async function generateQR(animalId) {
  const tag = `PET-${animalId.slice(0, 6)}`;
  const outputPath = path.join("uploads", `${tag}.png`);
  await QRCode.toFile(outputPath, `https://petmap.example.com/q/${tag}`);
  return tag;
}
