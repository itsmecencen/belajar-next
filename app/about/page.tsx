import Link from "next/link";

export default function AboutPage() {
  return (
    <main>
      <h1>Halaman About</h1>
      <p>Ini halaman about</p>
      <Link href="/">
        Ke halaman Utama
      </Link>
    </main>
  );
}