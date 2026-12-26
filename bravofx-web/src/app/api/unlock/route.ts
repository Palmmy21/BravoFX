import { checkCode, getIndicatorFor } from "@/lib/license";

const MESSAGES = {
  invalid: "รหัสไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง",
  expired: "รหัสนี้หมดอายุแล้ว กรุณาติดต่อเราเพื่อขอรหัสใหม่",
  revoked: "รหัสนี้ถูกยกเลิกแล้ว กรุณาติดต่อเรา",
};
const headers = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.code !== "string" || body.code.length > 100) {
    return Response.json({ error: MESSAGES.invalid }, { status: 400, headers });
  }
  try {
    const result = checkCode(body.code);
    if (!result.ok) return Response.json({ error: MESSAGES[result.reason] }, { status: 403, headers });
    return Response.json({ id: result.id, source: getIndicatorFor(result.id) }, { headers });
  } catch (error) {
    console.error("unlock failed", error);
    return Response.json({ error: "ระบบขัดข้อง กรุณาติดต่อเรา" }, { status: 500, headers });
  }
}
