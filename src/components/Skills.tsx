import { Code, Globe, Database, Brain, Wrench, Monitor } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages & Programming',
      icon: Code,
      skills: ['Java', 'Python', 'C', 'C++', 'JavaScript'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Web & App Development',
      icon: Globe,
      skills: ['HTML', 'CSS', 'React', 'Node.js'],
      color: 'from-teal-500 to-teal-600'
    },
    {
      title: 'Data & Tools',
      icon: Database,
      skills: ['SQL', 'Git', 'ChromaDB', 'VS Code', 'Figma', 'UI/UX Design'],
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: ['Machine Learning', 'NLP', 'Computer Vision', 'RAG', 'Information Retrieval'],
      color: 'from-violet-500 to-violet-600'
    },
    {
      title: 'Frameworks & Libraries',
      icon: Wrench,
      skills: ['FastAPI', 'Flask', 'OpenCV', 'PyTorch', 'Pandas', 'NumPy', 'TensorFlow'],
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Operating Systems',
      icon: Monitor,
      skills: ['Windows', 'Linux'],
      color: 'from-slate-500 to-slate-600'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}