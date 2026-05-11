import { describe, it, expect } from "vitest";
import {
  sessions,
  weekLabels,
  getSessionBySlug,
  getAllConcepts,
} from "@/lib/course";

describe("sessions", () => {
  it("contains 9 sessions", () => {
    expect(sessions).toHaveLength(9);
  });

  it("each session has a unique slug", () => {
    const slugs = sessions.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("each session has a unique number", () => {
    const numbers = sessions.map((s) => s.number);
    expect(new Set(numbers).size).toBe(numbers.length);
  });

  it("session numbers are sequential from 1 to 9", () => {
    const sorted = [...sessions].sort((a, b) => a.number - b.number);
    sorted.forEach((s, i) => expect(s.number).toBe(i + 1));
  });
});

describe("weekLabels", () => {
  it("contains labels for weeks 1 through 3", () => {
    expect(Object.keys(weekLabels).map(Number)).toEqual([1, 2, 3]);
  });
});

describe("getSessionBySlug", () => {
  it("returns the correct session for a known slug", () => {
    const session = getSessionBySlug("session-1-clean-architecture");
    expect(session).toBeDefined();
    expect(session?.number).toBe(1);
    expect(session?.title).toContain("Clean Architecture");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getSessionBySlug("nonexistent-slug")).toBeUndefined();
  });
});

describe("getAllConcepts", () => {
  it("returns an array of concept entries", () => {
    const concepts = getAllConcepts();
    expect(concepts.length).toBeGreaterThan(0);
  });

  it("each entry has concept and sessions fields", () => {
    const concepts = getAllConcepts();
    for (const entry of concepts) {
      expect(entry).toHaveProperty("concept");
      expect(entry).toHaveProperty("sessions");
      expect(Array.isArray(entry.sessions)).toBe(true);
    }
  });

  it("returns concepts sorted alphabetically", () => {
    const concepts = getAllConcepts();
    const names = concepts.map((c) => c.concept);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it("links each concept to at least one session", () => {
    const concepts = getAllConcepts();
    for (const entry of concepts) {
      expect(entry.sessions.length).toBeGreaterThan(0);
    }
  });
});
