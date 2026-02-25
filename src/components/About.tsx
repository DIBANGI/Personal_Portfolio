export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-500 mx-auto"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8 shadow-lg">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              I'm a passionate software developer with hands-on experience in machine learning, web development, and problem solving. Currently pursuing my BE in Computer Science and Engineering at Atria Institute of Technology with a CGPA of 9.46.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              My journey in tech has been marked by innovative projects ranging from AI-powered chatbots to assistive technologies for differently-abled individuals. I'm particularly interested in the intersection of machine learning and real-world applications.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I thrive in building scalable and user-centric solutions, whether working independently or collaborating with teams. My goal is to create technology that makes a meaningful impact on people's lives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-2">6+</div>
              <div className="text-gray-600">Projects</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-2">9.46</div>
              <div className="text-gray-600">CGPA</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-2">1</div>
              <div className="text-gray-600">Research Paper</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}