import { isAdmin, issueCode } from "@/lib/license";

const ALLOWED_DAYS = [0, 7, 30];
const headers = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.password !== "string" || typeof body?.id !== "string" || !ALLOWED_DAYS.includes(body?.days)) {
    return Response.json({ error: "ข้อมูลไม่ครบ" }, { status: 400, headers });
  }
  try {
    if (!isAdmin(body.password)) return Response.json({ error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401, headers });
    const code = issueCode(body.id, body.days);
    if (!code) return Response.json({ error: "ชื่อลูกค้าต้องเป็น A-Z หรือ 0-9 ยาว 3-20 ตัว" }, { status: 400, headers });
    return Response.json({ code }, { headers });
  } catch (error) {
    console.error("issue failed", error);
    return Response.json({ error: "ยังไม่ได้ตั้งค่า SITE_SECRET หรือ ADMIN_PASSWORD บนโฮสต์" }, { status: 500, headers });
  }
}
