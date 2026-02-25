import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'NavAir',
      description: 'A smart indoor airport navigation platform to assist travelers in navigating complex terminals with AR integration.',
      technologies: ['React', 'TypeScript', 'PostgreSQL', 'Node.js', 'Express', 'AR', 'REST APIs'],
      github: '#',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Sign Language Detector',
      description: 'Real-time gesture recognition system for sign language detection using computer vision and machine learning.',
      technologies: ['Python', 'Flask', 'Machine Learning', 'Computer Vision'],
      github: '#',
      color: 'from-teal-500 to-emerald-500'
    },
    {
      title: 'Water Quality Prediction',
      description: 'Real-time water quality monitoring system with sensors and ML models. Selected at regional level in GDSC for innovation.',
      technologies: ['KNN', 'HTML', 'CSS', 'JavaScript', 'IoT Sensors'],
      github: '#',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      title: 'ESRGAN',
      description: 'Enhanced Super-Resolution GAN implementation for image super-resolution, reconstructing high-resolution outputs from low-resolution inputs.',
      technologies: ['Python', 'PyTorch', 'GANs', 'Computer Vision'],
      github: '#',
      color: 'from-violet-500 to-purple-500'
    },
    {
      title: 'Dyslexia Assistive Software',
      description: 'Assistive technology prototype for dyslexic individuals with text-to-speech and speech-to-text conversion. Won Beyonder\'s Hackathon.',
      technologies: ['Python', 'NLP', 'Speech Recognition', 'Text-to-Speech'],
      github: '#',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Customer Service Chatbot',
      description: 'AI-powered chatbot using LLaMA and FastAPI with RAG for information retrieval via ChromaDB and real-time WebSocket interaction.',
      technologies: ['LLaMA', 'FastAPI', 'RAG', 'ChromaDB', 'WebSockets', 'Python'],
      github: '#',
      color: 'from-pink-500 to-rose-500'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                  >
                    <Github className="w-4 h-4 mr-1" />
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}