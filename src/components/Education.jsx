import { motion } from "framer-motion"

function Education() {

  const education = [

    {
      degree: "Bachelor of Technology in Computer Science and Engineering",

      school: "VIT-AP University",

      year: "2022 - 2026",

      detail: "CGPA: 8.33",
    },

    {
      degree: "Higher Secondary (CBSE)",

      school: "Miles Bronson Residential School, Guwahati",

      detail: "Percentage: 85.4%",
    },

    {
      degree: "High School (CBSE)",

      school: "Hindustani Kendriya Vidyalaya, Guwahati",

      detail: "Percentage: 80.4%",
    },

  ]

  return (

    <section
      id="education"
      className="py-32 px-6"
    >

      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-20"
        >

          Education

        </motion.h2>

        <div className="space-y-10">

          {education.map((item, index) => (

            <motion.div
              key={index}

              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.6 }}

              viewport={{ once: true }}

              whileHover={{ scale: 1.02 }}

              className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition"
            >

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <div>

                  <h3 className="text-2xl font-bold mb-2">
                    {item.degree}
                  </h3>

                  <p className="text-purple-400 text-lg">
                    {item.school}
                  </p>

                </div>

                <div className="text-gray-400">

                  <p>{item.year}</p>

                  <p className="mt-2">
                    {item.detail}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Education