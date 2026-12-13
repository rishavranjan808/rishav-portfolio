// src/App.js
import React, { useState } from "react";
import { Link } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

const profilePic = `${process.env.PUBLIC_URL}/profile.png`;

const GITHUB = "https://github.com/rishavranjan808";

// TODO: replace each "#" / GITHUB link with the real repo or live demo URL
const projects = [
  {
    title: "Atlas Enterprise AI",
    link: GITHUB,
    description:
      "Enterprise knowledge assistant that answers questions over uploaded documents using RAG. Combines document ingestion, grounded answers, safety checks, human-in-the-loop review, audit logging and observability. Deployed with Docker, Amazon ECR, EC2 and GitHub Actions. Built while learning production AI architecture, then extended by me.",
    tech: ["FastAPI", "LangGraph", "Amazon Bedrock", "Pinecone", "PostgreSQL", "Docker"],
  },
  {
    title: "RAG Evaluation Lab",
    link: GITHUB,
    description:
      "Evaluates a LangChain RAG pipeline on 20 question-and-answer pairs using DeepEval, and compares saved evaluation runs side by side. Built to measure answer quality instead of guessing.",
    tech: ["LangChain", "DeepEval", "Python"],
  },
  {
    title: "DermaVoice",
    link: "https://github.com/rishavranjan808/AI_Skin_Bot",
    description:
      "Voice-first skin-health assistant. Speak your symptoms, add a photo, and get a spoken answer. Speech-to-text, a vision-language model and text-to-speech, with guardrails for silent audio, unclear transcripts and urgent symptoms. A prototype, not a diagnostic tool.",
    tech: ["Groq Whisper", "Vision LLM", "Deepgram", "Streamlit"],
  },
  {
    title: "Agentic Text-to-SQL",
    link: GITHUB,
    description:
      "Agent that turns plain-English questions into SQL, runs them and returns the answer.",
    tech: ["LangChain", "Llama 3", "Groq", "Streamlit"],
  },
];

