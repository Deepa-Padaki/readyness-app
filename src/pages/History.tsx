import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/Card';
import { getHistory, deleteAnalysis, hasCorruptionDetected, clearCorruptionFlag } from '../utils/historyManager';
import type { AnalysisResult } from '../utils/skillExtractor';
import { 
  Building2, 
  Briefcase, 
  Calendar, 
  Target, 
  Trash2, 
  ExternalLink,
  FileText,
  History as HistoryIcon,
  AlertTriangle,
  X
} from 'lucide-react';

const History = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [showCorruptionWarning, setShowCorruptionWarning] = useState(false);

  useEffect(() => {
    setHistory(getHistory());
    // Check for corruption on load
    if (hasCorruptionDetected()) {
      setShowCorruptionWarning(true);
      clearCorruptionFlag();
    }
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteAnalysis(id);
    setHistory(getHistory());
  };

  const handleView = (id: string) => {
    navigate(`/results?id=${id}`);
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  if (history.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Analysis History</h2>
          <p className="text-gray-600">View your past job description analyses.</p>
        </div>

        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <HistoryIcon className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No History Yet</h3>
            <p className="text-gray-500 text-center max-w-md mb-6">
              You haven't analyzed any job descriptions yet. Start by analyzing a JD to see your preparation plan.
            </p>
            <button
              onClick={() => navigate('/analyze')}
              className="bg-primary hover:bg-primary-600 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Analyze a Job Description
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Analysis History</h2>
        <p className="text-gray-600">
          {history.length} {history.length === 1 ? 'analysis' : 'analyses'} saved
        </p>
      </div>

      {/* Corruption Warning */}
      {showCorruptionWarning && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-amber-800">
              One saved entry couldn't be loaded due to data corruption. Create a new analysis to continue.
            </p>
          </div>
          <button
            onClick={() => setShowCorruptionWarning(false)}
            className="p-1 hover:bg-amber-100 rounded transition-colors"
          >
            <X className="w-4 h-4 text-amber-600" />
          </button>
        </div>
      )}

      <div className="space-y-4">
        {history.map((item) => (
          <Card
            key={item.id}
            className="cursor-pointer hover:border-primary-300 transition-all"
            onClick={() => handleView(item.id)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    {/* Company */}
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      <span className="font-semibold text-gray-900">
                        {item.company || 'Unknown Company'}
                      </span>
                    </div>

                    {/* Role */}
                    {item.role && (
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{item.role}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    {/* Date */}
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(item.createdAt)}
                    </div>

                    {/* Skills Count */}
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      {Object.values(item.extractedSkills).flat().length} skills detected
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Score */}
                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${getScoreColor(item.finalScore)}`}>
                    <Target className="w-4 h-4" />
                    <span className="font-semibold">{item.finalScore}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleView(item.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <ExternalLink className="w-4 h-4 text-gray-500" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(item.id, e)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default History;
