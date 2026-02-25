import type { ExtractedSkills } from './skillExtractor';

export type CompanySize = 'startup' | 'mid' | 'enterprise';

export interface CompanyIntel {
  name: string;
  industry: string;
  size: CompanySize;
  sizeLabel: string;
  hiringFocus: string[];
}

export interface RoundMapping {
  round: number;
  title: string;
  description: string;
  whyItMatters: string;
  focusAreas: string[];
}

// Known enterprise companies
const ENTERPRISE_COMPANIES = [
  'amazon', 'microsoft', 'google', 'apple', 'meta', 'facebook',
  'infosys', 'tcs', 'wipro', 'cognizant', 'accenture', 'ibm',
  'oracle', 'sap', 'salesforce', 'adobe', 'intel', 'nvidia',
  'qualcomm', 'cisco', 'dell', 'hp', 'hcl', 'tech mahindra',
  'capgemini', 'deloitte', 'ey', 'kpmg', 'pwc', 'jpmorgan',
  'goldman sachs', 'morgan stanley', 'wells fargo', 'bank of america',
  'citibank', 'hsbc', 'barclays', 'deutsche bank'
];

// Known mid-size companies
const MIDSIZE_COMPANIES = [
  'zoho', 'freshworks', 'postman', 'razorpay', 'zerodha',
  'swiggy', 'zomato', 'ola', 'uber india', 'flipkart',
  'phonepe', 'paytm', 'cred', 'groww', 'unacademy',
  'byjus', 'vedantu', 'meesho', 'nykaa', 'myntra'
];

// Industry keywords
const INDUSTRY_KEYWORDS: Record<string, string[]> = {
  'Banking & Finance': ['bank', 'finance', 'fintech', 'payment', 'trading', 'investment', 'insurance'],
  'Healthcare': ['health', 'medical', 'pharma', 'biotech', 'hospital', 'clinic'],
  'E-commerce': ['ecommerce', 'retail', 'shopping', 'marketplace', 'delivery'],
  'EdTech': ['education', 'learning', 'teaching', 'course', 'training', 'edtech'],
  'SaaS': ['saas', 'software', 'cloud', 'platform', 'service'],
  'Gaming': ['game', 'gaming', 'esports', 'entertainment'],
  'Automotive': ['auto', 'car', 'vehicle', 'transport', 'mobility'],
  'Technology Services': ['tech', 'software', 'it services', 'consulting']
};

export function detectCompanySize(companyName: string): CompanySize {
  const normalizedName = companyName.toLowerCase().trim();
  
  if (ENTERPRISE_COMPANIES.some(c => normalizedName.includes(c))) {
    return 'enterprise';
  }
  
  if (MIDSIZE_COMPANIES.some(c => normalizedName.includes(c))) {
    return 'mid';
  }
  
  // Default to startup for unknown companies
  return 'startup';
}

