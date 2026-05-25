import { motion } from "framer-motion"

function Projects() {

  const projects = [

    {
      title: "TrackFit",
      description:
        "A MERN stack fitness tracking application with JWT authentication, workout management, smart validation and responsive dashboard UI.",

      tech: "React • Node.js • MongoDB",

      github: "https://github.com/",
    },

    {
      title: "AI Aircraft Predictive Maintenance",

      description:
        "An end-to-end deep learning system predicting aircraft engine failures using NASA CMAPSS dataset with real-time monitoring dashboard.",

      tech: "Python • AI • Plotly Dash",

      github: "https://github.com/",
    },

    {
      title: "AI Emergency Response Assistant",

      description:
        "An AI-driven emergency response system using predictive routing, anomaly detection and ambulance availability forecasting.",

      tech: "AI • Analytics • Prediction",

      github: "https://github.com/",
    },

  ]

  return (
    <section id="projects" className="py-32 px-6">

      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -10 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={index}

              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5 }}

              viewport={{ once: true }}

              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition"
            >

              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7 mb-6">
                {project.description}
              </p>

              <p className="text-sm text-purple-400 mb-8">
                {project.tech}
              </p>

              <a
                href={project.github}
                target="_blank"
              >
                <button className="border border-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition">
                  GitHub
                </button>
              </a>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects