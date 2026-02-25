const Assessments = () => {
  const assessments = [
    { title: 'Technical Screening', duration: '45 min', difficulty: 'Medium' },
    { title: 'Coding Challenge', duration: '90 min', difficulty: 'Hard' },
    { title: 'System Design', duration: '60 min', difficulty: 'Hard' },
    { title: 'Behavioral Interview', duration: '30 min', difficulty: 'Easy' },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Assessments</h2>
      
      <div className="space-y-4">
        {assessments.map((assessment, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 flex items-center justify-between hover:border-primary-300 transition-all duration-200"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{assessment.title}</h3>
              <p className="text-gray-500">Duration: {assessment.duration}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(assessment.difficulty)}`}>
              {assessment.difficulty}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assessments;
