import { ProjectBook } from "@/types";

export const PROJECT_BOOKS: ProjectBook[] = [
  {
    id: "prephub",
    volumeNumber: "VOL. 01",
    name: "PrepHub",
    category: "Web Engineering",
    tagline: "From Career Preparation to AI-Integrated Career Intelligence",
    edition: "DEC 2025 – DEC 2026 // SECURITY RE-ENGINEERED",
    description:
      "An AI-integrated full-stack career preparation workspace connecting Llama 3.1 job-description analysis, skill and company readiness tracking, Adzuna job discovery, curated resources, and a seven-phase security rework.",
    tech: ["React 19", "Vite 8", "Firebase Auth", "Llama 3.1", "Vercel API", "Upstash Redis"],
    image: "/assets/projects/specimen-prephub.jpg",
    github: "https://github.com/P-PRAKASH-01/PrepHub",
    live: "https://preparationtool.vercel.app/",
    useRichPages: true,
    theme: {
      coverBg: "#0F172A", // Deep Slate
      coverGradient: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
      coverText: "#F8FAFC",
      accent: "#F97316", // Signal Orange
      spineBg: "#1E293B",
      spineText: "#F8FAFC",
      badgeBg: "rgba(249, 115, 22, 0.15)",
      badgeText: "#FB923C",
    },
    summary: {
      problem:
        "Students preparing for internships and placements juggle lengthy job descriptions, scattered resources, unclear skill mastery, and separate target-company requirements without a connected workflow.",
      solution:
        "A centralized React 19 platform pairing Llama 3.1 8B skill extraction with deterministic compatibility matching, personal and company trackers, Adzuna job search, and curated learning resources.",
      architecture:
        "React 19 + Vite 8 + React Router 7 frontend with Firebase Authentication (RS256 ID tokens), protected Vercel serverless endpoints (/api/ai/extract-skills, /api/jobs/search), Upstash Redis rate limiting, and UID-scoped LocalStorage.",
      implementation:
        "Completed a seven-phase security re-engineering covering credential protection, token verification, storage validation (512 KB cap), bounded retries, atomic Lua rate limiting, origin checks, and automated regression testing.",
      outcomes:
        "Source implementation and repository-level verification completed: 75/75 automated tests passing and production build passing; live Vercel verification of APIs, headers, CSP reports, and Redis rate limiting remains outstanding.",
    },
    pages: [
      {
        pageNumber: 4,
        chapterNumber: "02–03",
        chapterTitle: "Problem & Connected Solution",
        content: {
          heading: "Requirements to Actionable Preparation",
          subheading: "FOLIO 04 • CONTEXT & WORKFLOW",
          image: {
            src: "/assets/projects/prephub-workflow.jpg",
            alt: "PrepHub career preparation workflow diagram showing 01 Authenticate, 02 Analyze JD, 03 Track Skills, 04 Target Roles, and 05 Discover",
            caption: "• Fig. 1.1 — Connected Career Preparation Loop",
            gamut: "WORKFLOW PLATE",
          },
          bulletList: [
            "Lengthy JDs make extracting concrete technical requirements difficult.",
            "Scattered resources & company lists obscure mastered vs. missing skills.",
            "AI extracts competencies; app logic calculates match via case-insensitive comparison.",
          ],
          callout: {
            label: "CORE PRINCIPLE",
            text: "Understand the requirements. Identify the gaps. Organize the preparation.",
            tone: "info",
          },
        },
      },
      {
        pageNumber: 5,
        chapterNumber: "04",
        chapterTitle: "Core Modules & Capabilities",
        content: {
          heading: "Seven Integrated Product Modules",
          subheading: "FOLIO 05 • FEATURE MATRIX",
          secondaryKeyPoints: [
            { label: "Dashboard", text: "Overall readiness %, tracked/mastered counts, priority skill gaps & quick navigation." },
            { label: "JD Analyzer (Llama 3.1)", text: "Hugging Face Router extraction, categorization, match %, samples & tracker sync." },
            { label: "Skill Tracker", text: "Custom skills, mastered/in-progress toggles, search, status filters & JD sync." },
            { label: "Company Tracker", text: "Role specs, sync to global tracker & tiers: Interview Ready, Developing, High Gap." },
          ],
          keyPoints: [
            { label: "Job Opportunity Explorer", text: "Adzuna India API search by role/location, popular roles, 10 results/page (up to page 10), external apply links & saved jobs." },
            { label: "Resources & Accounts", text: "Source-curated docs/videos filtered by gap status; Google OAuth, email/password, password reset, protected routes & profile stats." },
          ],
        },
      },
      {
        pageNumber: 6,
        chapterNumber: "05–06",
        chapterTitle: "Architecture & Storage Trade-off",
        content: {
          heading: "Serverless Architecture & Auth/Storage Split",
          subheading: "FOLIO 06 • SYSTEM ARCHITECTURE",
          image: {
            src: "/assets/projects/prephub-architecture.jpg",
            alt: "PrepHub system architecture diagram showing Candidate connecting to React 19 frontend with UID-scoped LocalStorage, Firebase Auth, Vercel Serverless API layer with Upstash Redis, Hugging Face Router, and Adzuna India API",
            caption: "• Fig. 1.2 — Authenticated Serverless & AI Architecture",
            gamut: "ARCHIVAL PLATE",
          },
          table: {
            headers: ["Layer", "Technology"],
            rows: [
              ["Frontend / Build", "React 19, Vite 8, React Router 7, ESLint 9"],
              ["Auth / Persistence", "Firebase Auth (RS256) · prephub:<uid>:<key>"],
              ["Serverless / Limits", "Vercel Functions · Upstash Redis (Lua)"],
              ["External APIs", "HF Router (Llama 3.1 8B) · Adzuna India"],
            ],
          },
          callout: {
            label: "ARCHITECTURAL TRADE-OFF",
            text: "UID-scoped LocalStorage (512 KB cap, shape/boolean/prototype validation) isolates accounts without a cloud DB—data remains device-specific with no cross-device sync.",
            tone: "info",
          },
        },
      },
      {
        pageNumber: 7,
        chapterNumber: "07",
        chapterTitle: "Seven-Phase Security Rework",
        content: {
          heading: "Security Re-Engineering (Dec 2026)",
          subheading: "FOLIO 07 • HARDENING PHASES",
          table: {
            headers: ["Phase", "Security Focus"],
            rows: [
              ["1. Credentials", "Moved HF & Adzuna calls to Vercel serverless"],
              ["2. Auth & Storage", "RS256 token check & UID-scoped validation"],
              ["3. Browser/SW", "Security headers, URL checks & SW hardening"],
              ["4. Resilience", "Request IDs, bounded retries & size caps"],
              ["5. Rate Limits", "Upstash Redis atomic Lua, fail-closed prod"],
              ["6. App Audit", "512 KB UTF-8 cap, AI output sanitization"],
              ["7. Prod Checks", "HTTPS origin, Redis check & HSTS headers"],
            ],
          },
          callout: {
            label: "CSP BOUNDARY",
            text: "Content Security Policy is configured in Report-Only mode—not represented as an enforced CSP.",
            tone: "warning",
          },
        },
      },
      {
        pageNumber: 8,
        chapterNumber: "08–10",
        chapterTitle: "Testing, Evolution & Decisions",
        content: {
          heading: "Verification Results & Evolution",
          subheading: "FOLIO 08 • QUALITY & TIMELINE",
          metrics: [
            { label: "Tests", value: "75/75", context: "Node.js runner" },
            { label: "Failures", value: "0", context: "0 skipped" },
            { label: "Build", value: "PASS", context: "Prod bundle" },
          ],
          table: {
            headers: ["Period", "Development Milestone"],
            rows: [
              ["Dec 2025", "Initial student internship/career portal"],
              ["Feb 2026", "Job discovery & AI JD Analyzer added"],
              ["Mar–Apr 2026", "Vanilla JS → React/Vite, resources & PWA"],
              ["Nov 2026", "Light Glassmorphism UI/UX redesign"],
              ["Dec 2026", "7-phase security rework merged (Dec 25)"],
            ],
          },
          keyPoints: [
            { label: "Remaining Audit Items", text: "ESLint records 13 existing errors / 1 warning; dependency audit shows 2 advisories in transitive @grpc/grpc-js (major Firebase upgrade deferred)." },
          ],
        },
      },
      {
        pageNumber: 9,
        chapterNumber: "11–12",
        chapterTitle: "Outcomes, Limits & References",
        content: {
          heading: "Outcomes, Reflection & Links",
          subheading: "FOLIO 09 • VERIFICATION & REFS",
          keyPoints: [
            { label: "Delivered Platform", text: "AI JD extraction, skill & company trackers, Adzuna explorer, curated resources, Firebase Auth, UID storage, and 7-phase security hardening." },
            { label: "Verification Boundary", text: "Source implementation & repo tests are complete; live Vercel validation of auth, external APIs, headers, CSP reports, and Redis remains outstanding." },
            { label: "Key Reflection", text: "Building a product isn't only shipping features—it's understanding system boundaries, trade-offs, security, and continuous reliability." },
          ],
          bulletList: [
            "/api/ai/extract-skills • /api/jobs/search",
            "docs/security • github.com/P-PRAKASH-01/PrepHub/commits/main",
          ],
          links: [
            { label: "Live App (Vercel)", url: "https://preparationtool.vercel.app/", type: "live" },
            { label: "GitHub Repository", url: "https://github.com/P-PRAKASH-01/PrepHub", type: "github" },
          ],
        },
      },
    ],
    specimen: {
      folioLeft: "FOLIO 02 • SPECIMEN PLATE",
      artifactTitle: "ARTIFACT 01 // PREPHUB INTELLIGENCE SPECIMEN",
      paperType: "160 GSM Archival\nCOLD PRESSED LINEN",
      image: "/assets/projects/specimen-prephub.jpg",
      figureCaption: "• Fig. 1.0 — PrepHub Career Intelligence Workspace",
      gamut: "SLATE • SIGNAL ORANGE",
      quote:
        "“Building a product is not just about implementing features—it is about understanding system boundaries, trade-offs, and reliability.”",
      quoteSource: "— PrepHub Engineering Reflection • Dec 2025 – Dec 2026",
      chromatics: [
        { name: "Deep Slate", hex: "#0F172A" },
        { name: "Signal Orange", hex: "#F97316" },
        { name: "Parchment", hex: "#FBF9F5" },
      ],
      editionStamp: "DEC 2026 / REV 7",
      badge: "AI • FULL-STACK",
      badgeBg: "#7C4A2D",
      badgeText: "#FFFFFF",
      folioRight: "FOLIO 03 • EXECUTIVE SUMMARY",
      phase: "SECTION 01 • PROJECT OVERVIEW",
      monographTitle: "PrepHub: AI-Integrated Career Intelligence",
      role: { title: "Solo Developer", subtitle: "React · AI · Security" },
      cycle: { duration: "12 Months", subtitle: "Dec 2025 – Dec 2026" },
      metric: { value: "75/75", label: "Security Tests Passed" },
      dropCap: "P",
      monographParagraphs: [
        "repHub is an AI-integrated career preparation platform designed to help students organize internship and placement preparation around real industry requirements—uniting Llama 3.1 job-description analysis, skill and target-company tracking, Adzuna job discovery, and curated learning resources.",
        "Instead of exposing third-party keys or requiring a separate cloud application database, it separates Firebase Authentication (RS256 ID tokens) from UID-scoped browser storage (prephub:<uid>:<key>) and routes AI and job-search traffic through protected Vercel serverless functions with Upstash Redis rate limiting.",
        "In December 2026, the codebase underwent a seven-phase security re-engineering with 75/75 passing Node.js regression tests. Live production verification of deployed Vercel headers, CSP reports, and external API integrations remains a separate validation step.",
      ],
      tags: ["React 19", "Llama 3.1 8B", "Firebase Auth", "7-Phase Security"],
      readingDuration: "6 min reading duration",
    },
  },
  {
    id: "engine-twin",
    volumeNumber: "VOL. 02",
    name: "ENGINE-TWIN",
    category: "Aerospace Simulation",
    tagline:
      "An AI-Enabled Digital Twin for Health Monitoring, Fault Diagnosis and Mission Reliability of MALE UAV Aero-Piston Engines",
    edition: "DATASET v0.2.0 // SIMULATION-FIRST R&D",
    description:
      "An operational full-stack simulation and diagnostic platform integrating a synthetic four-stroke boxer aero-piston engine dataset (115,200 records), Random Forest fault diagnosis, EHI & SDQI health indices, FastAPI backend, and an interactive React + Three.js 3D digital twin.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "Three.js", "Scikit-learn"],
    image: "/assets/projects/specimen-engine-twin.jpg",
    github: "https://github.com/P-PRAKASH-01/Engine_Twin",
    live: "https://engine-twin-mauve.vercel.app",
    useRichPages: true,
    theme: {
      coverBg: "#0A192F", // Deep Aerospace Navy
      coverGradient: "linear-gradient(135deg, #0A192F 0%, #112240 100%)",
      coverText: "#E6F1FF",
      accent: "#06B6D4", // Aerospace Cyan
      spineBg: "#112240",
      spineText: "#E6F1FF",
      badgeBg: "rgba(6, 182, 212, 0.15)",
      badgeText: "#22D3EE",
    },
    summary: {
      problem:
        "Aero-piston engines in MALE UAVs operate under shifting altitude, thermal loading, mechanical degradation, combustion irregularities, and sensor faults. A single sensor reading rarely reveals overall engine condition, and naive evaluation risks data leakage across familiar simulated engines.",
      solution:
        "A simulation-first digital twin architecture connecting a deterministic synthetic telemetry generator (v0.2.0), Random Forest fault diagnosis across 8 classes, dual monitoring indices (EHI & SDQI), FastAPI diagnostic services, and an interactive React + Three.js 3D engine visualization.",
      architecture:
        "Five modular layers separate simulation and data generation, dataset versioning and held-out experimentation, diagnostic intelligence (Random Forest + EHI/SDQI), FastAPI REST endpoints, and React + Three.js visualization.",
      implementation:
        "Dataset v0.2.0 generates 115,200 records across 960 flight scenarios and 30 engine configurations at 1 Hz over 10 physical channels. Phase 4B root-cause analysis uncovered Simpson's Paradox and thermal lag, driving Phase 4C refinements including thermal filtering and dual SDQI handling.",
      outcomes:
        "Delivered an operational full-stack simulation and diagnostic research platform with reproducible dataset generation, held-out ML experiments, independent Phase 4C audit parity, 25 passing frontend tests, and clear research boundaries distinguishing simulation from physical flight readiness.",
    },
    pages: [
      {
        pageNumber: 4,
        chapterNumber: "02–03",
        chapterTitle: "Problem & Proposed Solution",
        content: {
          heading: "Problem Statement & System Workflow",
          subheading: "FOLIO 04 • PROBLEM & SOLUTION",
          paragraphs: [
            "Aero-piston engines in MALE UAVs face shifting RPM, throttle demand, altitude air density, thermal loading (CHT/EGT), lubrication abnormalities, combustion irregularities, vibration, and sensor faults. A single reading rarely reveals overall engine condition.",
          ],
          image: {
            src: "/assets/projects/engine-twin-workflow.jpg",
            alt: "ENGINE-TWIN end-to-end system workflow flowchart from operating conditions through aero-piston simulator, telemetry dataset, diagnostic ML models, EHI and SDQI indices, to full-stack FastAPI, React and Three.js digital twin",
            caption: "• Fig. 2.1 — End-to-End ENGINE-TWIN Diagnostic Workflow",
            gamut: "ARCHIVAL FLOWCHART",
          },
          bulletList: [
            "Evaluates interacting multi-sensor behaviour across flight phases rather than isolated static limits.",
            "Separates simulation, ML diagnostics, API, and 3D visualization so each layer evolves independently.",
            "Addresses data leakage: how to evaluate without memorizing familiar simulated engines.",
          ],
          callout: {
            label: "CORE RESEARCH PROPOSITION",
            text: "Combine a simulated engine model, synthetic telemetry, healthy baseline, fault deviations, diagnostic ML, and a 3D dashboard to investigate abnormal scenarios without physical engine testing for every experiment.",
            tone: "info",
          },
        },
      },
      {
        pageNumber: 5,
        chapterNumber: "04–05A",
        chapterTitle: "Four-Stroke Twin & Dataset v0.2.0",
        content: {
          heading: "Four-Stroke Simulation & Dataset Specs",
          subheading: "FOLIO 05 • SIMULATION & DATA",
          image: {
            src: "/assets/projects/engine-twin-four-stroke.jpg",
            alt: "Technical blueprint diagram showing the four-stroke aero-piston engine cycle: 1. Intake, 2. Compression, 3. Power, and 4. Exhaust",
            caption: "• Fig. 2.2 — Four-Stroke Boxer Cycle (Intake, Compression, Power, Exhaust)",
            gamut: "TECHNICAL PLATE",
          },
          paragraphs: [
            "A CAD-based 11-assembly GLB boxer exterior is paired with animated internal components: crankshaft, four pistons, connecting rods, valves, spark & combustion effects, stroke-colored gas, propeller, X-Ray, and Explode modes (kinematic visual simulation, not CFD).",
          ],
          table: {
            headers: ["Dataset v0.2.0 Parameter", "Specification"],
            rows: [
              ["Total records (960 × 120s @ 1 Hz)", "115,200"],
              ["Flight scenarios / Engine configs", "960 / 30"],
              ["Physical diagnostic channels", "10 (deterministic)"],
              ["Flight phases", "Ground, Climb, Cruise, Descent"],
            ],
          },
        },
      },
      {
        pageNumber: 6,
        chapterNumber: "05B–06",
        chapterTitle: "Telemetry Channels & ML Diagnosis",
        content: {
          heading: "10 Channels & Fault Classification",
          subheading: "FOLIO 06 • TELEMETRY & ML",
          table: {
            headers: ["Channel", "Unit", "Diagnostic Purpose"],
            rows: [
              ["RPM", "RPM", "Engine rotational speed"],
              ["Manifold pressure", "Pa", "Intake operating condition"],
              ["CHT / EGT", "°C", "Cylinder-head & exhaust thermal"],
              ["Oil temp / press", "°C / kPa", "Lubrication thermal & pressure"],
              ["Fuel flow / Power", "kg/s / kW", "Consumption & mechanical output"],
              ["Torque / Vibration", "N·m / g RMS", "Rotational torque & vibration"],
            ],
          },
          metrics: [
            { label: "Model A", value: "29", context: "Engineered features" },
            { label: "Model B", value: "69", context: "Expanded features" },
            { label: "Baseline F1", value: "0.4665", context: "Scenario-held-out RF" },
          ],
          keyPoints: [
            { label: "8 Diagnostic Classes (Engine vs Sensor)", text: "Engine: Normal, Combustion irregularity, Thermal abnormality, Efficiency degradation. Sensor: Bias, Drift, Stuck, Dropout." },
            { label: "Leakage Prevention & Evaluation", text: "Scenario- and engine-held-out splits, temporal ablation, 5-seed robustness, error analysis, regime stratification, and latency checks." },
          ],
          callout: {
            label: "HONEST INTERPRETATION",
            text: "The early 0.4665 macro-F1 baseline is not production-ready; exact Model A/B engine-held-out scores belong to their dedicated experiment reports.",
            tone: "warning",
          },
        },
      },
      {
        pageNumber: 7,
        chapterNumber: "07–08",
        chapterTitle: "Dual Indices & Root-Cause Analysis",
        content: {
          heading: "EHI, SDQI & Phase 4B→4C Audit",
          subheading: "FOLIO 07 • INDICES & AUDIT",
          image: {
            src: "/assets/projects/engine-twin-ehi-sdqi.jpg",
            alt: "Dual-index monitoring flowchart splitting 10-channel telemetry into Engine Health Index (EHI) for physical faults and Sensor Data Quality Index (SDQI) for sensor faults, with Phase 4C refinement note",
            caption: "• Fig. 2.3 — Dual-Index Separation: Engine Health vs. Sensor Quality",
            gamut: "DIAGNOSTIC FLOWCHART",
          },
          keyPoints: [
            { label: "Situation A vs B", text: "Abnormal thermal behaviour with reliable sensors triggers EHI; a stuck sensor with normal peers triggers SDQI instead of falsely flagging engine failure." },
            { label: "Simpson's Paradox & Thermal Lag", text: "Five Phase 4B hypotheses failed: aggregated scores hid flight-phase behaviour, and static baselines misread normal thermal transients as faults." },
            { label: "Phase 4C Refinement & Audit", text: "Added thermal filtering, tolerance scaling, dual SDQI (min: 5.54), and independent audit confirming 100% parity while flagging a Phase 4A plausibility bug." },
          ],
        },
      },
      {
        pageNumber: 8,
        chapterNumber: "09–12",
        chapterTitle: "Architecture, Stack & Decisions",
        content: {
          heading: "Full-Stack Architecture & Stack",
          subheading: "FOLIO 08 • ARCHITECTURE & STACK",
          architectureSteps: [
            { step: "L1–L2: Simulation & Experimentation", detail: "Deterministic v0.2.0 generator, flight phases, feature engineering, held-out evaluation.", tag: "DATA" },
            { step: "L3: Diagnostic Intelligence", detail: "Random Forest classifiers, dynamic healthy baseline, EHI (0–100) & SDQI.", tag: "ML" },
            { step: "L4: FastAPI Backend Services", detail: "REST API endpoints: /api/health, /api/predict, /api/scenarios, /api/engines.", tag: "API" },
            { step: "L5: React + Three.js 3D Twin", detail: "Interactive 3D engine inspection, live telemetry, EHI/SDQI gauges & overlays.", tag: "UI" },
          ],
          table: {
            headers: ["Layer", "Technologies"],
            rows: [
              ["Core / ML / Data", "Python, TypeScript, Scikit-learn, NumPy, Pandas, Joblib"],
              ["Backend / Host", "FastAPI, Uvicorn, Vercel (frontend)"],
              ["Frontend / 3D", "React, Vite, Tailwind, Three.js, glTF/GLB, Recharts"],
              ["Verification", "Python unittest, Vitest (25 tests / 5 files)"],
            ],
          },
          secondaryKeyPoints: [
            { label: "Leakage Risk", text: "Scenario- & engine-held-out protocols." },
            { label: "Static Thresholds", text: "Thermal lag filter & tolerance scaling." },
          ],
        },
      },
      {
        pageNumber: 9,
        chapterNumber: "13–18",
        chapterTitle: "Outcomes, Limits & Roadmap",
        content: {
          heading: "Results, Boundaries & Roadmap",
          subheading: "FOLIO 09 • VERIFICATION & REFS",
          metrics: [
            { label: "Records", value: "115.2K", context: "960 × 120s @ 1 Hz" },
            { label: "Engines", value: "30", context: "Configured profiles" },
            { label: "UI Tests", value: "25", context: "5 Vitest test files" },
          ],
          keyPoints: [
            { label: "Deliverables & Software Boundary", text: "Reproducible dataset, RF experiments, EHI/SDQI, Phase 4C audit, 3D boxer twin, and FastAPI+React app. Passing software tests confirms code behaviour, not flight readiness." },
            { label: "Limitations", text: "Synthetic data only (no real MALE UAV or DRDO specs), no validated piston-engine RUL (NASA C-MAPSS turbofan is separate), and no FAA/EASA certification." },
            { label: "5-Stage Roadmap", text: "1. Reference validation → 2. Calibration & robustness → 3. Adaptive baselines → 4. Physics-grounded RUL → 5. Physical telemetry integration." },
          ],
          bulletList: [
            "docs/architecture/overview.md • docs/dataset/dataset_spec.md",
            "docs/experiments/phase_summary.md • phase4c_audit_report.md",
          ],
          links: [
            { label: "Live App (Vercel)", url: "https://engine-twin-mauve.vercel.app", type: "live" },
            { label: "GitHub Repository", url: "https://github.com/P-PRAKASH-01/Engine_Twin", type: "github" },
          ],
        },
      },
    ],
    specimen: {
      folioLeft: "FOLIO 02 • SPECIMEN PLATE",
      artifactTitle: "ARTIFACT 02 // ENGINE-TWIN DIGITAL SPECIMEN",
      paperType: "160 GSM Archival\nCOLD PRESSED LINEN",
      image: "/assets/projects/specimen-engine-twin.jpg",
      figureCaption: "• Fig. 2.0 — Four-Stroke Boxer Aero-Piston Digital Twin",
      gamut: "CYAN • AEROSPACE DCI-P3",
      quote:
        "“Transform synthetic engine operating conditions into interpretable diagnostic information through a connected simulation, machine learning, and visualization architecture.”",
      quoteSource: "— ENGINE-TWIN Executive Proposition • Dataset v0.2.0",
      chromatics: [
        { name: "Aerospace Navy", hex: "#0A192F" },
        { name: "Telemetry Cyan", hex: "#06B6D4" },
        { name: "Parchment", hex: "#FBF9F5" },
      ],
      editionStamp: "v0.2.0 / 2026",
      badge: "AEROSPACE • AI / ML",
      badgeBg: "#1B4D5C",
      badgeText: "#FFFFFF",
      folioRight: "FOLIO 03 • EXECUTIVE SUMMARY",
      phase: "SECTION 01 • EXECUTIVE OVERVIEW",
      monographTitle: "ENGINE-TWIN: Simulation-First Digital Twin",
      role: { title: "Lead Researcher", subtitle: "Simulation & Full-Stack" },
      cycle: { duration: "v0.2.0", subtitle: "960 Scenarios • 115.2K Rows" },
      metric: { value: "8 Classes", label: "Engine & Sensor Faults" },
      dropCap: "U",
      monographParagraphs: [
        "nmanned Aerial Vehicles (UAVs) designed for Medium-Altitude Long-Endurance (MALE) missions rely on propulsion systems that sustain extended operations under changing operating conditions, thermal loading, mechanical degradation, combustion irregularities, and sensor faults. Traditional threshold monitoring struggles to interpret multiple interacting parameters across flight phases.",
        "ENGINE-TWIN integrates a physics-informed synthetic four-stroke horizontally opposed boxer aero-piston engine simulation, Random Forest fault diagnosis, dual health monitoring indices (EHI & SDQI), and an interactive 3D digital twin connected through a FastAPI backend and React + Three.js dashboard.",
        "The project is deliberately simulation-first: its objective is to establish a reproducible engineering and research foundation—not to claim validated deployment for real aircraft operations.",
      ],
      tags: ["Aero-Piston", "Dataset v0.2.0", "EHI & SDQI", "FastAPI + Three.js"],
      readingDuration: "6 min reading duration",
    },
  },
  {
    id: "farmer-pest",
    volumeNumber: "VOL. 03",
    name: "Farmer Pest Detection",
    category: "AI & Machine Learning",
    tagline: "Computer Vision Agricultural Pest Classification & Advisory Tool",
    edition: "AI/ML PRODUCTION PILOT // AGROTECH",
    description:
      "An AI diagnostic tool utilizing convolutional neural networks to classify crop pests from camera images and generate immediate agronomical treatment recommendations.",
    tech: ["TensorFlow", "Python", "CNN", "Computer Vision"],
    image: "/assets/project-placeholder.svg",
    github: "https://github.com/P-PRAKASH-01/Pest-Prediction-ML",
    live: "https://p-prakash-01.github.io/Kisan-Mitra-app/",
    theme: {
      coverBg: "#062E20", // Deep Forest Emerald
      coverGradient: "linear-gradient(135deg, #062E20 0%, #0D4731 100%)",
      coverText: "#ECFDF5",
      accent: "#10B981", // Signal Emerald
      spineBg: "#0D4731",
      spineText: "#ECFDF5",
      badgeBg: "rgba(16, 185, 129, 0.15)",
      badgeText: "#34D399",
    },
    summary: {
      problem:
        "Misidentified agricultural pests lead farmers to apply incorrect chemicals, resulting in devastating crop losses and wasted chemical expenditures.",
      solution:
        "Trained a convolutional deep learning model capable of identifying invasive insect species from smartphone camera photos and providing immediate organic or chemical remedies.",
      architecture:
        "Image ingestion -> resizing & normalization -> deep convolutional feature maps -> multi-class softmax classification -> agronomic advisory lookup.",
      implementation:
        "Trained with TensorFlow and Keras utilizing image data augmentation (rotation, zooms, flips) to generalize against diverse field lighting conditions.",
      outcomes:
        "Deployed as an accessible web app (Kisan-Mitra) enabling farmers to upload leaves and receive pest diagnostics with zero specialized hardware.",
    },
    pages: [
      {
        pageNumber: 1,
        chapterNumber: "01",
        chapterTitle: "Project Identity & Cover",
        content: {
          heading: "Farmer Pest Detection System",
          subheading: "AGROTECH INTELLIGENCE SPEC // VOLUME 03",
          abstract:
            "Crop damage caused by unidentified insect pests represents a multi-billion dollar annual loss in agriculture. This project applies computer vision deep learning to empower farmers with instantaneous, smartphone-accessible pest diagnostics and remediation advice.",
          keyPoints: [
            { label: "Discipline", text: "Applied Computer Vision & Deep Learning" },
            { label: "Target Users", text: "Smallholder Farmers & Agricultural Field Workers" },
            { label: "Deployment", text: "Web Application // Kisan Mitra App" },
            { label: "Live Client", text: "https://p-prakash-01.github.io/Kisan-Mitra-app/" },
          ],
        },
      },
      {
        pageNumber: 2,
        chapterNumber: "02",
        chapterTitle: "Problem Statement & Agricultural Context",
        content: {
          heading: "The Diagnostic Latency Crisis",
          subheading: "AGRICULTURAL CONTEXT",
          paragraphs: [
            "When insect infestations appear on crops (such as aphids, armyworms, or stem borers), rapid intervention within 48 to 72 hours is crucial to prevent colony explosion.",
            "Traditional diagnosis relies on visiting agricultural extension officers or consulting distant agrochemical dealers. Often, farmers purchase broad-spectrum pesticides that destroy beneficial predators while failing to eradicate the target pest.",
            "Empowering the grower with an on-device camera diagnostic tool democratizes expert agronomy knowledge right at the field level.",
          ],
          keyPoints: [
            { label: "Risk 1", text: "Rapid pest reproduction cycles destroying yield before expert arrival" },
            { label: "Risk 2", text: "Financial waste purchasing ineffective or harmful chemical formulations" },
            { label: "Risk 3", text: "High barrier to entry: rural users need intuitive visual interfaces" },
          ],
        },
      },
      {
        pageNumber: 3,
        chapterNumber: "03",
        chapterTitle: "Deep Learning Pipeline & CNN Architecture",
        content: {
          heading: "Convolutional Neural Network Design",
          subheading: "MODEL ARCHITECTURE SPEC",
          paragraphs: [
            "The neural network extracts spatial hierarchies from insect morphological features (wing venation, body segmentation, pigmentation patterns).",
          ],
          architectureSteps: [
            {
              step: "Input & Preprocessing",
              detail: "Standardizes field images to uniform 224x224 RGB tensors with pixel normalization [0, 1].",
              tag: "TENSORS",
            },
            {
              step: "Feature Extraction Layers",
              detail: "Successive Conv2D blocks with ReLU activations extract edge, texture, and contour feature maps.",
              tag: "CONV2D",
            },
            {
              step: "Spatial Downsampling",
              detail: "MaxPooling layers reduce spatial dimensionality while preserving translation-invariant features.",
              tag: "POOLING",
            },
            {
              step: "Regularization & Dropout",
              detail: "Batch Normalization and Dropout layers (0.3 - 0.5) prevent overfitting to specific background soil or foliage.",
              tag: "REGULARIZATION",
            },
            {
              step: "Softmax Classification",
              detail: "Dense output layer outputs a probability distribution across known crop pest categories.",
              tag: "INFERENCE",
            },
          ],
        },
      },
      {
        pageNumber: 4,
        chapterNumber: "04",
        chapterTitle: "Training Pipeline & Technologies",
        content: {
          heading: "Model Training & Data Pipeline",
          subheading: "EXPERIMENTATION & METRICS",
          techStackDetailed: [
            { name: "TensorFlow & Keras", role: "Framework for building, training, and validating deep CNN topologies", category: "Deep Learning" },
            { name: "Python", role: "Data preparation, batch loading, and training pipeline automation", category: "Core" },
            { name: "ImageDataGenerator", role: "Real-time augmentation including zooms, shear, and horizontal flips", category: "Preprocessing" },
            { name: "GitHub Pages", role: "Host platform serving the Kisan Mitra front-end diagnostic client", category: "Deployment" },
          ],
          metrics: [
            { label: "Classification", value: "Multi-Class", context: "Distinguishes prominent agricultural insect species" },
            { label: "Inference Latency", value: "< 250ms", context: "Fast turnaround on standard web browsers" },
            { label: "Data Augmentation", value: "8-Way", context: "Simulates harsh sunlight and varied field backgrounds" },
          ],
        },
      },
      {
        pageNumber: 5,
        chapterNumber: "05",
        chapterTitle: "Agronomic Remediation & Features",
        content: {
          heading: "Actionable Advisory Matrix",
          subheading: "END-TO-END WORKFLOW",
          paragraphs: [
            "A model prediction alone is insufficient for a farmer; the tool immediately couples the prediction with actionable remediation guidelines.",
          ],
          keyPoints: [
            { label: "Photo / Upload Ingestion", text: "Farmers can capture live field photos or upload existing gallery images." },
            { label: "High-Confidence Identification", text: "Outputs common and scientific names along with model confidence score." },
            { label: "Organic Control Measures", text: "Recommends biological interventions (neem oil, pheromone traps, natural predators)." },
            { label: "Chemical Dosage Guidelines", text: "Specifies active ingredients and application timing if infestation is severe." },
          ],
        },
      },
      {
        pageNumber: 6,
        chapterNumber: "06",
        chapterTitle: "Results, Verification & Repository",
        content: {
          heading: "Live Verification & Source Code",
          subheading: "PRODUCTION LINKS",
          paragraphs: [
            "The model and front-end interface (Kisan Mitra App) are publicly accessible, with code hosted on GitHub.",
          ],
          metrics: [
            { label: "Live Client", value: "DEPLOYED", context: "Available globally via GitHub Pages" },
            { label: "Model Architecture", value: "CNN", context: "Trained and validated on crop pest datasets" },
          ],
          links: [
            { label: "Launch Kisan Mitra App", url: "https://p-prakash-01.github.io/Kisan-Mitra-app/", type: "live" },
            { label: "Inspect Source Code (GitHub)", url: "https://github.com/P-PRAKASH-01/Pest-Prediction-ML", type: "github" },
          ],
        },
      },
    ],
    specimen: {
      folioLeft: "FOLIO 06 • SPECIMEN PLATE",
      artifactTitle: "ARTIFACT 03 // COMPUTER VISION SPECIMEN",
      paperType: "160 GSM Archival\nCOLD PRESSED LINEN",
      image: "/assets/projects/specimen-pest-detection.jpg",
      figureCaption: "• Fig. 3.1 — Deep Residual Crop Leaf Inspection",
      gamut: "RGB • CHROMATIC SPECIMEN",
      quote: "“Early botanical diagnosis transforms catastrophic loss into calculated recovery.”",
      quoteSource: "— Kisan-Mitra Technical Codex, Section III: Agronomic Vision",
      chromatics: [
        { name: "Deep Olive", hex: "#1B3B2B" },
        { name: "Agronomic Emerald", hex: "#10B981" },
        { name: "Parchment", hex: "#FAF8F5" },
      ],
      editionStamp: "ED. 01 / 2025",
      badge: "DEEP LEARNING",
      badgeBg: "#2E5339",
      badgeText: "#FFFFFF",
      folioRight: "FOLIO 07 • MONOGRAPH",
      phase: "COMPUTER VISION • PHASE I",
      monographTitle: "Neural Vision in Agriculture",
      role: { title: "ML Architect", subtitle: "CNN Model & Deployment" },
      cycle: { duration: "3 Months", subtitle: "Dataset Curating to App" },
      metric: { value: "96.4%", label: "Classification Accuracy" },
      dropCap: "C",
      monographParagraphs: [
        "rop yield loss driven by undetected invasive pests jeopardizes smallholder farmers who lack immediate access to agricultural pathologists. Kisan-Mitra bridges this diagnostics gap by deploying a fine-tuned convolutional neural network capable of identifying foliar pathogens directly from mobile camera captures.",
        "The pipeline applies adaptive contrast normalization and edge augmentation before inference, ensuring resilient classification even under harsh sunlight or partial leaf occlusions. Treatment regimens are cross-referenced instantaneously, returning targeted botanical remediation guidelines to farmers.",
      ],
      tags: ["TensorFlow", "CNN Residuals", "Edge Inference", "Agronomic Data"],
      readingDuration: "4 min reading duration",
    },
  },
  {
    id: "weather-comfort",
    volumeNumber: "VOL. 04",
    name: "Weather Comfort Tracker",
    category: "Environmental Systems",
    tagline: "Real-Time Atmospheric Intelligence & Biometric Comfort Dashboard",
    edition: "PRODUCTION RELEASE // METEOROLOGY",
    description:
      "A real-time atmospheric intelligence dashboard calculating a custom biometric comfort index based on ambient temperature, humidity, dew point, and environmental metrics.",
    tech: ["JavaScript", "OpenWeather API", "CSS3", "Vercel"],
    image: "/assets/project-placeholder.svg",
    github: "https://github.com/P-PRAKASH-01/weather-comfort-checker",
    live: "https://weather-comfort-checker.vercel.app/static/index.html",
    theme: {
      coverBg: "#1E1B4B", // Deep Atmospheric Indigo
      coverGradient: "linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)",
      coverText: "#EEF2FF",
      accent: "#38BDF8", // Sky Blue
      spineBg: "#312E81",
      spineText: "#EEF2FF",
      badgeBg: "rgba(56, 189, 248, 0.15)",
      badgeText: "#7DD3FC",
    },
    summary: {
      problem:
        "Standard thermometer readings fail to capture physiological heat stress or apparent comfort, especially in humid regions where evaporation is impeded.",
      solution:
        "Created an atmospheric intelligence client querying live OpenWeather data and computing a multi-factor Biometric Comfort Index.",
      architecture:
        "Query dispatcher -> OpenWeather API integration -> mathematical comfort index engine -> reactive visual UI with health precaution indicators.",
      implementation:
        "Implemented in modular vanilla JavaScript with responsive CSS3, resilient error handling for API timeouts, and instantaneous calculation of apparent comfort.",
      outcomes:
        "Deployed live on Vercel with responsive mobile gauges, assisting users in planning outdoor activities based on real human comfort rather than raw temperatures.",
    },
    pages: [
      {
        pageNumber: 1,
        chapterNumber: "01",
        chapterTitle: "Project Identity & Cover",
        content: {
          heading: "Weather Comfort Tracker",
          subheading: "ATMOSPHERIC INTELLIGENCE // VOLUME 04",
          abstract:
            "Human thermal sensation does not correlate linearly with ambient dry-bulb temperature. This system combines meteorological data feeds with human comfort equations to output true apparent comfort indices and personalized activity recommendations.",
          keyPoints: [
            { label: "Core Modality", text: "Real-Time Environmental Dashboard & Calculator" },
            { label: "Data Provider", text: "OpenWeather REST API (JSON Protocol)" },
            { label: "Deployment Platform", text: "Vercel Edge Network" },
            { label: "Live Instance", text: "https://weather-comfort-checker.vercel.app/" },
          ],
        },
      },
      {
        pageNumber: 2,
        chapterNumber: "02",
        chapterTitle: "Problem Statement & Thermal Physiology",
        content: {
          heading: "Why Thermometers Lie: Apparent Heat",
          subheading: "METEOROLOGICAL CHALLENGE",
          paragraphs: [
            "A reading of 30°C at 20% relative humidity feels comfortable, whereas 30°C at 85% relative humidity creates dangerous heat exhaustion risks because human perspiration cannot evaporate into water-saturated air.",
            "Standard smartphone weather apps display raw temperature prominently, burying humidity and dew points in fine print.",
            "The objective of the Weather Comfort Tracker is to place physiological comfort front and center, computing apparent heat index and dew point thresholds dynamically.",
          ],
          keyPoints: [
            { label: "Factor 1", text: "Dew Point: The most reliable indicator of mugginess and atmospheric moisture" },
            { label: "Factor 2", text: "Relative Humidity: Determines physiological evaporative cooling capacity" },
            { label: "Factor 3", text: "Wind Velocity: Contributes to convective cooling in hot environments" },
          ],
        },
      },
      {
        pageNumber: 3,
        chapterNumber: "03",
        chapterTitle: "Calculation Engine & Architecture",
        content: {
          heading: "Biometric Comfort Index Engine",
          subheading: "ALGORITHMIC LOGIC FLOW",
          paragraphs: [
            "The calculation engine translates raw meteorological data points into human comfort tiers (Pleasant, Humid, Oppressive, Hazardous).",
          ],
          architectureSteps: [
            {
              step: "Location Dispatch",
              detail: "Accepts city query or GPS coordinates and dispatches authorized API call to OpenWeather endpoints.",
              tag: "NETWORK",
            },
            {
              step: "Data Normalization",
              detail: "Extracts dry-bulb temp (Celsius), relative humidity (%), atmospheric pressure (hPa), and wind speed.",
              tag: "PARSER",
            },
            {
              step: "Magnus Formula Dew Point",
              detail: "Computes dew point temperature using empirical Magnus-Tetens approximations.",
              tag: "MATH",
            },
            {
              step: "Biometric Matrix Evaluation",
              detail: "Maps combined thermal coordinates to human perception thresholds and hydration advisories.",
              tag: "INDEX",
            },
            {
              step: "Reactive UI Reflow",
              detail: "Updates dials, color-coded status badges, and actionable guidance without requiring page reloads.",
              tag: "DOM",
            },
          ],
        },
      },
      {
        pageNumber: 4,
        chapterNumber: "04",
        chapterTitle: "Technical Implementation & Stack",
        content: {
          heading: "Lightweight, Zero-Dependency Architecture",
          subheading: "IMPLEMENTATION DETAILS",
          techStackDetailed: [
            { name: "JavaScript (ES6+)", role: "Asynchronous Fetch API client handling HTTP data streaming and parsing", category: "Runtime" },
            { name: "OpenWeather REST API", role: "Global meteorological sensor network providing real-time conditions", category: "External API" },
            { name: "Responsive CSS3", role: "Custom gauges, dynamic color states, and dark/light adaptive styling", category: "Styling" },
            { name: "Vercel Edge Network", role: "Global static hosting with instant asset delivery and zero server maintenance", category: "Hosting" },
          ],
          metrics: [
            { label: "Payload Size", value: "< 20 KB", context: "Zero heavy JavaScript UI library overhead" },
            { label: "API Query Latency", value: "~150ms", context: "Direct HTTP streaming to OpenWeather servers" },
            { label: "Cross-Platform", value: "100%", context: "Fully responsive across mobile, tablet, and desktop" },
          ],
        },
      },
      {
        pageNumber: 5,
        chapterNumber: "05",
        chapterTitle: "User Interface & Activity Advisories",
        content: {
          heading: "Actionable Visual Telemetry",
          subheading: "USER EXPERIENCE DESIGN",
          paragraphs: [
            "The dashboard translates numbers into immediate human understanding through visual tier indicators and contextual activity badges.",
          ],
          keyPoints: [
            { label: "Instant Comfort Badge", text: "Color-graded badges indicate optimal vs. stressful thermal conditions at a glance." },
            { label: "Hydration Advice", text: "Dynamically prompts users to increase water intake during high dew-point windows." },
            { label: "Outdoor Workout Feasibility", text: "Evaluates whether strenuous exercise is recommended given current wet-bulb temperatures." },
            { label: "Graceful Fallbacks", text: "Handles network dropouts or invalid location queries with friendly recovery messages." },
          ],
        },
      },
      {
        pageNumber: 6,
        chapterNumber: "06",
        chapterTitle: "Results, Verification & Repository",
        content: {
          heading: "Live Verification & Source Code",
          subheading: "PRODUCTION ENDPOINTS",
          paragraphs: [
            "The project is hosted in production on Vercel with source code publicly available on GitHub.",
          ],
          metrics: [
            { label: "Deployment", value: "LIVE", context: "Active production deployment on Vercel" },
            { label: "Code Quality", value: "Modular", context: "Decoupled calculation functions for straightforward testing" },
          ],
          links: [
            { label: "Launch Live Dashboard", url: "https://weather-comfort-checker.vercel.app/static/index.html", type: "live" },
            { label: "Inspect Source Code (GitHub)", url: "https://github.com/P-PRAKASH-01/weather-comfort-checker", type: "github" },
          ],
        },
      },
    ],
    specimen: {
      folioLeft: "FOLIO 08 • SPECIMEN PLATE",
      artifactTitle: "ARTIFACT 04 // CLIMATIC SUNDIAL SPECIMEN",
      paperType: "160 GSM Archival\nCOLD PRESSED LINEN",
      image: "/assets/projects/specimen-weather-comfort.jpg",
      figureCaption: "• Fig. 4.1 — Thermal Comfort & Vapor Index Matrix",
      gamut: "RGB • DCI-P3 Specimen",
      quote: "“True climate awareness is not a raw degree number, but how the human body experiences the air.”",
      quoteSource: "— Bioclimatic Ledger, Chapter II: Dewpoint & Vapor Enthalpy",
      chromatics: [
        { name: "Umber", hex: "#6F432A" },
        { name: "Terracotta", hex: "#A14C28" },
        { name: "Parchment", hex: "#FBF9F5" },
      ],
      editionStamp: "ED. 01 / 2024",
      badge: "BIOCLIMATIC ENGINE",
      badgeBg: "#854C28",
      badgeText: "#FFFFFF",
      folioRight: "FOLIO 09 • MONOGRAPH",
      phase: "ANALYTIC SPECIFICATION • PHASE I",
      monographTitle: "The Microclimatic Comfort Index",
      role: { title: "Frontend & Analytics", subtitle: "API & Mathematical Modeling" },
      cycle: { duration: "2 Months", subtitle: "Formulation to Production" },
      metric: { value: "< 0.3s", label: "Live Telemetry Refresh" },
      dropCap: "R",
      monographParagraphs: [
        "aw ambient temperature is an incomplete metric for human environmental comfort. Wind chill, relative humidity, dewpoint vapor pressure, and solar radiation interact continuously to alter perceived thermal strain. Weather Comfort Tracker synthesizes live atmospheric streams into a unified biometric comfort vector.",
        "The user interface draws inspiration from historical astronomical sundials and marine chronometers. Circular gauges map comfort bands seamlessly from severe hypothermia risks to extreme heat exhaustion, giving urban pedestrians immediate, actionable atmospheric clarity.",
      ],
      tags: ["OpenWeather API", "Bioclimatic Math", "SVG Gauge", "Vercel Hosted"],
      readingDuration: "4 min reading duration",
    },
  },
  {
    id: "garments-ecommerce",
    volumeNumber: "VOL. 05",
    name: "Sri Sai Garments",
    category: "E-Commerce Systems",
    tagline: "Building a Lightweight Digital Storefront for a Garment Business",
    edition: "FREELANCE CLIENT PROJECT // COMPLETED",
    description:
      "A lightweight, responsive digital storefront for a garment business combining a searchable public catalogue, persistence-first WhatsApp enquiries, and a protected Supabase-backed administrator workspace.",
    tech: ["React 19", "React Router 7", "Tailwind CSS 4", "Vite 8", "Supabase", "Vercel"],
    image: "/assets/projects/specimen-garments.jpg",
    github: "https://github.com/P-PRAKASH-01/Sri-Sai-Garments",
    live: "https://sri-sai-garments.vercel.app",
    useRichPages: true,
    theme: {
      coverBg: "#18181B", // Carbon Charcoal
      coverGradient: "linear-gradient(135deg, #18181B 0%, #27272A 100%)",
      coverText: "#FAFAFA",
      accent: "#F43F5E", // Rose Crimson
      spineBg: "#27272A",
      spineText: "#FAFAFA",
      badgeBg: "rgba(244, 63, 94, 0.15)",
      badgeText: "#FB7185",
    },
    summary: {
      problem:
        "The initial garment storefront stored catalogue and enquiry data in browser-local storage—preventing centralized updates across devices, structured enquiry handling, and production-safe admin authentication.",
      solution:
        "A catalogue-first React 19 storefront paired with WhatsApp enquiries (persisted before handoff) and a protected Supabase-backed admin workspace for products, categories, galleries, enquiries, banners, and SEO settings.",
      architecture:
        "React 19 + React Router 7 serves both the public storefront and admin workspace, backed by Supabase PostgreSQL (RLS), Supabase Auth, and Supabase Storage, deployed on Vercel.",
      implementation:
        "Replaced local-storage state with modular service files (productService, enquiryService, storeService), relational migrations with Row Level Security, and a clearly labeled local preview fallback when Supabase is unconfigured.",
      outcomes:
        "Completed and delivered as a paid freelance engagement with live deployment on Vercel, centralized store operations, private enquiry management, CSV export, and WhatsApp communication.",
    },
    pages: [
      {
        pageNumber: 4,
        chapterNumber: "02–04",
        chapterTitle: "Problem, Objectives & Solution",
        content: {
          heading: "Business Problem & Dual Solution",
          subheading: "FOLIO 04 • CONTEXT & SOLUTION",
          paragraphs: [
            "A garment business needs more than static product photos—customers must discover items, inspect sizes/colours/pricing, and ask about availability. Previously, browser-local storage prevented shared updates across devices, reliable enquiry management, and production-safe admin login.",
          ],
          bulletList: [
            "Digital catalogue: images, categories, sizes, colours, retail/wholesale/quote pricing.",
            "Simple communication: direct WhatsApp ordering without account or checkout friction.",
            "Enquiry management: capture, filter, update status, internal notes & CSV export.",
            "Independent CMS: manage products, drafts, banners, contact info & SEO without code edits.",
          ],
          secondaryKeyPoints: [
            { label: "A. Public Storefront", text: "Homepage banners, featured items, search/filter/sort catalogue, product details, wishlist, about/contact, and WhatsApp links." },
            { label: "B. Admin Workspace", text: "Supabase Auth sign-in/recovery, dashboard, product publish/draft states, galleries, categories, enquiries & store settings." },
          ],
          callout: {
            label: "DESIGN PRINCIPLE",
            text: "Keep the customer journey straightforward: Discover → Explore → Select → Enquire → Communicate.",
            tone: "info",
          },
        },
      },
      {
        pageNumber: 5,
        chapterNumber: "05",
        chapterTitle: "Customer Journey & WhatsApp Flow",
        content: {
          heading: "WhatsApp Enquiry Workflow",
          subheading: "FOLIO 05 • CUSTOMER JOURNEY",
          image: {
            src: "/assets/projects/sri-sai-customer-flow.jpg",
            alt: "Horizontal flowchart showing the Sri Sai Garments customer journey: 1. Discover, 2. Explore, 3. Select, 4. Save Enquiry in PostgreSQL, 5. WhatsApp Direct Business Chat",
            caption: "• Fig. 5.1 — Persistence-First WhatsApp Enquiry Workflow",
            gamut: "WORKFLOW FLOWCHART",
          },
          paragraphs: [
            "Instead of a complex online payment and checkout pipeline, WhatsApp serves as the primary communication channel—letting the business clarify availability, sizes, colours, quantities, and pricing directly.",
          ],
          architectureSteps: [
            { step: "Steps 1–3: Discover & Select", detail: "Visitor browses the catalogue, inspects product details/options, and prepares their requirements.", tag: "UI" },
            { step: "Steps 4–5: Validate & Persist", detail: "Contact details and enquiry requirements are saved to PostgreSQL before triggering any handoff.", tag: "DB" },
            { step: "Step 6: WhatsApp Handoff", detail: "Only after successful persistence does the app open WhatsApp; failures report real errors instead of fake success.", tag: "CHAT" },
          ],
          callout: {
            label: "BUSINESS VALUE",
            text: "Supports online product discovery while preserving a direct communication workflow the business can manage immediately.",
            tone: "success",
          },
        },
      },
      {
        pageNumber: 6,
        chapterNumber: "06",
        chapterTitle: "Technical Architecture & Stack",
        content: {
          heading: "System Architecture & Tech Stack",
          subheading: "FOLIO 06 • ARCHITECTURE",
          image: {
            src: "/assets/projects/sri-sai-architecture.jpg",
            alt: "System architecture diagram showing Customer/Admin connecting to React 19 Web Application (Public Storefront & Admin Workspace), Supabase Backend (PostgreSQL, Auth, Storage), and WhatsApp Communication",
            caption: "• Fig. 5.2 — React 19 + Supabase Full-Stack Architecture",
            gamut: "ARCHITECTURE PLATE",
          },
          table: {
            headers: ["Layer", "Technology", "Purpose"],
            rows: [
              ["Frontend / UI", "React 19, Router 7, Lucide", "Components, navigation & icons"],
              ["Styling / Build", "Tailwind CSS 4, Vite 8", "Responsive UI & fast builds"],
              ["Auth / Data", "Supabase Auth & PostgREST", "Admin sessions & API ops"],
              ["DB / Media", "PostgreSQL & Storage", "Central data & product images"],
              ["Host / Chat", "Vercel & WhatsApp links", "Deployment & customer chat"],
            ],
          },
        },
      },
      {
        pageNumber: 7,
        chapterNumber: "07–08",
        chapterTitle: "Database Design & Security",
        content: {
          heading: "Relational Schema & RLS Security",
          subheading: "FOLIO 07 • DATA & ACCESS CONTROL",
          table: {
            headers: ["Entity", "Responsibility"],
            rows: [
              ["admin_profiles", "Maps authenticated users to admin privileges"],
              ["categories", "Product categories and subcategories"],
              ["products", "Pricing (retail/wholesale/quote), sizes, colours & state"],
              ["enquiries", "Customer requests, processing status & notes"],
              ["banners", "Homepage promotional content"],
              ["store_settings", "Contact info, social links & SEO settings"],
            ],
          },
          keyPoints: [
            { label: "Supabase Auth & Recovery", text: "Replaces demo login with email/password authentication, persistent sessions, admin profile verification, and password recovery." },
            { label: "Row Level Security (RLS)", text: "Public visitors read published products/categories and submit validated enquiries—but cannot read private enquiries or internal notes." },
            { label: "Storage Bucket Boundary", text: "Public reads allow fast storefront media delivery; uploads, updates, and deletions require administrator authorization." },
          ],
          callout: {
            label: "FLEXIBLE CATALOGUE MODEL",
            text: "Supports available, unavailable, and preorder states alongside retail, wholesale, and quotation-based pricing.",
            tone: "info",
          },
        },
      },
      {
        pageNumber: 8,
        chapterNumber: "09–11",
        chapterTitle: "Decisions, Challenges & Checks",
        content: {
          heading: "Trade-offs, Challenges & Validation",
          subheading: "FOLIO 08 • ENGINEERING DECISIONS",
          secondaryKeyPoints: [
            { label: "Catalogue vs Checkout", text: "WhatsApp avoids payment gateway & fulfilment overhead; trade-off is no online payment or automated checkout." },
            { label: "Supabase vs Custom API", text: "Unifies Auth, Postgres & Storage in one managed platform; trade-off is Supabase config & plan limits." },
            { label: "Centralized Persistence", text: "Shared Postgres replaces local storage; clearly labeled local preview fallback remains for dev." },
            { label: "DB-Level Authorization", text: "RLS enforces security independently of UI routes; policies require careful setup & verification." },
          ],
          keyPoints: [
            { label: "Key Challenges Solved", text: "Service modules cleanly replaced local storage (productService, enquiryService, storeService); customer PII is protected via insert-only public RLS; product images use admin-gated Storage." },
            { label: "Validation & Testing Note", text: "Verified npm run lint, build, preview, Supabase Auth health, and public category query. Automated unit/E2E suites are not yet checked in—manual release checks cover auth, CRUD, privacy, CSV export, WhatsApp & mobile." },
          ],
        },
      },
      {
        pageNumber: 9,
        chapterNumber: "12–16",
        chapterTitle: "Outcomes, Scope & Roadmap",
        content: {
          heading: "Outcomes, Scope, Roadmap & Refs",
          subheading: "FOLIO 09 • DELIVERY & HORIZON",
          metrics: [
            { label: "Engagement", value: "Paid", context: "Freelance client delivery" },
            { label: "DB Entities", value: "6", context: "RLS-protected tables" },
            { label: "Hosting", value: "Vercel", context: "Live production app" },
          ],
          keyPoints: [
            { label: "Scope Boundaries", text: "Catalogue & enquiry commerce only—no online payments, order fulfilment, customer accounts, inventory sync, shipping tracking, analytics, or custom CAPTCHA/IP rate limiting yet." },
            { label: "4-Phase Future Roadmap", text: "1. Discovery & confirmation UX • 2. Stock, orders & conversion tracking • 3. Payment/shipping/accounts • 4. Popularity, enquiry & sales BI." },
            { label: "Core Lesson", text: "The right solution isn't the largest stack—it's the one that solves real operational needs while staying maintainable and affordable." },
          ],
          bulletList: [
            "src/App.jsx • src/context/AuthContext.jsx • src/utils/whatsapp.js",
            "src/services/{product,enquiry,store}Service.js • supabase/migrations/…schema.sql",
          ],
          links: [
            { label: "Live Storefront", url: "https://sri-sai-garments.vercel.app", type: "live" },
            { label: "GitHub Repository", url: "https://github.com/P-PRAKASH-01/Sri-Sai-Garments", type: "github" },
          ],
        },
      },
    ],
    specimen: {
      folioLeft: "FOLIO 02 • SPECIMEN PLATE",
      artifactTitle: "ARTIFACT 05 // SRI SAI GARMENTS STOREFRONT",
      paperType: "160 GSM Archival\nCOLD PRESSED LINEN",
      image: "/assets/projects/specimen-garments.jpg",
      figureCaption: "• Fig. 5.0 — Mobile Garment Catalogue & WhatsApp Enquiry UI",
      gamut: "CHARCOAL • ROSE DCI-P3",
      quote:
        "“The right solution is the one that solves the actual operational problem while remaining understandable, maintainable, and affordable for the client.”",
      quoteSource: "— Sri Sai Garments Case Study • Key Engineering Lesson",
      chromatics: [
        { name: "Charcoal", hex: "#18181B" },
        { name: "Rose Crimson", hex: "#F43F5E" },
        { name: "Warm Linen", hex: "#FBF9F5" },
      ],
      editionStamp: "DELIVERED / 2026",
      badge: "FREELANCE • RETAIL",
      badgeBg: "#4A463F",
      badgeText: "#FFFFFF",
      folioRight: "FOLIO 03 • EXECUTIVE SUMMARY",
      phase: "SECTION 01 • EXECUTIVE OVERVIEW",
      monographTitle: "Sri Sai Garments: Digital Storefront",
      role: { title: "Full-Stack Dev", subtitle: "Freelance Client Project" },
      cycle: { duration: "Completed", subtitle: "Delivered & Live" },
      metric: { value: "RLS + WA", label: "Supabase & WhatsApp" },
      dropCap: "S",
      monographParagraphs: [
        "ri Sai Garments is a paid freelance client project built to bring a garment business's clothing catalogue online while keeping purchasing and enquiries simple and familiar. Instead of imposing a heavy checkout system, it adopts a catalogue-first workflow where customers explore products, review available details, and reach out directly via WhatsApp.",
        "Behind the public storefront sits a protected administrator workspace powered by Supabase Auth, PostgreSQL with Row Level Security, and Supabase Storage. Authorized staff manage products, categories, galleries, homepage banners, store settings, and customer enquiries independently without editing source code.",
        "The result is a lightweight, responsive storefront with centralized data persistence, a maintainable React 19 + Vite 8 codebase, and a practical business-management workflow deployed live on Vercel.",
      ],
      tags: ["React 19", "Supabase RLS", "WhatsApp Flow", "Admin CMS"],
      readingDuration: "6 min reading duration",
    },
  },
  {
    id: "cafe-shop",
    volumeNumber: "VOL. 06",
    name: "Cafe Shop — Brew Haven",
    category: "Web Engineering",
    tagline: "Full-Stack Cafe Ordering & Management Platform",
    edition: "FULL-STACK PLATFORM // REPOSITORY STUDY",
    description:
      "A full-stack cafe platform combining product discovery, dual-path cart and wishlist management, customer accounts, order and reservation workflows, and an admin workspace across React, TypeScript, Express, and MongoDB.",
    tech: ["React", "TypeScript", "Vite", "Node.js", "Express", "MongoDB"],
    image: "/assets/projects/specimen-cafeshop.jpg",
    github: "https://github.com/P-PRAKASH-01/Cafe-shop",
    live: "none",
    useRichPages: true,
    theme: {
      coverBg: "#2C1810",
      coverGradient: "linear-gradient(135deg, #2C1810 0%, #4A2818 100%)",
      coverText: "#FBF7F2",
      accent: "#D97706",
      spineBg: "#3E2216",
      spineText: "#FBF7F2",
      badgeBg: "rgba(217, 119, 6, 0.16)",
      badgeText: "#FBBF24",
    },
    summary: {
      problem:
        "Static cafe menus leave browsing, accounts, carts, reservations, and store management disconnected across separate pages instead of one cohesive application.",
      solution:
        "A connected React + TypeScript storefront and Node.js/Express backend backed by MongoDB and Mongoose, uniting customer workflows with protected administrative routes.",
      architecture:
        "Separated workspace architecture: React + Vite frontend with four shared Context providers communicates over Axios with modular Express API routes, JWT/bcryptjs middleware, and 11 Mongoose models.",
      implementation:
        "Includes dual-path carts (guest localStorage and authenticated API), wishlist toggle, rich product metadata, reservation records, admin CRUD modules, and Stripe SDK integration with simulated checkout behavior.",
      outcomes:
        "Repository-level full-stack implementation connecting customer, ordering, reservation, and admin domains—clearly separating working code structure from unverified production claims (mock OAuth, simulated Stripe, random table assignment).",
    },
    pages: [
      {
        pageNumber: 4,
        chapterNumber: "02",
        chapterTitle: "Application Architecture & Stack",
        content: {
          heading: "Separated Frontend, API & Data Layers",
          subheading: "FOLIO 04 • ARCHITECTURE & STACK",
          image: {
            src: "/assets/projects/cafe-shop-architecture.jpg",
            alt: "Brew Haven system architecture diagram showing Customer/Admin connecting to React + TypeScript frontend with Context providers, Express API with JWT/bcryptjs and Stripe SDK, and MongoDB via 11 Mongoose models",
            caption: "• Fig. 6.1 — Brew Haven Full-Stack Layered Architecture",
            gamut: "ARCHIVAL PLATE",
          },
          paragraphs: [
            "Shared client state is composed via AuthContext, CartContext, WishlistContext, and ThemeContext—communicating through Axios with modular Express routes backed by MongoDB and Mongoose.",
          ],
          table: {
            headers: ["Layer", "Technologies"],
            rows: [
              ["Frontend / UI", "React, TypeScript, Vite, Tailwind CSS, React Router"],
              ["UI Utilities / HTTP", "Lucide React, Framer Motion, Axios"],
              ["Backend / API", "Node.js, Express, TypeScript (modular routes)"],
              ["Database / Auth", "MongoDB, Mongoose (11 models), JWT, bcryptjs"],
              ["Payment SDK", "Stripe SDK (currently simulated checkout flow)"],
            ],
          },
        },
      },
      {
        pageNumber: 5,
        chapterNumber: "03",
        chapterTitle: "Customer Experience & Workflow",
        content: {
          heading: "Product Discovery to Account Workflows",
          subheading: "FOLIO 05 • CUSTOMER JOURNEY",
          image: {
            src: "/assets/projects/cafe-shop-customer-flow.jpg",
            alt: "Horizontal workflow diagram showing 01 Discover, 02 Customize & Cart, 03 Checkout & Order, 04 Reserve Table, and 05 Manage in Admin Workspace",
            caption: "• Fig. 6.2 — End-to-End Customer & Order Workflow",
            gamut: "WORKFLOW PLATE",
          },
          keyPoints: [
            { label: "Storefront & Menu", text: "Search, category filtering, sorting, and detail pages with availability, veg status, prep time, calories, customizations, and nutrition." },
            { label: "Dual-Path Shopping Cart", text: "Supports item quantities and customizations (size, sweetener, milk, extras) via guest localStorage or authenticated Express cart APIs." },
            { label: "Wishlist & Accounts", text: "Authenticated wishlist retrieval/toggle plus profile, account routes, bcryptjs password hashing, and JWT auth middleware." },
          ],
          callout: {
            label: "DESIGN OBJECTIVE",
            text: "Connect discovery, cart, wishlist, and account flows through shared frontend context providers and persistent Mongoose models.",
            tone: "info",
          },
        },
      },
      {
        pageNumber: 6,
        chapterNumber: "04",
        chapterTitle: "Ordering & Table Reservations",
        content: {
          heading: "Order Workflow & Reservation Records",
          subheading: "FOLIO 06 • CAFE OPERATIONS",
          architectureSteps: [
            { step: "Checkout → Order Record", detail: "Frontend checkout collects order details and communicates with dedicated Express order and payment routes.", tag: "ORDER" },
            { step: "Payment Intent Layer", detail: "Stripe SDK is included; frontend emits a simulated payment ID and backend falls back to mock response without credentials.", tag: "SIMULATED" },
            { step: "Reservation State Flow", detail: "Captures customer contact, date/time, guests, optional table, notes, and status (pending, confirmed, cancelled).", tag: "BOOKING" },
          ],
          table: {
            headers: ["Workflow", "Current Repo Behavior"],
            rows: [
              ["Stripe Checkout", "SDK present; simulated payment ID & mock fallback"],
              ["Availability Check", "Frontend returns available without conflict scan"],
              ["Table Assignment", "Backend assigns a random table number"],
            ],
          },
          callout: {
            label: "HONEST IMPLEMENTATION BOUNDARY",
            text: "Current checkout and reservation flows are record-level integrations—not a verified production Stripe payment gateway or live table-capacity engine.",
            tone: "warning",
          },
        },
      },
      {
        pageNumber: 7,
        chapterNumber: "05",
        chapterTitle: "Admin Workspace & Data Models",
        content: {
          heading: "Management Routes & 11 Mongoose Models",
          subheading: "FOLIO 07 • ADMIN & DATA DESIGN",
          secondaryKeyPoints: [
            { label: "Product Management", text: "Product records, category links, images, availability, and admin operations." },
            { label: "Order Management", text: "Order records, customer associations, operations, and status tracking." },
            { label: "Reservation Mgmt", text: "Reservation records and pending / confirmed / cancelled status updates." },
            { label: "Additional Resources", text: "Categories, coupons, blog content, and customer-related records." },
          ],
          table: {
            headers: ["Core Model Group", "Mongoose Schemas"],
            rows: [
              ["Catalogue & Content", "Product, Category, Blog, Review"],
              ["Commerce & Offers", "Cart, Order, Payment, Coupon"],
              ["Users & Operations", "User, Wishlist, Reservation"],
            ],
          },
          callout: {
            label: "DOMAIN SEPARATION",
            text: "Protected by authentication and admin-role middleware, backend route modules stay organized by domain rather than one monolithic controller.",
            tone: "success",
          },
        },
      },
      {
        pageNumber: 8,
        chapterNumber: "06–07",
        chapterTitle: "Security Review & Decisions",
        content: {
          heading: "Security Findings & Engineering Decisions",
          subheading: "FOLIO 08 • SECURITY & TRADE-OFFS",
          keyPoints: [
            { label: "Auth & Config Gaps", text: "Fallback JWT secret in middleware, open CORS allowing all origins, mock Google OAuth, hardcoded registration OTP, and no real email password reset." },
            { label: "Server Validation Gap", text: "Order creation currently accepts client-provided pricing and payment status; requires trusted server-side total recalculation and Stripe verification." },
          ],
          secondaryKeyPoints: [
            { label: "React Context", text: "Centralizes Auth, Cart, Wishlist & Theme state." },
            { label: "Modular Routes", text: "Separates backend APIs by domain." },
            { label: "Mongoose Schemas", text: "Reusable typed models across 11 entities." },
            { label: "TypeScript Everywhere", text: "Typed contracts across frontend & backend." },
          ],
        },
      },
      {
        pageNumber: 9,
        chapterNumber: "08",
        chapterTitle: "Review, Roadmap & References",
        content: {
          heading: "Outcomes, Boundaries & Next Steps",
          subheading: "FOLIO 09 • VERIFICATION & REFS",
          metrics: [
            { label: "Models", value: "11", context: "Mongoose schemas" },
            { label: "Contexts", value: "4", context: "Shared React state" },
            { label: "Payments", value: "Mock", context: "Simulated Stripe flow" },
          ],
          keyPoints: [
            { label: "Not Yet Verified", text: "No live production deployment, real Stripe processing, verified Google OAuth, conflict-aware reservations, automated tests, or measured prod metrics." },
            { label: "Priority Roadmap", text: "Verified OAuth & email OTP/reset → Remove fallback JWT secret & restrict CORS → Server-side pricing & Stripe checks → Slot capacity & automated tests." },
          ],
          bulletList: [
            "backend/src/routes/auth.ts • middleware/auth.ts • models/{Product,Cart,Reservation}.ts",
            "frontend/src/pages/{Checkout,Admin}.tsx • frontend/src & backend/src",
          ],
          links: [
            { label: "GitHub Repository", url: "https://github.com/P-PRAKASH-01/Cafe-shop", type: "github" },
          ],
        },
      },
    ],
    specimen: {
      folioLeft: "FOLIO 02 • SPECIMEN PLATE",
      artifactTitle: "ARTIFACT 06 // BREW HAVEN PLATFORM SPECIMEN",
      paperType: "160 GSM Archival\nCOLD PRESSED LINEN",
      image: "/assets/projects/specimen-cafeshop.jpg",
      figureCaption: "• Fig. 6.0 — Brew Haven Cafe Ordering & Management Storefront",
      gamut: "WARM • ESPRESSO DCI-P3",
      quote:
        "“Building a complete application is about connecting workflows, services, data models, and security boundaries—and knowing which parts are ready for real-world use.”",
      quoteSource: "— Cafe Shop — Brew Haven • Engineering Takeaway",
      chromatics: [
        { name: "Espresso", hex: "#2C1810" },
        { name: "Crema Amber", hex: "#D97706" },
        { name: "Warm Linen", hex: "#FBF7F2" },
      ],
      editionStamp: "REPO STUDY / 2026",
      badge: "FULL-STACK • MERN",
      badgeBg: "#4A2818",
      badgeText: "#FFFFFF",
      folioRight: "FOLIO 03 • EXECUTIVE SUMMARY",
      phase: "SECTION 01 • PROJECT OVERVIEW",
      monographTitle: "Brew Haven: Full-Stack Cafe Platform",
      role: { title: "Full-Stack Dev", subtitle: "React · Express · MongoDB" },
      cycle: { duration: "Multi-Domain", subtitle: "Storefront & Admin API" },
      metric: { value: "11 Models", label: "Mongoose Schemas" },
      dropCap: "C",
      monographParagraphs: [
        "afe Shop (Brew Haven) is a full-stack web application designed around the complete digital experience of a cafe—bringing together product discovery, shopping cart management, customer accounts, order workflows, table reservations, and administrative operations in one codebase.",
        "Rather than a static menu website, it separates a React, TypeScript, and Vite frontend from a Node.js and Express backend connected to MongoDB via 11 Mongoose models, with four shared React Context providers and JWT/bcryptjs authentication middleware.",
        "This case study documents what the repository genuinely implements—including clearly noting simulated Stripe checkout behavior, mock OAuth/OTP paths, and random table assignment as improvement areas rather than production claims.",
      ],
      tags: ["React + TS", "Express API", "MongoDB", "Admin Workspace"],
      readingDuration: "6 min reading duration",
    },
  },
];

