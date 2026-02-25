// Standardized Analysis Entry Schema
// All fields are required, use empty strings/arrays as defaults

export type SkillConfidence = 'know' | 'practice';

export interface SkillConfidenceMap {
  [skill: string]: SkillConfidence;
}

export interface ExtractedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloudDevOps: string[];
  testing: string[];
  other: string[];  // new field for fallback skills
}

export interface RoundMappingItem {
  round: number;
  roundTitle: string;
  title?: string;  // legacy compatibility
  description?: string;  // legacy compatibility
  focusAreas: string[];
  whyItMatters: string;
}

export interface ChecklistItem {
  round: number;
  roundTitle: string;
  items: string[];
}

export interface PlanDay {
  day: number;
  focus: string;  // renamed from title for consistency
  tasks: string[];
}

import type { CompanyIntel } from './companyIntel';

// Standardized Analysis Entry Schema
export interface AnalysisEntry {
  // Metadata
  id: string;
  createdAt: string;
  updatedAt: string;
  
  // Input
  company: string;
  role: string;
  jdText: string;
  
  // Extracted Data
  extractedSkills: ExtractedSkills;
  
  // Analysis Results
  companyIntel: CompanyIntel | null;
  roundMapping: RoundMappingItem[];
  checklist: ChecklistItem[];
  plan7Days: PlanDay[];  // renamed from plan
  questions: string[];
  
  // Scoring
  baseScore: number;  // computed once on analyze, never changes
  skillConfidenceMap: SkillConfidenceMap;
  finalScore: number;  // changes based on skillConfidenceMap
}

// Default empty skills structure
export const DEFAULT_SKILLS: ExtractedSkills = {
  coreCS: [],
  languages: [],
  web: [],
  data: [],
  cloudDevOps: [],
  testing: [],
  other: []
};

// Default fallback skills when no skills detected
export const FALLBACK_SKILLS: string[] = [
  'Communication',
  'Problem solving', 
  'Basic coding',
  'Projects'
];

// Validate and sanitize an analysis entry
export function validateAnalysisEntry(entry: unknown): AnalysisEntry | null {
  try {
    if (!entry || typeof entry !== 'object') return null;
    
    const e = entry as Record<string, unknown>;
    
    // Required string fields
    if (typeof e.id !== 'string') return null;
    if (typeof e.createdAt !== 'string') return null;
    if (typeof e.updatedAt !== 'string') return null;
    if (typeof e.company !== 'string') return null;
    if (typeof e.role !== 'string') return null;
    if (typeof e.jdText !== 'string') return null;
    if (typeof e.baseScore !== 'number') return null;
    if (typeof e.finalScore !== 'number') return null;
    
    // Validate arrays
    if (!Array.isArray(e.roundMapping)) return null;
    if (!Array.isArray(e.checklist)) return null;
    if (!Array.isArray(e.plan7Days)) return null;
    if (!Array.isArray(e.questions)) return null;
    
    // Validate extractedSkills structure
    if (!e.extractedSkills || typeof e.extractedSkills !== 'object') return null;
    const skills = e.extractedSkills as Record<string, unknown>;
    if (!Array.isArray(skills.coreCS)) return null;
    if (!Array.isArray(skills.languages)) return null;
    if (!Array.isArray(skills.web)) return null;
    if (!Array.isArray(skills.data)) return null;
    if (!Array.isArray(skills.cloudDevOps)) return null;
    if (!Array.isArray(skills.testing)) return null;
    if (!Array.isArray(skills.other)) return null;
    
    // Validate skillConfidenceMap
    if (!e.skillConfidenceMap || typeof e.skillConfidenceMap !== 'object') return null;
    
    return entry as AnalysisEntry;
  } catch {
    return null;
  }
}

// Create a new analysis entry with defaults
export function createAnalysisEntry(
  company: string,
  role: string,
  jdText: string,
  extractedSkills: ExtractedSkills,
  roundMapping: RoundMappingItem[],
  checklist: ChecklistItem[],
  plan7Days: PlanDay[],
  questions: string[],
  baseScore: number,
  companyIntel: CompanyIntel | null = null
): AnalysisEntry {
  const now = new Date().toISOString();
  
  // Create initial confidence map with all skills set to 'practice'
  const skillConfidenceMap: SkillConfidenceMap = {};
  Object.values(extractedSkills).flat().forEach(skill => {
    skillConfidenceMap[skill] = 'practice';
  });
  
  // Calculate initial final score (all skills = practice = -2 each)
  const finalScore = Math.max(0, baseScore - (Object.keys(skillConfidenceMap).length * 2));
  
  return {
    id: Date.now().toString(),
    createdAt: now,
    updatedAt: now,
    company: company || '',
    role: role || '',
    jdText,
    extractedSkills,
    companyIntel,
    roundMapping,
    checklist,
    plan7Days,
    questions,
    baseScore,
    skillConfidenceMap,
    finalScore
  };
}

// Update final score based on skill confidence
export function updateFinalScore(
  entry: AnalysisEntry,
  newConfidenceMap: SkillConfidenceMap
): AnalysisEntry {
  let adjustment = 0;
  Object.values(newConfidenceMap).forEach(confidence => {
    if (confidence === 'know') adjustment += 2;
    else adjustment -= 2;
  });
  
  const finalScore = Math.max(0, Math.min(100, entry.baseScore + adjustment));
  
  return {
    ...entry,
    skillConfidenceMap: newConfidenceMap,
    finalScore,
    updatedAt: new Date().toISOString()
  };
}
