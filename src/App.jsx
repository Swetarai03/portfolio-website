import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Education from "./components/Education"
import StarsBackground from "./components/StarsBackground"

function App() {

  return (

    <div className="bg-transparent text-white overflow-x-hidden relative">

      <StarsBackground />

      <StarsBackground />

<div className="relative z-10">

  <Navbar />

  <Hero />

  <div className="w-[80%] h-[1px] bg-white/10 mx-auto"></div>

  <About />

  <div className="w-[80%] h-[1px] bg-white/10 mx-auto"></div>

  <Skills />

  <div className="w-[80%] h-[1px] bg-white/10 mx-auto"></div>

  <Projects />

  <div className="w-[80%] h-[1px] bg-white/10 mx-auto"></div>

  <Education />

  <div className="w-[80%] h-[1px] bg-white/10 mx-auto"></div>

  <Contact />

</div>

    </div>

  )
}

export default App