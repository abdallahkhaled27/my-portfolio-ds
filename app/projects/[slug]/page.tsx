import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, GitHub } from "../../components/icons";
import { Navbar } from "../../components/navbar";
import { getProject, projects } from "../../data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return { title: `${project.title} | Abdallah Khaled`, description: project.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen">
      <Navbar />
      <article>
        <header className="project-hero px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-40 lg:pb-28">
          <div className="mx-auto max-w-6xl">
            <Link href="/#projects" className="back-link">← Back to projects</Link>
            <div className="mt-9 grid gap-8 sm:mt-12 sm:gap-10 lg:grid-cols-[1fr_300px] lg:items-end lg:gap-20">
              <div>
                <p className="eyebrow">Project {project.number}</p>
                <h1 className="mt-5 max-w-4xl text-[2.55rem] font-medium leading-[1.02] tracking-[-.055em] text-white sm:text-7xl sm:leading-[.98] sm:tracking-[-.065em]">{project.title}</h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:mt-7 sm:text-xl sm:leading-8">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button-primary group"><GitHub className="h-4 w-4" /> View GitHub <ArrowUpRight className="h-4 w-4" /></a>
                {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button-secondary">Live demo <ArrowUpRight className="h-4 w-4" /></a> : null}
              </div>
            </div>
          </div>
        </header>

        <div className="section-rule px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 sm:gap-16 lg:grid-cols-[220px_1fr] lg:gap-24">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">Project overview</p>
              <div className="mt-6 flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="tech-label">{technology}</span>)}</div>
            </aside>
            <div className="project-copy">
              <DetailSection title="What it is"><p>{project.overview}</p></DetailSection>
              <DetailSection title="Why I built it"><p>{project.problem}</p></DetailSection>
              <DetailSection title="What I implemented"><BulletList items={project.implementation} /></DetailSection>
              <DetailSection title="How it works"><ol className="workflow-list">{project.workflow.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol></DetailSection>
              <DetailSection title="Important features"><BulletList items={project.features} columns /></DetailSection>
              <DetailSection title="Technical challenges"><div className="space-y-8">{project.challenges.map((challenge) => <div key={challenge.title}><h3 className="text-lg font-medium text-slate-100">{challenge.title}</h3><p className="mt-2">{challenge.description}</p></div>)}</div></DetailSection>
            </div>
          </div>
        </div>

        <footer className="px-5 py-12 sm:px-8 sm:py-14 lg:py-20">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 border-t border-white/10 pt-9 sm:flex-row sm:items-center">
            <div><p className="eyebrow">Explore more</p><p className="mt-2 text-lg text-slate-300">Return to the full project selection.</p></div>
            <Link href="/#projects" className="button-secondary group self-start">Back to projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></Link>
          </div>
        </footer>
      </article>
    </main>
  );
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="detail-section"><h2>{title}</h2><div>{children}</div></section>;
}

function BulletList({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return <ul className={`detail-list ${columns ? "sm:grid-cols-2" : ""}`}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
