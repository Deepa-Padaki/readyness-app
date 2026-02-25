import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/Card";
import { BookOpen } from "lucide-react";

const ContinuePractice = () => {
  const currentProgress = 3;
  const totalProblems = 10;
  const progressPercentage = (currentProgress / totalProblems) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Practice</CardTitle>
        <CardDescription>Pick up where you left off</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-1">
              Dynamic Programming
            </h4>
            <p className="text-sm text-gray-500 mb-3">
              {currentProgress} of {totalProblems} problems completed
            </p>
            
            {/* Progress bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            
            <button className="w-full bg-primary hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
              Continue
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContinuePractice;
