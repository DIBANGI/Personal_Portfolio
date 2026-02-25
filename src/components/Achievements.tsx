import { Award, Trophy, Star, FileText } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: 'Prime Minister\'s Scholarship Scheme',
      description: 'Recipient of the prestigious Prime Minister\'s Scholarship Scheme for academic excellence',
      icon: Award,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'The Beyonder\'s Hackathon',
      description: 'Secured second position for innovative Dyslexia Assistive Software',
      icon: Trophy,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'GDSC Solution Challenge',
      description: 'Successfully completed GDSC Solution Challenge Task. Water Quality project selected at regional level',
      icon: Star,
      color: 'from-teal-500 to-emerald-500'
    },
    {
      title: 'Research Publication',
      description: 'Published research paper on "Exploring dual approaches for image super-resolution: ESRGAN and PSNR-oriented models" (Indexed by SCOPUS)',
      icon: FileText,
      color: 'from-violet-500 to-purple-500'
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Achievements & Recognition</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{achievement.title}</h3>
                <p className="text-gray-600 leading-relaxed">{achievement.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}