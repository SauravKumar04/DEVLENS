import {
  FiArrowRight,
  FiBookOpen,
  FiCode,
  FiGithub,
  FiMessageSquare
} from "react-icons/fi";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import Navbar from "../components/Navbar";

const features = [
  {
    icon: FiMessageSquare,
    title: "Grounded answers",
    text: "Ask about an unfamiliar codebase and get explanations tied to real files and source snippets."
  },
  {
    icon: FiBookOpen,
    title: "Useful documentation",
    text: "Generate a practical README and a structured architecture explanation from the repository."
  },
  {
    icon: FiCode,
    title: "Focused exploration",
    text: "Find symbols, inspect source files, and understand the important entry points without a full IDE."
  },
  {
    icon: FiGithub,
    title: "Actionable review",
    text: "Surface security, maintainability, validation, and error-handling issues with clear references."
  }
];

const workflow = [
  { number: "01", title: "Import", text: "Upload a ZIP file or paste a public GitHub repository URL." },
  { number: "02", title: "Index", text: "DevLens scans useful files, maps symbols, and prepares searchable code chunks." },
  { number: "03", title: "Understand", text: "Ask questions, inspect sources, and save generated project documentation." }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Navbar />

      <main>
        <section className="border-b border-stone-200">
          <div className="page-shell grid items-center gap-12 py-16 lg:grid-cols-[1fr_.92fr] lg:py-20">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-600">
                Codebase intelligence
              </p>
              <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-slate-950 sm:text-[46px]">
                Understand any codebase faster.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
                Import a repository, ask questions, trace the architecture, and create useful documentation with source-aware AI.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-orange-700"
                >
                  Analyze a repository <FiArrowRight />
                </Link>
                <a
                  href="#workflow"
                  className="inline-flex items-center justify-center rounded-lg border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-stone-50"
                >
                  See how it works
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                <span>Public GitHub imports</span>
                <span className="hidden h-1 w-1 rounded-full bg-stone-300 sm:block" />
                <span>ZIP uploads</span>
                <span className="hidden h-1 w-1 rounded-full bg-stone-300 sm:block" />
                <span>Clickable sources</span>
              </div>
            </div>

            <div className="mx-auto flex aspect-[4/3] w-full max-w-[540px] items-center justify-center overflow-hidden">
              <DotLottieReact
                src="https://lottie.host/cce9970b-1969-4497-ae57-13c1abf95412/ohS3UDV84D.json"
                loop
                autoplay
                className="h-full w-full"
              />
            </div>
          </div>
        </section>

        <section className="page-shell py-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-600">Built for clarity</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-slate-950">
              From scattered files to a clear mental model.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              The essentials for understanding a project, without turning the browser into another code editor.
            </p>
          </div>

          <div className="mt-8 grid overflow-hidden rounded-xl border border-stone-200 bg-stone-200 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article key={feature.title} className="bg-white p-5">
                <feature.icon className="text-orange-600" size={17} />
                <h3 className="mt-5 text-sm font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="border-y border-stone-200 bg-stone-50/70">
          <div className="page-shell py-16">
            <div className="grid gap-8 lg:grid-cols-[.65fr_1.35fr]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-600">Simple workflow</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-slate-950">Start learning in three steps.</h2>
              </div>

              <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
                {workflow.map((step, index) => (
                  <div
                    key={step.number}
                    className={`grid gap-3 px-5 py-5 sm:grid-cols-[44px_145px_1fr] sm:items-start ${index !== workflow.length - 1 ? "border-b border-stone-200" : ""}`}
                  >
                    <span className="font-mono text-xs font-medium text-orange-600">{step.number}</span>
                    <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
                    <p className="text-sm leading-6 text-slate-500">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="page-shell py-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-stone-200 bg-white px-6 py-7 sm:flex-row sm:items-center sm:px-8">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-slate-950">Make the next codebase easier to explain.</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Create a workspace and analyze your first repository.</p>
            </div>
            <Link
              to="/register"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-orange-700"
            >
              Get started <FiArrowRight />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 py-7">
        <div className="page-shell flex flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
          <BrandLogo className="h-8 w-auto" />
          <p>Codebase intelligence for developers.</p>
        </div>
      </footer>
    </div>
  );
}
