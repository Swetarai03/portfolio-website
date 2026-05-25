function Navbar() {

  return (

    <nav className="w-full flex justify-between items-center px-8 py-6 fixed top-0 left-0 bg-white/5 backdrop-blur-xl border-b border-white/10 z-50">

      <h1 className="text-2xl font-bold">
        Sweta
      </h1>

      <ul className="hidden md:flex gap-8 text-gray-300">

        <a href="#home">
          <li className="hover:text-white transition">
            Home
          </li>
        </a>

        <a href="#about">
          <li className="hover:text-white transition">
            About
          </li>
        </a>

        <a href="#skills">
          <li className="hover:text-white transition">
            Skills
          </li>
        </a>

        <a href="#projects">
          <li className="hover:text-white transition">
            Projects
          </li>
        </a>

        <a href="#education">
           <li className="hover:text-purple-400 transition">
            Education
           </li>
        </a>

        <a href="#contact">
          <li className="hover:text-white transition">
            Contact
          </li>
        </a>

      </ul>

    </nav>
  )
}

export default Navbar