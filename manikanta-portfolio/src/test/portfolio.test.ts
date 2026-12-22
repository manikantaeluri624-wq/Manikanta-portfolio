import { describe, expect, it } from "vitest";

import { filterProjects, projects } from "@/content/portfolio";
import { contactSchema } from "@/lib/contact.schema";

describe("project filtering", () => {
  it("shows all four projects with no filter or an unknown one", () => {
    expect(filterProjects(projects, undefined)).toHaveLength(4);
    expect(filterProjects(projects, "nonsense")).toHaveLength(4);
    expect(filterProjects(projects, "all")).toHaveLength(4);
  });

  it("shows only the healthcare projects for the healthcare filter", () => {
    expect(filterProjects(projects, "healthcare").map((p) => p.title)).toEqual([
      "Smart Hospital Finder",
      "Blood Donation Portal",
    ]);
  });
});

describe("contact form rules", () => {
  const valid = { name: "Asha", email: "asha@example.com", subject: "", message: "Hello there, nice work!", trap: "" };

  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a bad email, an empty name and a too-short message", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, name: "   " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
  });
});
