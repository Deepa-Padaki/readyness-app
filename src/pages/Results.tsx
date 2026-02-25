import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { getLatestAnalysis, getAnalysisById, updateAnalysis } from '../utils/historyManager';
import { updateFinalScore } from '../utils/schema';
import type { AnalysisResult, ExtractedSkills, SkillConfidence } from '../utils/skillExtractor';
import CompanyIntelCard from '../components/CompanyIntel';
import RoundMappingTimeline from '../components/RoundMapping';
import { 
  ArrowLeft, 
  Building2, 
  Calendar, 
  CheckCircle2, 
  Circle,
  Target,
  Lightbulb,
  ListTodo,
  Clock,
  Copy,
  Download,
  Check,
  AlertCircle,
  Play
} from 'lucide-react';

const Results = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const result = getAnalysisById(id);
      if (result) {
        setAnalysis(result);
      } else {
        navigate('/history');
      }
    } else {
      const latest = getLatestAnalysis();
      if (latest) {
        setAnalysis(latest);
      } else {
        navigate('/analyze');
      }
    }
  }, [searchParams, navigate]);

  const handleSkillToggle = useCallback((skill: string) => {
    if (!analysis) return;
    
    const newConfidence: SkillConfidence = 
      analysis.skillConfidenceMap[skill] === 'know' ? 'practice' : 'know';
    
    const newConfidenceMap = {
      ...analysis.skillConfidenceMap,
      [skill]: newConfidence
    };
    
    // Use standardized updateFinalScore function (baseScore never changes, finalScore updates)
    const updatedAnalysis = updateFinalScore(analysis, newConfidenceMap) as AnalysisResult;
    
    setAnalysis(updatedAnalysis);
    updateAnalysis(updatedAnalysis);
  }, [analysis]);

  const getCategoryColor = (category: keyof ExtractedSkills, confidence?: SkillConfidence) => {
    if (confidence === 'know') {
      return 'bg-green-100 text-green-700 border-green-300';
    }
    const colors: Record<string, string> = {
      coreCS: 'bg-blue-100 text-blue-700 border-blue-300',
      languages: 'bg-green-100 text-green-700 border-green-300',
      web: 'bg-purple-100 text-purple-700 border-purple-300',
      data: 'bg-orange-100 text-orange-700 border-orange-300',
      cloudDevOps: 'bg-cyan-100 text-cyan-700 border-cyan-300',
      testing: 'bg-pink-100 text-pink-700 border-pink-300',
      other: 'bg-amber-100 text-amber-700 border-amber-300',
    };
    return colors[category] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const getCategoryLabel = (category: keyof ExtractedSkills) => {
    const labels: Record<string, string> = {
      coreCS: 'Core CS',
      languages: 'Languages',
      web: 'Web',
      data: 'Data',
      cloudDevOps: 'Cloud & DevOps',
      testing: 'Testing',
      other: 'General Skills',
    };
    return labels[category] || category;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const generatePlanText = () => {
    if (!analysis) return '';
    return analysis.plan7Days.map((day: {day: number; focus: string; tasks: string[]}) => 
      `Day ${day.day}: ${day.focus}\n${day.tasks.map((t: string) => `- ${t}`).join('\n')}`
    ).join('\n\n');
  };

  const generateChecklistText = () => {
    if (!analysis) return '';
    return analysis.checklist.map((round: {round: number; roundTitle: string; items: string[]}) => 
      `Round ${round.round}: ${round.roundTitle}\n${round.items.map((item: string) => `- ${item}`).join('\n')}`
    ).join('\n\n');
  };

  const generateQuestionsText = () => {
    if (!analysis) return '';
    return analysis.questions.map((q: string, i: number) => `${i + 1}. ${q}`).join('\n');
  };

  const generateFullText = () => {
    if (!analysis) return '';
    return `PLACEMENT READINESS ANALYSIS
=============================

Company: ${analysis.company || 'N/A'}
Role: ${analysis.role || 'N/A'}
Date: ${formatDate(analysis.createdAt)}
Readiness Score: ${analysis.finalScore}/100 (Base: ${analysis.baseScore})

SKILLS EXTRACTED
================
${Object.entries(analysis.extractedSkills).map(([cat, skills]) => {
  const skillsArray = skills as string[];
  return skillsArray.length > 0 ? `${getCategoryLabel(cat as keyof ExtractedSkills)}: ${skillsArray.join(', ')}` : '';
}).filter(Boolean).join('\n')}

7-DAY PREPARATION PLAN
======================
${generatePlanText()}

ROUND-WISE CHECKLIST
====================
${generateChecklistText()}

LIKELY INTERVIEW QUESTIONS
==========================
${generateQuestionsText()}
`;
  };

  const downloadTXT = () => {
    if (!analysis) return;
    const blob = new Blob([generateFullText()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `placement-analysis-${analysis.company || 'unknown'}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getWeakSkills = () => {
    if (!analysis) return [];
    return Object.entries(analysis.skillConfidenceMap)
      .filter(([_, confidence]) => confidence === 'practice')
      .map(([skill]) => skill)
      .slice(0, 3);
  };

  if (!analysis) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const weakSkills = getWeakSkills();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analysis Results</h2>
          <p className="text-gray-500 text-sm">Analyzed on {formatDate(analysis.createdAt)}</p>
        </div>
      </div>

      {/* Job Info & Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Job Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              Job Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Company</p>
                <p className="font-semibold text-gray-900">{analysis.company || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Role</p>
                <p className="font-semibold text-gray-900">{analysis.role || 'Not specified'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Readiness Score */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Readiness Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#e5e7eb"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="hsl(245, 58%, 51%)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(analysis.finalScore / 100) * 351.86} 351.86`}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-gray-900 transition-all duration-300">
                    {analysis.finalScore}
                  </span>
                  <span className="text-xs text-gray-500">/100</span>
                </div>
              </div>
            </div>
            <p className="text-center text-xs text-gray-500 mt-2">
              Base: {analysis.baseScore} | Final: {analysis.finalScore}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Company Intel */}
      <div className="mb-8">
        <CompanyIntelCard intel={analysis.companyIntel} />
      </div>

      {/* Round Mapping */}
      <div className="mb-8">
        <RoundMappingTimeline rounds={analysis.roundMapping} />
      </div>

      {/* Extracted Skills - Interactive */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-primary" />
            Key Skills Extracted
          </CardTitle>
          <CardDescription>
            Click each skill to toggle your confidence level. "I know this" (+2) or "Need practice" (-2)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(analysis.extractedSkills).map(([category, skills]) => {
              const skillsArray = skills as string[];
              return skillsArray.length > 0 && (
                <div key={category}>
                  <p className="text-sm font-medium text-gray-700 mb-2">{getCategoryLabel(category as keyof ExtractedSkills)}</p>
                  <div className="flex flex-wrap gap-2">
                    {skillsArray.map((skill: string, index: number) => {
                      const confidence = analysis.skillConfidenceMap[skill] || 'practice';
                      return (
                        <button
                          key={index}
                          onClick={() => handleSkillToggle(skill)}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-all duration-200 ${getCategoryColor(category as keyof ExtractedSkills, confidence)} ${
                            confidence === 'know' ? 'ring-2 ring-green-400 ring-offset-1' : ''
                          }`}
                          title={confidence === 'know' ? 'I know this (click to change)' : 'Need practice (click to change)'}
                        >
                          <span className="flex items-center gap-1.5">
                            {confidence === 'know' ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Circle className="w-3.5 h-3.5" />
                            )}
                            {skill}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Export Tools */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Copy className="w-5 h-5 text-primary" />
            Export Tools
          </CardTitle>
          <CardDescription>Copy sections or download full analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => copyToClipboard(generatePlanText(), 'plan')}
              className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary hover:bg-primary-100 rounded-lg transition-colors"
            >
              {copiedSection === 'plan' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy 7-Day Plan
            </button>
            <button
              onClick={() => copyToClipboard(generateChecklistText(), 'checklist')}
              className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary hover:bg-primary-100 rounded-lg transition-colors"
            >
              {copiedSection === 'checklist' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy Round Checklist
            </button>
            <button
              onClick={() => copyToClipboard(generateQuestionsText(), 'questions')}
              className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary hover:bg-primary-100 rounded-lg transition-colors"
            >
              {copiedSection === 'questions' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy 10 Questions
            </button>
            <button
              onClick={downloadTXT}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary-600 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              Download as TXT
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Preparation Checklist */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ListTodo className="w-5 h-5 text-primary" />
            Round-wise Preparation Checklist
          </CardTitle>
          <CardDescription>Structured preparation plan for each interview round</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {analysis.checklist.map((round: {round: number; roundTitle: string; items: string[]}) => (
              <div key={round.round} className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Round {round.round}: {round.roundTitle}
                </h4>
                <ul className="space-y-2">
                  {round.items.map((item: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <Circle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            7-Day Preparation Plan
          </CardTitle>
          <CardDescription>Day-by-day study schedule tailored to the job requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {analysis.plan7Days.map((day: {day: number; focus: string; tasks: string[]}) => (
              <div
                key={day.day}
                className="p-4 rounded-lg border border-gray-200 hover:border-primary-300 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-primary-100 text-primary text-xs font-bold flex items-center justify-center">
                    {day.day}
                  </span>
                  <h4 className="font-medium text-gray-900 text-sm">{day.focus}</h4>
                </div>
                <ul className="space-y-1">
                  {day.tasks.map((task: string, index: number) => (
                    <li key={index} className="text-xs text-gray-600 flex items-start gap-1">
                      <CheckCircle2 className="w-3 h-3 mt-0.5 flex-shrink-0 text-green-500" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Likely Interview Questions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Likely Interview Questions
          </CardTitle>
          <CardDescription>Questions based on detected skills from the job description</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {analysis.questions.map((question: string, index: number) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-gray-50 border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-gray-700">{question}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Next Box */}
      <Card className="bg-primary-50 border-primary-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <AlertCircle className="w-5 h-5" />
            Action Next
          </CardTitle>
        </CardHeader>
        <CardContent>
          {weakSkills.length > 0 ? (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Top 3 Skills to Focus On:</p>
                <div className="flex flex-wrap gap-2">
                  {weakSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-primary-200">
                <Play className="w-5 h-5 text-primary" />
                <p className="text-gray-700">
                  <span className="font-medium">Suggested next step:</span> Start Day 1 of your preparation plan now. Focus on strengthening your weak areas while maintaining your confident skills.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Check className="w-5 h-5 text-green-600" />
              <p className="text-gray-700">
                <span className="font-medium">Great job!</span> You have marked all skills as "I know this". Review your preparation plan and focus on mock interviews and practice questions.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Results;