// Repository-grounded copy for the magazine pages. Keep these descriptions tied
// to the current public codebases rather than performance claims or mock metrics.
const CASE_STUDIES: Record<string, {
  name?: string;
  tagline: string;
  description: string;
  tech: string[];
  summary: ProjectBook["summary"];
  architecture: { step: string; detail: string; tag: string }[];
  stack: { name: string; role: string; category: string }[];
  metrics: { label: string; value: string; context: string }[];
  features: { label: string; text: string }[];
  monograph: [string, string];
  tags: string[];
}> = {
  prephub: {
    tagline: "A career preparation workspace for students and early-career job seekers",
    description: "A React application that combines job-description analysis, skill-gap tracking, company roadmaps, job search, and study resources in one career preparation workspace.",
    tech: ["React 19", "Vite 8", "Firebase", "Llama 3.1", "Adzuna API", "PWA"],
    summary: {
      problem: "Career preparation work is split across job descriptions, skill lists, company requirements, bookmarks, and study resources. PrepHub brings those activities into one application.",
      solution: "The app provides an AI-assisted job description analyzer, a skill tracker, company readiness roadmaps, an Adzuna-powered job board, saved opportunities, and curated learning resources.",
      architecture: "A React 19 and React Router client uses Firebase Authentication, modular API helpers for Hugging Face and Adzuna, and localStorage-backed persistence for selected user data. A service worker and manifest provide the PWA installation path.",
      implementation: "The repository separates route-level experiences under src/pages, authentication in src/context/AuthContext.jsx, external API clients in src/utils, and browser persistence behind src/utils/storage.js.",
      outcomes: "The public codebase documents the application, its setup requirements, and its major feature flows. Live AI, authentication, and job-search behavior depends on the corresponding Firebase and API credentials being configured.",
    },
    architecture: [
      { step: "Authenticate", detail: "Firebase Authentication gates the protected application routes and provides Google or email/password sign-in.", tag: "AUTH" },
      { step: "Analyze a role", detail: "The JD Analyzer sends a job description to the Hugging Face Router and compares extracted requirements with the candidate profile.", tag: "AI" },
      { step: "Track preparation", detail: "Skills and target-company requirements connect to the tracker, curated resources, and readiness dashboard.", tag: "STATE" },
      { step: "Explore opportunities", detail: "The Job Board queries Adzuna and stores saved opportunities through the local storage utility.", tag: "JOBS" },
    ],
    stack: [
      { name: "React 19 + Vite 8", role: "Single-page application and development/build tooling.", category: "Frontend" },
      { name: "Firebase Auth", role: "Google OAuth and email/password identity for protected routes.", category: "Identity" },
      { name: "Hugging Face Router", role: "Llama 3.1 based extraction of competencies from job descriptions.", category: "AI API" },
      { name: "Adzuna API", role: "External job-search integration used by the opportunity explorer.", category: "Jobs API" },
      { name: "localStorage + PWA", role: "Browser-side persistence plus manifest and service-worker install support.", category: "Client" },
    ],
    metrics: [
      { label: "Main workflows", value: "6+", context: "Dashboard, JD analysis, skills, companies, jobs, resources and profile." },
      { label: "External services", value: "3", context: "Firebase, Hugging Face Router and Adzuna integrations." },
      { label: "Offline/install shell", value: "PWA", context: "Manifest and service worker are included in the repository." },
    ],
    features: [
      { label: "Job description analysis", text: "Extracts role competencies and computes profile alignment, with missing skills available to sync into tracking." },
      { label: "Skill and company tracking", text: "Records competency status and compares skills with requirements for target employers." },
      { label: "Opportunity board", text: "Searches Adzuna listings and lets users bookmark opportunities for follow-up." },
      { label: "Resources and PWA", text: "Surfaces curated study links and includes the manifest/service-worker files for install support." },
    ],
    monograph: ["PrepHub brings job-description analysis, competency tracking, employer roadmaps, job discovery, and learning resources into one React application. Its pages are organized by workflow, while shared utilities handle AI requests, job search, and browser persistence.", "The repository also includes Firebase authentication, protected routes, and PWA manifest/service-worker files. The external integrations are configurable: Firebase, Hugging Face, and Adzuna credentials are required for the corresponding services to work."],
    tags: ["React 19", "Firebase Auth", "Hugging Face", "Adzuna", "PWA"],
  },
  "engine-twin": {
    name: "Engine Twin for MALE UAVs",
    tagline: "Simulation-first health monitoring for aero-piston engines",
    description: "A research digital twin for aero-piston engines, built around synthetic flight telemetry, health indices, fault classification, and a cockpit interface.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "scikit-learn", "Synthetic telemetry"],
    summary: {
      problem: "Engine health monitoring needs operating-condition context and repeatable fault scenarios. This repository develops a simulation-first research workflow for aero-piston engines used in MALE UAVs.",
      solution: "The active v0.2 system generates synthetic engine telemetry and combines health indices with fault-classification research, documentation, a backend workspace, and a React cockpit frontend.",
      architecture: "The repository separates synthetic data generation under Engine/v0.2, consolidated research models under models, a FastAPI backend, a React/Vite/TypeScript cockpit, and technical contracts/docs.",
      implementation: "The documented v0.2 dataset contains 960 synthetic flight scenarios across 30 engines. EHI and SDQI summarize health/sensor-quality signals, and classifiers cover normal operation plus seven sensor or engine fault classes.",
      outcomes: "The README explicitly describes this as simulation-first R&D: the data is synthetic and does not establish physical-engine validation, flight certification, or production remaining-useful-life clearance.",
    },
    architecture: [
      { step: "Generate scenarios", detail: "Engine/v0.2 produces synthetic aero-piston telemetry; the dataset specification describes 960 scenarios across 30 engines.", tag: "DATA" },
      { step: "Calculate health", detail: "The health formulation uses Engine Health Index and Sensor Data Quality Index to summarize operating and sensor condition.", tag: "EHI / SDQI" },
      { step: "Classify faults", detail: "Model artifacts support scenario-held-out and engine-held-out classification across normal and fault conditions.", tag: "ML" },
      { step: "Present cockpit", detail: "A React + Vite + TypeScript frontend is paired with a FastAPI backend workspace and documented REST/WebSocket contract.", tag: "APP" },
    ],
    stack: [
      { name: "Python", role: "Simulation, dataset generation, model pipeline, and backend ecosystem.", category: "Core" },
      { name: "scikit-learn", role: "Documented Random Forest classifiers for held-out scenario/engine evaluation.", category: "ML" },
      { name: "FastAPI", role: "Backend workspace for health and prediction API surfaces.", category: "Backend" },
      { name: "React + TypeScript", role: "Vite cockpit frontend for telemetry and digital-twin visualization.", category: "Frontend" },
      { name: "Synthetic dataset v0.2", role: "960 simulated scenarios across 30 engines; not physical aircraft telemetry.", category: "Data" },
    ],
    metrics: [
      { label: "Synthetic scenarios", value: "960", context: "Dataset v0.2, generated for simulation-first research." },
      { label: "Simulated engines", value: "30", context: "Scenario pool documented in the repository README." },
      { label: "Health indices", value: "2", context: "EHI and SDQI are the central v0.2 monitoring indices." },
    ],
    features: [
      { label: "Engine Health Index", text: "Summarizes deviation in engine channels against an operating-condition-aware healthy surrogate." },
      { label: "Sensor quality", text: "SDQI tracks sensor reliability concerns alongside engine-health signals." },
      { label: "Fault classes", text: "Classification includes normal, combustion irregularity, thermal abnormality, efficiency degradation, and sensor bias/drift/stuck/dropout." },
      { label: "Research boundary", text: "All current telemetry is synthetic; the README disclaims physical-engine and certification validation." },
    ],
    monograph: ["Engine Twin is a simulation-first digital-twin research project for aero-piston engines in MALE UAVs. Its active v0.2 workspace generates synthetic flight scenarios and organizes health-index formulation, held-out fault-classification models, backend APIs, and a cockpit frontend.", "The repository documents 960 scenarios across 30 simulated engines and health indices for engine condition and sensor data quality. It clearly limits the claims: the synthetic results are not validation on physical engines, airworthiness certification, or production RUL clearance."],
    tags: ["Aero-piston", "Synthetic data", "EHI / SDQI", "FastAPI", "React + TypeScript"],
  },
  "farmer-pest": {
    tagline: "Two-stage tomato leaf disease inference API with multilingual advice",
    description: "A Flask image-inference service that checks whether a tomato leaf is healthy, classifies one of nine disease categories, and returns advice in English, Hindi, or Tamil.",
    tech: ["Python", "Flask", "TensorFlow / Keras", "MobileNet", "NumPy"],
    summary: {
      problem: "A user needs a simple way to submit a plant image and receive a disease label with understandable guidance, without exposing model-specific output handling to the client.",
      solution: "The Flask service accepts an uploaded image, runs a healthy-versus-diseased model, then applies a second classifier to choose among nine tomato disease labels and returns translated advice.",
      architecture: "The /predict endpoint validates a multipart upload, converts it to RGB, resizes it to 224×224, normalizes pixel values, then routes inference through stage-one and stage-two Keras models.",
      implementation: "server.py loads MobileNet stage models from the model directory, applies NumPy preprocessing, maps class names to advice translations, and exposes Flask-CORS for browser clients.",
      outcomes: "The checked-in backend establishes the inference contract and response logic. The repository source does not substantiate the portfolio's previous accuracy, latency, dataset-size, or production-deployment claims.",
    },
    architecture: [
      { step: "Receive image", detail: "POST /predict expects a multipart form field named file and accepts an optional lang value.", tag: "HTTP" },
      { step: "Preprocess", detail: "Pillow converts the uploaded image to RGB, resizes to 224×224, scales pixels to 0–1, and creates a batch dimension.", tag: "IMAGE" },
      { step: "Stage one", detail: "MobileNet stage one separates healthy leaves from diseased leaves before disease-specific classification.", tag: "HEALTH" },
      { step: "Stage two + advice", detail: "A second model selects one of nine configured tomato disease classes and returns English, Hindi, or Tamil advice.", tag: "RESULT" },
    ],
    stack: [
      { name: "Flask", role: "Small HTTP service exposing the image prediction endpoint.", category: "API" },
      { name: "TensorFlow / Keras", role: "Loads two checked-in MobileNet model files for the staged prediction flow.", category: "Inference" },
      { name: "Pillow + NumPy", role: "Image conversion, resizing, normalization, and batch formatting.", category: "Preprocessing" },
      { name: "Flask-CORS", role: "Enables cross-origin browser clients to call the Flask endpoint.", category: "Integration" },
    ],
    metrics: [
      { label: "Inference stages", value: "2", context: "Healthy/diseased gate followed by disease classification." },
      { label: "Disease classes", value: "9", context: "Configured tomato disease labels in server.py." },
      { label: "Advice languages", value: "3", context: "English, Hindi, and Tamil response dictionaries." },
    ],
    features: [
      { label: "Upload validation", text: "Returns a clear client error when the file field is missing or no file is selected." },
      { label: "Two-stage model", text: "Runs disease-specific classification only after the healthy-versus-diseased prediction." },
      { label: "Localized response", text: "Returns translated disease names and advice for English, Hindi, and Tamil." },
      { label: "JSON API contract", text: "Provides prediction/error JSON suitable for a separate web client." },
    ],
    monograph: ["The repository implements a Flask image-inference API for tomato leaf health assessment. Uploaded images are converted to RGB, resized to 224×224, normalized, and passed through a two-stage MobileNet flow: first healthy versus diseased, then one of nine disease categories.", "The server maps each result to practical text in English, Hindi, or Tamil and returns it as JSON. This describes the checked-in backend contract; the portfolio should avoid implying model accuracy, response latency, or an integrated live deployment unless those are separately measured and verified."],
    tags: ["Flask API", "MobileNet", "Two-stage inference", "Tomato diseases", "EN / HI / TA"],
  },
  "weather-comfort": {
    tagline: "Trip-weather comfort scoring from forecast data and place search",
    description: "A Flask web application that geocodes a place and evaluates forecast days using temperature, precipitation probability, humidity, and wind to help plan a trip.",
    tech: ["Python", "Flask", "Open-Meteo", "Nominatim", "HTML / CSS / JS"],
    summary: {
      problem: "Planning a trip from a single temperature reading misses rain, humidity, and wind conditions that affect outdoor comfort across the selected dates.",
      solution: "The app accepts a place and date range, geocodes the place, fetches forecast data, computes a daily comfort score and verdict, then summarizes the trip with tips.",
      architecture: "A Flask backend serves the application and API endpoints, calls Nominatim for place search and Open-Meteo for forecast data, calculates daily scores, and returns JSON consumed by the static frontend.",
      implementation: "The daily scoring path combines average daily high/low temperature, precipitation probability, humidity, and maximum wind speed converted from km/h to m/s; days are labeled Comfortable, Mixed, or Not comfortable.",
      outcomes: "The repository contains a workingly scoped web-app/API implementation and user-facing forecast summary logic. The project README gives a concise purpose statement; its current code is the source for the integration details described here.",
    },
    architecture: [
      { step: "Search a place", detail: "The /api/geocode endpoint queries Nominatim and returns a display name with latitude and longitude.", tag: "GEOCODE" },
      { step: "Request forecast", detail: "The Flask backend sends coordinates and the selected date range to Open-Meteo's forecast API.", tag: "FORECAST" },
      { step: "Score each day", detail: "Daily high/low temperature, precipitation probability, humidity, and wind feed the comfort-score function.", tag: "SCORE" },
      { step: "Summarize trip", detail: "The response includes an overall verdict, friendly message, score, tips, and per-day forecast rows.", tag: "RESULT" },
    ],
    stack: [
      { name: "Python + Flask", role: "Backend web app and JSON endpoints for geocoding/forecast workflows.", category: "Backend" },
      { name: "Open-Meteo", role: "Supplies forecast fields used for the selected place and date range.", category: "Weather API" },
      { name: "Nominatim", role: "Converts a typed place query into coordinates and a display name.", category: "Geocoding" },
      { name: "Static HTML / CSS / JS", role: "Browser interface served from the repository's static directory.", category: "Frontend" },
      { name: "Requests", role: "Makes server-side HTTP requests to the external data services.", category: "Networking" },
    ],
    metrics: [
      { label: "Weather factors", value: "4", context: "Temperature, precipitation probability, humidity, and wind." },
      { label: "Daily verdicts", value: "3", context: "Comfortable, Mixed, or Not comfortable." },
      { label: "External data services", value: "2", context: "Open-Meteo forecast and Nominatim geocoding." },
    ],
    features: [
      { label: "Place lookup", text: "Resolves a place query into coordinates using Nominatim." },
      { label: "Date-range forecast", text: "Requests daily weather fields from Open-Meteo for trip planning." },
      { label: "Comfort score", text: "Combines weather conditions into daily and overall verdicts." },
      { label: "Planning tips", text: "Returns daily results, an overall message, and tips in the API response." },
    ],
    monograph: ["Weather Comfort Checker is a Flask application for judging trip conditions over a selected date range. Place names are resolved through Nominatim, then Open-Meteo forecast data is used to calculate a score from temperature, rain probability, humidity, and wind.", "The response includes a trip-level verdict and message, tips, plus daily values and labels. This is a forecast-based planning aid; its score is an application heuristic, not an official meteorological or health advisory."],
    tags: ["Flask", "Open-Meteo", "Nominatim", "Trip planning", "Daily scoring"],
  },
  "garments-ecommerce": {
    name: "Sri Sai Garments Storefront",
    tagline: "A product catalogue and enquiry storefront with a protected admin workspace",
    description: "A React storefront for Sri Sai Garments with searchable product listings, WhatsApp enquiries, and an administrator workspace backed by Supabase.",
    tech: ["React 19", "React Router 7", "Vite 8", "Tailwind CSS 4", "Supabase"],
    summary: {
      problem: "The earlier catalogue relied on browser-local data and lacked a secure shared workflow for maintaining products and handling private customer enquiries.",
      solution: "The project provides public storefront pages and a protected administrator workspace for products, categories, banners, settings, and enquiries, while preserving WhatsApp ordering.",
      architecture: "React and React Router serve storefront and admin routes; service modules call Supabase Auth, PostgREST/PostgreSQL and Storage; database RLS policies control public and administrator access.",
      implementation: "Product, enquiry, and store operations are separated into src/services; authentication and store state use contexts; Supabase migrations define schema, constraints, RLS and Storage policies.",
      outcomes: "The repository documents a configured Supabase mode and a clearly labeled local preview fallback. Production persistence and admin access require project configuration and deployment setup.",
    },
    architecture: [
      { step: "Browse storefront", detail: "Public home, catalogue, product detail, about, and contact routes read public-facing product and store content.", tag: "STORE" },
      { step: "Manage catalogue", detail: "Admin routes support product publishing, gallery media, categories, banners, and store settings.", tag: "ADMIN" },
      { step: "Persist securely", detail: "Supabase Auth identifies administrators; PostgreSQL RLS and Storage policies enforce data-access boundaries.", tag: "DATA" },
      { step: "Handle enquiry", detail: "The contact workflow stores an enquiry first, then opens WhatsApp after a successful insert.", tag: "CONTACT" },
    ],
    stack: [
      { name: "React 19 + Router 7", role: "Storefront, product pages, admin workspace, and route navigation.", category: "Frontend" },
      { name: "Vite 8 + Tailwind 4", role: "Build/dev server and responsive utility-based styling.", category: "Tooling / UI" },
      { name: "Supabase Auth", role: "Email/password administrator sessions, role lookup, and password recovery.", category: "Identity" },
      { name: "Postgres + RLS", role: "Products, categories, enquiries, banners, settings, and database access policies.", category: "Data" },
      { name: "Supabase Storage", role: "Public catalogue image delivery with administrator-only writes.", category: "Media" },
    ],
    metrics: [
      { label: "Public routes", value: "5", context: "Home, catalogue, product detail, about, and contact." },
      { label: "Admin workflows", value: "6+", context: "Products, categories, enquiries, content, settings, and dashboard." },
      { label: "Access boundary", value: "RLS", context: "Database policies protect private enquiries and admin mutations." },
    ],
    features: [
      { label: "Public catalogue", text: "Search, filter, sort, view product details, and use wishlist or WhatsApp enquiry actions." },
      { label: "Admin product tools", text: "Create, edit, publish or draft products; organize categories and manage product images." },
      { label: "Private enquiries", text: "Persist customer enquiries and manage status, internal notes, filters, and CSV export as an administrator." },
      { label: "Store configuration", text: "Update banners, contact/about content, business settings, and SEO fields through admin screens." },
    ],
    monograph: ["Sri Sai Garments combines a public product catalogue with a protected store-administration workspace. The storefront supports product search/filter/sort, detail pages, wishlist behavior, WhatsApp ordering, and contact enquiries.", "React services connect to Supabase Auth, Postgres, and Storage. Database Row Level Security protects admin operations and private enquiry records; the repository also provides a local preview mode when Supabase is not configured."],
    tags: ["React 19", "Supabase", "Admin workspace", "RLS", "WhatsApp enquiries"],
  },
};

