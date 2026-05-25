import { motion } from "framer-motion"

function About() {
  return (
    <section id="about" className="py-32 px-6">

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >

        <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center">
          About Me
        </h2>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-lg">

          <p className="text-gray-300 text-lg leading-9 text-center">
            I'm a passionate Full Stack Developer and AI enthusiast currently pursuing Computer Science Engineering at VIT-AP. I enjoy building scalable applications, intelligent systems, and modern user experiences using MERN stack and AI technologies. I love solving real-world problems through innovation, creativity, and impactful software solutions.
          </p>

        </div>

      </motion.div>

    </section>
  )
}

export default About