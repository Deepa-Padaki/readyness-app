import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import type { RoundMappingItem } from '../utils/schema';
import { GitBranch, CheckCircle2, HelpCircle } from 'lucide-react';

interface RoundMappingProps {
  rounds: RoundMappingItem[];
}

const RoundMappingTimeline = ({ rounds }: RoundMappingProps) => {
  if (rounds.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-primary" />
          Interview Round Mapping
        </CardTitle>
        <CardDescription>
          Dynamic round structure based on company size and detected skills
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gray-200" />

          {/* Rounds */}
          <div className="space-y-6">
            {rounds.map((round, index) => (
              <div key={round.round} className="relative flex gap-4">
                {/* Timeline Node */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg shadow-md">
                    {round.round}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:border-primary-200 transition-colors">
                    {/* Round Header */}
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">
                        Round {round.round}: {round.roundTitle || round.title}
                      </h4>
                      <span className="text-xs text-gray-400">
                        Step {index + 1} of {rounds.length}
                      </span>
                    </div>

                    {/* Description */}
                    {round.description && (
                      <p className="text-sm text-gray-600 mb-3">
                        {round.description}
                      </p>
                    )}

                    {/* Why It Matters */}
                    <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg mb-3">
                      <HelpCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-medium text-blue-700 mb-0.5">Why this round matters</p>
                        <p className="text-sm text-blue-600">{round.whyItMatters}</p>
                      </div>
                    </div>

                    {/* Focus Areas */}
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">Focus Areas:</p>
                      <div className="flex flex-wrap gap-2">
                        {round.focusAreas.map((area, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-200 rounded-md text-xs text-gray-600"
                          >
                            <CheckCircle2 className="w-3 h-3 text-green-500" />
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RoundMappingTimeline;
