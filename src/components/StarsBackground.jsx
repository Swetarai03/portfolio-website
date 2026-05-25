import { useCallback } from "react"

import Particles from "react-tsparticles"

import { loadSlim } from "tsparticles-slim"

function StarsBackground() {

  const particlesInit = useCallback(async (engine) => {

    await loadSlim(engine)

  }, [])

  return (

    <Particles

      id="tsparticles"

      init={particlesInit}

      options={{

        fullScreen: false,

        background: {
          color: {
            value: "transparent",
          },
        },

        fpsLimit: 120,

        particles: {

          number: {
            value: 120,
            density: {
              enable: true,
              area: 1000,
            },
          },

          color: {
            value: [
              "#ffffff",
              "#60a5fa",
              "#a855f7",
            ],
          },

          shape: {
            type: [
              "circle",
              "square",
            ],
          },

          opacity: {
            value: 0.7,
            random: true,
          },

          size: {
            value: { min: 1, max: 4 },
            random: true,
          },

          move: {
            enable: true,
            speed: 0.6,
            direction: "none",
            random: true,
            straight: false,
            outModes: {
              default: "out",
            },
          },

          glow: {
            enable: true,
            color: "#60a5fa",
            radius: 10,
          },

        },

        interactivity: {

          events: {

            onHover: {
              enable: true,
              mode: "repulse",
            },

            resize: true,

          },

          modes: {

            repulse: {
              distance: 80,
              duration: 0.4,
            },

          },

        },

        detectRetina: true,

      }}

      className="absolute inset-0 z-0"

    />

  )
}

export default StarsBackground