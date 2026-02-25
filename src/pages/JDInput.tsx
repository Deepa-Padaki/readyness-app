import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { analyzeJD } from '../utils/skillExtractor';
import { saveAnalysis } from '../utils/historyManager';
import { FileText, Building2, Briefcase, Sparkles, AlertTriangle } from 'lucide-react';

const JDInput = () => {
  const navigate = useNavigate();
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jdText, setJdText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!jdText.trim()) return;

    setIsAnalyzing(true);
    
    // Simulate brief processing delay for UX
    setTimeout(() => {
      const result = analyzeJD(company, role, jdText);
      saveAnalysis(result);
      setIsAnalyzing(false);
      navigate('/results');
    }, 800);
  };

  const isValid = jdText.trim().length >= 200;
  const isTooShort = jdText.trim().length > 0 && jdText.trim().length < 200;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Job Description Analyzer</h2>
        <p className="text-gray-600">
          Paste a job description to get personalized preparation plan, skill analysis, and interview readiness score.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Enter Job Details
          </CardTitle>
          <CardDescription>
            Fill in the company details and paste the job description for analysis.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Company Input */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Building2 className="w-4 h-4" />
              Company Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Google, Microsoft, Amazon"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            />
          </div>

          {/* Role Input */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Briefcase className="w-4 h-4" />
              Job Role
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g., Software Engineer, Full Stack Developer"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            />
          </div>

          {/* JD Text Area */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <FileText className="w-4 h-4" />
              Job Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste the complete job description here... Include requirements, skills, responsibilities, and qualifications."
              rows={12}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none ${
                isTooShort ? 'border-amber-400 bg-amber-50' : 'border-gray-300'
              }`}
            />
            <div className="flex items-center justify-between mt-2">
              <p className="text-sm text-gray-500">
                {jdText.length} characters {jdText.length < 200 && '(minimum 200 characters recommended)'}
              </p>
              {isTooShort && (
                <p className="text-sm text-amber-600 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" />
                  JD is too short for deep analysis
                </p>
              )}
            </div>
            {isTooShort && (
              <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-700">
                  <span className="font-medium">Tip:</span> This JD is too short to analyze deeply. Paste the full job description including requirements, responsibilities, and qualifications for better output.
                </p>
              </div>
            )}
          </div>

          {/* Sample JD Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setCompany('TechCorp');
                setRole('Full Stack Developer');
                setJdText(`We are looking for a Full Stack Developer with strong skills in React, Node.js, and SQL. 

Requirements:
- 2+ years of experience with JavaScript, TypeScript
- Strong understanding of DSA and OOP principles
- Experience with React, Next.js, and modern frontend frameworks
- Backend development with Node.js, Express, REST APIs
- Database knowledge: PostgreSQL, MongoDB, Redis
- Familiarity with AWS, Docker, and CI/CD pipelines
- Testing experience with Jest, Cypress
- Good communication skills and team collaboration

Responsibilities:
- Develop and maintain web applications
- Write clean, scalable code
- Collaborate with cross-functional teams
- Participate in code reviews and technical discussions`);
              }}
              className="text-sm text-primary hover:text-primary-600 font-medium"
            >
              Load Sample JD
            </button>
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!isValid || isAnalyzing}
            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200"
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze Job Description
              </>
            )}
          </button>
        </CardContent>
      </Card>
    </div>
  );
};

export default JDInput;
