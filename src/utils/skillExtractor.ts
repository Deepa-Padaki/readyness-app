import type { 
  ExtractedSkills, 
  AnalysisEntry,
  SkillConfidenceMap
} from './schema';

// Re-export for external use
export type { 
  SkillConfidence, 
  SkillConfidenceMap, 
  ExtractedSkills, 
  AnalysisEntry as AnalysisResult,
  RoundMappingItem,
  ChecklistItem,
  PlanDay
} from './schema';

// Legacy interfaces for backward compatibility during migration
export interface DayPlan {
  day: number;
  title: string;
  tasks: string[];
}

export interface RoundChecklist {
  round: number;
  title: string;
  items: string[];
}

const SKILL_KEYWORDS = {
  coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'Data Structures', 'Algorithms', 'Operating System', 'Database'],
  languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP'],
  web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'Angular', 'Vue', 'HTML', 'CSS', 'Bootstrap', 'Tailwind'],
  data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'Cassandra', 'DynamoDB', 'Oracle'],
  cloudDevOps: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Jenkins', 'GitHub Actions', 'Terraform', 'Ansible'],
  testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha', 'Cucumber', 'TestNG'],
};

export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase();
  const skills: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloudDevOps: [],
    testing: [],
    other: [],
  };

  // Extract skills from each category
  SKILL_KEYWORDS.coreCS.forEach(keyword => {
    if (text.includes(keyword.toLowerCase())) {
      skills.coreCS.push(keyword);
    }
  });

  SKILL_KEYWORDS.languages.forEach(keyword => {
    if (text.includes(keyword.toLowerCase())) {
      skills.languages.push(keyword);
    }
  });

  SKILL_KEYWORDS.web.forEach(keyword => {
    if (text.includes(keyword.toLowerCase())) {
      skills.web.push(keyword);
    }
  });

  SKILL_KEYWORDS.data.forEach(keyword => {
    if (text.includes(keyword.toLowerCase())) {
      skills.data.push(keyword);
    }
  });

  SKILL_KEYWORDS.cloudDevOps.forEach(keyword => {
    if (text.includes(keyword.toLowerCase())) {
      skills.cloudDevOps.push(keyword);
    }
  });

  SKILL_KEYWORDS.testing.forEach(keyword => {
    if (text.includes(keyword.toLowerCase())) {
      skills.testing.push(keyword);
    }
  });

  // If no skills detected, populate 'other' with fallback skills
  const hasAnySkills = Object.values(skills).some((arr: string[]) => arr.length > 0);
  if (!hasAnySkills) {
    skills.other = ['Communication', 'Problem solving', 'Basic coding', 'Projects'];
  }

  return skills;
}

export function calculateReadinessScore(
  skills: ExtractedSkills,
  company: string,
  role: string,
  jdLength: number
): number {
  let score = 35;

  // +5 per detected category (max 30)
  const categoriesPresent = Object.values(skills).filter((arr: string[]) => arr.length > 0).length;
  score += Math.min(categoriesPresent * 5, 30);

  // +10 if company name provided
  if (company.trim().length > 0) score += 10;

  // +10 if role provided
  if (role.trim().length > 0) score += 10;

  // +10 if JD length > 800 chars
  if (jdLength > 800) score += 10;

  // Cap at 100
  return Math.min(score, 100);
}

