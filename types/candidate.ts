export type PipelineStage =
  | "applied"
  | "shortlisted"
  | "interview"
  | "offered"
  | "hired"

export type ExperienceBand = "0-2" | "2-5" | "5+"

export type InterviewStatus = "scheduled" | "completed" | "cancelled"

export interface InterviewEvent {
  id: string
  title: string
  date: string
  status: InterviewStatus
}

export interface Candidate {
  id: string
  name: string
  avatarUrl?: string
  currentRole: string
  currentCompany: string
  experienceYears: number
  matchScore: number
  stage: PipelineStage
  lastActivity: string
  lastActivityAt: string
  skills: string[]
  interviewTimeline: InterviewEvent[]
  notes?: string
}

export interface JobOverview {
  id: string
  title: string
  department: string
  location: string
  openPositions: number
  hiringManager: string
  totalApplicants: number
}
