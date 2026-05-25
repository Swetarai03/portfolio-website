import { motion } from "framer-motion"

import Resume from "../assets/resume.pdf"
import Sweta from "../assets/sweta.jpg"

function Hero() {

  return (

    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >

      {/* Animated Background Orbs */}

<motion.div
  animate={{
    x: [0, 100, 0],
    y: [0, -50, 0],
  }}
  transition={{
    duration: 12,
    repeat: Infinity,
  }}
  className="absolute top-10 left-10 w-[350px] h-[350px] bg-purple-500 rounded-full blur-[140px] opacity-20"
/>

<motion.div
  animate={{
    x: [0, -80, 0],
    y: [0, 80, 0],
  }}
  transition={{
    duration: 15,
    repeat: Infinity,
  }}
  className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-blue-500 rounded-full blur-[140px] opacity-20"
/>

<motion.div
  animate={{
    x: [0, 50, 0],
    y: [0, 100, 0],
  }}
  transition={{
    duration: 18,
    repeat: Infinity,
  }}
  className="absolute top-[40%] left-[40%] w-[250px] h-[250px] bg-pink-500 rounded-full blur-[120px] opacity-10"
/>
      {/* Hero Content */}

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="text-purple-400 text-lg mb-4">
            Full Stack Developer • AI Enthusiast
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 bg-gradient-to-r from-white via-purple-300 to-blue-400 bg-clip-text text-transparent">

            Sweta Rai

          </h1>

          <p className="text-gray-400 text-lg leading-8 mb-10 max-w-xl">

            Final-year CSE student specializing in MERN stack and AI-powered applications, passionate about building scalable and impactful software solutions.

          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-6">

            <a
              href={Resume}
              download
            >
              <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 shadow-[0_0_25px_rgba(168,85,247,0.4)] transition">

                Download Resume

              </button>
            </a>

            <a href="#contact">

              <button className="border border-white/20 bg-white/5 backdrop-blur-lg px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition">

                Contact Me

              </button>

            </a>

          </div>


        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <div className="relative">

            {/* Glow */}

            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 rounded-full blur-[100px] opacity-40 animate-pulse"></div>

            {/* Image */}

            <img
              src={Sweta}
              alt="Sweta"
              className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] object-cover rounded-full border border-white/10 shadow-2xl"
            />

          </div>

        </motion.div>

      </div>

    </section>
  )
}

export default Hero