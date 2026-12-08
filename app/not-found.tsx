import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section text-center">
      <h1 className="h2">Page not found</h1>
      <Link href="/" className="btn mt-8">Back home</Link>
    </div>
  );
}
