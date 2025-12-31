import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const name = "Abhay Tripathi";

function TypingName() {
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(name.slice(0, i + 1));
      i++;
      if (i === name.length) clearInterval(interval);
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white">
      {text}
      <span className="animate-pulse text-indigo-500">|</span>
    </h1>
  );
}

function SectionTitle({ title }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-3xl md:text-4xl font-bold text-white mb-12 relative inline-block"
    >
      {title}
      <span className="absolute left-0 -bottom-2 h-1 w-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
    </motion.h2>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-200 font-sans">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <TypingName />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-xl md:text-2xl text-slate-400"
        >
          QA Automation Engineer · Selenium · API · Mobile · CI/CD
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-8 max-w-3xl leading-relaxed text-slate-300"
        >
          I build scalable automation frameworks that reduce release risk, speed up regression cycles,
          and help teams ship reliable software in Agile and DevOps environments.
        </motion.p>

        <div className="flex gap-4 mt-10">
          <a className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-medium" href="mailto:abhaytripathi51966@gmail.com">
            Contact Me
          </a>
          <a className="px-6 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 transition" href="https://www.linkedin.com/in/abhay-tripathi-104a46302/" target="_blank">
            LinkedIn
          </a>
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <SectionTitle title="Skills & Stack" />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            ["Automation", "Selenium (Java), Appium, Postman"],
            ["Frameworks", "TestNG, JUnit, Cucumber, Maven, Jenkins"],
            ["Testing", "Functional, Regression, API, Mobile, BDD"],
            ["Performance", "JMeter, LoadRunner"],
            ["Tools", "JIRA, Git, HPQC"],
            ["Domains", "Telecom, Banking"],
          ].map(([title, desc]) => (
            <motion.div
              whileHover={{ scale: 1.04 }}
              key={title}
              className="bg-slate-900/70 backdrop-blur border border-slate-800 rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-2 text-slate-400">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <SectionTitle title="Experience" />
        <div className="space-y-10">
          <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-900/70 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-white">DXC Technology</h3>
            <p className="text-slate-400">QA Automation Engineer · Sep 2022 – Present</p>
            <ul className="mt-4 space-y-2 list-disc list-inside text-slate-300">
              <li>Designed and maintained scalable Selenium & Appium automation frameworks.</li>
              <li>Implemented API automation REST-based tools.</li>
              <li>Integrated BDD automation with Jenkins CI/CD pipelines.</li>
              <li>Improved regression execution efficiency by 30%.</li>
              <li>Led Agile ceremonies, estimations</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <SectionTitle title="Projects" />
        <div className="grid md:grid-cols-2 gap-8">
          {[ 
            {
              title: "Enterprise Automation Framework",
              stack: "Selenium Java · TestNG · Maven · Jenkins",
              points: [
                "Built a reusable automation framework using Page Object Model.",
                "Integrated CI pipelines for scheduled and on-demand test runs.",
                "Reduced regression execution time and improved release confidence."
              ]
            },
            {
              title: "API Automation Suite",
              stack: "Postman · REST Assured",
              points: [
                "Automated REST APIs with positive, negative, and edge-case scenarios.",
                "Validated request/response schemas and authentication flows.",
                "Improved backend defect detection before UI integration."
              ]
            },
            {
              title: "Mobile Automation Framework",
              stack: "Appium · Android",
              points: [
                "Automated critical mobile user journeys across platforms.",
                "Handled gestures, waits, and device-specific configurations.",
                "Reduced manual regression effort significantly."
              ]
            },
            {
              title: "BDD Automation with CI/CD",
              stack: "Cucumber · Jenkins · Git",
              points: [
                "Created business-readable feature files using BDD approach.",
                "Integrated automation into CI/CD for continuous validation.",
                "Enabled faster feedback loops for Agile teams."
              ]
            }
          ].map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="text-sm text-indigo-400 mt-1">{project.stack}</p>
              <ul className="mt-4 space-y-2 list-disc list-inside text-slate-300">
                {project.points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <SectionTitle title="Certifications" />
        <div className="grid md:grid-cols-3 gap-6">
          {["ISTQB Foundation Level", "AWS Cloud Practitioner", "IBM Full Stack Developer"].map(cert => (
            <motion.div
              key={cert}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 text-center"
            >
              <p className="text-lg font-semibold text-white">{cert}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500">© 2025 Abhay Tripathi · QA Automation Engineer</p>
          <div className="flex gap-6 text-slate-400">
            <a className="hover:text-white transition" href="https://github.com/AbhayTripathi128" target="_blank"><Github /></a>
            <a className="hover:text-white transition" href="https://www.linkedin.com/in/abhay-tripathi-104a46302/" target="_blank"><Linkedin /></a>
            <a className="hover:text-white transition" href="mailto:abhaytripathi51966@gmail.com"><Mail /></a>
            <a className="hover:text-white transition" href="tel:+916386872205"><Phone /></a>
          </div>
        </div>
      </footer>

    </div>
  );
}
