import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Rukunuddin</h1>
        <p className="text-lg text-gray-300 max-w-2xl">
          Software Engineering Student | IoT, Cybersecurity & Blockchain Enthusiast
        </p>
        <div className="mt-6 flex gap-4">
          <a
            href="https://github.com/Rukunuddin2k3"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2 bg-blue-600 rounded-xl hover:bg-blue-700"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2 bg-gray-700 rounded-xl hover:bg-gray-600"
          >
            LinkedIn
          </a>
          <a
            href="/resume.pdf"
            download
            className="px-6 py-2 bg-green-600 rounded-xl hover:bg-green-700"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-gray-300 leading-relaxed">
          I am currently pursuing a Bachelor of Engineering in Internet of Things,
          Cybersecurity, and Blockchain Technology at Brindavan College of Engineering.
          I have hands-on experience in building IoT-based safety and monitoring systems
          and a strong interest in emerging technologies and real-world problem solving.
        </p>
      </section>

      {/* Skills Section */}
      <section className="bg-gray-800 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "C",
              "C++",
              "Java",
              "Python",
              "SQL",
              "HTML",
              "CSS",
              "JavaScript",
              "MongoDB",
              "Git",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-gray-700 text-center py-2 rounded-xl"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-10">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800 rounded-2xl overflow-hidden">
            <img
              src="/gas-project.png"
              alt="Gas Leakage Detection"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Gas Leakage Detection System</h3>
              <p className="text-gray-300 mb-4">
                IoT-based safety system using gas sensors and Arduino to detect leaks and
                automatically shut off gas supply with buzzer and LED alerts.
              </p>
              <a
                href="https://github.com/Rukunuddin2k3"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
              >
                View on GitHub →
              </a>
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl overflow-hidden">
            <img
              src="/water-project.png"
              alt="Water Purification Detection"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Water Purification Detection System</h3>
              <p className="text-gray-300 mb-4">
                Real-time water quality monitoring system using sensors, Arduino, and LCD
                display to continuously check purification status.
              </p>
              <a
                href="https://github.com/Rukunuddin2k3"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
              >
                View on GitHub →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="bg-gray-800 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Education</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-bold">Bachelor of Engineering (IoT, Cybersecurity, Blockchain)</h3>
              <p className="text-gray-300">Brindavan College of Engineering (2022 – 2026)</p>
              <p className="text-gray-400">CGPA: 6.69</p>
            </div>
            <div>
              <h3 className="font-bold">Pre-University (PCMC)</h3>
              <p className="text-gray-300">Huda National Pre-University for Boys (2020 – 2022)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-semibold mb-6">Contact</h2>
        <p className="text-gray-300 mb-2">Email: rukunuddin8317@gmail.com</p>
        <p className="text-gray-300 mb-6">Phone: 8317424734</p>
        <a
          href="mailto:rukunuddin8317@gmail.com"
          className="px-8 py-3 bg-blue-600 rounded-2xl hover:bg-blue-700"
        >
          Get In Touch
        </a>
      </section>

      <footer className="text-center py-6 text-gray-500">
        © 2025 Rukunuddin. All rights reserved.
      </footer>
    </div>
  );
}
