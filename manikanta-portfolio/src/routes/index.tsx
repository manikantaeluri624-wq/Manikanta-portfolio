import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { Contact } from "@/components/portfolio/Contact";
import { CustomCursor, ParticleField, ScrollProgress } from "@/components/portfolio/effects";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { About, Achievements, Education, Footer, Internship, Skills } from "@/components/portfolio/sections";
import { SiteNav } from "@/components/portfolio/SiteNav";

const title = "E. Manikanta — Aspiring Software Engineer & AI Enthusiast";
const description =
  "Portfolio of E. Manikanta, a 2nd-year B.Tech Computer Science and Machine Learning student at NSRIT Engineering College: projects, skills, internship and contact.";

// No og:image here: the portrait is served from a relative address, so hosting supplies the preview.
export const Route = createFileRoute("/")({
  validateSearch: z.object({ filter: z.string().optional() }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { filter } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <ParticleField />
      <CustomCursor />
      <SiteNav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Internship />
        <Projects
          filter={filter}
          onFilterChange={(id) =>
            navigate({
              to: ".",
              search: id === "all" ? {} : { filter: id },
              replace: true,
              resetScroll: false,
            })
          }
        />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
