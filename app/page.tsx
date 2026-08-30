import { Navbar } from "./components/navbar";
import { ArrowRight, GitHub, LinkedIn } from "./components/icons";
import { ProjectCard } from "./components/project-card";
import { SectionHeading } from "./components/section-heading";

const links = {
  github: "https://github.com/abdallahkhaled27",
  linkedin: "https://linkedin.com/in/abdallahkhaled27",
};

const projects = [
  {
    number: "01",
    title: "RAG-Based Question Answering System",
    description: "Built a retrieval-augmented generation system that retrieves relevant information and generates context-aware answers to user queries.",
    technologies: ["Python", "RAG", "Embeddings", "NLP"],
    projectUrl: "",
    githubUrl: "https://github.com/abdallahkhaled27",
  },
  {
    number: "02",
    title: "Football AI Assistant",
    description: "Developed an AI-powered football assistant that answers football-related questions.",
    technologies: ["React.js", "Python", "AI", "APIs"],
    projectUrl: "",
    githubUrl: "https://github.com/abdallahkhaled27/Simple-Football-AI",
  },
  {
    number: "03",
    title: "Microarray Gene Classification",
    description: "Built a machine-learning pipeline to classify microarray gene-expression data using preprocessing, dimensionality reduction, and classification techniques.",
    technologies: ["Python", "Machine Learning", "PCA", "Scikit-learn"],
    projectUrl: "",
    githubUrl: "https://github.com/abdallahkhaled27",
  },
];

const skills = [
  ["01", "Data Analysis", ["Python", "Pandas", "NumPy", "SQL", "Excel"]],
  ["02", "Machine Learning", ["Scikit-learn", "Data Preprocessing", "Feature Engineering"]],
  ["03", "Visualization", ["Matplotlib", "Seaborn", "Power BI"]],
  ["04", "Tools & Databases", ["PostgreSQL", "MySQL", "MongoDB", "Git", "GitHub", "Jupyter Notebook", "Postman"]],
];

const experience = [
  [
    "Jun 2025 – Aug 2025",
    "Data Analyst Intern",
    "ATS Company",
    ["Cleaned, organized, and analyzed datasets using Python and Excel to identify trends and useful insights."],
  ],
  [
    "Jun 2024 – Aug 2024",
    "Data Science Intern",
    "MTS Company",
    ["Built and evaluated machine-learning models using Scikit-learn and applied preprocessing and feature-engineering techniques."],
  ],
  [
    "Jun 2023 – Aug 2023",
    "Software Engineer Intern",
    "Global Knowledge",
    ["Developed and maintained software components while applying OOP, data structures, and debugging techniques."],
  ],
];

const education = {
  degree: "B.Sc. in Computer Engineering",
  school: "German University in Cairo (GUC)",
  period: "Sep 2021 – Jun 2026",
  project: "Microarray Gene Classification",
};