const experience = [
  {
    role: "Data Analyst (Contract)",
    company: "Havas Media, London",
    period: "Jan 2023 – Jan 2026",
    points: [
      "Analysed user behaviour from CRM, survey and digital interaction data, contributing to a 10% improvement in user retention.",
      "Built predictive and segmentation models in Python to identify behavioural cohorts and inform targeting.",
      "Designed SQL and Python pipelines feeding Power BI dashboards that reduced ad-hoc reporting by 30%.",
      "Added validation and quality checks so teams could trust the datasets behind their reporting.",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Atreya Innovations Limited",
    period: "Jan 2022 – Jul 2022",
    points: [
      "Built a U-Net model in TensorFlow for medical image segmentation, improving model accuracy by 13%.",
      "Closed data collection gaps to improve dataset coverage for machine learning.",
      "Worked with engineers to deploy a real-time prediction server.",
    ],
  },
];

const skills = [
  {
    title: "AI & LLM",
    items: "RAG, LangChain, LangGraph, Amazon Bedrock, Pinecone, Groq, DeepEval, NLP",
  },
  {
    title: "Engineering",
    items: "Python, FastAPI, Streamlit, Docker, GitHub Actions, AWS (EC2, ECR), PostgreSQL",
  },
  {
    title: "Data",
    items: "SQL, PySpark, Power BI, Databricks, Snowflake, Excel, A/B testing",
  },
  {
    title: "Machine learning",
    items: "TensorFlow, classification, regression, image segmentation",
  },
];

const education = [
  {
    school: "Heriot-Watt University",
    detail: "MSc Artificial Intelligence",
    extra: "Edinburgh, UK · Jan 2023 – May 2024",
  },
  {
    school: "MIT ADT University",
    detail: "BTech Bioengineering",
    extra: "Pune, India · Aug 2018 – Jul 2022",
  },
];

// Courses completed (no links, so nothing points to a dead "#")
const courses = [
  "Snowflake Masterclass",
  "Databricks SQL for Data Analysis",
  "Generative AI with LangChain and Hugging Face",
  "Microsoft Power Automate",
  "Azure Databricks and Spark SQL",
];

const navItems = ["about", "experience", "projects", "skills", "education", "contact"];

function SectionTitle({ number, children }) {
  return (
    <h2 className="flex items-center text-2xl md:text-3xl font-bold text-lightest-slate mb-10">
      <span className="font-mono text-green text-xl mr-3 font-normal">{number}.</span>
      {children}
      <span className="flex-1 h-px bg-lightest-navy ml-5 max-w-xs"></span>
    </h2>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-navy text-slate font-sans">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-navy/90 backdrop-blur border-b border-lightest-navy">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono text-green">rishav.</span>

          <ul className="hidden md:flex items-center gap-8 font-mono text-sm">
            {navItems.map((item, i) => (
              <li key={item}>
                <Link
                  to={item}
                  smooth={true}
                  duration={600}
                  offset={-70}
                  className="cursor-pointer text-light-slate hover:text-green transition"
                >
                  <span className="text-green mr-1">0{i + 1}.</span>
                  {item}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="/Rishav_Ranjan_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 border border-green text-green rounded hover:bg-green/10 transition"
              >
                Resume
              </a>
            </li>
          </ul>

          <button
            className="md:hidden text-green text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {menuOpen && (
          <ul className="md:hidden bg-light-navy border-t border-lightest-navy px-6 py-4 space-y-4 font-mono text-sm">
            {navItems.map((item) => (
              <li key={item}>
                <Link
                  to={item}
                  smooth={true}
                  duration={600}
                  offset={-70}
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer text-light-slate hover:text-green"
                >
                  {item}
                </Link>
              </li>
            ))}
            <li>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-green">
                resume
              </a>
            </li>
          </ul>
        )}
      </nav>

      {/* ABOUT / HERO */}
      <section id="about" className="max-w-5xl mx-auto px-6 pt-36 pb-24">
        <div className="grid md:grid-cols-[1.5fr_1fr] gap-12 items-center">
          <div>
            <p className="font-mono text-green mb-5">Hi, my name is</p>
            <h1 className="text-5xl md:text-7xl font-bold text-lightest-slate leading-tight">
              Rishav Ranjan.
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-slate mt-2 leading-tight">
              I build AI systems that ship.
            </h2>
            <p className="max-w-xl mt-6">
              I’m an AI engineer working on RAG systems, agents and voice AI. I spent
              three years as a data analyst turning messy data into decisions, and I now
              build and measure AI products: from document assistants with human review
              to voice and vision tools. I hold an MSc in Artificial Intelligence from
              Heriot-Watt University.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="projects"
                smooth={true}
                duration={600}
                offset={-70}
                className="cursor-pointer px-7 py-4 border border-green text-green font-mono text-sm rounded hover:bg-green/10 transition"
              >
                See my work
              </Link>
              <a
                href="mailto:rishavranjan808@gmail.com"
                className="px-7 py-4 text-light-slate font-mono text-sm rounded border border-lightest-navy hover:border-green hover:text-green transition"
              >
                Email me
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative w-64 h-64 md:w-72 md:h-72">
              <div className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-green rounded"></div>
              <img
                src={profilePic}
                alt="Rishav Ranjan"
                className="relative w-full h-full object-cover rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-5xl mx-auto px-6 py-24">
        <SectionTitle number="02">Where I’ve worked</SectionTitle>
        <div className="space-y-6">
          {experience.map((job) => (
            <div key={job.company} className="bg-light-navy rounded-md p-7">
              <h3 className="text-xl font-semibold text-lightest-slate">
                {job.role} <span className="text-green">@ {job.company}</span>
              </h3>
              <p className="font-mono text-sm mt-1 mb-4">{job.period}</p>
              <ul className="space-y-2 list-disc ml-5">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-24">
        <SectionTitle number="03">Things I’ve built</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="block bg-light-navy rounded-md p-7 hover:-translate-y-1 transition"
            >
              <h3 className="text-xl font-semibold text-lightest-slate">{p.title}</h3>
              <p className="mt-3">{p.description}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 mt-4 font-mono text-xs text-slate">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-24">
        <SectionTitle number="04">What I work with</SectionTitle>
        <div className="grid sm:grid-cols-2 gap-6">
          {skills.map((s) => (
            <div key={s.title} className="border border-lightest-navy rounded-md p-6">
              <h3 className="font-semibold text-lightest-slate">{s.title}</h3>
              <p className="mt-2">{s.items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="max-w-5xl mx-auto px-6 py-24">
        <SectionTitle number="05">Education and courses</SectionTitle>
        <div className="grid md:grid-cols-2 gap-6">
          {education.map((e) => (
            <div key={e.school} className="bg-light-navy rounded-md p-6">
              <h3 className="text-lg font-semibold text-lightest-slate">{e.school}</h3>
              <p className="mt-1">{e.detail}</p>
              <p className="font-mono text-sm text-green mt-2">{e.extra}</p>
            </div>
          ))}
        </div>
        <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-2 font-mono text-sm">
          {courses.map((c) => (
            <li key={c}>
              <span className="text-green mr-2">▹</span>
              {c}
            </li>
          ))}
        </ul>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-xl mx-auto px-6 py-24 text-center">
        <p className="font-mono text-green mb-4">06. What’s next?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-lightest-slate">Get in touch</h2>
        <p className="mt-5">
          I’m open to AI engineering roles and to building with early-stage teams. If
          you’re working on something interesting, send me a message.
        </p>

        <form
          action="https://formspree.io/f/xovnaoeb"
          method="POST"
          className="flex flex-col gap-4 mt-10 text-left"
        >
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
            className="p-3 rounded bg-light-navy border border-lightest-navy text-lightest-slate placeholder-slate focus:border-green outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            required
            className="p-3 rounded bg-light-navy border border-lightest-navy text-lightest-slate placeholder-slate focus:border-green outline-none"
          />
          <textarea
            name="message"
            placeholder="Your message"
            rows="4"
            required
            className="p-3 rounded bg-light-navy border border-lightest-navy text-lightest-slate placeholder-slate focus:border-green outline-none"
          ></textarea>
          <button
            type="submit"
            className="px-7 py-4 border border-green text-green font-mono text-sm rounded hover:bg-green/10 transition"
          >
            Send message
          </button>
        </form>

        <div className="mt-12 flex justify-center gap-6 text-2xl text-light-slate">
          <a href={GITHUB} target="_blank" rel="noreferrer" title="GitHub" className="hover:text-green">
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/rishav-ranjan"
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            className="hover:text-green"
          >
            <FaLinkedin />
          </a>
          <a href="mailto:rishavranjan808@gmail.com" title="Email" className="hover:text-green">
            <FaEnvelope />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center font-mono text-xs text-slate">
        <p>
          Design inspired by{" "}
          <a
            href="https://brittanychiang.com"
            target="_blank"
            rel="noreferrer"
            className="text-green hover:underline"
          >
            Brittany Chiang
          </a>
          . Built by Rishav Ranjan.
        </p>
      </footer>
    </div>
  );
}
