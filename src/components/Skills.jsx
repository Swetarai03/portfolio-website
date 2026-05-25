import {
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa"

import {
  SiMongodb,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si"

import { motion } from "framer-motion"

function Skills() {

  const skills = [
    {
      icon: <FaReact />,
      name: "React",
    },

    {
      icon: <FaNodeJs />,
      name: "Node.js",
    },

    {
      icon: <SiMongodb />,
      name: "MongoDB",
    },

    {
      icon: <SiJavascript />,
      name: "JavaScript",
    },

    {
      icon: <SiTailwindcss />,
      name: "Tailwind",
    },

    {
      icon: <FaGithub />,
      name: "GitHub",
    },
  ]

  return (
    <section id="skills" className="py-32 px-6">

      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-10 flex flex-col items-center justify-center hover:bg-white/10 hover:scale-105 transition"
            >

              <div className="text-5xl mb-4">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {skill.name}
              </h3>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills