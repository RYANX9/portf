import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { categories, projects } from "@/lib/projects";

export const metadata = {
  title: "Projects, Ahmed Messaad",
  description:
    "All twelve projects, each with its status under the title.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const active = categories.some((c) => c.key === cat) ? (cat as string) : "all";
  const shown =
    active === "all" ? projects : projects.filter((p) => p.categoryKey === active);

  return (
    <div className="wrap">
      <section className="page-head">
        <h1 className="display">Projects</h1>
        <p className="lede">
          Twelve projects. Each card says what its figures are, under the title.
        </p>
      </section>

      <nav className="filter" aria-label="Filter">
        {categories.map((c) => {
          const label = `${c.label} ${c.count}`;
          return active === c.key ? (
            <b key={c.key} aria-current="true">{label}</b>
          ) : (
            <Link
              key={c.key}
              href={c.key === "all" ? "/projects" : `/projects?cat=${c.key}`}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <section className="cards three index">
        {shown.map((p) => (
          <ProjectCard key={p.slug} p={p} variant="index" />
        ))}
      </section>
    </div>
  );
}
