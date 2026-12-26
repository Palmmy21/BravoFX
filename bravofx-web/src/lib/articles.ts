export const ARTICLES = [
  {
    slug: "crt",
    title: "CRT คืออะไร",
    summary: "ใช้แท่งเทียนแท่งเดียวเป็นกรอบ แล้วรอดูว่าราคากวาดฝั่งไหนก่อนจะวิ่งไปอีกฝั่ง",
  },
  {
    slug: "smc",
    title: "SMC ฉบับอ่านรู้เรื่อง",
    summary: "BOS, CHoCH, Liquidity, Order Block และ FVG คืออะไร และดูบนกราฟยังไง",
  },
  {
    slug: "smc-crt",
    title: "ใช้ SMC กับ CRT ด้วยกัน",
    summary: "ลำดับการวางแผนหนึ่งไม้ ตั้งแต่เลือกกรอบ หาจุดเข้า วาง SL ไปจนถึงคิดขนาดไม้",
  },
] as const;

export type ArticleSlug = (typeof ARTICLES)[number]["slug"];
