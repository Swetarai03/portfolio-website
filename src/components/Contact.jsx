import { FaGithub, FaLinkedin } from "react-icons/fa"

import { motion } from "framer-motion"

function Contact() {
  return (

    <section
      id="contact"
      className="py-32 px-6"
    >

      <div className="max-w-4xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-10"
        >
          Contact Me
        </motion.h2>

        <p className="text-gray-400 text-lg mb-10">
          Let’s build something amazing together.
        </p>

        <a href="mailto:rai.swetarai2002@gmail.com">

          <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition mb-12">
            Send Email
          </button>

        </a>

        <div className="flex justify-center gap-8 text-4xl">

          <a
            href="https://github.com/Swetarai03"
            target="_blank"
            className="hover:text-purple-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/swetarai03"
            target="_blank"
            className="hover:text-purple-400 transition"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact