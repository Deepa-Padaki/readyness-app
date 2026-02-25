import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { 
  getTestChecklist, 
  toggleTestItem, 
  resetTestChecklist, 
  getCompletedCount,
  isChecklistComplete,
  type TestChecklist as TestChecklistType
} from '../utils/testChecklistManager';
import { 
  CheckCircle2, 
  Circle, 
  HelpCircle, 
  RotateCcw, 
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  ClipboardCheck,
  Home
} from 'lucide-react';

const TestChecklist = () => {
  const navigate = useNavigate();
  const [checklist, setChecklist] = useState<TestChecklistType | null>(null);
  const [expandedHints, setExpandedHints] = useState<Set<string>>(new Set());

  useEffect(() => {
    setChecklist(getTestChecklist());
  }, []);

  const handleToggle = (itemId: string) => {
    const updated = toggleTestItem(itemId);
    setChecklist(updated);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the checklist? All progress will be lost.')) {
      const reset = resetTestChecklist();
      setChecklist(reset);
    }
  };

  const toggleHint = (itemId: string) => {
    const newExpanded = new Set(expandedHints);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedHints(newExpanded);
  };

  if (!checklist) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const completedCount = getCompletedCount();
  const totalCount = checklist.items.length;
  const isComplete = isChecklistComplete();
  const progressPercent = (completedCount / totalCount) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              to="/" 
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Home</span>
            </Link>
            <span className="text-gray-300">|</span>
            <span className="text-gray-900 font-semibold">Test Checklist</span>
          </div>
          <Link 
            to="/prp/08-ship" 
            className="flex items-center gap-2 text-primary hover:text-primary-600 font-medium transition-colors"
          >
            Ship Page
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Pre-Ship Test Checklist</h2>
        <p className="text-gray-600">
          Complete all tests before shipping the Placement Readiness Platform.
        </p>
      </div>

      {/* Summary Card */}
      <Card className={`mb-6 ${isComplete ? 'border-green-400 bg-green-50' : 'border-amber-200'}`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {isComplete ? (
                <CheckCircle className="w-8 h-8 text-green-600" />
              ) : (
                <AlertTriangle className="w-8 h-8 text-amber-500" />
              )}
              <div>
                <p className="text-sm text-gray-500">Tests Passed</p>
                <p className="text-2xl font-bold text-gray-900">
                  {completedCount} / {totalCount}
                </p>
              </div>
            </div>
            <div className="text-right">
              {isComplete ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Ready to Ship
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
                  <AlertTriangle className="w-4 h-4" />
                  Fix issues before shipping
                </span>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div 
              className={`h-2.5 rounded-full transition-all duration-500 ${
                isComplete ? 'bg-green-500' : 'bg-amber-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset checklist
            </button>
            {isComplete && (
              <button
                onClick={() => navigate('/prp/08-ship')}
                className="ml-auto flex items-center gap-2 bg-primary hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Proceed to Ship
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Test Items */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-primary" />
            Test Items
          </CardTitle>
          <CardDescription>
            Check each item after verifying it works correctly
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {checklist.items.map((item, index) => (
              <div 
                key={item.id}
                className={`p-4 rounded-lg border transition-all ${
                  item.checked 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleToggle(item.id)}
                    className={`flex-shrink-0 mt-0.5 transition-colors ${
                      item.checked ? 'text-green-600' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {item.checked ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className={`font-medium ${item.checked ? 'text-green-900' : 'text-gray-900'}`}>
                        {index + 1}. {item.label}
                      </span>
                      <button
                        onClick={() => toggleHint(item.id)}
                        className="flex-shrink-0 text-gray-400 hover:text-primary transition-colors"
                        title="Show testing hint"
                      >
                        <HelpCircle className="w-4 h-4" />
                      </button>
                    </div>
                    {expandedHints.has(item.id) && (
                      <div className="mt-2 p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
                        <span className="font-medium">How to test:</span> {item.hint}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Navigation Hint */}
      {!isComplete && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center">
          <p className="text-sm text-gray-600">
            Complete all {totalCount} tests to unlock the Ship page.
          </p>
        </div>
      )}
      </main>
    </div>
  );
};

export default TestChecklist;
