import { useCallback } from "react";
import Particles from "react-tsparticles";
import type { Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";

const ParticlesBackground = () => {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      init={particlesInit}
      className="absolute inset-0 z-0"
      options={{
        fullScreen: false,
        background: { color: "transparent" },
        particles: {
          number: { value: 40 },
          color: { value: "#ffffff" },
          opacity: { value: 0.15 },
          size: { value: { min: 1, max: 3 } },
          move: {
            enable: true,
            speed: 0.3,
          },
          links: {
            enable: true,
            distance: 120,
            color: "#ffffff",
            opacity: 0.1,
            width: 1,
          },
        },
      }}
    />
  );
};

export default ParticlesBackground;