export function generateChecklist(skills: ExtractedSkills): RoundChecklist[] {
  const hasDSA = skills.coreCS.some((s: string) => ['DSA', 'Data Structures', 'Algorithms'].includes(s));
  const hasWeb = skills.web.length > 0;
  const hasData = skills.data.length > 0;
  const hasCloud = skills.cloudDevOps.length > 0;
  const hasTesting = skills.testing.length > 0;
  const hasJava = skills.languages.includes('Java');
  const hasPython = skills.languages.includes('Python');
  const hasReact = skills.web.includes('React');

  return [
    {
      round: 1,
      title: 'Aptitude / Basics',
      items: [
        'Practice quantitative aptitude (percentages, ratios, time-speed-distance)',
        'Solve logical reasoning puzzles (10-15 questions)',
        'Review verbal ability (grammar, comprehension)',
        'Complete 1 full-length mock aptitude test',
        'Time yourself: aim for 1 minute per question',
        hasDSA ? 'Brush up on time complexity basics' : 'Learn basic programming concepts',
        'Review company-specific aptitude patterns if available',
      ].filter(Boolean) as string[],
    },
    {
      round: 2,
      title: 'DSA + Core CS',
      items: [
        hasDSA ? 'Solve 5 array/string problems' : 'Learn basic data structures (arrays, strings)',
        hasDSA ? 'Practice 3 tree/graph traversal questions' : 'Practice 5 basic coding problems',
        hasDSA ? 'Review dynamic programming patterns' : 'Understand loops and conditionals',
        'Study OOP concepts: inheritance, polymorphism, encapsulation',
        'Review DBMS: normalization, indexing, joins',
        'Practice SQL queries (SELECT, JOIN, GROUP BY)',
        hasJava ? 'Review Java collections framework' : hasPython ? 'Review Python data structures' : 'Review your primary language basics',
        'Understand OS concepts: processes, threads, memory management',
      ].filter(Boolean) as string[],
    },
    {
      round: 3,
      title: 'Tech Interview (Projects + Stack)',
      items: [
        hasReact ? 'Prepare React hooks, state management explanations' : hasWeb ? 'Prepare frontend framework concepts' : 'Skip if not applicable',
        hasWeb ? 'Explain REST API design principles' : '',
        hasData ? `Prepare ${skills.data[0]} specific questions` : '',
        hasCloud ? 'Explain Docker containerization basics' : '',
        hasCloud ? 'Describe CI/CD pipeline you would set up' : '',
        'Prepare 2-3 project deep-dives with challenges faced',
        'Practice explaining system architecture of your projects',
        hasTesting ? 'Explain testing strategies you have used' : '',
        'Review your GitHub portfolio and contributions',
      ].filter(item => item !== '') as string[],
    },
    {
      round: 4,
      title: 'Managerial / HR',
      items: [
        'Prepare "Tell me about yourself" (2-minute version)',
        'Practice "Why do you want to join this company?"',
        'Prepare "What are your strengths and weaknesses?"',
        'Have 3-5 behavioral examples using STAR method',
        'Research company culture, values, and recent news',
        'Prepare questions to ask the interviewer',
        'Practice salary negotiation talking points',
        'Review your resume thoroughly for any gaps',
      ],
    },
  ];
}

export function generatePlan(skills: ExtractedSkills): DayPlan[] {
  const hasDSA = skills.coreCS.some((s: string) => ['DSA', 'Data Structures'].includes(s));
  const hasWeb = skills.web.length > 0;
  const hasReact = skills.web.includes('React');
  const hasSQL = skills.data.some((s: string) => ['SQL', 'MySQL'].includes(s));
  const hasJava = skills.languages.includes('Java');
  const hasPython = skills.languages.includes('Python');

  return [
    {
      day: 1,
      title: 'Basics + Core CS',
      tasks: [
        'Review OOP concepts with examples',
        'Study DBMS fundamentals (normalization, ACID)',
        'Practice 5 SQL queries',
        hasDSA ? 'Revise time and space complexity' : 'Learn basic programming constructs',
        'Read about OS: processes vs threads',
      ].filter(Boolean) as string[],
    },
    {
      day: 2,
      title: 'Core CS Continued',
      tasks: [
        'Practice OS interview questions',
        'Review computer networks basics',
        'Study DBMS: indexing and query optimization',
        'Solve 3 easy coding problems',
        hasJava ? 'Review Java 8+ features' : hasPython ? 'Review Python advanced features' : 'Review language-specific concepts',
      ].filter(Boolean) as string[],
    },
    {
      day: 3,
      title: 'DSA + Coding Practice',
      tasks: [
        hasDSA ? 'Solve 5 array problems' : 'Practice basic programming problems',
        hasDSA ? 'Practice 3 string manipulation problems' : 'Learn string operations',
        'Review sorting algorithms',
        'Study binary search applications',
        'Time yourself while solving',
      ].filter(Boolean) as string[],
    },
    {
      day: 4,
      title: 'Advanced DSA',
      tasks: [
        hasDSA ? 'Practice tree traversals (in, pre, post)' : 'Learn recursion basics',
        hasDSA ? 'Solve 2 graph problems (BFS/DFS)' : 'Practice loop-based problems',
        'Study dynamic programming basics',
        'Review hash map applications',
        'Practice 1 hard problem',
      ].filter(Boolean) as string[],
    },
    {
      day: 5,
      title: 'Project + Resume Alignment',
      tasks: [
        'Update resume with quantified achievements',
        'Prepare project explanations (2-3 deep dives)',
        hasWeb ? 'Document your web project architecture' : '',
        hasReact ? 'Prepare React-specific talking points' : '',
        'Align projects with job description keywords',
        'Create a project demo or portfolio link',
        'Review GitHub README files',
      ].filter(Boolean) as string[],
    },
    {
      day: 6,
      title: 'Mock Interview Questions',
      tasks: [
        'Practice 10 technical questions aloud',
        'Do 1 mock coding interview (timed)',
        'Prepare behavioral questions using STAR',
        hasSQL ? 'Practice explaining SQL optimization' : '',
        hasWeb ? 'Explain your web stack choices' : '',
        'Record yourself answering questions',
        'Review and improve your answers',
      ].filter(Boolean) as string[],
    },
    {
      day: 7,
      title: 'Revision + Weak Areas',
      tasks: [
        'Review all notes and key concepts',
        'Practice weak areas identified during the week',
        'Do 1 final mock aptitude test',
        'Prepare questions for the interviewer',
        'Rest and mentally prepare',
        'Organize documents and materials needed',
        'Plan your interview day logistics',
      ],
    },
  ];
}

