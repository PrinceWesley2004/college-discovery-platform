import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 p-4 border-b mb-6">
      <Link href="/">Home</Link>
      <Link href="/compare">Compare</Link>
      <Link href="/predictor">Predictor</Link>
    </nav>
  );
}