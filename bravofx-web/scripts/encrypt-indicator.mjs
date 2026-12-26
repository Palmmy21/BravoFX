// เข้ารหัสไฟล์ Pine Script ก่อนเก็บลง repo:  npm run encrypt -- /path/to/indicator.txt
// ต้องมี SITE_SECRET ใน .env.local และต้องเป็นค่าเดียวกับที่ตั้งไว้บนโฮสต์
import { createCipheriv, createHmac, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const [file] = process.argv.slice(2);
const secret = process.env.SITE_SECRET;
if (!file) throw new Error("Usage: npm run encrypt -- <pine file>");
if (!secret || secret.length < 16) throw new Error("SITE_SECRET is missing or shorter than 16 characters");

const source = readFileSync(file, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
if (!source.startsWith("//@version")) throw new Error("File must start with //@version");

const key = createHmac("sha256", secret).update("bravofx:encrypt").digest();
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const data = Buffer.concat([cipher.update(source, "utf8"), cipher.final()]);

const out = new URL("../content/indicator.enc.json", import.meta.url);
writeFileSync(
  out,
  JSON.stringify({ iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64"), data: data.toString("base64") }) + "\n",
);
console.log(`Encrypted ${source.split("\n").length} lines -> content/indicator.enc.json`);