export function generateQuestions(skills: ExtractedSkills): string[] {
  const questions: string[] = [];

  // DSA questions
  if (skills.coreCS.some((s: string) => ['DSA', 'Data Structures'].includes(s))) {
    questions.push(
      'How would you optimize search in a sorted array?',
      'Explain the difference between array and linked list. When would you use each?',
      'How do you detect a cycle in a linked list?',
      'What is the time complexity of binary search? Explain with an example.',
      'Compare quicksort and mergesort. When is one preferred over the other?'
    );
  }

  // OOP questions
  if (skills.coreCS.includes('OOP')) {
    questions.push(
      'Explain the four pillars of OOP with real-world examples.',
      'What is the difference between abstraction and encapsulation?',
      'Explain polymorphism: compile-time vs runtime with examples.',
      'Why is inheritance sometimes considered harmful?'
    );
  }

  // SQL questions
  if (skills.data.some((s: string) => ['SQL', 'MySQL', 'PostgreSQL'].includes(s))) {
    questions.push(
      'Explain indexing in databases and when it helps vs hurts performance.',
      'What is the difference between INNER JOIN and LEFT JOIN?',
      'How would you optimize a slow-running query?',
      'Explain database normalization and denormalization.',
      'What are ACID properties and why are they important?'
    );
  }

  // React questions
  if (skills.web.includes('React')) {
    questions.push(
      'Explain state management options in React. When would you use each?',
      'What are React hooks and how do they work?',
      'Explain the virtual DOM and how React uses it.',
      'What is the difference between useEffect and useLayoutEffect?',
      'How would you optimize React application performance?'
    );
  }

  // Web questions
  if (skills.web.includes('Node.js') || skills.web.includes('Express')) {
    questions.push(
      'Explain the event loop in Node.js.',
      'How would you handle errors in an Express application?',
      'What is middleware and how does it work in Express?',
      'Explain RESTful API design principles.'
    );
  }

  // Java questions
  if (skills.languages.includes('Java')) {
    questions.push(
      'Explain the Java Collections Framework hierarchy.',
      'What is the difference between ArrayList and LinkedList?',
      'Explain Java 8 streams and lambda expressions.',
      'What is the difference between HashMap and ConcurrentHashMap?'
    );
  }

  // Python questions
  if (skills.languages.includes('Python')) {
    questions.push(
      'Explain Python decorators with an example.',
      'What are list comprehensions and when should you use them?',
      'Explain the difference between deep copy and shallow copy.',
      'How does Python memory management work?'
    );
  }

  // Cloud/DevOps questions
  if (skills.cloudDevOps.includes('Docker')) {
    questions.push(
      'What is containerization and how does Docker work?',
      'Explain the difference between a container and a VM.',
      'How would you optimize a Docker image size?'
    );
  }

  if (skills.cloudDevOps.includes('AWS') || skills.cloudDevOps.includes('Azure') || skills.cloudDevOps.includes('GCP')) {
    questions.push(
      'Explain the difference between IaaS, PaaS, and SaaS.',
      'How would you design a scalable web application on the cloud?',
      'What is load balancing and why is it important?'
    );
  }

  // Testing questions
  if (skills.testing.length > 0) {
    questions.push(
      'What is the difference between unit testing and integration testing?',
      'Explain TDD (Test Driven Development) and its benefits.',
      'How would you test a React component?'
    );
  }

  // General questions if list is short
  if (questions.length < 10) {
    questions.push(
      'Tell me about yourself and your background.',
      'Why do you want to work for our company?',
      'What is your greatest strength and weakness?',
      'Describe a challenging project you worked on.',
      'Where do you see yourself in 5 years?',
      'Do you have any questions for us?'
    );
  }

  return questions.slice(0, 10);
}

