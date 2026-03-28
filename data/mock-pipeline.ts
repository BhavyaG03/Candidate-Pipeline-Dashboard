import type { Candidate, JobOverview, PipelineStage } from "@/types"

export const MOCK_JOB: JobOverview = {
  id: "job-fe-001",
  title: "Frontend Engineer",
  department: "Product Engineering",
  location: "Remote · US / EU",
  openPositions: 2,
  hiringManager: "Jordan Lee",
  totalApplicants: 186,
}

const iso = (daysAgo: number, hour = 10) => {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  d.setHours(hour, 0, 0, 0)
  return d.toISOString()
}

function cand(
  row: Omit<Candidate, "interviewTimeline" | "notes"> &
    Partial<Pick<Candidate, "interviewTimeline" | "notes">>
): Candidate {
  const { interviewTimeline, notes, ...rest } = row
  return {
    ...rest,
    notes,
    interviewTimeline: interviewTimeline ?? [],
  }
}

export const MOCK_CANDIDATES: Candidate[] = [
  cand({
    id: "c1",
    name: "Amelia Chen",
    currentRole: "Senior Frontend Engineer",
    currentCompany: "Northwind Labs",
    experienceYears: 6,
    matchScore: 92,
    stage: "hired",
    lastActivity: "Signed offer · 1d ago",
    lastActivityAt: iso(1, 16),
    skills: ["React", "TypeScript", "Design systems", "A11y"],
    interviewTimeline: [
      {
        id: "i1",
        title: "Hiring manager screen",
        date: iso(14, 14),
        status: "completed",
      },
      {
        id: "i2",
        title: "Systems design",
        date: iso(10, 15),
        status: "completed",
      },
      {
        id: "i3",
        title: "Panel — product & craft",
        date: iso(4, 11),
        status: "completed",
      },
    ],
    notes: "Strong portfolio. Mentioned interest in design tooling.",
  }),
  cand({
    id: "c2",
    name: "Marcus Webb",
    currentRole: "Staff UI Engineer",
    currentCompany: "Lumen Analytics",
    experienceYears: 8,
    matchScore: 88,
    stage: "offered",
    lastActivity: "Offer sent · 3h ago",
    lastActivityAt: iso(0, 9),
    skills: ["React", "Next.js", "GraphQL", "Performance"],
    interviewTimeline: [
      {
        id: "i1",
        title: "Recruiter screen",
        date: iso(21, 10),
        status: "completed",
      },
      {
        id: "i2",
        title: "Technical deep dive",
        date: iso(12, 13),
        status: "completed",
      },
    ],
  }),
  cand({
    id: "c3",
    name: "Priya Desai",
    currentRole: "Frontend Engineer",
    currentCompany: "Orbit Health",
    experienceYears: 4,
    matchScore: 81,
    stage: "interview",
    lastActivity: "Panel scheduled · Mar 30",
    lastActivityAt: iso(0, 11),
    skills: ["React", "Testing", "WebGL", "Storybook"],
    interviewTimeline: [
      {
        id: "i1",
        title: "Code review exercise",
        date: iso(6, 15),
        status: "completed",
      },
      {
        id: "i2",
        title: "Cross-functional panel",
        date: iso(-2, 14),
        status: "scheduled",
      },
    ],
  }),
  cand({
    id: "c4",
    name: "Elena Rossi",
    currentRole: "Principal Frontend",
    currentCompany: "Stripe-like FinCo",
    experienceYears: 10,
    matchScore: 79,
    stage: "interview",
    lastActivity: "Submitted take-home · 2d ago",
    lastActivityAt: iso(2, 18),
    skills: ["TypeScript", "React", "Build systems"],
    interviewTimeline: [
      {
        id: "i1",
        title: "HM intro",
        date: iso(9, 10),
        status: "completed",
      },
    ],
  }),
  cand({
    id: "c5",
    name: "Daniel Okonkwo",
    currentRole: "Software Engineer (Web)",
    currentCompany: "Atlas Retail",
    experienceYears: 3,
    matchScore: 76,
    stage: "shortlisted",
    lastActivity: "Resume reviewed · 5h ago",
    lastActivityAt: iso(0, 7),
    skills: ["React", "Redux", "CSS", "Jest"],
  }),
  cand({
    id: "c6",
    name: "Sofia Andersson",
    currentRole: "UI Developer",
    currentCompany: "Fjord Creative",
    experienceYears: 2,
    matchScore: 74,
    stage: "shortlisted",
    lastActivity: "Recruiter note added · 1d ago",
    lastActivityAt: iso(1, 12),
    skills: ["Vue", "Figma handoff", "Accessibility"],
  }),
  cand({
    id: "c7",
    name: "James Porter",
    currentRole: "Frontend Engineer",
    currentCompany: "Kite Mobility",
    experienceYears: 5,
    matchScore: 71,
    stage: "applied",
    lastActivity: "Applied via LinkedIn · 3d ago",
    lastActivityAt: iso(3, 8),
    skills: ["React Native", "React", "REST"],
  }),
  cand({
    id: "c8",
    name: "Hannah Müller",
    currentRole: "Web Engineer",
    currentCompany: "Berlin SaaS Co",
    experienceYears: 4,
    matchScore: 69,
    stage: "applied",
    lastActivity: "Profile completeness 100% · 12h ago",
    lastActivityAt: iso(0, 20),
    skills: ["Next.js", "Prisma", "Tailwind"],
  }),
  cand({
    id: "c9",
    name: "Noah Kim",
    currentRole: "Junior Frontend Developer",
    currentCompany: "Campus Hire",
    experienceYears: 1,
    matchScore: 64,
    stage: "applied",
    lastActivity: "Applied · 6d ago",
    lastActivityAt: iso(6, 15),
    skills: ["JavaScript", "React", "HTML/CSS"],
  }),
  cand({
    id: "c10",
    name: "Riley Thompson",
    currentRole: "Full-stack (frontend-heavy)",
    currentCompany: "Copper Stack",
    experienceYears: 6,
    matchScore: 84,
    stage: "interview",
    lastActivity: "HM screen completed · 4d ago",
    lastActivityAt: iso(4, 16),
    skills: ["React", "Node", "Postgres"],
    interviewTimeline: [
      {
        id: "i1",
        title: "HM screen",
        date: iso(4, 16),
        status: "completed",
      },
    ],
  }),
  cand({
    id: "c11",
    name: "Ava Williams",
    currentRole: "Frontend Engineer II",
    currentCompany: "Nova AI",
    experienceYears: 5,
    matchScore: 86,
    stage: "offered",
    lastActivity: "Comp discussion · 1d ago",
    lastActivityAt: iso(1, 13),
    skills: ["React", "LLM UX", "Vite"],
    interviewTimeline: [
      {
        id: "i1",
        title: "Architecture interview",
        date: iso(8, 14),
        status: "completed",
      },
    ],
  }),
  cand({
    id: "c12",
    name: "Omar Haddad",
    currentRole: "Senior Web Engineer",
    currentCompany: "Desert Cart",
    experienceYears: 7,
    matchScore: 58,
    stage: "shortlisted",
    lastActivity: "Moved from applied · 2d ago",
    lastActivityAt: iso(2, 9),
    skills: ["Angular", "RxJS", "NgRx"],
  }),
  cand({
    id: "c13",
    name: "Mei Lin",
    currentRole: "Product Engineer",
    currentCompany: "Harbor PM",
    experienceYears: 3,
    matchScore: 73,
    stage: "applied",
    lastActivity: "Referred by Alex K. · 1d ago",
    lastActivityAt: iso(1, 9),
    skills: ["React", "Product sense", "Analytics"],
  }),
  cand({
    id: "c14",
    name: "Ben Carter",
    currentRole: "Lead Frontend",
    currentCompany: "Threadly",
    experienceYears: 9,
    matchScore: 44,
    stage: "applied",
    lastActivity: "Application received · 5d ago",
    lastActivityAt: iso(5, 11),
    skills: ["Backbone", "jQuery", "Legacy migration"],
  }),
]

export const PIPELINE_STAGES: {
  id: PipelineStage
  label: string
}[] = [
  { id: "applied", label: "Applied" },
  { id: "shortlisted", label: "Shortlisted" },
  { id: "interview", label: "Interview" },
  { id: "offered", label: "Offered" },
  { id: "hired", label: "Hired" },
]
