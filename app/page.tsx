import { Navbar } from "./components/navbar";
import { ArrowRight, GitHub, LinkedIn } from "./components/icons";
import { ProjectCard } from "./components/project-card";
import { SectionHeading } from "./components/section-heading";
import { projects } from "./data/projects";

const links = { github: "https://github.com/abdallahkhaled27", linkedin: "https://linkedin.com/in/abdallahkhaled27" };
const skills = [
  ["Data Analysis", ["Python", "Pandas", "NumPy", "SQL", "Excel"]],
  ["Machine Learning", ["Scikit-learn", "Data Preprocessing", "Feature Engineering"]],
  ["Visualization", ["Matplotlib", "Seaborn", "Power BI"]],
  ["Tools & Databases", ["PostgreSQL", "MySQL", "MongoDB", "Git", "GitHub", "Jupyter Notebook", "Postman"]],
];
const experience = [
  ["Jun 2025 – Aug 2025", "Data Analyst Intern", "ATS Company", "Cleaned, organized, and analyzed datasets using Python and Excel to identify trends and useful insights."],
  ["Jun 2024 – Aug 2024", "Data Science Intern", "MTS Company", "Built and evaluated machine-learning models using Scikit-learn and applied preprocessing and feature-engineering techniques."],
  ["Jun 2023 – Aug 2023", "Software Engineer Intern", "Global Knowledge", "Developed and maintained software components while applying OOP, data structures, and debugging techniques."],
];
const education = {
  degree: "B.Sc. in Computer Engineering",
  school: "German University in Cairo (GUC)",
  period: "Sep 2021 – Jun 2026",
  overallGrade: "Very Good",
  graduationProjectGrade: "Excellent",
  project: "Microarray Gene Classification",
};