export function createInitialConfidenceMap(skills: ExtractedSkills): SkillConfidenceMap {
  const map: SkillConfidenceMap = {};
  Object.values(skills).flat().forEach((skill: string) => {
    map[skill] = 'practice';
  });
  return map;
}

export function calculateAdjustedScore(
  baseScore: number,
  confidenceMap: SkillConfidenceMap
): number {
  let adjustment = 0;
  Object.values(confidenceMap).forEach(confidence => {
    if (confidence === 'know') adjustment += 2;
    else adjustment -= 2;
  });
  return Math.max(0, Math.min(100, baseScore + adjustment));
}

import { generateCompanyIntel, generateRoundMapping } from './companyIntel';
import { createAnalysisEntry, type RoundMappingItem, type ChecklistItem } from './schema';

// Helper to convert legacy round mapping to standardized format
function convertRoundMapping(rounds: Array<{round: number; title: string; description: string; whyItMatters: string; focusAreas: string[]}>): RoundMappingItem[] {
  return rounds.map(r => ({
    round: r.round,
    roundTitle: r.title,
    focusAreas: r.focusAreas,
    whyItMatters: r.whyItMatters
  }));
}

// Helper to convert legacy checklist to standardized format
function convertChecklist(checklist: RoundChecklist[]): ChecklistItem[] {
  return checklist.map(c => ({
    round: c.round,
    roundTitle: c.title,
    items: c.items
  }));
}

// Helper to convert legacy plan to standardized format
function convertPlan(plan: DayPlan[]): Array<{day: number; focus: string; tasks: string[]}> {
  return plan.map(p => ({
    day: p.day,
    focus: p.title,
    tasks: p.tasks
  }));
}

export function analyzeJD(company: string, role: string, jdText: string): AnalysisEntry {
  const extractedSkills = extractSkills(jdText);
  
  // Calculate baseScore once (never changes after this)
  const baseScore = calculateReadinessScore(extractedSkills, company, role, jdText.length);
  
  // Generate all analysis components
  const companyIntel = generateCompanyIntel(company, jdText);
  const rawRoundMapping = generateRoundMapping(companyIntel?.size || 'startup', extractedSkills);
  const rawPlan = generatePlan(extractedSkills);
  const rawChecklist = generateChecklist(extractedSkills);
  const questions = generateQuestions(extractedSkills);
  
  // Convert to standardized formats
  const roundMapping = convertRoundMapping(rawRoundMapping);
  const plan7Days = convertPlan(rawPlan);
  const checklist = convertChecklist(rawChecklist);
  
  // Create entry with standardized schema (baseScore is fixed, finalScore starts same as baseScore)
  return createAnalysisEntry(
    company,
    role,
    jdText,
    extractedSkills,
    roundMapping,
    checklist,
    plan7Days,
    questions,
    baseScore,
    companyIntel
  );
}
