import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { NeuralBackground } from "@/components/NeuralBackground";
import { NandiAI } from "@/components/NandiAI";
import { ChatDrawer } from "@/components/ChatDrawer";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Section } from "@/components/portfolio/Section";
import { Education } from "@/components/portfolio/Education";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Timeline } from "@/components/portfolio/Timeline";
import { YouTubeSection } from "@/components/portfolio/YouTube";
import { Contact } from "@/components/portfolio/Contact";
import { Finale } from "@/components/portfolio/Finale";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nandini Patel — AI Engineer & Software Developer" },
      { name: "description", content: "Immersive AI-guided portfolio of Nandini Patel. Projects, skills, certifications, and Nandini Academy — all narrated by NandiAI." },
      { property: "og:title", content: "Nandini Patel — AI Engineer & Software Developer" },
      { property: "og:description", content: "Step into Nandini's universe — guided by NandiAI." },
    ],
  }),
  component: Index,
});

function Index() {
  const [chatOpen, setChatOpen] = useState(false);

  const experience = [
    {
      title: "AI/ML Intern",
      org: "Smarg Technologies, Indore",
      meta: "June 2026 – Present",
      description:
        "Built AI-powered analytics using Python, LangChain, LangGraph, and LLMs. Developed REST APIs with FastAPI, PostgreSQL, and Docker. Improved AI accuracy through prompt engineering and tool orchestration.",
    },
    {
      title: "Digital Marketing Intern",
      org: "The Innovation Master, Bangalore",
      meta: "Jan 2024 – Apr 2024",
      description:
        "Worked on campaign analytics, performance tracking, and collaborated with cross-functional teams to improve engagement.",
    },
    {
      title: "Volunteer Teacher",
      org: "U&I",
      meta: "Social Impact",
    },
    {
      title: "Marketing Team Lead",
      org: "Datacode.in",
      meta: "Leadership",
    },
    {
      title: "Event Coordination Head",
      org: "FeedBox College Club",
      meta: "Event Management",
    },
    {
      title: "Cadet",
      org: "NCC Air Wing",
      meta: "Leadership & Discipline",
    },
    {
      title: "Volunteer",
      org: "RuPay Zomaland",
      meta: "Event Volunteer",
    },
  ];

  const certs = [
    { title: "AI-ML Certification", org: "Applied School & DebugShala", meta: "Artificial Intelligence" },
    { title: "Java Certification", org: "QSpiders", meta: "Software Development" },
    { title: "IoT Product Development", org: "IIPS DAVV + UPSYS", meta: "Hardware × Software" },
  ];

  return (
    <main className="relative min-h-screen">
      <NeuralBackground />
      <Navbar />
      <NandiAI onOpenChat={() => setChatOpen(true)} />
      <ChatDrawer open={chatOpen} onClose={() => setChatOpen(false)} />

      <Hero onChat={() => setChatOpen(true)} />

      <Section
        id="chapter-1"
        title="Who is Nandini?"
        narration="Nandini is an M.Tech IT student passionate about Artificial Intelligence, Machine Learning and scalable software systems."
      >
        <div className="glass mx-auto max-w-3xl rounded-3xl p-8 text-lg leading-relaxed text-foreground/90">
          Builder of intelligent systems. Educator on YouTube. Always shipping —
          from AI-powered classrooms and lost-and-found platforms to admission guidance
          engines. Driven by curiosity, grounded by craft.
        </div>
      </Section>

      <Section id="chapter-2" title="Education" narration="Where the foundation is being forged.">
        <Education />
      </Section>

      <Section id="chapter-3" title="Technical Arsenal" narration="The command center — every tool, every weapon.">
        <Skills />
      </Section>

      <Section id="projects" title="Project Showcase" narration="Floating AI memory capsules — each one a problem solved.">
        <Projects />
      </Section>

      <Section id="experience" title="Experience" narration="A holographic timeline of roles, leadership and service.">
        <Timeline items={experience} />
      </Section>

      <Section id="certifications" title="Achievement Vault" narration="Floating credentials, unlocked through dedication.">
        <Timeline items={certs} />
      </Section>

      <Section id="academy" title="Nandini Academy" narration="Knowledge grows when shared.">
        <YouTubeSection />
      </Section>

      <Section id="contact" title="Communication Terminal" narration="Open a channel — Nandini will respond.">
        <Contact />
      </Section>

      <Finale />
    </main>
  );
}
