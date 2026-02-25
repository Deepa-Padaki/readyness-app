const Resources = () => {
  const resources = [
    { title: 'Data Structures Guide', type: 'PDF', size: '2.5 MB' },
    { title: 'Algorithm Patterns', type: 'Video', duration: '45 min' },
    { title: 'Interview Questions Bank', type: 'PDF', size: '1.8 MB' },
    { title: 'Resume Templates', type: 'DOC', size: '500 KB' },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'PDF':
        return 'bg-red-100 text-red-700';
      case 'Video':
        return 'bg-purple-100 text-purple-700';
      case 'DOC':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Resources</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map((resource, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-200 cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                <p className="text-gray-500">
                  {resource.type === 'Video' ? resource.duration : resource.size}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(resource.type)}`}>
                {resource.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
