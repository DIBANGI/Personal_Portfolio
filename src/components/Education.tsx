import { GraduationCap, BookOpen } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'BE in Computer Science and Engineering',
      institution: 'Atria Institute of Technology',
      duration: '2022 - 2026',
      cgpa: '9.46',
      coursework: [
        'Object Oriented Programming',
        'Databases',
        'Discrete Mathematics',
        'Data Structures and Algorithms',
        'Operating Systems',
        'Computer Networks',
        'Machine Learning',
        'Artificial Intelligence',
        'AWS Cloud'
      ]
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'Kendriya Vidyalaya Hebbal',
      duration: '2022',
      highlight: 'Recipient of Prime Minister\'s Scholarship Scheme'
    }
  ];

  const certifications = [
    {
      name: 'Data Structures and Algorithms using Python',
      provider: 'NPTEL',
      icon: '🏆',
      link: 'https://drive.google.com/file/d/18XHF7twb0G-JI4GFu32myYnW6BwiBu__/view'
    },
    {
      name: 'Design and Analysis of Algorithms',
      provider: 'NPTEL',
      icon: '🏆',
      link: 'https://drive.google.com/file/d/1D_yTXIWirk4Vs26vhM2jUphj6bfwtZdi/view'
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8 mb-16">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center flex-shrink-0 mr-4">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{edu.degree}</h3>
                  <p className="text-blue-600 font-semibold mb-2">{edu.institution}</p>
                  <p className="text-gray-600 mb-3">{edu.duration}</p>

                  {edu.cgpa && (
                    <div className="inline-block px-4 py-2 bg-white rounded-lg shadow mb-4">
                      <span className="text-gray-700 font-medium">CGPA: </span>
                      <span className="text-blue-600 font-bold text-lg">{edu.cgpa}</span>
                    </div>
                  )}

                  {edu.highlight && (
                    <div className="inline-block px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg mb-4">
                      <span className="text-yellow-800 font-medium">{edu.highlight}</span>
                    </div>
                  )}

                  {edu.coursework && (
                    <div className="mt-4">
                      <p className="text-gray-700 font-semibold mb-2">Relevant Coursework:</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course, courseIndex) => (
                          <span
                            key={courseIndex}
                            className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
              >
                <div className="flex items-start justify-between flex-1">
                  <div className="flex items-start">
                    <div className="text-3xl mr-4">{cert.icon}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{cert.name}</h4>
                      <p className="text-blue-600 font-medium">{cert.provider}</p>
                    </div>
                  </div>
                </div>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-blue-600 font-medium hover:text-blue-800 transition-colors"
                  >
                    View Certificate →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}