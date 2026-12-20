import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { getProject, projects } from "@/lib/projects";

const FEATURED = [
  "hemavision",
  "airm-brain-tumor-mri-classification",
  "medical-treatment-drl",
];

export default function HomePage() {
  const featured = FEATURED.map((s) => getProject(s)!);
  return (
    <div className="wrap">
      <section className="hero">
        <h1 className="display hero-name">Ahmed Messaad</h1>
        <div className="hero-grid">
          <p className="hero-lede">
            PhD candidate in electronics researching self-supervised learning
            for medical images, with a focus on latent predictive architectures
            such as JEPA and on reinforcement learning for clinical decision
            support.
          </p>
          <img
            className="hero-img"
            fetchPriority="high"
            src="/images/ahmed.jpg"
            alt="Black and white portrait of Ahmed Messaad"
            width={900}
            height={918}
          />
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2 className="h2">Selected work</h2>
          <Link href="/projects" className="ulink">
            All {projects.length} projects <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="cards three">
          {featured.map((p) => (
            <ProjectCard key={p.slug} p={p} variant="home" />
          ))}
        </div>
      </section>

      <section className="block split">
        <h2 className="h2">Research</h2>
        <p className="research">
          Latent prediction avoids reconstructing acquisition noise such as
          speckle, which pixel reconstruction has to memorize. I am testing
          where that holds beyond echocardiography, and whether representations
          stay stable when the scanner, the acquisition protocol or the patient
          population changes.
        </p>
      </section>

      <section className="block split" id="about">
        <h2 className="h2">About</h2>
        <div className="about">
          <p>
            I build the systems, test them on held-out data and report what
            fails. Most of the work is medical imaging and computer vision:
            brain tumor classification, blood cell analysis, ICU treatment
            timing and cost prediction. I also build full-stack products with
            Next.js, FastAPI and PostgreSQL.
          </p>
          <p>
            I check how a result was measured before I trust it. A high
            accuracy figure alone says little, so I publish the dataset
            context, the evaluation protocol and the failures alongside the
            numbers. One of my experiments produced a negative result, and it
            stays public.
          </p>
          <dl className="facts">
            <dt>Education</dt>
            <dd>
              M.Sc. Electronics of Embedded Systems, University Mohamed Boudiaf
              of M&apos;sila, 2023 (CV). PhD candidate in electronics, Djillali
              Liabes University, Sidi Bel Abbes.
            </dd>
            <dt>Experience</dt>
            <dd>
              AI Research Engineer, AIRM Medical Technologies, 2024. Computer
              Vision Engineer, Hemolab Diagnostics, 2023 to 2024 (CV).
            </dd>
            <dt>Recognition</dt>
            <dd>
              Paper presented at ICSTEM 2023, Istanbul, shown on an ISER
              certificate. An award from that conference is listed in my CV and
              is not independently verified.
            </dd>
            <dt>Tools</dt>
            <dd>Python, PyTorch, TensorFlow, Next.js, FastAPI, PostgreSQL.</dd>
          </dl>
        </div>
      </section>

      <section className="publine">
        <h2 className="h3">Publications</h2>
        <Link href="/publications" className="ulink">
          One presentation is listed, ICSTEM 2023
        </Link>
      </section>
    </div>
  );
}
