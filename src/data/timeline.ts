import { TimelineMilestone } from "@/types";

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "milestone-2024",
    year: "2024",
    phase: "STAGE 01 · FOUNDATIONS",
    badge: "ENGINEERING & CS ROOTS",
    title: "B.Tech CSE (AI & ML) & Core Foundations",
    description:
      "Joined KPR Institute of Engineering and Technology (KPRIET) for B.Tech in CSE (AI & ML) (2024–2028), building fundamentals in programming, digital logic, electrical/hardware concepts, and core computer science.",
    highlights: [
      "KPRIET · 2024 – 2028",
      "Programming & Digital Logic",
      "Electrical & CS Fundamentals",
    ],
    position: {
      quadrant: "upper-left",
      side: "above",
    },
  },
  {
    id: "milestone-2025",
    year: "2025",
    phase: "STAGE 02 · SOFTWARE ENGINEERING",
    badge: "FRONTEND COMPLETE · BACKEND PENDING",
    title: "CollabSpace Android Frontend & UI/UX",
    description:
      "Completed the frontend and UI/UX architecture for CollabSpace, a peer-to-peer networking Android application using Java and Kotlin, while backend implementation remains pending.",
    highlights: [
      "CollabSpace Frontend",
      "Java & Kotlin",
      "UI/UX & App Architecture",
    ],
    position: {
      quadrant: "upper-right",
      side: "below",
    },
  },
  {
    id: "milestone-2026",
    year: "2026",
    phase: "STAGE 03 · FULL-STACK DEVELOPMENT",
    badge: "INTERNSHIP & WEB PROJECTS",
    title: "Internship, Freelance & Web Engineering",
    description:
      "Completed an internship and separately built full-stack web projects including Sri Sai Garments (freelance storefront with React & Supabase), PrepHub, and Weather Comfort Tracker.",
    highlights: [
      "Internship Completed",
      "Sri Sai Garments (Freelance)",
      "PrepHub & Weather Comfort",
    ],
    position: {
      quadrant: "lower-right",
      side: "above",
    },
  },
  {
    id: "milestone-2027",
    year: "2026–27",
    phase: "STAGE 04 · AI & INTELLIGENT SYSTEMS",
    badge: "RESEARCH & UPCOMING",
    title: "ML Systems, Digital-Twin Research & Next Focus",
    description:
      "Built Farmer Pest Detection (two-stage MobileNet Flask API); actively researching Engine Twin (aero-piston UAV digital-twin using synthetic data, not physically validated) and EV Battery Management; next focus on Java, DSA, system design, and LLM workflows.",
    highlights: [
      "Farmer Pest Detection (Built)",
      "Engine Twin & BMS (Research)",
      "DSA & System Design (Next)",
    ],
    isUpcoming: true,
    position: {
      quadrant: "lower-left",
      side: "below",
    },
  },
];