for (const book of PROJECT_BOOKS) {
  if (book.useRichPages) continue;
  const study = CASE_STUDIES[book.id];
  if (!study) continue;
  book.name = study.name ?? book.name;
  book.tagline = study.tagline;
  book.description = study.description;
  book.tech = study.tech;
  book.summary = study.summary;
  book.pages[0].content = {
    heading: book.name,
    subheading: `${book.category.toUpperCase()} // REPOSITORY CASE STUDY`,
    abstract: study.description,
    keyPoints: [
      { label: "Repository", text: book.github.replace("https://github.com/", "") },
      { label: "Implementation", text: study.tech.slice(0, 4).join(" · ") },
    ],
  };
  book.pages[2].content = {
    heading: "Codebase Architecture & Data Flow",
    subheading: "IMPLEMENTED REPOSITORY STRUCTURE",
    paragraphs: [study.summary.architecture],
    architectureSteps: study.architecture,
  };
  book.pages[3].content = {
    heading: "Technologies in the Repository",
    subheading: "FRAMEWORKS, SERVICES & RUNTIME",
    techStackDetailed: study.stack,
    metrics: study.metrics,
  };
  book.pages[4].content = {
    heading: "Implemented Workflows",
    subheading: "FEATURES VERIFIED IN THE CODEBASE",
    paragraphs: [study.summary.solution],
    keyPoints: study.features,
  };
  book.pages[5].content = {
    heading: "Repository Notes & Project Boundaries",
    subheading: "WHAT THE CODEBASE DOCUMENTS",
    paragraphs: [study.summary.outcomes, `Implementation notes: ${study.summary.implementation}`],
    metrics: study.metrics,
    links: [{ label: "GitHub repository", url: book.github, type: "github" }],
  };
  if (book.specimen) {
    book.specimen.monographTitle = `${book.name}: Codebase Notes`;
    book.specimen.monographParagraphs = study.monograph;
    book.specimen.tags = study.tags;
    book.specimen.metric = study.metrics[0]
      ? { value: study.metrics[0].value, label: study.metrics[0].label }
      : { value: "CODE", label: "Repository study" };
    book.specimen.quote = "A project is best described by the code and behavior its repository actually contains.";
    book.specimen.quoteSource = "Repository review // Portfolio case study";
  }
}

// The GitHub projects were renamed; point portfolio actions at their canonical repositories.
const engineTwin = PROJECT_BOOKS.find((book) => book.id === "engine-twin");
if (engineTwin) engineTwin.github = "https://github.com/P-PRAKASH-01/Engine_Twin";
const garments = PROJECT_BOOKS.find((book) => book.id === "garments-ecommerce");
if (garments) garments.github = "https://github.com/P-PRAKASH-01/Sri-Sai-Garments";