export default function Home() {
  return (
    <main id="home" className="relative min-h-screen bg-[#080b12] text-slate-100">
      <Navbar />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden px-5 pb-20 pt-36 sm:px-8 sm:pt-44 lg:pb-28">
        <div className="grid-backdrop absolute inset-x-0 top-0 -z-10 h-[760px]" />
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 xl:gap-20">
          <div className="lg:py-6">
            <p className="mb-3 text-sm font-medium uppercase tracking-[.2em] text-slate-400">Abdallah Khaled</p>
            <p className="mb-5 font-mono text-sm font-medium uppercase tracking-[.16em] text-teal-200">Data Scientist</p>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-[-.065em] text-white sm:text-6xl lg:text-7xl">
              Turning data into <span className="bg-gradient-to-r from-teal-200 to-sky-300 bg-clip-text text-transparent">clear, useful decisions.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              I analyze data, build predictive models, and turn complex information into practical insights through thoughtful, reliable analytical solutions.
            </p>
            <p className="mt-5 text-sm text-slate-500">Data Analysis • Machine Learning • Predictive Modeling</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3.5 text-sm font-semibold text-[#071014] transition hover:bg-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:ring-offset-2 focus:ring-offset-[#080b12]"
              >
                View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[.06] focus:outline-none focus:ring-2 focus:ring-teal-300"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Hero Visual - Data Science Interface */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-gradient-to-br from-teal-300/10 via-transparent to-indigo-400/10 blur-2xl" />
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0c121e]/90 shadow-2xl shadow-black/30">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal-300/80" />
                <span className="ml-2 font-mono text-[10px] text-slate-500">analysis.py</span>
              </div>
              <div className="grid gap-5 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-xs text-teal-300">{`# data pipeline`}</p>
                    <p className="mt-1 text-sm font-medium text-slate-200">ML Workflow</p>
                  </div>
                  <span className="rounded-md bg-teal-300/10 px-2 py-1 font-mono text-[10px] text-teal-200">ACTIVE</span>
                </div>

                {/* Pipeline stages */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 rounded-lg border border-teal-300/25 bg-teal-300/[.06] p-2">
                      <p className="font-mono text-[10px] text-teal-200">Raw Data</p>
                      <p className="mt-1 text-xs text-slate-300">Input</p>
                    </div>
                    <svg className="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14" />
                    </svg>
                    <div className="flex-1 rounded-lg border border-white/10 bg-white/[.035] p-2">
                      <p className="font-mono text-[10px] text-sky-200">Preprocessing</p>
                      <p className="mt-1 text-xs text-slate-300">Pandas</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 rounded-lg border border-white/10 bg-white/[.035] p-2">
                      <p className="font-mono text-[10px] text-violet-200">Feature Eng</p>
                      <p className="mt-1 text-xs text-slate-300">Transform</p>
                    </div>
                    <svg className="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14" />
                    </svg>
                    <div className="flex-1 rounded-lg border border-white/10 bg-white/[.035] p-2">
                      <p className="font-mono text-[10px] text-amber-200">Model</p>
                      <p className="mt-1 text-xs text-slate-300">Train</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 rounded-lg border border-white/10 bg-white/[.035] p-2">
                      <p className="font-mono text-[10px] text-emerald-200">Evaluation</p>
                      <p className="mt-1 text-xs text-slate-300">Metrics</p>
                    </div>
                    <svg className="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14" />
                    </svg>
                    <div className="flex-1 rounded-lg border border-teal-300/25 bg-teal-300/[.06] p-2">
                      <p className="font-mono text-[10px] text-teal-200">Insights</p>
                      <p className="mt-1 text-xs text-slate-300">Output</p>
                    </div>
                  </div>
                </div>

                {/* Stack info */}
                <div className="rounded-xl border border-white/10 bg-[#080c14] p-4 font-mono text-xs leading-6">
                  <p className="text-teal-200">tools:</p>
                  <p className="pl-4 text-slate-400">python, pandas, scikit-learn</p>
                  <p className="pl-4 text-slate-400">sql, jupyter, git</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-anchor border-y border-white/[.08] bg-white/[.015] px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="01 / About" title="Data-driven problem solver." />
          <div>
            <p className="text-xl leading-9 text-slate-300 sm:text-2xl sm:leading-10">
              Computer Engineering graduate with hands-on experience in data analysis and data science. Skilled in Python, Excel, SQL, data preprocessing, visualization, and machine learning, with a strong ability to transform raw data into meaningful insights and support data-driven decision-making.
            </p>
            <div className="mt-9 grid grid-cols-2 gap-3">
              <Highlight title="Data Analysis" detail="Pandas, SQL" />
              <Highlight title="Machine Learning" detail="Scikit-learn" />
              <Highlight title="Visualization" detail="Matplotlib, Power BI" />
              <Highlight title="Problem Solving" detail="Technical" />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-anchor px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="02 / Skills" title="Technical capabilities." description="A focused toolkit for data analysis, machine learning, and turning insights into action." />
          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {skills.map(([number, category, entries]) => (
              <div key={String(category)} className="group rounded-2xl border border-white/10 bg-white/[.025] p-6 transition hover:border-white/20 hover:bg-white/[.04]">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold text-white">{category}</h3>
                  <span className="font-mono text-xs text-teal-300">{number}</span>
                </div>
                <div className="mt-7 flex flex-wrap gap-x-4 gap-y-3">
                  {(entries as string[]).map((entry) => (
                    <span key={entry} className="text-sm text-slate-400 transition group-hover:text-slate-300">
                      {entry}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-anchor border-y border-white/[.08] bg-[#0b101a] px-5 py-24 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="03 / Work" title="Featured projects" description="Data science and machine learning projects showcasing analysis, modeling, and insights." />
          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section-anchor px-5 py-24 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="04 / Experience" title="Professional journey." description="Building expertise through data analysis, machine learning, and technical development." />

          <div className="mt-12 space-y-12">
            {/* Experience Timeline */}
            <div className="border-l border-white/10 pl-6 sm:ml-4 sm:pl-10">
              {experience.map(([date, role, company, bullets]) => (
                <article key={String(role)} className="relative pb-12 last:pb-0">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#080b12] bg-teal-300 sm:-left-[47px]" />
                  <div className="grid gap-3 md:grid-cols-[180px_1fr]">
                    <p className="font-mono text-xs leading-6 text-teal-300">{date}</p>
                    <div>
                      <p className="text-lg font-semibold text-white">{role}</p>
                      <p className="mt-1 text-sm text-slate-400">{company}</p>
                      <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-400">
                        {(bullets as string[]).map((bullet) => (
                          <li key={bullet} className="relative pl-4 before:absolute before:left-0 before:top-2.5 before:h-1 before:w-1 before:rounded-full before:bg-slate-600">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Education Section */}
            <div className="mt-8 border-t border-white/10 pt-8">
              <h3 className="text-lg font-semibold text-white mb-6">Education</h3>
              <div className="rounded-2xl border border-white/10 bg-white/[.025] p-6">
                <div className="grid gap-3 md:grid-cols-[180px_1fr]">
                  <p className="font-mono text-xs leading-6 text-teal-300">{education.period}</p>
                  <div>
                    <p className="text-lg font-semibold text-white">{education.degree}</p>
                    <p className="mt-1 text-sm text-slate-400">{education.school}</p>
                    <p className="mt-3 text-sm text-slate-300">
                      <span className="text-teal-200 font-medium">Bachelor Project:</span> {education.project}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-anchor px-5 pb-20 pt-8 sm:px-8 lg:pb-28">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-teal-300/20 bg-gradient-to-br from-teal-300/[.12] via-[#101929] to-indigo-400/[.10] px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
          <p className="font-mono text-xs uppercase tracking-[.2em] text-teal-200">05 / Contact</p>
          <div className="mt-5 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <h2 className="max-w-xl text-4xl font-semibold tracking-[-.05em] text-white sm:text-5xl">Let&apos;s turn data into something useful.</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">Have a project, opportunity, or just want to connect? Feel free to reach out.</p>
            </div>
            <a
              href="mailto:abdallah.khaled2003@gmail.com"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-100 focus:outline-none focus:ring-2 focus:ring-white"
            >
              Start a conversation <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-6">
            <a className="text-sm text-slate-300 transition hover:text-white" href="mailto:abdallah.khaled2003@gmail.com">
              abdallah.khaled2003@gmail.com
            </a>
            <SocialLink url={links.github} icon={<GitHub className="h-4 w-4" />} label="GitHub" />
            <SocialLink url={links.linkedin} icon={<LinkedIn className="h-4 w-4" />} label="LinkedIn" />
            <span className="text-sm text-slate-400">Cairo, Egypt</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[.08] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-slate-300">Abdallah Khaled</p>
            <p className="mt-1">Data Scientist</p>
          </div>
          <div className="flex items-center gap-5">
            <SocialLink url={links.github} icon={<GitHub className="h-4 w-4" />} label="GitHub" />
            <SocialLink url={links.linkedin} icon={<LinkedIn className="h-4 w-4" />} label="LinkedIn" />
            <p>© {new Date().getFullYear()} Abdallah Khaled</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Highlight({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#080b12]/50 p-4">
      <p className="text-sm font-medium text-slate-200">{title}</p>
      <p className="mt-1 font-mono text-xs text-teal-300">{detail}</p>
    </div>
  );
}

function SocialLink({ url, icon, label }: { url: string; icon: React.ReactNode; label: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-teal-300">
      {icon}
      {label}
    </a>
  );
}
