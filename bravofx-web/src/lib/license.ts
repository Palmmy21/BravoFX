import "server-only";
import { createDecipheriv, createHmac, timingSafeEqual } from "node:crypto";
import encrypted from "../../content/indicator.enc.json";

// รหัสลูกค้า = <ชื่อลูกค้า>-<วันหมดอายุ YYMMDD>-<ลายเซ็น>  เช่น SOMCHAI01-260131-K7QF9X2MWB4T
// ลายเซ็นสร้างจาก SITE_SECRET จึงไม่ต้องมีฐานข้อมูล และแก้ชื่อหรือวันหมดอายุเองไม่ได้
const ID_PATTERN = /^[A-Z0-9]{3,20}$/;
const NO_EXPIRY = "000000";
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function requireSecret(name: "SITE_SECRET" | "ADMIN_PASSWORD"): string {
  const value = process.env[name];
  if (!value || value.length < 16) throw new Error(`${name} is missing or shorter than 16 characters`);
  return value;
}

// ต้องตรงกับ scripts/encrypt-indicator.mjs
function deriveKey(purpose: "encrypt" | "codes"): Buffer {
  return createHmac("sha256", requireSecret("SITE_SECRET")).update(`bravofx:${purpose}`).digest();
}

function safeEqual(a: string, b: string): boolean {
  const key = deriveKey("codes");
  const digest = (s: string) => createHmac("sha256", key).update(s).digest();
  return timingSafeEqual(digest(a), digest(b));
}

function sign(id: string, expiry: string): string {
  const mac = createHmac("sha256", deriveKey("codes")).update(`${id}-${expiry}`).digest();
  return Array.from(mac.subarray(0, 12), (byte) => ALPHABET[byte % 32]).join("");
}

export function isAdmin(password: string): boolean {
  return safeEqual(password, requireSecret("ADMIN_PASSWORD"));
}

/** days = 0 คือไม่หมดอายุ · คืน null ถ้าชื่อลูกค้าใช้ไม่ได้ */
export function issueCode(rawId: string, days: number, now = new Date()): string | null {
  const id = rawId.trim().toUpperCase();
  if (!ID_PATTERN.test(id)) return null;
  const expiry =
    days === 0
      ? NO_EXPIRY
      : new Date(now.getTime() + days * 86_400_000).toISOString().slice(2, 10).replaceAll("-", "");
  return `${id}-${expiry}-${sign(id, expiry)}`;
}

export type CodeCheck = { ok: true; id: string } | { ok: false; reason: "invalid" | "expired" | "revoked" };

export function checkCode(rawCode: string, now = new Date()): CodeCheck {
  const [id, expiry, signature, ...rest] = rawCode.trim().toUpperCase().split("-");
  if (!ID_PATTERN.test(id) || !/^\d{6}$/.test(expiry ?? "") || !signature || rest.length > 0) {
    return { ok: false, reason: "invalid" };
  }
  if (!safeEqual(signature, sign(id, expiry))) return { ok: false, reason: "invalid" };

  const revoked = (process.env.REVOKED_IDS ?? "").toUpperCase().split(",").map((s) => s.trim());
  if (revoked.includes(id)) return { ok: false, reason: "revoked" };

  // ใช้ได้ถึงสิ้นวันหมดอายุ (UTC)
  const today = now.toISOString().slice(2, 10).replaceAll("-", "");
  if (expiry !== NO_EXPIRY && today > expiry) return { ok: false, reason: "expired" };
  return { ok: true, id };
}

/** ถอดรหัสโค้ด แล้วใส่ชื่อลูกค้าลงในคอมเมนต์ เพื่อให้รู้ว่าไฟล์ที่หลุดมาจากใคร */
export function getIndicatorFor(id: string): string {
  const decipher = createDecipheriv("aes-256-gcm", deriveKey("encrypt"), Buffer.from(encrypted.iv, "base64"));
  decipher.setAuthTag(Buffer.from(encrypted.tag, "base64"));
  const source = Buffer.concat([decipher.update(Buffer.from(encrypted.data, "base64")), decipher.final()]).toString("utf8");

  return source
    .split("\n")
    .flatMap((line) => {
      if (line.startsWith("//@version")) return [line, `// BravoFx · ออกให้ลูกค้า: ${id}`];
      if (line.startsWith("// ═")) return [`${line} [${id}]`];
      return [line];
    })
    .join("\n");
}
