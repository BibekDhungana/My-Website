import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-32 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-4xl font-semibold">Off the flight path</h1>
      <p className="mt-3 text-muted">That page does not exist.</p>
      <Link href="/" className="btn btn-primary mt-8">
        Return to base
      </Link>
    </div>
  );
}