export default function Home() {
  return (
    <main id="home" className="min-h-screen">
      <Navbar />
      <section className="hero-shell px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-44 lg:pb-36">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,.55fr)] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow mb-5 sm:mb-6">Data Scientist · Cairo, Egypt</p>
            <h1 className="max-w-4xl text-[clamp(2.85rem,14vw,7.15rem)] font-medium leading-[.96] tracking-[-.065em] text-white sm:leading-[.92] sm:tracking-[-.075em]">I turn data into<span className="block text-slate-400">clear decisions.</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:mt-8 sm:text-xl sm:leading-9">I analyze data, build predictive models, and turn complex information into practical insights through thoughtful, reliable analytical solutions.</p>
            <div className="mt-8 flex flex-col items-start gap-5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#projects" className="button-primary group">View selected work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></a>
              <a href="mailto:abdallah.khaled2003@gmail.com" className="text-link">abdallah.khaled2003@gmail.com</a>
            </div>
          </div>
          <aside className="hero-note lg:mb-2">
            <div className="mb-8 flex items-center justify-between"><span className="status"><i /> Computer Engineering</span><span className="font-mono text-xs text-slate-600">GUC</span></div>
            <p className="text-sm leading-6 text-slate-400">Focused on</p>
            <p className="mt-2 text-xl font-medium leading-7 text-slate-100">Data analysis, machine learning, and useful software.</p>
            <div className="mt-8 flex items-center gap-5 border-t border-white/10 pt-5"><SocialLink url={links.github} icon={<GitHub className="h-4 w-4" />} label="GitHub" /><SocialLink url={links.linkedin} icon={<LinkedIn className="h-4 w-4" />} label="LinkedIn" /></div>
          </aside>
        </div>
      </section>

      <section id="about" className="section-anchor section-rule px-5 py-20 sm:px-8 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[280px_1fr] lg:gap-20">
          <SectionHeading eyebrow="About" title="A practical approach to complex problems." />
          <div>
            <p className="max-w-3xl text-xl leading-[1.55] tracking-[-.02em] text-slate-200 sm:text-3xl sm:leading-[1.5]">Computer Engineering graduate with hands-on experience in data analysis and data science. Skilled in Python, Excel, SQL, data preprocessing, visualization, and machine learning.</p>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400">I enjoy transforming raw data into meaningful insights and building reliable solutions that support better, evidence-based decisions.</p>
            <div className="mt-12 grid gap-x-8 gap-y-7 border-t border-white/10 pt-7 sm:grid-cols-2"><Highlight title="Analysis" detail="Python, Pandas, SQL" /><Highlight title="Modeling" detail="Scikit-learn, feature engineering" /><Highlight title="Communication" detail="Visualization, Power BI" /><Highlight title="Foundation" detail="Computer engineering" /></div>
          </div>
        </div>
      </section>

      <section id="projects" className="section-anchor px-5 py-20 sm:px-8 sm:py-24 lg:py-32"><div className="mx-auto max-w-6xl"><SectionHeading eyebrow="Selected work" title="Projects built to solve real problems." description="A selection of data and AI work, from retrieval systems to practical assistants." /><div className="mt-10 divide-y divide-white/10 border-y border-white/10 sm:mt-14">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div></div></section>

      <section id="skills" className="section-anchor section-rule px-5 py-20 sm:px-8 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[280px_1fr] lg:gap-20">
          <SectionHeading eyebrow="Toolkit" title="What I work with." description="A focused technical foundation for analysis, modeling, and delivery." />
          <div className="grid border-t border-white/10 sm:grid-cols-2">{skills.map(([category, entries]) => <div key={String(category)} className="skill-group border-b border-white/10 py-7 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"><h3 className="text-base font-medium text-slate-100">{category}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{(entries as string[]).join(" · ")}</p></div>)}</div>
        </div>
      </section>

      <section id="experience" className="section-anchor px-5 py-20 sm:px-8 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Experience" title="A foundation built through practice." />
          <div className="mt-10 border-t border-white/10 sm:mt-14">{experience.map(([date, role, company, detail]) => <article key={role} className="experience-row grid gap-3 border-b border-white/10 py-7 sm:gap-4 sm:py-8 md:grid-cols-[190px_1fr_1.25fr] md:gap-8"><p className="font-mono text-xs leading-6 text-slate-500">{date}</p><div><h3 className="text-lg font-medium text-white">{role}</h3><p className="mt-1 text-sm text-teal-200">{company}</p></div><p className="max-w-xl text-sm leading-7 text-slate-400">{detail}</p></article>)}</div>
          <div className="mt-12 grid gap-5 border-l-2 border-teal-300/70 pl-5 sm:mt-16 sm:grid-cols-[190px_1fr] sm:gap-6 sm:pl-8"><div><p className="eyebrow">Education</p><p className="mt-3 font-mono text-xs text-slate-500">{education.period}</p></div><div><h3 className="text-xl font-medium text-white">{education.degree}</h3><p className="mt-1 text-sm text-slate-400">{education.school}</p><div className="mt-5 grid gap-3 text-sm sm:grid-cols-2"><p className="text-slate-300"><span className="text-slate-500">Overall grade — </span>{education.overallGrade}</p><p className="text-slate-300"><span className="text-slate-500">Graduation project grade — </span>{education.graduationProjectGrade}</p></div><p className="mt-3 text-sm text-slate-300"><span className="text-slate-500">Bachelor project — </span>{education.project}</p></div></div>
        </div>
      </section>

      <section id="contact" className="section-anchor px-5 pb-10 pt-5 sm:px-8 sm:pb-12 sm:pt-8 lg:pb-16 lg:pt-16"><div className="contact-panel mx-auto max-w-6xl px-5 py-11 sm:px-10 sm:py-16 lg:px-16 lg:py-20"><p className="eyebrow">Get in touch</p><div className="mt-6 flex flex-col justify-between gap-8 sm:gap-10 lg:flex-row lg:items-end"><div><h2 className="max-w-2xl text-3xl font-medium leading-[1.08] tracking-[-.045em] text-white sm:text-6xl sm:leading-[1.05] sm:tracking-[-.055em]">Let&apos;s build something useful.</h2><p className="mt-5 max-w-xl text-base leading-7 text-slate-400">Have a project, opportunity, or just want to connect? I&apos;d be happy to hear from you.</p></div><a href="mailto:abdallah.khaled2003@gmail.com" className="button-primary group self-start shrink-0">Start a conversation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></a></div></div></section>
      <footer className="px-5 py-8 sm:px-8"><div className="mx-auto flex max-w-6xl flex-col gap-5 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Abdallah Khaled Abdelwahab</p><div className="flex flex-wrap items-center gap-6"><SocialLink url={links.github} icon={<GitHub className="h-4 w-4" />} label="GitHub" /><SocialLink url={links.linkedin} icon={<LinkedIn className="h-4 w-4" />} label="LinkedIn" /><a className="text-link" href="#home">Back to top ↑</a></div></div></footer>
    </main>
  );
}

function Highlight({ title, detail }: { title: string; detail: string }) { return <div><p className="text-sm font-medium text-slate-200">{title}</p><p className="mt-1 text-sm text-slate-500">{detail}</p></div>; }
function SocialLink({ url, icon, label }: { url: string; icon: React.ReactNode; label: string }) { return <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300">{icon}{label}</a>; }
