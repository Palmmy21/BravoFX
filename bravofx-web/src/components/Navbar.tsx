import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="nav">
      <Link href="/" className="brand">
        <Image src="/logo-light.png" alt="" width={33} height={40} priority />
        BravoFx
      </Link>
      <nav aria-label="เมนูหลัก">
        <Link href="/#features">ในกราฟมีอะไร</Link>
        <Link href="/#grade">เกรดสัญญาณ</Link>
        <Link href="/#buy">ราคา</Link>
        <Link href="/articles">บทความ</Link>
      </nav>
      <Link href="/indicator" className="nav-code">กรอกรหัสรับโค้ด</Link>
    </header>
  );
}