export function detectIndustry(companyName: string, jdText: string): string {
  const text = (companyName + ' ' + jdText).toLowerCase();
  
  for (const [industry, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    if (keywords.some(keyword => text.includes(keyword))) {
      return industry;
    }
  }
  
  return 'Technology Services';
}

export function getSizeLabel(size: CompanySize): string {
  switch (size) {
    case 'startup':
      return 'Startup (<200 employees)';
    case 'mid':
      return 'Mid-size (200–2000 employees)';
    case 'enterprise':
      return 'Enterprise (2000+ employees)';
    default:
      return 'Unknown';
  }
}

export function getHiringFocus(size: CompanySize): string[] {
  switch (size) {
    case 'enterprise':
      return [
        'Strong emphasis on DSA and core CS fundamentals',
        'Structured interview process with multiple rounds',
        'Focus on scalability and system design knowledge',
        'Behavioral and leadership competencies',
        'Standardized coding assessments'
      ];
    case 'mid':
      return [
        'Balanced focus on DSA and practical problem solving',
        'Product sense and user-centric thinking',
        'Ability to work in fast-paced environments',
        'Full-stack or specialized depth depending on role',
        'Collaboration and cross-functional skills'
      ];
    case 'startup':
      return [
        'Practical problem-solving over theoretical knowledge',
        'Depth in specific tech stack (React, Node, etc.)',
        'Ability to wear multiple hats and adapt quickly',
        'Ownership mindset and end-to-end delivery',
        'Culture fit and entrepreneurial spirit'
      ];
    default:
      return ['General software engineering skills'];
  }
}

export function generateCompanyIntel(companyName: string, jdText: string): CompanyIntel | null {
  if (!companyName.trim()) {
    return null;
  }
  
  const size = detectCompanySize(companyName);
  const industry = detectIndustry(companyName, jdText);
  
  return {
    name: companyName,
    industry,
    size,
    sizeLabel: getSizeLabel(size),
    hiringFocus: getHiringFocus(size)
  };
}

export function generateRoundMapping(
  companySize: CompanySize,
  skills: ExtractedSkills
): RoundMapping[] {
  const hasDSA = skills.coreCS.some(s => 
    ['DSA', 'Data Structures', 'Algorithms'].includes(s)
  );
  const hasWeb = skills.web.length > 0;
  const hasSystemDesign = skills.coreCS.includes('System Design') || 
    skills.web.some(s => ['React', 'Node.js'].includes(s));
  
  switch (companySize) {
    case 'enterprise':
      return [
        {
          round: 1,
          title: 'Online Assessment',
          description: 'Aptitude + DSA coding problems on HackerRank or similar platform',
          whyItMatters: 'Filters candidates based on fundamental problem-solving abilities before investing interviewer time.',
          focusAreas: [
            'Quantitative aptitude',
            hasDSA ? '2-3 DSA problems (arrays, strings, trees)' : 'Basic coding logic',
            'Time management (1 hour typically)'
          ]
        },
        {
          round: 2,
          title: 'Technical Round 1',
          description: 'Deep dive into DSA and core computer science concepts',
          whyItMatters: 'Enterprise systems require strong algorithmic thinking for scalability and performance.',
          focusAreas: [
            hasDSA ? 'Complex DSA problems' : 'Basic programming concepts',
            'Time/space complexity analysis',
            'OOP principles and design patterns',
            'Database queries and optimization'
          ]
        },
        {
          round: 3,
          title: 'Technical Round 2',
          description: 'Projects, system design, and tech stack discussion',
          whyItMatters: 'Evaluates your ability to design and build production-ready systems at scale.',
          focusAreas: [
            'Project deep-dive with architecture discussion',
            hasSystemDesign ? 'System design (LLD/HLD)' : 'Module design discussion',
            hasWeb ? 'Web technologies and frameworks' : 'Core language expertise',
            'Code review and best practices'
          ]
        },
        {
          round: 4,
          title: 'Managerial / HR Round',
          description: 'Behavioral questions, culture fit, and compensation discussion',
          whyItMatters: 'Ensures alignment with company values and long-term career goals.',
          focusAreas: [
            'STAR method behavioral questions',
            'Why this company and role?',
            'Career aspirations and growth',
            'Salary expectations and negotiation'
          ]
        }
      ];
      
    case 'mid':
      return [
        {
          round: 1,
          title: 'Coding + Aptitude',
          description: 'Mixed assessment with practical coding and logical reasoning',
          whyItMatters: 'Mid-size companies need candidates who can code efficiently and think logically.',
          focusAreas: [
            'Practical coding problems',
            'Logical reasoning and puzzles',
            'Basic domain knowledge'
          ]
        },
        {
          round: 2,
          title: 'Technical Interview',
          description: 'DSA, projects, and problem-solving approach',
          whyItMatters: 'Assesses both theoretical knowledge and practical application ability.',
          focusAreas: [
            hasDSA ? 'Moderate DSA problems' : 'Coding exercises',
            'Project discussion with focus on impact',
            'Stack-specific questions',
            'Debugging and code optimization'
          ]
        },
        {
          round: 3,
          title: 'System Design / Architecture',
          description: 'Design discussion or take-home assignment review',
          whyItMatters: 'Mid-size companies value engineers who can architect scalable solutions.',
          focusAreas: [
            hasSystemDesign ? 'Design scalable feature/component' : 'Module architecture',
            'Technology choices and trade-offs',
            'API design and database schema',
            'Scalability considerations'
          ]
        },
        {
          round: 4,
          title: 'Culture & Values Fit',
          description: 'Team fit, product sense, and behavioral assessment',
          whyItMatters: 'Cultural alignment is crucial in smaller, tight-knit teams.',
          focusAreas: [
            'Product thinking and user empathy',
            'Collaboration examples',
            'Adaptability and learning mindset',
            'Questions about the product/company'
          ]
        }
      ];
      
    case 'startup':
      return [
        {
          round: 1,
          title: 'Practical Coding',
          description: 'Live coding or take-home assignment solving real problems',
          whyItMatters: 'Startups need engineers who can deliver working code quickly and pragmatically.',
          focusAreas: [
            'Practical problem solving',
            hasWeb ? 'Build small feature/component' : 'Core language proficiency',
            'Code quality and readability',
            'Time-boxed implementation'
          ]
        },
        {
          round: 2,
          title: 'Technical Deep Dive',
          description: 'Stack expertise, past projects, and architecture discussion',
          whyItMatters: 'Startups need depth in specific technologies they use day-to-day.',
          focusAreas: [
            'Deep dive into your tech stack',
            'Past project challenges and solutions',
            'Quick prototyping abilities',
            'Learning agility and resourcefulness'
          ]
        },
        {
          round: 3,
          title: 'Founder / Team Fit',
          description: 'Culture fit, ownership mindset, and entrepreneurial spirit',
          whyItMatters: 'Early-stage startups need team members who act like owners, not employees.',
          focusAreas: [
            'Why startup? Why now?',
            'Examples of taking initiative',
            'Willingness to wear multiple hats',
            'Alignment with company mission'
          ]
        }
      ];
      
    default:
      return [];
  }
}
