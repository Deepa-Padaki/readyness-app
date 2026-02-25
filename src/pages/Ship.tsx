import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { canShip, getCompletedCount } from '../utils/testChecklistManager';
import { 
  Lock, 
  Unlock, 
  Rocket, 
  ArrowLeft, 
  CheckCircle2,
  AlertTriangle,
  ExternalLink
} from 'lucide-react';

const Ship = () => {
  const navigate = useNavigate();
  const shipUnlocked = canShip();
  const completedCount = getCompletedCount();
  const totalTests = 10;

  // Redirect if not unlocked
  useEffect(() => {
    if (!shipUnlocked) {
      // Optional: Could auto-redirect, but showing locked state is better UX
    }
  }, [shipUnlocked]);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Ship Placement Readiness Platform</h2>
          <p className="text-gray-600">
            {shipUnlocked 
              ? 'All tests passed. Ready to deploy.' 
              : 'Complete all tests to unlock shipping.'}
          </p>
        </div>
      </div>

      {/* Lock Status Card */}
      <Card className={`mb-8 ${shipUnlocked ? 'border-green-400' : 'border-red-200'}`}>
        <CardContent className="p-8">
          <div className="flex flex-col items-center text-center">
            {shipUnlocked ? (
              <>
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Unlock className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-green-900 mb-2">
                  Ship Lock Open
                </h3>
                <p className="text-green-700 mb-6 max-w-md">
                  All {totalTests} tests have been completed and verified. 
                  The Placement Readiness Platform is ready for deployment.
                </p>
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{completedCount} / {totalTests} tests passed</span>
                </div>
              </>
            ) : (
              <>
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <Lock className="w-10 h-10 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-red-900 mb-2">
                  Ship Locked
                </h3>
                <p className="text-red-700 mb-6 max-w-md">
                  You must complete all {totalTests} tests in the Test Checklist before shipping.
                  This ensures the platform meets quality standards.
                </p>
                <div className="flex items-center gap-2 text-sm text-red-600 mb-6">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{completedCount} / {totalTests} tests completed</span>
                </div>
                <button
                  onClick={() => navigate('/prp/07-test')}
                  className="flex items-center gap-2 bg-primary hover:bg-primary-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
                >
                  Go to Test Checklist
                  <ExternalLink className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {shipUnlocked ? (
        /* Shipping Actions - Only shown when unlocked */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-primary" />
                Build for Production
              </CardTitle>
              <CardDescription>
                Generate optimized production build
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-900 rounded-lg p-4 mb-4">
                <code className="text-sm text-green-400">npm run build</code>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Creates an optimized production build in the dist/ folder.
              </p>
              <button
                onClick={() => {
                  // In a real app, this would trigger the build
                  alert('Build command: npm run build');
                }}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
              >
                <Rocket className="w-4 h-4" />
                Run Build
              </button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Pre-Ship Checklist
              </CardTitle>
              <CardDescription>
                Final verification steps
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>All tests passed ({completedCount}/{totalTests})</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-5 text-gray-300 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-500">Verify build output in dist/</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-5 text-gray-300 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-500">Test production build locally</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-5 text-gray-300 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-500">Deploy to hosting platform</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Locked Message */
        <Card className="bg-gray-50">
          <CardContent className="p-8 text-center">
            <p className="text-gray-500 mb-4">
              The shipping page is locked because the test checklist is incomplete.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm">
              <span className="text-gray-400">Current progress:</span>
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${(completedCount / totalTests) * 100}%` }}
                />
              </div>
              <span className="font-medium text-gray-700">{completedCount}/{totalTests}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Ship;
