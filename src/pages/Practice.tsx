const Practice = () => {
  const categories = [
    { name: 'Arrays & Strings', count: 25 },
    { name: 'Linked Lists', count: 15 },
    { name: 'Trees & Graphs', count: 20 },
    { name: 'Dynamic Programming', count: 18 },
    { name: 'Sorting & Searching', count: 12 },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Practice Problems</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-200 cursor-pointer"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
            <p className="text-gray-500">{category.count} problems</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Practice;
