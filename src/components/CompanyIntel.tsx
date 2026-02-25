import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import type { CompanyIntel } from '../utils/companyIntel';
import { Building2, Briefcase, Users, Target, Info } from 'lucide-react';

interface CompanyIntelProps {
  intel: CompanyIntel | null;
}

const CompanyIntelCard = ({ intel }: CompanyIntelProps) => {
  if (!intel) {
    return (
      <Card className="bg-gray-50">
        <CardContent className="flex items-center gap-3 py-6">
          <Info className="w-5 h-5 text-gray-400" />
          <p className="text-gray-500">No company information provided. Add a company name to see intel.</p>
        </CardContent>
      </Card>
    );
  }

  const getSizeIcon = () => {
    switch (intel.size) {
      case 'enterprise':
        return <Building2 className="w-5 h-5" />;
      case 'mid':
        return <Briefcase className="w-5 h-5" />;
      case 'startup':
        return <Users className="w-5 h-5" />;
    }
  };

  const getSizeColor = () => {
    switch (intel.size) {
      case 'enterprise':
        return 'bg-blue-100 text-blue-700';
      case 'mid':
        return 'bg-purple-100 text-purple-700';
      case 'startup':
        return 'bg-green-100 text-green-700';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          Company Intel
        </CardTitle>
        <CardDescription>
          Heuristic analysis based on company name and job description
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Company Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Company Name */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Company</p>
            <p className="font-semibold text-gray-900">{intel.name}</p>
          </div>

          {/* Industry */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Industry</p>
            <p className="font-semibold text-gray-900">{intel.industry}</p>
          </div>

          {/* Size */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Size</p>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium ${getSizeColor()}`}>
              {getSizeIcon()}
              <span className="capitalize">{intel.size}</span>
            </div>
          </div>
        </div>

        {/* Size Label */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Users className="w-4 h-4" />
          <span>{intel.sizeLabel}</span>
        </div>

        {/* Hiring Focus */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-primary" />
            <p className="text-sm font-medium text-gray-700">Typical Hiring Focus</p>
          </div>
          <ul className="space-y-2">
            {intel.hiringFocus.map((focus, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span>{focus}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Demo Mode Note */}
        <div className="flex items-center gap-2 text-xs text-gray-400 pt-2 border-t border-gray-100">
          <Info className="w-3.5 h-3.5" />
          <span>Demo Mode: Company intel generated heuristically.</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default CompanyIntelCard;
