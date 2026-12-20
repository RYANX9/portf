import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf">
      <h1 className="display">Page not found</h1>
      <p className="lede">This address does not match a page on this site.</p>
      <Link href="/projects" className="btn">
        See the projects
      </Link>
    </section>
  );
}
