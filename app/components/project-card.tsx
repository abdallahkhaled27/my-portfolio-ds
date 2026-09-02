import Link from "next/link";
import type { Project } from "../data/projects";
import { GitHub } from "./icons";
export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-row group relative grid gap-5 py-8 sm:gap-6 sm:py-11 lg:grid-cols-[72px_1fr_auto] lg:items-start lg:gap-8"><span className="font-mono text-xs text-slate-600">/{project.number}</span><div className="min-w-0 max-w-2xl"><h3 className="text-[1.65rem] font-medium leading-tight tracking-[-.03em] text-white sm:text-3xl"><Link href={`/projects/${project.slug}`} className="project-title-link before:absolute before:inset-0">{project.title}</Link></h3><p className="mt-4 max-w-xl text-[.95rem] leading-7 text-slate-400 sm:text-base">{project.description}</p><p className="mt-5 break-words font-mono text-[.68rem] leading-6 text-slate-500 sm:mt-6 sm:text-xs">{project.technologies.slice(0, 5).join("  /  ")}</p></div><div className="relative z-10 flex justify-end lg:pt-1"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={`${project.title} on GitHub`}><GitHub className="h-5 w-5" /></a></div></article>;
}
