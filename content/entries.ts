import { projects, projectId } from "./projects";

// Keep the terminal's files in the same order as the entry IDs on each page.
export const entries: Record<string, string[]> = {
  experience: [
    "ai-safety-collective",
    "kairos-action-chapter",
    "ai-safety-organizing",
    "pacific-coast-installers",
    "digital-learning-lab",
    "bodybuilding-club",
    "notion",
  ],
  projects: projects.map(projectId),
  education: ["uc-irvine", "bluedot", "ai-safety-conferences", "sigma-pi", "mentorship"],
};
