import Link from "next/link";
import VoxArt from "@/components/VoxArt";
import { notFound } from "next/navigation";
import { getNextProject, getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.title}, Ahmed Messaad` : "Project, Ahmed Messaad" };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const first = getNextProject(slug);
  const second = getNextProject(first.slug);
  const next = [first, second].filter(
    (n, i, a) => n.slug !== slug && a.findIndex((m) => m.slug === n.slug) === i,
  );

  return (
    <div className="wrap">
      <section className="page-head">
        <h1 className="display case-title">{p.title}</h1>
      </section>

      <section className="case">
        <div className="case-pic">
          <div className="tile">
            <VoxArt slug={p.slug} />
          </div>
        </div>
        <div className="case-text">
          <p className="case-lede">{p.desc}</p>
          <dl className="facts stack">
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {f.body}
                  {f.links?.map((l, i) => (
                    <span key={l.href}>
                      {(f.body || i > 0) && " "}
                      <a href={l.href} rel="noopener noreferrer" className="ulink">
                        {l.text}
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <div className="prose">
            {p.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <nav className="next" aria-label="Next projects">
        <h2 className="h3">Next projects</h2>
        <div className="next-grid">
          {next.map((n) => (
            <div key={n.slug}>
              <Link href={`/projects/${n.slug}`} className="next-title">
                {n.title}
              </Link>
              <p>
                {n.desc} {n.status}
              </p>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
