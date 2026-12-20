import Link from "next/link";
import VoxArt from "@/components/VoxArt";
import { categoryLabel, cardNote, type Project } from "@/lib/projects";

/** Square picture tile, title, category and status line. */
export default function ProjectCard({
  p,
  variant,
}: {
  p: Project;
  variant: "home" | "index";
}) {
  const href = `/projects/${p.slug}`;
  const cat = categoryLabel(p.categoryKey);
  return (
    <article className="card">
      <Link href={href} className="tile" aria-hidden="true" tabIndex={-1}>
        <VoxArt slug={p.slug} />
      </Link>
      {variant === "home" ? (
        <>
          <h3 className="card-title">
            <Link href={href}>{p.title}</Link>
          </h3>
          <p className="card-note">
            {cat}. {cardNote[p.slug]}
          </p>
        </>
      ) : (
        <>
          <h2 className="card-title sm">
            <Link href={href}>{p.title}</Link>
          </h2>
          <p className="card-note first">{cat}</p>
          <p className="card-note">{cardNote[p.slug]}</p>
        </>
      )}
    </article>
  );
}
